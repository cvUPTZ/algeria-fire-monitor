import type { Language } from '../types/fire';

export interface WilayaMeta {
  code: string;
  en: string;
  fr: string;
  ar: string;
  lon: number;
  lat: number;
  aliases?: string[];
  /** Label anchor offset hints for northern dense corridor */
  labelDx?: number;
  labelDy?: number;
}

/**
 * Accurate national border polygon of Algeria in [longitude, latitude] degrees.
 * Traces Mediterranean coast eastwards -> Tunisia -> Libya -> Niger -> Mali -> Mauritania -> Western Sahara -> Morocco.
 */
export const ALGERIA_BORDER_LONLAT: [number, number][] = [
  [-2.21, 35.09],
  [-1.85, 35.1],
  [-1.3, 35.3],
  [-0.95, 35.62],
  [-0.64, 35.72],
  [-0.25, 35.86],
  [0.08, 35.94],
  [0.65, 36.28],
  [1.31, 36.52],
  [2.19, 36.61],
  [2.45, 36.59],
  [3.05, 36.77],
  [3.48, 36.78],
  [3.92, 36.91],
  [4.42, 36.89],
  [5.08, 36.76],
  [5.76, 36.82],
  [6.48, 37.08],
  [6.91, 36.89],
  [7.28, 37.07],
  [7.76, 36.91],
  [8.44, 36.9],
  [8.63, 36.94],
  [8.42, 36.45],
  [8.32, 35.8],
  [8.2, 35.15],
  [7.9, 34.45],
  [8.15, 33.9],
  [9.05, 33.15],
  [9.53, 32.1],
  [9.52, 30.23],
  [9.85, 29.1],
  [9.45, 27.95],
  [9.85, 26.5],
  [9.95, 25.0],
  [10.85, 24.45],
  [11.98, 23.51],
  [10.5, 22.4],
  [8.8, 21.4],
  [6.85, 20.3],
  [5.8, 19.45],
  [4.27, 19.14],
  [2.5, 20.15],
  [0.95, 21.3],
  [-1.5, 22.85],
  [-3.3, 24.0],
  [-4.83, 25.0],
  [-6.8, 26.15],
  [-8.67, 27.29],
  [-8.67, 27.67],
  [-7.55, 28.65],
  [-6.05, 29.45],
  [-4.9, 29.85],
  [-3.7, 30.5],
  [-3.05, 31.3],
  [-2.35, 31.95],
  [-1.25, 32.35],
  [-1.65, 33.4],
  [-1.75, 34.45],
  [-2.21, 35.09],
];

/** Subtle internal physiographic reference lines (Tell Atlas & Saharan Atlas) */
export const TELL_ATLAS_LINE: [number, number][] = [
  [-1.5, 34.9],
  [0.5, 35.6],
  [2.8, 36.3],
  [5.2, 36.3],
  [7.8, 36.4],
];

export const SAHARAN_ATLAS_LINE: [number, number][] = [
  [-1.2, 32.7],
  [1.5, 33.7],
  [4.2, 34.7],
  [6.8, 35.3],
  [8.1, 35.4],
];

