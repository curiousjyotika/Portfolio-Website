import { FormEvent, useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSuccessState {
  timestamp: string;
  loggedToExcel: boolean;
  whatsappMode: 'api' | 'direct_link';
  whatsappProvider: string;
  whatsappUrl: string;
  submittedName: string;
}

export default function ContactPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<ContactSuccessState | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please enter a short message.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, message: trimmedMessage }),
      });
      const payload = await response.json();

      if (!response.ok) {
        setError(payload?.error || 'Could not log your message. Please try again.');
        return;
      }

      setSuccess({
        timestamp: payload.timestamp,
        loggedToExcel: Boolean(payload.loggedToExcel),
        whatsappMode: payload.whatsappMode,
        whatsappProvider: payload.whatsappProvider,
        whatsappUrl: payload.whatsappUrl,
        submittedName: trimmedName,
      });
      setName('');
      setMessage('');
    } catch {
      setError('Network error while sending your message. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Header with bold solid geometric shapes */}
      <section className="relative overflow-hidden rounded-3xl bg-[#14141A] p-7 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#e03f0d]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 right-36 hidden h-14 w-14 rounded-2xl bg-[#F4F4F5] sm:block"
        />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#e03f0d]">Contact</p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#F4F4F5] sm:text-5xl">
              Say hi — no stiff cover letters required.
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#D4D4D8]">
            Drop your name and message below. Both get neatly logged to an Excel sheet and pinged straight to my WhatsApp.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Direct details */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl bg-[#14141A] p-6 sm:p-7 space-y-4">
            <h2 className="text-base font-bold text-[#F4F4F5]">Reach Out Directly</h2>
            <ul className="space-y-3 text-sm text-[#D4D4D8]">
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#202029] text-[#e03f0d]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-medium text-[#F4F4F5] transition-colors hover:text-[#e03f0d]"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#202029] text-[#e03f0d]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono tabular-nums text-[#F4F4F5]">{PROFILE.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#202029] text-[#e03f0d]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{PROFILE.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Right column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#14141A] p-6 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="space-y-2">
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#F4F4F5]">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="What should I call you?"
                  className="w-full rounded-xl bg-[#0D0D11] px-4 py-3.5 text-sm text-[#F4F4F5] placeholder-[#71717A] ring-1 ring-white/10 transition-all focus:ring-2 focus:ring-[#e03f0d] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-sm font-semibold text-[#F4F4F5]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Product idea, analytics chat, book recommendation, or just hello..."
                  className="w-full resize-y rounded-xl bg-[#0D0D11] px-4 py-3.5 text-sm leading-relaxed text-[#F4F4F5] placeholder-[#71717A] ring-1 ring-white/10 transition-all focus:ring-2 focus:ring-[#e03f0d] focus:outline-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#e03f0d]/20 px-4 py-3 text-xs font-medium text-[#F4F4F5] ring-1 ring-[#e03f0d]"
                >
                  {error}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#e03f0d] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#ff4e17] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Logging & Notifying...' : 'Send Message'}</span>
                </button>

                <span className="text-xs text-[#A1A1AA]">
                  Logs to Excel + notifies on WhatsApp
                </span>
              </div>
            </form>

            {success && (
              <div
                role="status"
                className="mt-8 space-y-4 rounded-2xl bg-[#1D1D25] p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#e03f0d]" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#F4F4F5]">
                      Got it, {success.submittedName}! Logged &amp; ready.
                    </p>
                    <p className="text-xs text-[#D4D4D8]">
                      Your note has been logged
                      {success.whatsappMode === 'api'
                        ? ` and delivered via ${success.whatsappProvider}.`
                        : ' — tap below to fire the pre-filled WhatsApp ping right away.'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={success.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#e03f0d] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#ff4e17]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {success.whatsappMode === 'api'
                        ? 'Open WhatsApp Thread'
                        : 'Send WhatsApp Notification'}
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
