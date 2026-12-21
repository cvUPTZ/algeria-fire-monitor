import { useState } from 'react';
import { Download, Menu, RefreshCw, X } from 'lucide-react';
import type { Language } from '../types/fire';
import type { Translations } from '../i18n/translations';

interface HeaderProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  t: Translations;
  updatedUtc: string;
  feedsChecked: number;
  isRefreshing: boolean;
  onRefresh: () => void;
  onExportCsv: () => void;
  filteredCount: number;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'ar', label: 'AR' },
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
];

export function Header({
  lang,
  onLangChange,
  t,
  updatedUtc,
  feedsChecked,
  isRefreshing,
  onRefresh,
  onExportCsv,
  filteredCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#overview', label: t.nav.overview },
    { href: '#algeria-map', label: t.nav.map },
    { href: '#incident-feed', label: t.nav.feed },
    { href: '#analytics', label: t.nav.analytics },
  ];

  return (
    <header className="sticky top-0 z-40 w-full shadow-[0_1px_2px_rgba(17,22,34,0.06)]">
      {/* Tier 1: Slim Dark Utility Bar (#1C2539) */}
      <div className="bg-[#1C2539] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0 overflow-hidden">
            <span className="inline-flex items-center gap-2 font-medium text-white whitespace-nowrap shrink-0">
              <span
                className="w-2 h-2 rounded-full bg-[#DF0A0A] ring-2 ring-[#DF0A0A]/35"
                aria-hidden="true"
              />
              <span>{t.liveFeed}</span>
            </span>

            <span className="hidden sm:inline text-white/25" aria-hidden="true">
              |
            </span>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap truncate">
              <span className="text-slate-400">{t.updatedLabel}:</span>
              <span className="font-medium text-white tabular-nums" dir="ltr">
                {updatedUtc}
              </span>
            </span>

            <span className="hidden md:inline text-white/25" aria-hidden="true">
              |
            </span>

            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap shrink-0">
              <span className="text-slate-400">{t.feedsChecked}:</span>
              <span className="font-semibold text-white tabular-nums">{feedsChecked}</span>
            </span>
          </div>

          {/* AR | FR | EN Language Switcher */}
          <div
            className="flex items-center gap-1 shrink-0"
            role="group"
            aria-label="Language switcher"
            dir="ltr"
          >
            {LANGUAGES.map((item, idx) => {
              const active = lang === item.code;
              return (
                <div key={item.code} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => onLangChange(item.code)}
                    aria-pressed={active}
                    className={`px-2 py-0.5 text-[11px] font-bold tracking-wider rounded transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#DF0A0A] text-white'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                  {idx < LANGUAGES.length - 1 && (
                    <span className="text-white/20 mx-0.5 select-none" aria-hidden="true">
                      |
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tier 2: Sticky White Main Navigation Bar (#FFFFFF) */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: BK FIRE Emblem + Wordmark + Subtitle */}
          <a
            href="#overview"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF0A0A] rounded-lg"
          >
            <div className="w-10 h-10 rounded-lg bg-[#1C2539] flex items-center justify-center shrink-0 relative overflow-hidden group-hover:bg-[#111622] transition-colors">
              <svg
                viewBox="0 0 36 36"
                className="w-7 h-7"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M18 4L30 9.2V17.4C30 24.4 24.9 30.1 18 32C11.1 30.1 6 24.4 6 17.4V9.2L18 4Z"
                  stroke="#FFFFFF"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />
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
            <div className="leading-tight">
              <div className="flex items-baseline gap-1.5" dir="ltr">
                <span className="font-display text-xl font-extrabold tracking-tight text-[#1C2539]">
                  BK
                </span>
                <span className="font-display text-xl font-extrabold tracking-tight text-[#DF0A0A]">
                  FIRE
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                {t.brandSubtitle}
              </p>
            </div>
          </a>

          {/* Center: Anchor Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary sections"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-[#1C2539] hover:text-[#DF0A0A] transition-colors whitespace-nowrap shrink-0 py-1 relative after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#DF0A0A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-center"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Refresh Outline Button + Crimson Export CSV CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#1C2539] bg-white border border-[#D1D5DB] hover:border-[#1C2539] hover:bg-[#F6F7F9] rounded-lg transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              title={t.actions.refresh}
            >
              <RefreshCw
                className={`w-4 h-4 text-slate-600 ${isRefreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">
                {isRefreshing ? t.actions.refreshing : t.actions.refresh}
              </span>
            </button>

            <button
              type="button"
              onClick={onExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#DF0A0A] hover:bg-[#B30808] rounded-lg transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF0A0A] focus-visible:ring-offset-2"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.actions.exportCsv}</span>
              <span className="hidden xl:inline text-[11px] font-semibold bg-black/20 px-1.5 py-0.5 rounded tabular-nums">
                {filteredCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E7EB] text-[#1C2539] hover:bg-[#F6F7F9] cursor-pointer"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5E7EB] bg-white px-4 py-3 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-500 pb-2 mb-2 border-b border-slate-100">
              <span>
                {t.updatedLabel}:{' '}
                <strong className="text-[#1C2539] tabular-nums" dir="ltr">
                  {updatedUtc}
                </strong>
              </span>
              <span>
                {t.feedsChecked}:{' '}
                <strong className="text-[#1C2539] tabular-nums">{feedsChecked}</strong>
              </span>
            </div>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-semibold text-[#1C2539] hover:bg-[#F6F7F9] hover:text-[#DF0A0A] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
