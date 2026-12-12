import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import * as XLSX from 'xlsx';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const EXCEL_FILENAME = 'contact_submissions.xlsx';
const EXCEL_FILE_PATH = path.resolve(DATA_DIR, EXCEL_FILENAME);
const SHEET_NAME = 'Submissions';

interface SubmissionRow {
  Timestamp: string;
  Name: string;
  Message: string;
  WhatsAppStatus: string;
}

function assertSafeDataPath(targetPath: string): string {
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

function sanitizeExcelCell(value: string): string {
  const trimmed = value.trim();
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

function ensureWorkbookFile(): string {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const safePath = assertSafeDataPath(EXCEL_FILE_PATH);
  if (!fs.existsSync(safePath)) {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet([], {
      header: ['Timestamp', 'Name', 'Message', 'WhatsAppStatus'],
    });
    ws['!cols'] = [{ wch: 26 }, { wch: 24 }, { wch: 64 }, { wch: 26 }];
    XLSX.utils.book_append_sheet(wb, ws, SHEET_NAME);
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
    fs.writeFileSync(safePath, buffer);
  }
  return safePath;
}

function readSubmissionRows(): SubmissionRow[] {
  const safePath = ensureWorkbookFile();
  const buffer = fs.readFileSync(safePath);
  const wb = XLSX.read(buffer, { type: 'buffer' });
  const ws = wb.Sheets[SHEET_NAME] ?? wb.Sheets[wb.SheetNames[0]];
  if (!ws) return [];
  return XLSX.utils.sheet_to_json<SubmissionRow>(ws, { defval: '' });
}

function appendSubmissionRow(row: SubmissionRow): number {
  const safePath = ensureWorkbookFile();
  const existing = readSubmissionRows();
  const updated = [...existing, row];

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(updated, {
    header: ['Timestamp', 'Name', 'Message', 'WhatsAppStatus'],
  });
  ws['!cols'] = [{ wch: 26 }, { wch: 24 }, { wch: 64 }, { wch: 26 }];
  XLSX.utils.book_append_sheet(wb, ws, SHEET_NAME);

  const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
  fs.writeFileSync(safePath, buffer);
  return updated.length;
}

function getWhatsAppRecipient(): string {
  const raw = process.env.WHATSAPP_TO_NUMBER || '917383644843';
  const digits = raw.replace(/\D/g, '');
  return digits || '917383644843';
}

function isAutomatedWhatsAppConfigured(): boolean {
  const hasMeta = Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN?.trim() &&
      process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()
  );
  const hasTwilio = Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_WHATSAPP_FROM?.trim()
  );
  return hasMeta || hasTwilio;
}

async function sendWhatsAppNotification(
  name: string,
  message: string,
  timestamp: string
): Promise<{ delivered: boolean; provider: string }> {
  const recipient = getWhatsAppRecipient();
  const formattedText = `New portfolio inquiry for Jyotika:\n\nName: ${name}\nMessage: ${message}\nLogged at: ${timestamp}`;

  const metaToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const metaPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (metaToken && metaPhoneId) {
    try {
      const response = await fetch(
        `https://graph.facebook.com/v20.0/${encodeURIComponent(metaPhoneId)}/messages`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${metaToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: recipient,
            type: 'text',
            text: { body: formattedText },
          }),
        }
      );
      if (response.ok) {
        return { delivered: true, provider: 'Meta WhatsApp Cloud API' };
      }
      console.error('Meta WhatsApp API returned non-OK status:', response.status);
    } catch (err) {
      console.error('Meta WhatsApp API request failed:', err);
    }
  }

  const twilioSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const twilioToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const twilioFrom = process.env.TWILIO_WHATSAPP_FROM?.trim();
  if (twilioSid && twilioToken && twilioFrom) {
    try {
      const authHeader = Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
      const formBody = new URLSearchParams({
        From: twilioFrom.startsWith('whatsapp:') ? twilioFrom : `whatsapp:${twilioFrom}`,
        To: `whatsapp:+${recipient}`,
        Body: formattedText,
      });
      const response = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(twilioSid)}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${authHeader}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formBody.toString(),
        }
      );
      if (response.ok) {
        return { delivered: true, provider: 'Twilio WhatsApp API' };
      }
      console.error('Twilio WhatsApp API returned non-OK status:', response.status);
    } catch (err) {
      console.error('Twilio WhatsApp API request failed:', err);
    }
  }

  return { delivered: false, provider: 'Direct WhatsApp Link' };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/contact/stats', (_req: Request, res: Response) => {
    try {
      const rows = readSubmissionRows();
      res.json({
        totalLogged: rows.length,
        whatsappConfigured: isAutomatedWhatsAppConfigured(),
      });
    } catch (err) {
      console.error('Failed to read contact stats:', err);
      res.status(500).json({ error: 'Unable to read submission log stats.' });
    }
  });

  app.get('/api/contact/export', (_req: Request, res: Response) => {
    try {
      const safePath = ensureWorkbookFile();
      const buffer = fs.readFileSync(safePath);
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="jyotika_contact_submissions.xlsx"'
      );
      res.send(buffer);
    } catch (err) {
      console.error('Failed to export Excel file:', err);
      res.status(500).json({ error: 'Unable to export Excel submission log.' });
    }
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!rawName || rawName.length > 120) {
      res.status(400).json({ error: 'Please provide your name (1–120 characters).' });
      return;
    }

    if (!rawMessage || rawMessage.length > 2000) {
      res.status(400).json({ error: 'Please provide a message (1–2000 characters).' });
      return;
    }

    const timestamp = new Date().toISOString();

    try {
      const whatsappResult = await sendWhatsAppNotification(rawName, rawMessage, timestamp);
      const statusLabel = whatsappResult.delivered
        ? `Sent (${whatsappResult.provider})`
        : 'Pending via WhatsApp Web';

      const totalLogged = appendSubmissionRow({
        Timestamp: timestamp,
        Name: sanitizeExcelCell(rawName),
        Message: sanitizeExcelCell(rawMessage),
        WhatsAppStatus: statusLabel,
      });

      const recipient = getWhatsAppRecipient();
      const whatsappText = `Hi Jyotika, I left a message on your website.\n\nName: ${rawName}\nMessage: ${rawMessage}`;
      const whatsappUrl = `https://wa.me/${recipient}?text=${encodeURIComponent(whatsappText)}`;

      res.status(201).json({
        ok: true,
        timestamp,
        loggedToExcel: true,
        totalLogged,
        whatsappMode: whatsappResult.delivered ? 'api' : 'direct_link',
        whatsappProvider: whatsappResult.provider,
        whatsappUrl,
      });
    } catch (err) {
      console.error('Contact submission error:', err);
      res.status(500).json({ error: 'Failed to log submission. Please try again.' });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
