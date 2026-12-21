import { useMemo, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import {
  ALGERIA_BORDER_LONLAT,
  FULL_ALGERIA_VIEW,
  NORTHERN_BELT_VIEW,
  SAHARAN_ATLAS_LINE,
  TELL_ATLAS_LINE,
  buildPathFromLonLat,
  findWilayaMeta,
  formatWilayaName,
  getWilayaCode,
  projectPoint,
  splitWilayas,
} from '../data/algeriaGeo';
import { STATUS_PRIORITY, type FireIncident, type Language } from '../types/fire';
import { getStatusVisual, type Translations } from '../i18n/translations';

export interface WilayaAggregate {
  wilaya: string;
  count: number;
  highestStatus: string;
  statusCounts: Record<string, number>;
  lon: number | null;
  lat: number | null;
  code: string | null;
}

interface AlgeriaMapSectionProps {
  incidents: FireIncident[];
  selectedWilaya: string | null;
  onSelectWilaya: (wilaya: string | null) => void;
  lang: Language;
  t: Translations;
}

type MapScope = 'northern' | 'full';

export function AlgeriaMapSection({
  incidents,
  selectedWilaya,
  onSelectWilaya,
  lang,
  t,
}: AlgeriaMapSectionProps) {
  const [mapScope, setMapScope] = useState<MapScope>('full');
  const [hoveredWilaya, setHoveredWilaya] = useState<string | null>(null);

  const wilayaStats = useMemo<WilayaAggregate[]>(() => {
    const map = new Map<string, WilayaAggregate>();

    for (const item of incidents) {
      const wilayas = splitWilayas(item.wilaya);
      for (const key of wilayas) {
        const meta = findWilayaMeta(key);
        const existing = map.get(key);

        if (!existing) {
          map.set(key, {
            wilaya: key,
            count: 1,
            highestStatus: item.status_hint,
            statusCounts: { [item.status_hint]: 1 },
            lon: meta?.lon ?? null,
            lat: meta?.lat ?? null,
            code: meta?.code ?? null,
          });
        } else {
          existing.count += 1;
          existing.statusCounts[item.status_hint] =
            (existing.statusCounts[item.status_hint] ?? 0) + 1;

          const currentPrio = STATUS_PRIORITY[existing.highestStatus] ?? 0;
          const nextPrio = STATUS_PRIORITY[item.status_hint] ?? 0;
          if (nextPrio > currentPrio) {
            existing.highestStatus = item.status_hint;
          }
        }
      }
    }

    return Array.from(map.values()).sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      const prioDiff =
        (STATUS_PRIORITY[b.highestStatus] ?? 0) -
        (STATUS_PRIORITY[a.highestStatus] ?? 0);
      if (prioDiff !== 0) return prioDiff;
      return a.wilaya.localeCompare(b.wilaya);
    });
  }, [incidents]);

  const maxCount = useMemo(
    () => Math.max(1, ...wilayaStats.map((w) => w.count)),
    [wilayaStats]
  );

  const projConfig = mapScope === 'northern' ? NORTHERN_BELT_VIEW : FULL_ALGERIA_VIEW;

  const countryPath = useMemo(
    () => buildPathFromLonLat(ALGERIA_BORDER_LONLAT, projConfig, true),
    [projConfig]
  );

  const tellAtlasPath = useMemo(
    () => buildPathFromLonLat(TELL_ATLAS_LINE, projConfig, false),
    [projConfig]
  );

  const saharanAtlasPath = useMemo(
    () => buildPathFromLonLat(SAHARAN_ATLAS_LINE, projConfig, false),
    [projConfig]
  );

  const seaLabelPos = projectPoint(3.4, mapScope === 'northern' ? 37.22 : 37.35, projConfig);
  const saharaLabelPos = projectPoint(2.8, 26.8, projConfig);

  const inspectedWilaya = useMemo(() => {
    const target = hoveredWilaya || selectedWilaya;
    if (!target) return null;
    return wilayaStats.find((w) => w.wilaya === target) ?? null;
  }, [hoveredWilaya, selectedWilaya, wilayaStats]);

  const handleToggleWilaya = (wilayaName: string) => {
    onSelectWilaya(selectedWilaya === wilayaName ? null : wilayaName);
  };

  const legendStatuses = [
    'Active',
    'Under Surveillance',
    'Extinguished / Contained',
    'Reported',
  ];

  // Subtle geographic reference cities in the background (non-incident landmarks)
  const referenceCities =
    mapScope === 'full'
      ? [
          { name: formatWilayaName('Tamanrasset', lang), lon: 5.52, lat: 22.79 },
          { name: formatWilayaName('Ouargla', lang), lon: 5.32, lat: 31.95 },
          { name: formatWilayaName('Béchar', lang), lon: -2.22, lat: 31.62 },
          { name: formatWilayaName('Tindouf', lang), lon: -8.15, lat: 27.67 },
        ]
      : [
          { name: formatWilayaName('Constantine', lang), lon: 6.61, lat: 36.37 },
          { name: formatWilayaName('Sétif', lang), lon: 5.41, lat: 36.19 },
          { name: formatWilayaName('Annaba', lang), lon: 7.76, lat: 36.9 },
          { name: formatWilayaName('Tlemcen', lang), lon: -1.32, lat: 34.88 },
        ];

  return (
    <section id="algeria-map" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#DF0A0A] mb-1.5">
            {t.mapSection.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-[28px] font-extrabold text-[#1C2539] tracking-tight">
            {t.mapSection.title}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            {t.mapSection.subtitle}
          </p>
        </div>

        {selectedWilaya && (
          <button
            type="button"
            onClick={() => onSelectWilaya(null)}
            className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-2 text-xs font-bold bg-[#1C2539] text-white rounded-lg hover:bg-[#111622] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>
              {t.mapSection.selectedWilayaBadge}: {formatWilayaName(selectedWilaya, lang)}
            </span>
            <X className="w-3.5 h-3.5 text-[#FF6B6B]" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* 2-Column Split: Interactive Algeria Map + Wilaya Horizontal Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive Algeria Map Card */}
        <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col">
          {/* Map Top Control Strip */}
          <div className="px-5 py-3.5 border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 bg-white">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
              {legendStatuses.map((status) => {
                const visual = getStatusVisual(status);
                return (
                  <span
                    key={status}
                    className="inline-flex items-center gap-1.5 text-slate-700 font-medium whitespace-nowrap"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: visual.hex }}
                      aria-hidden="true"
                    />
                    <span>{t.statuses[status] ?? status}</span>
                  </span>
                );
              })}
            </div>

            {/* Map Scope Segmented Control */}
            <div
              className="inline-flex items-center p-0.5 bg-[#F6F7F9] border border-[#E5E7EB] rounded-lg shrink-0"
              role="group"
              aria-label="Map viewport zoom"
            >
              <button
                type="button"
                onClick={() => setMapScope('full')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mapScope === 'full'
                    ? 'bg-[#1C2539] text-white'
                    : 'text-slate-600 hover:text-[#1C2539]'
                }`}
              >
                {t.actions.fullCountry}
              </button>
              <button
                type="button"
                onClick={() => setMapScope('northern')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  mapScope === 'northern'
                    ? 'bg-[#1C2539] text-white'
                    : 'text-slate-600 hover:text-[#1C2539]'
                }`}
              >
                {t.actions.northernBelt}
              </button>
            </div>
          </div>

          {/* Interactive SVG Map Canvas */}
          <div className="relative flex-1 bg-[#F3F6FA] bk-map-grid min-h-[360px] sm:min-h-[430px] flex items-center justify-center overflow-hidden">
            <svg
              viewBox={`0 0 ${projConfig.width} ${projConfig.height}`}
              className="w-full h-full max-h-[460px] select-none"
              role="img"
              aria-label={t.mapSection.title}
            >
              <defs>
                <clipPath id="algeria-land-clip">
                  <path d={countryPath} />
                </clipPath>
                <linearGradient id="algeria-land-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F8FAFC" />
                </linearGradient>
                <filter id="marker-shadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#1C2539" floodOpacity="0.22" />
                </filter>
              </defs>

              {/* Latitude / Longitude Engineering Graticule */}
              {(mapScope === 'full' ? [20, 25, 30, 35] : [34, 35, 36, 37]).map((lat) => {
                const p1 = projectPoint(projConfig.minLon, lat, projConfig);
                const p2 = projectPoint(projConfig.maxLon, lat, projConfig);
                return (
                  <g key={`lat-${lat}`}>
                    <line
                      x1={0}
                      y1={p1.y}
                      x2={projConfig.width}
                      y2={p2.y}
                      stroke="#CBD5E1"
                      strokeOpacity="0.45"
                      strokeDasharray="3 5"
                      strokeWidth="1"
                    />
                    <text
                      x={10}
                      y={p1.y - 4}
                      fill="#94A3B8"
                      fontSize="9"
                      fontWeight="600"
                    >
                      {lat}°N
                    </text>
                  </g>
                );
              })}

              {/* Mediterranean Sea Label */}
              <text
                x={seaLabelPos.x}
                y={Math.max(20, seaLabelPos.y)}
                textAnchor="middle"
                fill="#64748B"
                fontSize="11"
                fontWeight="600"
                letterSpacing="0.16em"
                opacity="0.72"
              >
                {t.mapSection.mediterraneanSea.toUpperCase()}
              </text>

              {/* Algeria National Territory Silhouette */}
              <path
                d={countryPath}
                fill="url(#algeria-land-fill)"
                stroke="#94A3B8"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />

              {/* Subtle Physiographic Mountain Chains Clipped Inside Territory */}
              <g clipPath="url(#algeria-land-clip)">
                <path
                  d={tellAtlasPath}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <path
                  d={saharanAtlasPath}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />

                {mapScope === 'full' && (
                  <text
                    x={saharaLabelPos.x}
                    y={saharaLabelPos.y}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="0.2em"
                    opacity="0.55"
                  >
                    {t.mapSection.saharaLabel.toUpperCase()}
                  </text>
                )}

                {/* Subtle Reference Cities */}
                {referenceCities.map((city) => {
                  const pt = projectPoint(city.lon, city.lat, projConfig);
                  const hasIncidentHere = wilayaStats.some(
                    (w) => formatWilayaName(w.wilaya, lang) === city.name
                  );
                  if (hasIncidentHere) return null;
                  return (
                    <g key={city.name} opacity="0.55">
                      <circle cx={pt.x} cy={pt.y} r="2.2" fill="#94A3B8" />
                      <text
                        x={pt.x + 6}
                        y={pt.y + 3}
                        fill="#64748B"
                        fontSize="9.5"
                        fontWeight="500"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Incident Wilaya Markers */}
              {wilayaStats
                .filter((item): item is WilayaAggregate & { lon: number; lat: number } =>
                  item.lon !== null && item.lat !== null
                )
                .map((item) => {
                const pt = projectPoint(item.lon, item.lat, projConfig);
                const visual = getStatusVisual(item.highestStatus);
                const isSelected = selectedWilaya === item.wilaya;
                const isHovered = hoveredWilaya === item.wilaya;
                const isDimmed = Boolean(selectedWilaya && !isSelected);
                const radius =
                  mapScope === 'northern'
                    ? Math.min(18, 10 + item.count * 2.2)
                    : Math.min(14, 7.5 + item.count * 1.8);

                const meta = findWilayaMeta(item.wilaya);
                const labelDx = mapScope === 'northern' ? (meta?.labelDx ?? 0) : 0;
                const labelDy = mapScope === 'northern' ? (meta?.labelDy ?? -18) : -15;
                const showLabel =
                  mapScope === 'northern' || isSelected || isHovered;

                return (
                  <g
                    key={item.wilaya}
                    transform={`translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`}
                    className="cursor-pointer transition-opacity duration-150"
                    style={{ opacity: isDimmed ? 0.35 : 1 }}
                    onClick={() => handleToggleWilaya(item.wilaya)}
                    onMouseEnter={() => setHoveredWilaya(item.wilaya)}
                    onMouseLeave={() => setHoveredWilaya(null)}
                    role="button"
                    tabIndex={0}
                    aria-label={`${formatWilayaName(item.wilaya, lang)}: ${item.count}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleToggleWilaya(item.wilaya);
                      }
                    }}
                  >
                    {/* Outer halo for Active or Selected markers */}
                    {(item.highestStatus === 'Active' || isSelected) && (
                      <circle
                        r={radius + 6}
                        fill={visual.hex}
                        fillOpacity={isSelected ? 0.28 : 0.16}
                        stroke={isSelected ? '#1C2539' : visual.hex}
                        strokeWidth={isSelected ? 1.8 : 1}
                        strokeOpacity={isSelected ? 0.85 : 0.45}
                      />
                    )}

                    {/* Primary Marker Disc */}
                    <circle
                      r={isHovered || isSelected ? radius + 1.5 : radius}
                      fill={visual.hex}
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                      filter="url(#marker-shadow)"
                    />

                    {/* Count Inside Marker */}
                    <text
                      textAnchor="middle"
                      dy="0.35em"
                      fill="#FFFFFF"
                      fontSize={mapScope === 'northern' ? '10.5' : '9.5'}
                      fontWeight="800"
                    >
                      {item.count}
                    </text>

                    {/* Wilaya Label */}
                    {showLabel && (
                      <g transform={`translate(${labelDx}, ${labelDy})`}>
                        <rect
                          x="-44"
                          y="-11"
                          width="88"
                          height="18"
                          rx="4"
                          fill="#1C2539"
                          fillOpacity={isSelected || isHovered ? 0.96 : 0.84}
                        />
                        <text
                          textAnchor="middle"
                          dy="1.5"
                          fill="#FFFFFF"
                          fontSize="9.5"
                          fontWeight="700"
                        >
                          {formatWilayaName(item.wilaya, lang)}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bottom Interactive Inspection Bar */}
          <div className="px-5 py-3 bg-[#1C2539] text-white flex flex-wrap items-center justify-between gap-3 text-xs">
            {inspectedWilaya ? (
              <>
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="w-4 h-4 text-[#DF0A0A] shrink-0" aria-hidden="true" />
                  <span className="font-bold text-white truncate">
                    {inspectedWilaya.code ? `${inspectedWilaya.code} · ` : ''}
                    {formatWilayaName(inspectedWilaya.wilaya, lang)}
                  </span>
                  <span className="text-white/30" aria-hidden="true">
                    |
                  </span>
                  <span className="text-slate-300 tabular-nums whitespace-nowrap">
                    {t.mapSection.incidentsCount}:{' '}
                    <strong className="text-white">{inspectedWilaya.count}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-400">{t.mapSection.highestStatus}:</span>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      getStatusVisual(inspectedWilaya.highestStatus).badgeClass
                    }`}
                  >
                    {t.statuses[inspectedWilaya.highestStatus] ?? inspectedWilaya.highestStatus}
                  </span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" aria-hidden="true" />
                <span>{t.mapSection.hoverPrompt}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Wilaya Breakdown Horizontal Bar Chart */}
        <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#1C2539]">
                  {t.mapSection.wilayaChartTitle}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedWilaya
                    ? t.mapSection.clickToFilterHint
                    : t.mapSection.wilayaChartSubtitle}
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500 tabular-nums whitespace-nowrap">
                {wilayaStats.length} wilayas
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {wilayaStats.map((row) => {
                const visual = getStatusVisual(row.highestStatus);
                const pct = Math.max(12, Math.round((row.count / maxCount) * 100));
                const isSelected = selectedWilaya === row.wilaya;
                const code = getWilayaCode(row.wilaya);

                return (
                  <button
                    key={row.wilaya}
                    type="button"
                    onClick={() => handleToggleWilaya(row.wilaya)}
                    onMouseEnter={() => setHoveredWilaya(row.wilaya)}
                    onMouseLeave={() => setHoveredWilaya(null)}
                    aria-pressed={isSelected}
                    className={`w-full text-start p-2.5 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C2539] text-white border-[#1C2539]'
                        : 'bg-[#F6F7F9]/70 hover:bg-[#F6F7F9] text-[#1C2539] border-transparent hover:border-[#D1D5DB]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <div className="flex items-center gap-2 min-w-0">
                        {code && (
                          <span
                            className={`text-[10px] font-bold tabular-nums px-1.5 py-0.5 rounded ${
                              isSelected
                                ? 'bg-white/15 text-white'
                                : 'bg-white text-slate-500 border border-[#E5E7EB]'
                            }`}
                          >
                            {code}
                          </span>
                        )}
                        <span className="font-bold truncate">
                          {formatWilayaName(row.wilaya, lang)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[11px] font-medium ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {t.statuses[row.highestStatus] ?? row.highestStatus}
                        </span>
                        <span
                          className={`font-display font-extrabold text-sm tabular-nums ${
                            isSelected ? 'text-white' : 'text-[#1C2539]'
                          }`}
                        >
                          {row.count}
                        </span>
                      </div>
                    </div>

                    {/* Horizontal Bar Track */}
                    <div
                      className={`w-full h-2 rounded-sm overflow-hidden ${
                        isSelected ? 'bg-white/15' : 'bg-slate-200/80'
                      }`}
                    >
                      <div
                        className="h-full rounded-sm transition-all duration-200"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: isSelected ? '#DF0A0A' : visual.hex,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedWilaya && (
            <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
              <span className="text-xs text-slate-500">
                {t.mapSection.selectedWilayaBadge}:{' '}
                <strong className="text-[#1C2539]">
                  {formatWilayaName(selectedWilaya, lang)}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => onSelectWilaya(null)}
                className="text-xs font-bold text-[#DF0A0A] hover:text-[#B30808] cursor-pointer whitespace-nowrap"
              >
                {t.actions.clearWilaya}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
