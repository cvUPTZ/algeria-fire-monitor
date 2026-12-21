export type Language = 'en' | 'fr' | 'ar';

export type FireType =
  | 'Wildfire / Vegetation'
  | 'Agricultural / Palm'
  | 'Urban / Residential'
  | 'Industrial / Warehouse'
  | 'Vehicle / Transport'
  | 'Gas Explosion / Fire'
  | 'General / Unspecified Fire';

export type StatusHint =
  | 'Active'
  | 'Under Surveillance'
  | 'Extinguished / Contained'
  | 'Reported';

export interface FireIncident {
  item_id: string;
  published_utc: string;
  lang: 'ar' | 'fr';
  source_name: string;
  wilaya: string;
  fire_type: FireType | string;
  status_hint: StatusHint | string;
  title: string;
  url: string;
}

export interface FiresFeedPayload {
  updated_utc: string;
  feeds_checked: number;
  incidents: FireIncident[];
}

export const ALL_FIRE_TYPES: FireType[] = [
  'Wildfire / Vegetation',
  'Agricultural / Palm',
  'Urban / Residential',
  'Industrial / Warehouse',
  'Vehicle / Transport',
  'Gas Explosion / Fire',
  'General / Unspecified Fire',
];

export const ALL_STATUS_HINTS: StatusHint[] = [
  'Active',
  'Under Surveillance',
  'Extinguished / Contained',
  'Reported',
];

export const STATUS_PRIORITY: Record<string, number> = {
  Active: 4,
  'Under Surveillance': 3,
  Reported: 2,
  'Extinguished / Contained': 1,
};

export interface FilterState {
  search: string;
  wilaya: string | null;
  fireType: string;
  status: string;
  source: string;
}
