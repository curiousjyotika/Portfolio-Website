import type { PageId } from '../data/portfolio';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

const PAGE_TITLES: Record<PageId, string> = {
  meet: 'Meet Jyotika | Jyotika Sawlani',
  work: 'Work Ex | Jyotika Sawlani',
  projects: 'Projects | Jyotika Sawlani',
  ooo: 'OOO | Jyotika Sawlani',
  contact: 'Contact | Jyotika Sawlani',
};

function canTrack(): boolean {
  return typeof window !== 'undefined' && typeof window.gtag === 'function';
}

export function trackEvent(eventName: string, params?: AnalyticsParams): void {
  if (!canTrack()) return;
  window.gtag?.('event', eventName, params ?? {});
}

export function trackVirtualPageView(pageId: PageId): void {
  if (!canTrack()) return;

  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const pagePath = `${normalizedBase}${pageId}`;
  const pageLocation = `${window.location.origin}${pagePath}${window.location.search}`;

  window.gtag?.('event', 'page_view', {
    page_id: pageId,
    page_title: PAGE_TITLES[pageId],
    page_path: pagePath,
    page_location: pageLocation,
  });
}
