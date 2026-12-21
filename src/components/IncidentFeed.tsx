import { Clock, ExternalLink, MapPin, Newspaper, RotateCcw } from 'lucide-react';
import type { FireIncident, Language } from '../types/fire';
import { getStatusVisual, type Translations } from '../i18n/translations';
import { formatWilayaName, getWilayaCode, splitWilayas } from '../data/algeriaGeo';
import { safeExternalUrl } from '../utils/csvExport';
import type { FeedViewMode } from './FilterToolbar';

interface IncidentFeedProps {
  incidents: FireIncident[];
  isLoading: boolean;
  viewMode: FeedViewMode;
  selectedWilaya: string | null;
  onSelectWilaya: (wilaya: string | null) => void;
  onResetFilters: () => void;
  lang: Language;
  t: Translations;
}

export function IncidentFeed({
  incidents,
  isLoading,
  viewMode,
  selectedWilaya,
  onSelectWilaya,
  onResetFilters,
  lang,
  t,
}: IncidentFeedProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#E5E7EB] rounded-xl p-5 h-56 animate-pulse flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-3 w-28 bg-slate-200 rounded" />
                <div className="h-5 w-20 bg-slate-200 rounded-full" />
              </div>
              <div className="h-5 w-full bg-slate-200 rounded" />
              <div className="h-5 w-4/5 bg-slate-200 rounded" />
            </div>
            <div className="pt-3 border-t border-slate-100 flex justify-between">
              <div className="h-3 w-24 bg-slate-200 rounded" />
              <div className="h-3 w-28 bg-slate-200 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (incidents.length === 0) {
    return (
      <div className="bg-white border border-[#E5E7EB] rounded-xl px-6 py-14 text-center">
        <p className="font-display text-lg font-extrabold text-[#1C2539]">
          {t.feed.emptyTitle}
        </p>
        <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
          {t.feed.emptyBody}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#DF0A0A] hover:bg-[#B30808] rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.actions.resetFilters}</span>
        </button>
      </div>
    );
  }

  if (viewMode === 'table') {
    return (
      <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="bg-[#1C2539] text-white text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 text-start whitespace-nowrap">
                  {t.feed.colStatus}
                </th>
                <th className="py-3.5 px-4 text-start whitespace-nowrap">
                  {t.feed.colType}
                </th>
                <th className="py-3.5 px-4 text-start whitespace-nowrap">
                  {t.feed.colWilaya}
                </th>
                <th className="py-3.5 px-4 text-start min-w-[300px]">
                  {t.feed.colHeadline}
                </th>
                <th className="py-3.5 px-4 text-start whitespace-nowrap">
                  {t.feed.colSource}
                </th>
                <th className="py-3.5 px-4 text-start whitespace-nowrap">
                  {t.feed.colPublished}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {incidents.map((item) => {
                const statusVisual = getStatusVisual(item.status_hint);
                const safeHref = safeExternalUrl(item.url);
                const code = getWilayaCode(item.wilaya);
                const primaryWilaya = splitWilayas(item.wilaya)[0];
                const isWilayaSelected = selectedWilaya === primaryWilaya;

                return (
                  <tr
                    key={item.item_id}
                    className="hover:bg-[#F6F7F9] transition-colors"
                  >
                    <td className="py-3.5 px-4 whitespace-nowrap align-top">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${statusVisual.badgeClass}`}
                      >
                        {t.statuses[item.status_hint] ?? item.status_hint}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap align-top">
                      <span className="text-[11px] font-extrabold tracking-[0.08em] uppercase text-[#DF0A0A]">
                        {t.fireTypeEyebrows[item.fire_type] ?? item.fire_type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap align-top">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectWilaya(isWilayaSelected ? null : primaryWilaya)
                        }
                        className={`inline-flex items-center gap-1 text-xs font-bold transition-colors cursor-pointer ${
                          isWilayaSelected
                            ? 'text-[#DF0A0A]'
                            : 'text-[#1C2539] hover:text-[#DF0A0A]'
                        }`}
                      >
                        {code && (
                          <span className="text-slate-400 tabular-nums">{code}</span>
                        )}
                        <span>{formatWilayaName(item.wilaya, lang)}</span>
                      </button>
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      {safeHref ? (
                        <a
                          href={safeHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="auto"
                          className="font-semibold text-[#1C2539] hover:text-[#DF0A0A] transition-colors inline-flex items-start gap-1.5 leading-snug group"
                        >
                          <span>{item.title}</span>
                          <ExternalLink
                            className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#DF0A0A] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <span
                          dir="auto"
                          className="font-semibold text-[#1C2539] leading-snug"
                        >
                          {item.title}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap align-top text-xs text-slate-600 font-medium">
                      <span>{item.source_name}</span>
                      <span className="text-slate-300 mx-1.5">·</span>
                      <span className="uppercase font-bold text-slate-500">
                        {item.lang}
                      </span>
                    </td>
                    <td
                      className="py-3.5 px-4 whitespace-nowrap align-top text-xs font-medium text-slate-500 tabular-nums"
                      dir="ltr"
                    >
                      {item.published_utc}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  /* Card Grid Mode */
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {incidents.map((item) => {
        const statusVisual = getStatusVisual(item.status_hint);
        const safeHref = safeExternalUrl(item.url);
        const code = getWilayaCode(item.wilaya);
        const primaryWilaya = splitWilayas(item.wilaya)[0];
        const isWilayaSelected = selectedWilaya === primaryWilaya;

        return (
          <article
            key={item.item_id}
            className="bg-white border border-[#E5E7EB] rounded-xl p-5 flex flex-col justify-between transition-all duration-200 hover:border-[#CBD5E1] hover:shadow-[0_12px_28px_-14px_rgba(28,37,57,0.16)] hover:-translate-y-0.5"
          >
            <div>
              {/* Card Header: Uppercase Crimson Eyebrow + High-Contrast Status Pill */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-[11px] font-extrabold tracking-[0.11em] uppercase text-[#DF0A0A] leading-tight pt-0.5">
                  {t.fireTypeEyebrows[item.fire_type] ?? item.fire_type}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 ${statusVisual.badgeClass}`}
                >
                  {t.statuses[item.status_hint] ?? item.status_hint}
                </span>
              </div>

              {/* Wilaya Location Line */}
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onSelectWilaya(isWilayaSelected ? null : primaryWilaya)
                  }
                  className={`inline-flex items-center gap-1.5 font-bold transition-colors cursor-pointer ${
                    isWilayaSelected
                      ? 'text-[#DF0A0A]'
                      : 'text-[#1C2539] hover:text-[#DF0A0A]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 text-[#DF0A0A] shrink-0" aria-hidden="true" />
                  <span>
                    {code ? `${code} · ` : ''}
                    {formatWilayaName(item.wilaya, lang)}
                  </span>
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
                <span className="uppercase font-bold text-slate-500 text-[11px]">
                  {item.lang}
                </span>
              </div>

              {/* Headline Linked to Original Algerian Newspaper Article */}
              <h3 className="font-display text-[17px] font-bold text-[#1C2539] leading-snug">
                {safeHref ? (
                  <a
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="auto"
                    className="block hover:text-[#DF0A0A] transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {item.title}
                  </a>
                ) : (
                  <span dir="auto" className="block">
                    {item.title}
                  </span>
                )}
              </h3>
            </div>

            {/* Card Footer: Source Outlet + UTC Timestamp + Article Link */}
            <div className="mt-5 pt-3.5 border-t border-slate-100 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C2539] truncate">
                  <Newspaper className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.source_name}</span>
                </span>

                {safeHref && (
                  <a
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#DF0A0A] hover:text-[#B30808] whitespace-nowrap shrink-0"
                  >
                    <span>{t.actions.readArticle}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                <Clock className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="tabular-nums" dir="ltr">
                  {item.published_utc}
                </span>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
