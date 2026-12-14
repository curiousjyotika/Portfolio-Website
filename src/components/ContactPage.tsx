import { ExternalLink, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { trackEvent } from '../utils/analytics';

const GOOGLE_FORM_EMBED_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSf_s_O_hz_bkUI2_t5Ys5WyjM6eZJv3zvWM44x9vlAYgQ1FKA/viewform?embedded=true';

const GOOGLE_FORM_DIRECT_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSf_s_O_hz_bkUI2_t5Ys5WyjM6eZJv3zvWM44x9vlAYgQ1FKA/viewform';

export default function ContactPage() {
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
          className="pointer-events-none absolute bottom-5 right-36 hidden h-14 w-14 rounded-2xl bg-[#7dbadb] sm:block"
        />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#e03f0d]">Contact</p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#F4F4F5] sm:text-5xl">
              Say hi — no stiff cover letters required.
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#D4D4D8]">
            Fill out the form below or reach out directly by email or LinkedIn.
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
                  onClick={() =>
                    trackEvent('contact_email_click', { link_location: 'contact_card' })
                  }
                  className="font-medium text-[#F4F4F5] transition-colors hover:text-[#e03f0d]"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#202029] text-[#e03f0d]">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('linkedin_click', { link_location: 'contact_card' })
                  }
                  className="inline-flex items-center gap-1.5 font-medium text-[#F4F4F5] transition-colors hover:text-[#e03f0d]"
                >
                  <span>linkedin.com/in/jyotika-sawlani</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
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

        {/* Right column: Embedded Google Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#14141A] p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-4 px-2">
              <h2 className="text-base font-bold text-[#F4F4F5]">Send a Note</h2>
              <a
                href={GOOGLE_FORM_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#e03f0d] whitespace-nowrap shrink-0"
              >
                <span>Open in new tab</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white">
              <iframe
                src={GOOGLE_FORM_EMBED_URL}
                title="Contact Jyotika Sawlani"
                width="640"
                height="721"
                frameBorder={0}
                marginHeight={0}
                marginWidth={0}
                className="block w-full min-h-[721px] border-0"
              >
                Loading…
              </iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
