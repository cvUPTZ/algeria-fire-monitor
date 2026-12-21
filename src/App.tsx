import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  STATUS_PRIORITY,
  type FilterState,
  type FireIncident,
  type FiresFeedPayload,
  type Language,
} from './types/fire';
import { FALLBACK_FIRES_DATA } from './data/fallbackFires';
import { findWilayaMeta, splitWilayas } from './data/algeriaGeo';
import { TRANSLATIONS } from './i18n/translations';
import { exportIncidentsToCsv } from './utils/csvExport';
import { Header } from './components/Header';
import { HeroKpiStrip } from './components/HeroKpiStrip';
import { AlgeriaMapSection } from './components/AlgeriaMapSection';
import { FilterToolbar, type FeedViewMode } from './components/FilterToolbar';
import { IncidentFeed } from './components/IncidentFeed';
import { AnalyticsSection } from './components/AnalyticsSection';
import { Footer } from './components/Footer';

const INITIAL_FILTERS: FilterState = {
  search: '',
  wilaya: null,
  fireType: 'all',
  status: 'all',
  source: 'all',
};

const LANG_STORAGE_KEY = 'bkfire_monitor_lang';

function isValidPayload(raw: unknown): raw is FiresFeedPayload {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;
  return (
    typeof obj.updated_utc === 'string' &&
    typeof obj.feeds_checked === 'number' &&
    Array.isArray(obj.incidents)
  );
}