/** All 58 Algerian wilayas with geographic centroids and trilingual names */
export const ALGERIA_WILAYAS: WilayaMeta[] = [
  { code: '01', en: 'Adrar', fr: 'Adrar', ar: 'أدرار', lon: -0.28, lat: 27.87 },
  { code: '02', en: 'Chlef', fr: 'Chlef', ar: 'الشلف', lon: 1.33, lat: 36.17 },
  { code: '03', en: 'Laghouat', fr: 'Laghouat', ar: 'الأغواط', lon: 2.86, lat: 33.8 },
  { code: '04', en: 'Oum El Bouaghi', fr: 'Oum El Bouaghi', ar: 'أم البواقي', lon: 7.11, lat: 35.87 },
  { code: '05', en: 'Batna', fr: 'Batna', ar: 'باتنة', lon: 6.17, lat: 35.56 },
  { code: '06', en: 'Béjaïa', fr: 'Béjaïa', ar: 'بجاية', lon: 5.06, lat: 36.75, aliases: ['Bejaia'], labelDx: 0, labelDy: -16 },
  { code: '07', en: 'Biskra', fr: 'Biskra', ar: 'بسكرة', lon: 5.73, lat: 34.85 },
  { code: '08', en: 'Béchar', fr: 'Béchar', ar: 'بشار', lon: -2.22, lat: 31.62, aliases: ['Bechar'] },
  { code: '09', en: 'Blida', fr: 'Blida', ar: 'البليدة', lon: 2.83, lat: 36.47, labelDx: 0, labelDy: 20 },
  { code: '10', en: 'Bouira', fr: 'Bouira', ar: 'البويرة', lon: 3.9, lat: 36.37 },
  { code: '11', en: 'Tamanrasset', fr: 'Tamanrasset', ar: 'تمنراست', lon: 5.52, lat: 22.79 },
  { code: '12', en: 'Tébessa', fr: 'Tébessa', ar: 'تبسة', lon: 8.12, lat: 35.4, aliases: ['Tebessa'] },
  { code: '13', en: 'Tlemcen', fr: 'Tlemcen', ar: 'تلمسان', lon: -1.32, lat: 34.88 },
  { code: '14', en: 'Tiaret', fr: 'Tiaret', ar: 'تيارت', lon: 1.32, lat: 35.37 },
  { code: '15', en: 'Tizi Ouzou', fr: 'Tizi Ouzou', ar: 'تيزي وزو', lon: 4.05, lat: 36.71, aliases: ['Tizi-Ouzou'], labelDx: 0, labelDy: -16 },
  { code: '16', en: 'Algiers', fr: 'Alger', ar: 'الجزائر', lon: 3.06, lat: 36.75, aliases: ['Alger', 'Algiers', 'الجزائر العاصمة'], labelDx: 0, labelDy: -18 },
  { code: '17', en: 'Djelfa', fr: 'Djelfa', ar: 'الجلفة', lon: 3.25, lat: 34.67 },
  { code: '18', en: 'Jijel', fr: 'Jijel', ar: 'جيجل', lon: 5.77, lat: 36.82, labelDx: 0, labelDy: -16 },
  { code: '19', en: 'Sétif', fr: 'Sétif', ar: 'سطيف', lon: 5.41, lat: 36.19, aliases: ['Setif'] },
  { code: '20', en: 'Saïda', fr: 'Saïda', ar: 'سعيدة', lon: 0.15, lat: 34.83, aliases: ['Saida'] },
  { code: '21', en: 'Skikda', fr: 'Skikda', ar: 'سكيكدة', lon: 6.91, lat: 36.87, labelDx: 14, labelDy: -14 },
  { code: '22', en: 'Sidi Bel Abbès', fr: 'Sidi Bel Abbès', ar: 'سيدي بلعباس', lon: -0.63, lat: 35.19, aliases: ['Sidi Bel Abbes'] },
  { code: '23', en: 'Annaba', fr: 'Annaba', ar: 'عنابة', lon: 7.76, lat: 36.9 },
  { code: '24', en: 'Guelma', fr: 'Guelma', ar: 'قالمة', lon: 7.43, lat: 36.46 },
  { code: '25', en: 'Constantine', fr: 'Constantine', ar: 'قسنطينة', lon: 6.61, lat: 36.37 },
  { code: '26', en: 'Médéa', fr: 'Médéa', ar: 'المدية', lon: 2.75, lat: 36.27, aliases: ['Medea'] },
  { code: '27', en: 'Mostaganem', fr: 'Mostaganem', ar: 'مستغانم', lon: 0.09, lat: 35.93 },
  { code: '28', en: "M'Sila", fr: "M'Sila", ar: 'المسيلة', lon: 4.54, lat: 35.7, aliases: ['Msila'] },
  { code: '29', en: 'Mascara', fr: 'Mascara', ar: 'معسكر', lon: 0.14, lat: 35.4 },
  { code: '30', en: 'Ouargla', fr: 'Ouargla', ar: 'ورقلة', lon: 5.32, lat: 31.95 },
  { code: '31', en: 'Oran', fr: 'Oran', ar: 'وهران', lon: -0.63, lat: 35.7, labelDx: 0, labelDy: -16 },
  { code: '32', en: 'El Bayadh', fr: 'El Bayadh', ar: 'البيض', lon: 1.02, lat: 33.68 },
  { code: '33', en: 'Illizi', fr: 'Illizi', ar: 'إليزي', lon: 8.47, lat: 26.51 },
  { code: '34', en: 'Bordj Bou Arréridj', fr: 'Bordj Bou Arréridj', ar: 'برج بوعريريج', lon: 4.76, lat: 36.07, aliases: ['Bordj Bou Arreridj', 'BBA'] },
  { code: '35', en: 'Boumerdès', fr: 'Boumerdès', ar: 'بومرداس', lon: 3.48, lat: 36.76, aliases: ['Boumerdes'] },
  { code: '36', en: 'El Tarf', fr: 'El Tarf', ar: 'الطارف', lon: 8.31, lat: 36.77 },
  { code: '37', en: 'Tindouf', fr: 'Tindouf', ar: 'تندوف', lon: -8.15, lat: 27.67 },
  { code: '38', en: 'Tissemsilt', fr: 'Tissemsilt', ar: 'تيسمسيلت', lon: 1.81, lat: 35.61 },
  { code: '39', en: 'El Oued', fr: 'El Oued', ar: 'الوادي', lon: 6.86, lat: 33.37 },
  { code: '40', en: 'Khenchela', fr: 'Khenchela', ar: 'خنشلة', lon: 7.14, lat: 35.43 },
  { code: '41', en: 'Souk Ahras', fr: 'Souk Ahras', ar: 'سوق أهراس', lon: 7.95, lat: 36.29 },
  { code: '42', en: 'Tipaza', fr: 'Tipaza', ar: 'تيبازة', lon: 2.45, lat: 36.59, aliases: ['Tipasa'], labelDx: -14, labelDy: -14 },
  { code: '43', en: 'Mila', fr: 'Mila', ar: 'ميلة', lon: 6.26, lat: 36.45 },
  { code: '44', en: 'Aïn Defla', fr: 'Aïn Defla', ar: 'عين الدفلى', lon: 1.97, lat: 36.26, aliases: ['Ain Defla'] },
  { code: '45', en: 'Naâma', fr: 'Naâma', ar: 'النعامة', lon: -0.32, lat: 33.27, aliases: ['Naama'] },
  { code: '46', en: 'Aïn Témouchent', fr: 'Aïn Témouchent', ar: 'عين تموشنت', lon: -1.14, lat: 35.3, aliases: ['Ain Temouchent'] },
  { code: '47', en: 'Ghardaïa', fr: 'Ghardaïa', ar: 'غرداية', lon: 3.67, lat: 32.49, aliases: ['Ghardaia'] },
  { code: '48', en: 'Relizane', fr: 'Relizane', ar: 'غليزان', lon: 0.56, lat: 35.74 },
  { code: '49', en: 'Timimoun', fr: 'Timimoun', ar: 'تيميمون', lon: 0.23, lat: 29.26 },
  { code: '50', en: 'Bordj Badji Mokhtar', fr: 'Bordj Badji Mokhtar', ar: 'برج باجي مختار', lon: 0.95, lat: 21.33 },
  { code: '51', en: 'Ouled Djellal', fr: 'Ouled Djellal', ar: 'أولاد جلال', lon: 5.06, lat: 34.43 },
  { code: '52', en: 'Béni Abbès', fr: 'Béni Abbès', ar: 'بني عباس', lon: -2.17, lat: 30.13, aliases: ['Beni Abbes'] },
  { code: '53', en: 'In Salah', fr: 'In Salah', ar: 'عين صالح', lon: 2.46, lat: 27.2 },
  { code: '54', en: 'In Guezzam', fr: 'In Guezzam', ar: 'عين قزام', lon: 5.77, lat: 19.57 },
  { code: '55', en: 'Touggourt', fr: 'Touggourt', ar: 'تقرت', lon: 6.06, lat: 33.11 },
  { code: '56', en: 'Djanet', fr: 'Djanet', ar: 'جانت', lon: 9.48, lat: 24.55 },
  { code: '57', en: "El M'Ghair", fr: "El M'Ghair", ar: 'المغير', lon: 5.92, lat: 33.95, aliases: ['El Mghair'] },
  { code: '58', en: 'El Meniaa', fr: 'El Meniaa', ar: 'المنيعة', lon: 2.88, lat: 30.58, aliases: ['El Menia'] },
];

function normalizeKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’-]/g, ' ')
    .replace(/\s+/g, ' ');
}

const WILAYA_LOOKUP = new Map<string, WilayaMeta>();
for (const w of ALGERIA_WILAYAS) {
  WILAYA_LOOKUP.set(normalizeKey(w.en), w);
  WILAYA_LOOKUP.set(normalizeKey(w.fr), w);
  WILAYA_LOOKUP.set(w.ar.trim(), w);
  WILAYA_LOOKUP.set(w.code, w);
  if (w.aliases) {
    for (const alias of w.aliases) {
      WILAYA_LOOKUP.set(normalizeKey(alias), w);
      WILAYA_LOOKUP.set(alias.trim(), w);
    }
  }
}

export function findWilayaMeta(name: string): WilayaMeta | undefined {
  if (!name) return undefined;
  return WILAYA_LOOKUP.get(name.trim()) || WILAYA_LOOKUP.get(normalizeKey(name));
}

export function splitWilayas(rawName: string): string[] {
  if (!rawName || !rawName.trim()) return ['National / Unspecified'];
  const parts = rawName
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : ['National / Unspecified'];
}

export function formatWilayaName(rawName: string, lang: Language): string {
  const parts = splitWilayas(rawName);
  return parts
    .map((part) => {
      if (part === 'National / Unspecified') {
        if (lang === 'ar') return 'وطني / غير محدد';
        if (lang === 'fr') return 'National / Non précisé';
        return 'National / Unspecified';
      }
      const meta = findWilayaMeta(part);
      return meta ? meta[lang] : part;
    })
    .join(lang === 'ar' ? '، ' : ', ');
}

