import { LayoutGrid, RotateCcw, Search, Table2, X } from 'lucide-react';
import {
  ALL_FIRE_TYPES,
  ALL_STATUS_HINTS,
  type FilterState,
  type FireIncident,
  type Language,
} from '../types/fire';
import type { Translations } from '../i18n/translations';
import { formatWilayaName } from '../data/algeriaGeo';

export type FeedViewMode = 'cards' | 'table';

interface FilterToolbarProps {
  filters: FilterState;
  onFiltersChange: (next: FilterState) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  allIncidents: FireIncident[];
  filteredCount: number;
  sources: string[];
  viewMode: FeedViewMode;
  onViewModeChange: (mode: FeedViewMode) => void;
  lang: Language;
  t: Translations;
}

export function FilterToolbar({
  filters,
  onFiltersChange,
  onReset,
  hasActiveFilters,
  allIncidents,
  filteredCount,
  sources,
  viewMode,
  onViewModeChange,
  lang,
  t,
}: FilterToolbarProps) {
  const typeCounts = allIncidents.reduce<Record<string, number>>((acc, item) => {
    acc[item.fire_type] = (acc[item.fire_type] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="mb-6">
      {/* Section Heading + View Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#DF0A0A] mb-1.5">
            {t.filters.eyebrow}
          </p>
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="font-display text-2xl sm:text-[28px] font-extrabold text-[#1C2539] tracking-tight">
              {t.filters.title}
            </h2>
            <span className="text-sm font-semibold text-slate-500 tabular-nums">
              {filteredCount} {t.filters.showingCount}
            </span>
          </div>
        </div>

        {/* Card Grid / Table Segmented Toggle */}
        <div
          className="inline-flex items-center p-1 bg-white border border-[#E5E7EB] rounded-lg self-start sm:self-auto shrink-0"
          role="group"
          aria-label="Feed display mode"
        >
          <button
            type="button"
            onClick={() => onViewModeChange('cards')}
            aria-pressed={viewMode === 'cards'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'cards'
                ? 'bg-[#1C2539] text-white'
                : 'text-slate-600 hover:text-[#1C2539]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.actions.cardView}</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('table')}
            aria-pressed={viewMode === 'table'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'table'
                ? 'bg-[#1C2539] text-white'
                : 'text-slate-600 hover:text-[#1C2539]'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.actions.tableView}</span>
          </button>
        </div>
      </div>

      {/* Main Filter Panel */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 sm:p-5 space-y-4">
        {/* Top Row: Search + Status Dropdown + Source Dropdown + Reset */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Full-text Search (Arabic & French) */}
          <div className="md:col-span-5 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={filters.search}
              onChange={(e) =>
                onFiltersChange({ ...filters, search: e.target.value })
              }
              placeholder={t.filters.searchPlaceholder}
              dir="auto"
              className="w-full h-10 ps-10 pe-9 text-sm text-[#1C2539] placeholder:text-slate-400 bg-[#F6F7F9] border border-[#E5E7EB] rounded-lg focus:outline-none focus:bg-white focus:border-[#1C2539] focus:ring-2 focus:ring-[#1C2539]/10 transition-colors"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onFiltersChange({ ...filters, search: '' })}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-slate-400 hover:text-[#1C2539] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Status Selector */}
          <div className="md:col-span-3">
            <select
              aria-label={t.filters.statusLabel}
              value={filters.status}
              onChange={(e) =>
                onFiltersChange({ ...filters, status: e.target.value })
              }
              className="w-full h-10 px-3 text-sm font-medium text-[#1C2539] bg-[#F6F7F9] border border-[#E5E7EB] rounded-lg focus:outline-none focus:bg-white focus:border-[#1C2539] focus:ring-2 focus:ring-[#1C2539]/10 cursor-pointer"
            >
              <option value="all">{t.filters.allStatuses}</option>
              {ALL_STATUS_HINTS.map((status) => (
                <option key={status} value={status}>
                  {t.statuses[status] ?? status}
                </option>
              ))}
            </select>
          </div>

          {/* Source Dropdown */}
          <div className="md:col-span-2">
            <select
              aria-label={t.filters.sourceLabel}
              value={filters.source}
              onChange={(e) =>
                onFiltersChange({ ...filters, source: e.target.value })
              }
              className="w-full h-10 px-3 text-sm font-medium text-[#1C2539] bg-[#F6F7F9] border border-[#E5E7EB] rounded-lg focus:outline-none focus:bg-white focus:border-[#1C2539] focus:ring-2 focus:ring-[#1C2539]/10 cursor-pointer"
            >
              <option value="all">{t.filters.allSources}</option>
              {sources.map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filters Button */}
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={onReset}
              disabled={!hasActiveFilters}
              className={`w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 text-xs sm:text-sm font-bold rounded-lg border transition-colors whitespace-nowrap ${
                hasActiveFilters
                  ? 'border-[#DF0A0A] text-[#DF0A0A] bg-[#DF0A0A]/5 hover:bg-[#DF0A0A] hover:text-white cursor-pointer'
                  : 'border-[#E5E7EB] text-slate-400 bg-[#F6F7F9] cursor-not-allowed'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.actions.resetFilters}</span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Fire Type Filter Chips + Active Wilaya Indicator */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
          {filters.wilaya && (
            <button
              type="button"
              onClick={() => onFiltersChange({ ...filters, wilaya: null })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#1C2539] text-white hover:bg-[#111622] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {t.filters.activeFilterWilaya}:{' '}
                {formatWilayaName(filters.wilaya, lang)}
              </span>
              <X className="w-3.5 h-3.5 text-[#FF6B6B]" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onFiltersChange({ ...filters, fireType: 'all' })}
            aria-pressed={filters.fireType === 'all'}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
              filters.fireType === 'all'
                ? 'bg-[#DF0A0A] text-white border-[#DF0A0A]'
                : 'bg-[#F6F7F9] text-[#1C2539] border-[#E5E7EB] hover:border-[#1C2539]'
            }`}
          >
            {t.filters.allFireTypes}{' '}
            <span className="opacity-80 tabular-nums">({allIncidents.length})</span>
          </button>

          {ALL_FIRE_TYPES.map((type) => {
            const count = typeCounts[type] ?? 0;
            const active = filters.fireType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() =>
                  onFiltersChange({
                    ...filters,
                    fireType: active ? 'all' : type,
                  })
                }
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#DF0A0A] text-white border-[#DF0A0A]'
                    : count === 0
                      ? 'bg-white text-slate-400 border-[#E5E7EB] hover:text-slate-600'
                      : 'bg-[#F6F7F9] text-[#1C2539] border-[#E5E7EB] hover:border-[#1C2539]'
                }`}
              >
                {t.fireTypes[type] ?? type}{' '}
                <span className="opacity-75 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
