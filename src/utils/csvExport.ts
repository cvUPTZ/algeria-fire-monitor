import type { FireIncident } from '../types/fire';

/**
 * Validates external URLs to allow only safe http(s) links.
 */
export function safeExternalUrl(rawUrl: string): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Escapes a single CSV field according to RFC-4180 and mitigates CSV formula injection.
 */
function escapeCsvField(value: string): string {
  const str = String(value ?? '');
  const formulaSafe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(formulaSafe)) {
    return `"${formulaSafe.replace(/"/g, '""')}"`;
  }
  return formulaSafe;
}

/**
 * Exports the currently filtered fire incidents to `algeria_fire_news.csv` with UTF-8 BOM
 * so Arabic and accented French characters open cleanly in Microsoft Excel and LibreOffice.
 */
export function exportIncidentsToCsv(incidents: FireIncident[]): void {
  const headers = [
    'item_id',
    'published_utc',
    'lang',
    'source_name',
    'wilaya',
    'fire_type',
    'status_hint',
    'title',
    'url',
  ];

  const rows = incidents.map((item) =>
    [
      item.item_id,
      item.published_utc,
      item.lang,
      item.source_name,
      item.wilaya,
      item.fire_type,
      item.status_hint,
      item.title,
      item.url,
    ]
      .map(escapeCsvField)
      .join(',')
  );

  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const objectUrl = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = 'algeria_fire_news.csv';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