export function getWilayaCode(rawName: string): string | null {
  const parts = splitWilayas(rawName);
  if (parts.length !== 1) return null;
  return findWilayaMeta(parts[0])?.code ?? null;
}

/**
 * Projects [lon, lat] onto an SVG coordinate system calibrated for Algeria.
 * Uses cos(29°) aspect correction so north-south and east-west proportions match true geography.
 */
export interface MapProjectionConfig {
  minLon: number;
  maxLon: number;
  minLat: number;
  maxLat: number;
  width: number;
  height: number;
  padding: number;
}

export const FULL_ALGERIA_VIEW: MapProjectionConfig = {
  minLon: -9.2,
  maxLon: 12.6,
  minLat: 18.6,
  maxLat: 37.6,
  width: 680,
  height: 540,
  padding: 24,
};

export const NORTHERN_BELT_VIEW: MapProjectionConfig = {
  minLon: -2.4,
  maxLon: 8.9,
  minLat: 33.7,
  maxLat: 37.45,
  width: 680,
  height: 540,
  padding: 28,
};

export function projectPoint(
  lon: number,
  lat: number,
  cfg: MapProjectionConfig
): { x: number; y: number } {
  const midLatRad = (((cfg.minLat + cfg.maxLat) / 2) * Math.PI) / 180;
  const cosLat = Math.cos(midLatRad);

  const geoWidth = (cfg.maxLon - cfg.minLon) * cosLat;
  const geoHeight = cfg.maxLat - cfg.minLat;

  const usableW = cfg.width - cfg.padding * 2;
  const usableH = cfg.height - cfg.padding * 2;

  const scale = Math.min(usableW / geoWidth, usableH / geoHeight);
  const renderedW = geoWidth * scale;
  const renderedH = geoHeight * scale;

  const offsetX = (cfg.width - renderedW) / 2;
  const offsetY = (cfg.height - renderedH) / 2;

  const x = offsetX + (lon - cfg.minLon) * cosLat * scale;
  const y = offsetY + (cfg.maxLat - lat) * scale;

  return { x, y };
}

export function buildPathFromLonLat(
  points: [number, number][],
  cfg: MapProjectionConfig,
  closePath = false
): string {
  if (points.length === 0) return '';
  const cmds = points.map(([lon, lat], idx) => {
    const { x, y } = projectPoint(lon, lat, cfg);
    return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return closePath ? `${cmds.join(' ')} Z` : cmds.join(' ');
}
