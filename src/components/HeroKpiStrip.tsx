import { AlertTriangle } from 'lucide-react';
import type { Language } from '../types/fire';
import type { Translations } from '../i18n/translations';
import { formatWilayaName, getWilayaCode } from '../data/algeriaGeo';

interface HeroKpiStripProps {
  t: Translations;
  lang: Language;
  totalReports: number;
  filteredReports: number;
  activeAndWatchCount: number;
  activeCount: number;
  watchCount: number;
  extinguishedCount: number;
  mostAffectedWilaya: { name: string; count: number } | null;
  isFallback: boolean;
  hasActiveFilters: boolean;
}

export function HeroKpiStrip({
  t,
  lang,
  totalReports,
  filteredReports,
  activeAndWatchCount,
  activeCount,
  watchCount,
  extinguishedCount,
  mostAffectedWilaya,
  isFallback,
  hasActiveFilters,
}: HeroKpiStripProps) {
  const containmentPct =
    totalReports > 0 ? Math.round((extinguishedCount / totalReports) * 100) : 0;

  const topWilayaLabel = mostAffectedWilaya
    ? formatWilayaName(mostAffectedWilaya.name, lang)
    : t.hero.noReports;
  const topWilayaCode = mostAffectedWilaya
    ? getWilayaCode(mostAffectedWilaya.name)
    : null;

  return (
    <section
      id="overview"
      className="bg-[#1C2539] text-white relative overflow-hidden border-b border-[#111622]"
    >
      {/* Subtle technical engineering grid overlay */}
      <div className="absolute inset-0 bk-tech-grid pointer-events-none" aria-hidden="true" />
      {/* Bold Fire Crimson top engineering accent bar */}
      <div
        className="h-1 w-full bg-gradient-to-r from-[#DF0A0A] via-[#DF0A0A] to-[#1C2539]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-11">
        {/* Observatory Intro Row */}
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="h-[2px] w-7 bg-[#DF0A0A] shrink-0" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#FF6B6B]">
              {t.hero.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight [text-wrap:balance]">
            {t.hero.title}
          </h1>

          <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-2xl">
            {t.hero.subtitle}
          </p>

          {isFallback && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-400" aria-hidden="true" />
              <span>{t.hero.fallbackNotice}</span>
            </div>
          )}
        </div>

        {/* 4 Bold Numeric Counters (bkfire.dz Finbiz corporate counter strip) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/12 rounded-xl bg-[#111622]/55 backdrop-blur-xs divide-y sm:divide-y-0 sm:divide-x divide-white/10 rtl:sm:divide-x-reverse">
          {/* KPI 1: Total Reports */}
          <div className="p-6 flex flex-col justify-between">
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#FF5C5C]">
              {t.hero.kpiTotal}
            </p>
            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-display text-4xl sm:text-[42px] font-extrabold text-white leading-none tabular-nums">
                {totalReports}
              </span>
              {hasActiveFilters && (
                <span className="text-xs font-medium text-slate-300 tabular-nums">
                  ({filteredReports} {t.hero.filteredOf} {totalReports})
                </span>
              )}
            </div>
            <p className="mt-2.5 text-xs text-slate-400">{t.hero.kpiTotalSub}</p>
          </div>

          {/* KPI 2: Active / Under Surveillance */}
          <div className="p-6 flex flex-col justify-between">
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#FF5C5C]">
              {t.hero.kpiActiveWatch}
            </p>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-4xl sm:text-[42px] font-extrabold text-white leading-none tabular-nums">
                {activeAndWatchCount}
              </span>
              <span className="text-xs text-slate-300 tabular-nums">
                {activeCount} {t.statuses['Active']} · {watchCount}{' '}
                {t.statuses['Under Surveillance']}
              </span>
            </div>
            <p className="mt-2.5 text-xs text-slate-400">{t.hero.kpiActiveWatchSub}</p>
          </div>

          {/* KPI 3: Extinguished / Contained */}
          <div className="p-6 flex flex-col justify-between">
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#FF5C5C]">
              {t.hero.kpiContained}
            </p>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-4xl sm:text-[42px] font-extrabold text-white leading-none tabular-nums">
                {extinguishedCount}
              </span>
              <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                {containmentPct}%
              </span>
            </div>
            <p className="mt-2.5 text-xs text-slate-400">{t.hero.kpiContainedSub}</p>
          </div>

          {/* KPI 4: Most Affected Wilaya */}
          <div className="p-6 flex flex-col justify-between">
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#FF5C5C]">
              {t.hero.kpiTopWilaya}
            </p>
            <div className="mt-3 flex items-baseline gap-2 flex-wrap">
              <span className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight truncate">
                {topWilayaLabel}
              </span>
              {topWilayaCode && (
                <span className="text-xs font-bold text-slate-400 tabular-nums">
                  ({topWilayaCode})
                </span>
              )}
            </div>
            <p className="mt-2.5 text-xs text-slate-400 tabular-nums">
              {mostAffectedWilaya
                ? `${mostAffectedWilaya.count} ${t.hero.reportsUnit} · ${t.hero.kpiTopWilayaSub}`
                : t.hero.kpiTopWilayaSub}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
