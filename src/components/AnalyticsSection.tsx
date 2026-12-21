import { useMemo } from 'react';
import {
  ALL_FIRE_TYPES,
  ALL_STATUS_HINTS,
  type FireIncident,
} from '../types/fire';
import { getStatusVisual, type Translations } from '../i18n/translations';

interface AnalyticsSectionProps {
  incidents: FireIncident[];
  selectedFireType: string;
  selectedStatus: string;
  selectedSource: string;
  onSelectFireType: (fireType: string) => void;
  onSelectStatus: (status: string) => void;
  onSelectSource: (source: string) => void;
  t: Translations;
}

export function AnalyticsSection({
  incidents,
  selectedFireType,
  selectedStatus,
  selectedSource,
  onSelectFireType,
  onSelectStatus,
  onSelectSource,
  t,
}: AnalyticsSectionProps) {
  const total = incidents.length;

  const fireTypeBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const type of ALL_FIRE_TYPES) counts.set(type, 0);
    for (const inc of incidents) {
      counts.set(inc.fire_type, (counts.get(inc.fire_type) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => b.count - a.count);
  }, [incidents]);

  const maxTypeCount = Math.max(1, ...fireTypeBreakdown.map((item) => item.count));

  const statusBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of ALL_STATUS_HINTS) counts.set(s, 0);
    for (const inc of incidents) {
      counts.set(inc.status_hint, (counts.get(inc.status_hint) ?? 0) + 1);
    }
    return ALL_STATUS_HINTS.map((status) => ({
      status,
      count: counts.get(status) ?? 0,
      pct: total > 0 ? Math.round(((counts.get(status) ?? 0) / total) * 100) : 0,
    }));
  }, [incidents, total]);

  const sourceBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const inc of incidents) {
      counts.set(inc.source_name, (counts.get(inc.source_name) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count);
  }, [incidents]);

  const arCount = incidents.filter((i) => i.lang === 'ar').length;
  const frCount = incidents.filter((i) => i.lang === 'fr').length;
  const arPct = total > 0 ? Math.round((arCount / total) * 100) : 0;
  const frPct = total > 0 ? 100 - arPct : 0;

  return (
    <section
      id="analytics"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14"
    >
      <div className="mb-6">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#DF0A0A] mb-1.5">
          {t.analytics.eyebrow}
        </p>
        <h2 className="font-display text-2xl sm:text-[28px] font-extrabold text-[#1C2539] tracking-tight">
          {t.analytics.title}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
          {t.analytics.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Card 1: Incidents by Fire Category */}
        <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col">
          <div className="pb-4 border-b border-[#E5E7EB]">
            <h3 className="font-display text-base font-extrabold text-[#1C2539]">
              {t.analytics.byTypeTitle}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.analytics.byTypeSub}</p>
          </div>

          <div className="mt-4 space-y-2.5 flex-1">
            {fireTypeBreakdown.map((item) => {
              const active = selectedFireType === item.type;
              const widthPct =
                item.count === 0
                  ? 0
                  : Math.max(8, Math.round((item.count / maxTypeCount) * 100));
              const sharePct = total > 0 ? Math.round((item.count / total) * 100) : 0;

              return (
                <button
                  key={item.type}
                  type="button"
                  onClick={() =>
                    onSelectFireType(active ? 'all' : item.type)
                  }
                  className={`w-full text-start p-2 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C2539] text-white border-[#1C2539]'
                      : 'bg-transparent hover:bg-[#F6F7F9] text-[#1C2539] border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                    <span className="font-bold truncate">
                      {t.fireTypes[item.type] ?? item.type}
                    </span>
                    <span
                      className={`tabular-nums whitespace-nowrap font-bold ${
                        active ? 'text-white' : 'text-[#1C2539]'
                      }`}
                    >
                      {item.count}{' '}
                      <span
                        className={`font-medium ${
                          active ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        ({sharePct}%)
                      </span>
                    </span>
                  </div>
                  <div
                    className={`w-full h-2 rounded-sm overflow-hidden ${
                      active ? 'bg-white/15' : 'bg-slate-100'
                    }`}
                  >
                    <div
                      className="h-full rounded-sm transition-all duration-200"
                      style={{
                        width: `${widthPct}%`,
                        backgroundColor: active
                          ? '#DF0A0A'
                          : item.count > 0
                            ? '#1C2539'
                            : 'transparent',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Card 2: Operational Status Distribution */}
        <div className="lg:col-span-4 bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-[#E5E7EB]">
              <h3 className="font-display text-base font-extrabold text-[#1C2539]">
                {t.analytics.byStatusTitle}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{t.analytics.byStatusSub}</p>
            </div>

            {/* Stacked Proportion Strip */}
            <div className="mt-5 mb-5">
              <div className="w-full h-3.5 rounded-md overflow-hidden bg-slate-100 flex">
                {statusBreakdown.map((item) => {
                  if (item.count === 0) return null;
                  const visual = getStatusVisual(item.status);
                  return (
                    <div
                      key={item.status}
                      style={{
                        width: `${(item.count / Math.max(1, total)) * 100}%`,
                        backgroundColor: visual.hex,
                      }}
                      title={`${t.statuses[item.status] ?? item.status}: ${item.count}`}
                      className="h-full transition-all duration-200 border-e border-white last:border-e-0"
                    />
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              {statusBreakdown.map((item) => {
                const visual = getStatusVisual(item.status);
                const active = selectedStatus === item.status;
                return (
                  <button
                    key={item.status}
                    type="button"
                    onClick={() =>
                      onSelectStatus(active ? 'all' : item.status)
                    }
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C2539] text-white border-[#1C2539]'
                        : 'bg-[#F6F7F9]/75 hover:bg-[#F6F7F9] text-[#1C2539] border-transparent'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 text-xs font-bold min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: visual.hex }}
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {t.statuses[item.status] ?? item.status}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 text-xs tabular-nums shrink-0">
                      <span className="font-display font-extrabold text-sm">
                        {item.count}
                      </span>
                      <span
                        className={active ? 'text-slate-300' : 'text-slate-500'}
                      >
                        {item.pct}%
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>{t.analytics.shareOfTotal}</span>
            <span className="font-display font-extrabold text-[#1C2539] tabular-nums">
              {total} {t.hero.reportsUnit}
            </span>
          </div>
        </div>

        {/* Card 3: Media Sources & Language Split */}
        <div className="lg:col-span-3 bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-[#E5E7EB]">
              <h3 className="font-display text-base font-extrabold text-[#1C2539]">
                {t.analytics.bySourceTitle}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{t.analytics.bySourceSub}</p>
            </div>

            <div className="mt-4 space-y-2">
              {sourceBreakdown.map((item) => {
                const active = selectedSource === item.source;
                return (
                  <button
                    key={item.source}
                    type="button"
                    onClick={() =>
                      onSelectSource(active ? 'all' : item.source)
                    }
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C2539] text-white border-[#1C2539]'
                        : 'bg-[#F6F7F9]/75 hover:bg-[#F6F7F9] text-[#1C2539] border-transparent'
                    }`}
                  >
                    <span className="font-semibold truncate">{item.source}</span>
                    <span
                      className={`font-display font-extrabold text-sm tabular-nums shrink-0 ${
                        active ? 'text-[#FF6B6B]' : 'text-[#1C2539]'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Arabic vs French Language Split */}
          <div className="mt-5 pt-4 border-t border-[#E5E7EB]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              {t.analytics.languageSplit}
            </p>
            <div className="w-full h-2.5 rounded-sm overflow-hidden bg-slate-100 flex mb-2.5">
              <div
                style={{ width: `${arPct}%` }}
                className="bg-[#DF0A0A] h-full transition-all duration-200"
              />
              <div
                style={{ width: `${frPct}%` }}
                className="bg-[#1C2539] h-full transition-all duration-200"
              />
            </div>
            <div className="flex items-center justify-between text-xs tabular-nums">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C2539]">
                <span className="w-2 h-2 rounded-full bg-[#DF0A0A]" aria-hidden="true" />
                {t.analytics.arabicPress}: {arCount}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C2539]">
                <span className="w-2 h-2 rounded-full bg-[#1C2539]" aria-hidden="true" />
                {t.analytics.frenchPress}: {frCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
