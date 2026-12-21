import { ExternalLink, PhoneCall } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface FooterProps {
  t: Translations;
  updatedUtc: string;
}

export function Footer({ t, updatedUtc }: FooterProps) {
  return (
    <footer className="bg-[#111622] text-slate-300 border-t-2 border-[#DF0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Automation Description */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#1C2539] border border-white/10 flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 36 36"
                  className="w-6 h-6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M18.6 8.5C18.6 8.5 24.4 13.4 24.4 19.2C24.4 22.9 21.6 25.8 18 25.8C14.4 25.8 11.6 22.9 11.6 19.2C11.6 16.5 13 14.3 14.5 12.8C14.3 14.7 15.2 15.8 16.2 16.2C15.9 13.3 16.9 10.6 18.6 8.5Z"
                    fill="#DF0A0A"
                  />
                  <path
                    d="M18.1 16.6C18.1 16.6 20.8 18.7 20.8 21.2C20.8 22.8 19.6 24 18 24C16.4 24 15.2 22.8 15.2 21.2C15.2 19.8 16.3 18.2 18.1 16.6Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
              <div dir="ltr" className="flex items-baseline gap-1.5">
                <span className="font-display text-xl font-extrabold text-white tracking-tight">
                  BK
                </span>
                <span className="font-display text-xl font-extrabold text-[#DF0A0A] tracking-tight">
                  FIRE
                </span>
              </div>
            </div>

            <p className="text-sm font-semibold text-white">
              {t.footer.brandLine}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
              {t.footer.automationNote}
            </p>

            <a
              href="https://bkfire.dz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#DF0A0A] hover:bg-[#B30808] rounded-lg transition-colors"
            >
              <span>{t.footer.visitSite}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Column 2: Section Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF6B6B]">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#overview"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.overview}
                </a>
              </li>
              <li>
                <a
                  href="#algeria-map"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.map}
                </a>
              </li>
              <li>
                <a
                  href="#incident-feed"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.feed}
                </a>
              </li>
              <li>
                <a
                  href="#analytics"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {t.nav.analytics}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Civil Protection Algeria Emergency Contacts */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF6B6B]">
              {t.footer.emergencyTitle}
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#1C2539] border border-white/10">
                <span className="inline-flex items-center gap-2 text-slate-300">
                  <PhoneCall className="w-3.5 h-3.5 text-[#DF0A0A]" aria-hidden="true" />
                  <span>{t.footer.dgpcLine}</span>
                </span>
                <span className="font-display text-base font-extrabold text-white tabular-nums">
                  14
                </span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#1C2539] border border-white/10">
                <span className="inline-flex items-center gap-2 text-slate-300">
                  <PhoneCall className="w-3.5 h-3.5 text-[#DF0A0A]" aria-hidden="true" />
                  <span>{t.footer.dgpcGreenLine}</span>
                </span>
                <span className="font-display text-base font-extrabold text-white tabular-nums">
                  1021
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>{t.footer.rights}</p>
          <p className="tabular-nums" dir="ltr">
            {t.updatedLabel}: <span className="text-slate-200">{updatedUtc}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
