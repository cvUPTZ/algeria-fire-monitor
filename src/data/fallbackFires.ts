import type { FiresFeedPayload } from '../types/fire';

export const FALLBACK_FIRES_DATA: FiresFeedPayload = {
  updated_utc: '2026-12-21 07:00 UTC',
  feeds_checked: 5,
  incidents: [
    {
      item_id: 'dz-20261221-01',
      published_utc: '2026-12-21 06:35 UTC',
      lang: 'fr',
      source_name: 'APS — Algérie Presse Service',
      wilaya: 'Tizi Ouzou',
      fire_type: 'Wildfire / Vegetation',
      status_hint: 'Active',
      title:
        'Feu de broussailles et de maquis à Larbaâ Nath Irathen : mobilisation de la colonne mobile de la Protection Civile',
      url: 'https://www.aps.dz/regions',
    },
    {
      item_id: 'dz-20261221-02',
      published_utc: '2026-12-21 05:50 UTC',
      lang: 'ar',
      source_name: 'Ennahar Online',
      wilaya: 'Béjaïa',
      fire_type: 'Wildfire / Vegetation',
      status_hint: 'Under Surveillance',
      title:
        'بجاية: إخماد بؤر حريق غابة بأدكار وإبقاء وحدات الحماية المدنية في حالة حراسة وقائية',
      url: 'https://www.ennaharonline.com/',
    },
    {
      item_id: 'dz-20261221-03',
      published_utc: '2026-12-21 04:40 UTC',
      lang: 'ar',
      source_name: 'Echorouk Online',
      wilaya: 'Algiers',
      fire_type: 'Gas Explosion / Fire',
      status_hint: 'Extinguished / Contained',
      title:
        'الجزائر العاصمة: السيطرة على حريق أعقب انفجار غاز المدينة بشقة سكنية في بلدية القبة دون خسائر بشرية',
      url: 'https://www.echoroukonline.com/',
    },
    {
      item_id: 'dz-20261221-04',
      published_utc: '2026-12-21 03:20 UTC',
      lang: 'fr',
      source_name: 'El Watan',
      wilaya: 'Oran',
      fire_type: 'Industrial / Warehouse',
      status_hint: 'Active',
      title:
        "Zone industrielle d'Es-Sénia (Oran) : intervention d'envergure contre un incendie dans un entrepôt de stockage de matériaux",
      url: 'https://elwatan-dz.com/',
    },
    {
      item_id: 'dz-20261221-05',
      published_utc: '2026-12-21 02:15 UTC',
      lang: 'fr',
      source_name: 'TSA Algérie',
      wilaya: 'Skikda',
      fire_type: 'Industrial / Warehouse',
      status_hint: 'Under Surveillance',
      title:
        'Skikda : début d’incendie maîtrisé dans un dépôt logistique portuaire, dispositif de refroidissement maintenu par la DGPC',
      url: 'https://www.tsa-algerie.com/',
    },
    {
      item_id: 'dz-20261221-06',
      published_utc: '2026-12-20 23:45 UTC',
      lang: 'ar',
      source_name: 'El Khabar',
      wilaya: 'Jijel',
      fire_type: 'Agricultural / Palm',
      status_hint: 'Extinguished / Contained',
      title:
        'جيجل: الحماية المدنية تنقذ 12 هكتاراً من أشجار الزيتون بعد نشوب حريق بمستثمرة فلاحية بالطاهير',
      url: 'https://www.elkhabar.com/',
    },
    {
      item_id: 'dz-20261221-07',
      published_utc: '2026-12-20 21:30 UTC',
      lang: 'ar',
      source_name: 'Ennahar Online',
      wilaya: 'Blida',
      fire_type: 'Urban / Residential',
      status_hint: 'Extinguished / Contained',
      title:
        'البليدة: إجلاء 14 شخصاً وإخماد حريق اندلع داخل مرآب عمارة سكنية ببلدية بوعرفة',
      url: 'https://www.ennaharonline.com/',
    },
    {
      item_id: 'dz-20261221-08',
      published_utc: '2026-12-20 19:10 UTC',
      lang: 'fr',
      source_name: 'APS — Algérie Presse Service',
      wilaya: 'Tipaza',
      fire_type: 'Vehicle / Transport',
      status_hint: 'Reported',
      title:
        'Tipaza : incendie d’un poids lourd sur la RN11 près de Cherchell, perturbation temporaire du trafic routier',
      url: 'https://www.aps.dz/regions',
    },
  ],
};