function normalizeSearchText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'ar' || saved === 'fr' || saved === 'en') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const [feedData, setFeedData] = useState<FiresFeedPayload>(FALLBACK_FIRES_DATA);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isFallback, setIsFallback] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<FeedViewMode>('cards');

  const t = TRANSLATIONS[lang];

  // Sync HTML lang and dir attributes for Arabic RTL / FR-EN LTR
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const fetchFeed = useCallback(async (manualRefresh = false) => {
    if (manualRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    try {
      const cacheBust = manualRefresh ? `?t=${Date.now()}` : '';
      const response = await fetch(`./data/fires.json${cacheBust}`, {
        cache: manualRefresh ? 'no-store' : 'default',
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const json: unknown = await response.json();
      if (!isValidPayload(json)) {
        throw new Error('Invalid fires.json payload');
      }

      setFeedData(json);
      setIsFallback(false);
    } catch {
      setFeedData(FALLBACK_FIRES_DATA);
      setIsFallback(true);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchFeed(false);
  }, [fetchFeed]);

  // Extract sorted unique sources from loaded incidents
  const uniqueSources = useMemo(() => {
    const set = new Set<string>();
    for (const item of feedData.incidents) {
      if (item.source_name) set.add(item.source_name);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [feedData.incidents]);

  const hasActiveFilters = Boolean(
    filters.search.trim() ||
      filters.wilaya ||
      filters.fireType !== 'all' ||
      filters.status !== 'all' ||
      filters.source !== 'all'
  );

  // Filter and sort incidents (newest first)
  const filteredIncidents = useMemo<FireIncident[]>(() => {
    const q = normalizeSearchText(filters.search.trim());

    return feedData.incidents
      .filter((item) => {
        const itemWilayas = splitWilayas(item.wilaya);
        if (filters.wilaya && !itemWilayas.includes(filters.wilaya)) return false;
        if (filters.fireType !== 'all' && item.fire_type !== filters.fireType) {
          return false;
        }
        if (filters.status !== 'all' && item.status_hint !== filters.status) {
          return false;
        }
        if (filters.source !== 'all' && item.source_name !== filters.source) {
          return false;
        }

        if (q) {
          const wilayaMetaTerms = itemWilayas.flatMap((w) => {
            const wMeta = findWilayaMeta(w);
            return [w, wMeta?.en ?? '', wMeta?.fr ?? '', wMeta?.ar ?? '', wMeta?.code ?? ''];
          });
          const searchable = [
            item.title,
            item.wilaya,
            ...wilayaMetaTerms,
            item.source_name,
            item.fire_type,
            item.status_hint,
            t.fireTypes[item.fire_type] ?? '',
            t.statuses[item.status_hint] ?? '',
          ]
            .map(normalizeSearchText)
            .join(' ');

          if (!searchable.includes(q)) return false;
        }

        return true;
      })
      .sort((a, b) => b.published_utc.localeCompare(a.published_utc));
  }, [feedData.incidents, filters, t.fireTypes, t.statuses]);

  // Compute KPI figures from the full live dataset
  const kpiMetrics = useMemo(() => {
    const all = feedData.incidents;
    const activeCount = all.filter((i) => i.status_hint === 'Active').length;
    const watchCount = all.filter(
      (i) => i.status_hint === 'Under Surveillance'
    ).length;
    const extinguishedCount = all.filter(
      (i) => i.status_hint === 'Extinguished / Contained'
    ).length;

    // Most affected wilaya (by count, tie-broken by highest status severity; excludes National / Unspecified when specific wilayas exist)
    const wilayaMap = new Map<string, { count: number; maxSeverity: number }>();
    for (const item of all) {
      for (const w of splitWilayas(item.wilaya)) {
        const current = wilayaMap.get(w) ?? { count: 0, maxSeverity: 0 };
        current.count += 1;
        current.maxSeverity = Math.max(
          current.maxSeverity,
          STATUS_PRIORITY[item.status_hint] ?? 0
        );
        wilayaMap.set(w, current);
      }
    }

    const specificWilayas = Array.from(wilayaMap.entries()).filter(
      ([name]) => name !== 'National / Unspecified'
    );
    const candidateWilayas =
      specificWilayas.length > 0 ? specificWilayas : Array.from(wilayaMap.entries());

    let topWilaya: { name: string; count: number } | null = null;
    let bestScore = -1;
    for (const [name, stats] of candidateWilayas) {
      const score = stats.count * 10 + stats.maxSeverity;
      if (score > bestScore) {
        bestScore = score;
        topWilaya = { name, count: stats.count };
      }
    }

    return {
      totalReports: all.length,
      activeCount,
      watchCount,
      activeAndWatchCount: activeCount + watchCount,
      extinguishedCount,
      mostAffectedWilaya: topWilaya,
    };
  }, [feedData.incidents]);

  const handleSelectWilaya = useCallback((wilaya: string | null) => {
    setFilters((prev) => ({ ...prev, wilaya }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const handleExportCsv = useCallback(() => {
    exportIncidentsToCsv(filteredIncidents);
  }, [filteredIncidents]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#1C2539]">
      <Header
        lang={lang}
        onLangChange={setLang}
        t={t}
        updatedUtc={feedData.updated_utc}
        feedsChecked={feedData.feeds_checked}
        isRefreshing={isRefreshing}
        onRefresh={() => void fetchFeed(true)}
        onExportCsv={handleExportCsv}
        filteredCount={filteredIncidents.length}
      />

      <main className="flex-1">
        <HeroKpiStrip
          t={t}
          lang={lang}
          totalReports={kpiMetrics.totalReports}
          filteredReports={filteredIncidents.length}
          activeAndWatchCount={kpiMetrics.activeAndWatchCount}
          activeCount={kpiMetrics.activeCount}
          watchCount={kpiMetrics.watchCount}
          extinguishedCount={kpiMetrics.extinguishedCount}
          mostAffectedWilaya={kpiMetrics.mostAffectedWilaya}
          isFallback={isFallback}
          hasActiveFilters={hasActiveFilters}
        />

        <AlgeriaMapSection
          incidents={feedData.incidents}
          selectedWilaya={filters.wilaya}
          onSelectWilaya={handleSelectWilaya}
          lang={lang}
          t={t}
        />

        <section
          id="incident-feed"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4"
        >
          <FilterToolbar
            filters={filters}
            onFiltersChange={setFilters}
            onReset={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
            allIncidents={feedData.incidents}
            filteredCount={filteredIncidents.length}
            sources={uniqueSources}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            lang={lang}
            t={t}
          />

          <IncidentFeed
            incidents={filteredIncidents}
            isLoading={isLoading}
            viewMode={viewMode}
            selectedWilaya={filters.wilaya}
            onSelectWilaya={handleSelectWilaya}
            onResetFilters={handleResetFilters}
            lang={lang}
            t={t}
          />
        </section>

        <AnalyticsSection
          incidents={filteredIncidents}
          selectedFireType={filters.fireType}
          selectedStatus={filters.status}
          selectedSource={filters.source}
          onSelectFireType={(fireType) =>
            setFilters((prev) => ({ ...prev, fireType }))
          }
          onSelectStatus={(status) =>
            setFilters((prev) => ({ ...prev, status }))
          }
          onSelectSource={(source) =>
            setFilters((prev) => ({ ...prev, source }))
          }
          t={t}
        />
      </main>

      <Footer t={t} updatedUtc={feedData.updated_utc} />
    </div>
  );
}
