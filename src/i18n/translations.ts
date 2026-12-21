import type { Language } from '../types/fire';

export interface Translations {
  brandSubtitle: string;
  liveFeed: string;
  updatedLabel: string;
  feedsChecked: string;
  nav: {
    overview: string;
    map: string;
    feed: string;
    analytics: string;
  };
  actions: {
    exportCsv: string;
    refresh: string;
    refreshing: string;
    resetFilters: string;
    clearWilaya: string;
    readArticle: string;
    cardView: string;
    tableView: string;
    northernBelt: string;
    fullCountry: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fallbackNotice: string;
    kpiTotal: string;
    kpiTotalSub: string;
    kpiActiveWatch: string;
    kpiActiveWatchSub: string;
    kpiContained: string;
    kpiContainedSub: string;
    kpiTopWilaya: string;
    kpiTopWilayaSub: string;
    noReports: string;
    reportsUnit: string;
    filteredOf: string;
  };
  mapSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    wilayaChartTitle: string;
    wilayaChartSubtitle: string;
    clickToFilterHint: string;
    selectedWilayaBadge: string;
    mediterraneanSea: string;
    saharaLabel: string;
    hoverPrompt: string;
    incidentsCount: string;
    highestStatus: string;
  };
  filters: {
    eyebrow: string;
    title: string;
    searchPlaceholder: string;
    allFireTypes: string;
    allStatuses: string;
    allSources: string;
    statusLabel: string;
    sourceLabel: string;
    showingCount: string;
    activeFilterWilaya: string;
  };
  feed: {
    emptyTitle: string;
    emptyBody: string;
    colStatus: string;
    colType: string;
    colWilaya: string;
    colHeadline: string;
    colSource: string;
    colPublished: string;
    colLink: string;
    originalSource: string;
  };
  analytics: {
    eyebrow: string;
    title: string;
    subtitle: string;
    byTypeTitle: string;
    byTypeSub: string;
    byStatusTitle: string;
    byStatusSub: string;
    bySourceTitle: string;
    bySourceSub: string;
    languageSplit: string;
    arabicPress: string;
    frenchPress: string;
    shareOfTotal: string;
  };
  footer: {
    brandLine: string;
    automationNote: string;
    visitSite: string;
    quickLinks: string;
    emergencyTitle: string;
    dgpcLine: string;
    dgpcGreenLine: string;
    rights: string;
  };
  fireTypes: Record<string, string>;
  fireTypeEyebrows: Record<string, string>;
  statuses: Record<string, string>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandSubtitle: 'Algeria Fire Monitor',
    liveFeed: 'Live Feed',
    updatedLabel: 'Updated',
    feedsChecked: 'Feeds checked',
    nav: {
      overview: 'Overview',
      map: 'Algeria Map',
      feed: 'Incident Feed',
      analytics: 'Analytics',
    },
    actions: {
      exportCsv: 'Export CSV',
      refresh: 'Refresh',
      refreshing: 'Refreshing…',
      resetFilters: 'Reset Filters',
      clearWilaya: 'Clear Wilaya',
      readArticle: 'Read bulletin',
      cardView: 'Cards',
      tableView: 'Table',
      northernBelt: 'Northern Belt',
      fullCountry: 'Full Algeria',
    },
    hero: {
      eyebrow: 'DGPC & ALGERIAN PRESS INTELLIGENCE',
      title: 'National Fire Incident Observatory',
      subtitle:
        'Consolidated tracking of wildfire, industrial, urban, and gas fire bulletins reported by Algerian Civil Protection (DGPC) and national press outlets across 58 wilayas.',
      fallbackNotice:
        'Showing built-in sample dataset (./data/fires.json unavailable in this environment).',
      kpiTotal: 'TOTAL REPORTS',
      kpiTotalSub: 'Monitored bulletins in dataset',
      kpiActiveWatch: 'ACTIVE / UNDER SURVEILLANCE',
      kpiActiveWatchSub: 'Ongoing response or watch',
      kpiContained: 'EXTINGUISHED / CONTAINED',
      kpiContainedSub: 'Controlled by Civil Protection',
      kpiTopWilaya: 'MOST AFFECTED WILAYA',
      kpiTopWilayaSub: 'Highest bulletin concentration',
      noReports: 'None',
      reportsUnit: 'reports',
      filteredOf: 'shown of',
    },
    mapSection: {
      eyebrow: 'GEOSPATIAL SITUATION',
      title: 'Algeria Incident Map & Wilaya Breakdown',
      subtitle:
        'Wilaya markers reflect the highest active severity level. Click any marker or horizontal bar to filter the incident feed below.',
      wilayaChartTitle: 'Incidents by Wilaya',
      wilayaChartSubtitle: 'Click a wilaya row to filter incidents',
      clickToFilterHint: 'Interactive filter active — click again to show all wilayas',
      selectedWilayaBadge: 'Filtered Wilaya',
      mediterraneanSea: 'Mediterranean Sea',
      saharaLabel: 'Algerian Sahara',
      hoverPrompt: 'Hover or click a wilaya marker to inspect & filter',
      incidentsCount: 'Reports',
      highestStatus: 'Priority Status',
    },
    filters: {
      eyebrow: 'BULLETIN STREAM',
      title: 'Incident Feed',
      searchPlaceholder: 'Search Arabic or French headlines, wilaya, source…',
      allFireTypes: 'All Types',
      allStatuses: 'All Statuses',
      allSources: 'All Sources',
      statusLabel: 'Status',
      sourceLabel: 'Source',
      showingCount: 'bulletins displayed',
      activeFilterWilaya: 'Wilaya',
    },
    feed: {
      emptyTitle: 'No fire bulletins match your filters',
      emptyBody:
        'Try broadening your search terms or clearing the selected wilaya, fire type, status, or source filter.',
      colStatus: 'Status',
      colType: 'Fire Type',
      colWilaya: 'Wilaya',
      colHeadline: 'Headline',
      colSource: 'Source',
      colPublished: 'Published (UTC)',
      colLink: 'Article',
      originalSource: 'Source',
    },
    analytics: {
      eyebrow: 'OPERATIONAL ANALYTICS',
      title: 'Fire Classification & Media Coverage',
      subtitle:
        'Real-time breakdown of currently filtered incidents by hazard category, containment status, and reporting outlet.',
      byTypeTitle: 'Incidents by Fire Category',
      byTypeSub: 'Click any category bar to filter the feed',
      byStatusTitle: 'Operational Status Distribution',
      byStatusSub: 'Current containment posture across filtered reports',
      bySourceTitle: 'Source & Language Coverage',
      bySourceSub: 'Press outlets and DGPC relay feeds',
      languageSplit: 'Language Breakdown',
      arabicPress: 'Arabic Bulletins',
      frenchPress: 'French Bulletins',
      shareOfTotal: 'of displayed',
    },
    footer: {
      brandLine: 'BK FIRE | Protection Anti-Incendie — Algeria Fire Intelligence Dashboard',
      automationNote:
        'Automated 3×/day Algerian press & Civil Protection (DGPC) bulletin aggregation via GitHub Actions.',
      visitSite: 'Visit bkfire.dz',
      quickLinks: 'Navigation',
      emergencyTitle: 'Civil Protection Algeria (DGPC)',
      dgpcLine: 'Emergency Dispatch',
      dgpcGreenLine: 'Toll-Free Green Line',
      rights: 'BK FIRE — Fire Protection Engineering & Safety Intelligence, Algeria.',
    },
    fireTypes: {
      'Wildfire / Vegetation': 'Wildfire / Vegetation',
      'Agricultural / Palm': 'Agricultural / Palm',
      'Urban / Residential': 'Urban / Residential',
      'Industrial / Warehouse': 'Industrial / Warehouse',
      'Vehicle / Transport': 'Vehicle / Transport',
      'Gas Explosion / Fire': 'Gas Explosion / Fire',
      'General / Unspecified Fire': 'General / Unspecified',
    },
    fireTypeEyebrows: {
      'Wildfire / Vegetation': 'WILDFIRE & VEGETATION',
      'Agricultural / Palm': 'AGRICULTURAL FIRE',
      'Urban / Residential': 'URBAN / RESIDENTIAL',
      'Industrial / Warehouse': 'INDUSTRIAL / WAREHOUSE',
      'Vehicle / Transport': 'VEHICLE / TRANSPORT',
      'Gas Explosion / Fire': 'GAS EXPLOSION / FIRE',
      'General / Unspecified Fire': 'CIVIL PROTECTION',
    },
    statuses: {
      Active: 'Active',
      'Under Surveillance': 'Under Surveillance',
      'Extinguished / Contained': 'Extinguished / Contained',
      Reported: 'Reported',
    },
  },

  fr: {
    brandSubtitle: 'Observatoire des Incendies en Algérie',
    liveFeed: 'Flux en direct',
    updatedLabel: 'Mis à jour',
    feedsChecked: 'Sources vérifiées',
    nav: {
      overview: 'Vue d’ensemble',
      map: 'Carte d’Algérie',
      feed: 'Fil des Incidents',
      analytics: 'Analyses',
    },
    actions: {
      exportCsv: 'Exporter CSV',
      refresh: 'Actualiser',
      refreshing: 'Actualisation…',
      resetFilters: 'Réinitialiser',
      clearWilaya: 'Effacer wilaya',
      readArticle: 'Lire le bulletin',
      cardView: 'Cartes',
      tableView: 'Tableau',
      northernBelt: 'Bande Nord',
      fullCountry: 'Algérie entière',
    },
    hero: {
      eyebrow: 'VEILLE PROTECTION CIVILE (DGPC) & PRESSE ALGÉRIENNE',
      title: 'Observatoire National des Incendies',
      subtitle:
        'Suivi consolidé des feux de forêt, sinistres industriels, urbains et explosions de gaz relayés par la Protection Civile (DGPC) et la presse nationale sur les 58 wilayas.',
      fallbackNotice:
        'Affichage du jeu de données intégré (./data/fires.json indisponible dans cet environnement).',
      kpiTotal: 'TOTAL SIGNALEMENTS',
      kpiTotalSub: 'Bulletins recensés dans le flux',
      kpiActiveWatch: 'ACTIFS / SOUS SURVEILLANCE',
      kpiActiveWatchSub: 'Intervention ou veille préventive',
      kpiContained: 'MAÎTRISÉS / ÉTEINTS',
      kpiContainedSub: 'Circonscrits par la Protection Civile',
      kpiTopWilaya: 'WILAYA LA PLUS TOUCHÉE',
      kpiTopWilayaSub: 'Plus forte concentration de bulletins',
      noReports: 'Aucune',
      reportsUnit: 'bulletins',
      filteredOf: 'affichés sur',
    },
    mapSection: {
      eyebrow: 'SITUATION GÉOSPATIALE',
      title: 'Carte d’Algérie & Répartition par Wilaya',
      subtitle:
        'Les marqueurs indiquent le niveau de gravité prioritaire par wilaya. Cliquez sur un marqueur ou une barre pour filtrer le fil des incidents.',
      wilayaChartTitle: 'Incidents par Wilaya',
      wilayaChartSubtitle: 'Cliquez sur une wilaya pour filtrer les bulletins',
      clickToFilterHint: 'Filtre actif — cliquez à nouveau pour afficher toutes les wilayas',
      selectedWilayaBadge: 'Wilaya filtrée',
      mediterraneanSea: 'Mer Méditerranée',
      saharaLabel: 'Sahara Algérien',
      hoverPrompt: 'Survolez ou cliquez sur une wilaya pour inspecter et filtrer',
      incidentsCount: 'Bulletins',
      highestStatus: 'Statut prioritaire',
    },
    filters: {
      eyebrow: 'FLUX OPÉRATIONNEL',
      title: 'Fil des Incidents',
      searchPlaceholder: 'Rechercher en arabe ou français (titre, wilaya, média)…',
      allFireTypes: 'Tous les types',
      allStatuses: 'Tous les statuts',
      allSources: 'Toutes les sources',
      statusLabel: 'Statut',
      sourceLabel: 'Source',
      showingCount: 'bulletins affichés',
      activeFilterWilaya: 'Wilaya',
    },
    feed: {
      emptyTitle: 'Aucun bulletin ne correspond aux filtres',
      emptyBody:
        'Élargissez votre recherche ou réinitialisez les filtres de wilaya, type d’incendie, statut ou source.',
      colStatus: 'Statut',
      colType: 'Type de feu',
      colWilaya: 'Wilaya',
      colHeadline: 'Titre du bulletin',
      colSource: 'Source',
      colPublished: 'Publication (UTC)',
      colLink: 'Article',
      originalSource: 'Source',
    },
    analytics: {
      eyebrow: 'ANALYSE OPÉRATIONNELLE',
      title: 'Typologie des Sinistres & Couverture Média',
      subtitle:
        'Répartition en temps réel des incidents filtrés par typologie de feu, état de maîtrise et organe de presse.',
      byTypeTitle: 'Incidents par Typologie',
      byTypeSub: 'Cliquez sur une catégorie pour filtrer le fil',
      byStatusTitle: 'Répartition par Statut',
      byStatusSub: 'État opérationnel sur les bulletins affichés',
      bySourceTitle: 'Sources & Langues de Publication',
      bySourceSub: 'Médias algériens et dépêches DGPC',
      languageSplit: 'Répartition linguistique',
      arabicPress: 'Bulletins en Arabe',
      frenchPress: 'Bulletins en Français',
      shareOfTotal: 'des affichés',
    },
    footer: {
      brandLine: 'BK FIRE | Protection Anti-Incendie — Observatoire des Incendies en Algérie',
      automationNote:
        'Agrégation automatisée 3×/jour de la presse algérienne et des bulletins de la Protection Civile (DGPC).',
      visitSite: 'Visiter bkfire.dz',
      quickLinks: 'Navigation',
      emergencyTitle: 'Protection Civile Algérie (DGPC)',
      dgpcLine: 'Numéro d’urgence',
      dgpcGreenLine: 'Numéro vert gratuit',
      rights: 'BK FIRE — Ingénierie Protection Anti-Incendie & Veille Incendie, Algérie.',
    },
    fireTypes: {
      'Wildfire / Vegetation': 'Feu de forêt / Maquis',
      'Agricultural / Palm': 'Agricole / Palmeraie',
      'Urban / Residential': 'Urbain / Résidentiel',
      'Industrial / Warehouse': 'Industriel / Entrepôt',
      'Vehicle / Transport': 'Véhicule / Transport',
      'Gas Explosion / Fire': 'Explosion de gaz / Feu',
      'General / Unspecified Fire': 'Incendie général',
    },
    fireTypeEyebrows: {
      'Wildfire / Vegetation': 'FEU DE FORÊT',
      'Agricultural / Palm': 'FEU AGRICOLE',
      'Urban / Residential': 'INCENDIE URBAIN',
      'Industrial / Warehouse': 'FEU INDUSTRIEL',
      'Vehicle / Transport': 'FEU DE VÉHICULE',
      'Gas Explosion / Fire': 'EXPLOSION DE GAZ',
      'General / Unspecified Fire': 'PROTECTION CIVILE',
    },
    statuses: {
      Active: 'Actif',
      'Under Surveillance': 'Sous surveillance',
      'Extinguished / Contained': 'Éteint / Maîtrisé',
      Reported: 'Signalé',
    },
  },

  ar: {
    brandSubtitle: 'مرصد حرائق الجزائر',
    liveFeed: 'بث حي للبيانات',
    updatedLabel: 'آخر تحديث',
    feedsChecked: 'مصادر مرصودة',
    nav: {
      overview: 'نظرة عامة',
      map: 'خريطة الجزائر',
      feed: 'سجل الحرائق',
      analytics: 'التحليلات',
    },
    actions: {
      exportCsv: 'تصدير CSV',
      refresh: 'تحديث',
      refreshing: 'جاري التحديث…',
      resetFilters: 'إعادة الضبط',
      clearWilaya: 'إلغاء الولاية',
      readArticle: 'قراءة المصدر',
      cardView: 'بطاقات',
      tableView: 'جدول',
      northernBelt: 'الشريط الشمالي',
      fullCountry: 'كامل الجزائر',
    },
    hero: {
      eyebrow: 'رصد الحماية المدنية والصحافة الوطنية الجزائرية',
      title: 'المرصد الوطني لمتابعة الحرائق بالجزائر',
      subtitle:
        'رصد موحّد لبلاغات حرائق الغابات، المنشآت الصناعية، المباني السكنية وانفجارات الغاز الصادرة عن الحماية المدنية والصحافة الجزائرية عبر 58 ولاية.',
      fallbackNotice:
        'يتم عرض البيانات النموذجية المدمجة لعدم توفر ملف ./data/fires.json حالياً.',
      kpiTotal: 'إجمالي البلاغات',
      kpiTotalSub: 'البلاغات المرصودة في السجل',
      kpiActiveWatch: 'نشطة / تحت الحراسة',
      kpiActiveWatchSub: 'تدخل جاري أو مراقبة وقائية',
      kpiContained: 'مُخمدة / تحت السيطرة',
      kpiContainedSub: 'تم التحكم فيها من الحماية المدنية',
      kpiTopWilaya: 'الولاية الأكثر تسجيلاً',
      kpiTopWilayaSub: 'أعلى تركيز للبلاغات المسجلة',
      noReports: 'لا يوجد',
      reportsUnit: 'بلاغات',
      filteredOf: 'معروضة من أصل',
    },
    mapSection: {
      eyebrow: 'التوزيع الجغرافي',
      title: 'خريطة حرائق الجزائر والتوزيع حسب الولاية',
      subtitle:
        'تعكس العلامات أعلى مستوى خطورة في كل ولاية. انقر على أي ولاية في الخريطة أو الرسم البياني لتصفية سجل الحرائق أدناه.',
      wilayaChartTitle: 'الحرائق حسب الولاية',
      wilayaChartSubtitle: 'انقر على الولاية لتصفية البلاغات',
      clickToFilterHint: 'التصفية مفعّلة — انقر مرة أخرى لعرض جميع الولايات',
      selectedWilayaBadge: 'الولاية المحددة',
      mediterraneanSea: 'البحر الأبيض المتوسط',
      saharaLabel: 'الصحراء الجزائرية',
      hoverPrompt: 'مرّر المؤشر أو انقر على أي ولاية للعرض والتصفية',
      incidentsCount: 'عدد البلاغات',
      highestStatus: 'الحالة القصوى',
    },
    filters: {
      eyebrow: 'السجل الميداني',
      title: 'سجل بلاغات الحرائق',
      searchPlaceholder: 'ابحث بالعربية أو الفرنسية في العناوين، الولاية، المصدر…',
      allFireTypes: 'جميع الأنواع',
      allStatuses: 'جميع الحالات',
      allSources: 'جميع المصادر',
      statusLabel: 'الحالة',
      sourceLabel: 'المصدر',
      showingCount: 'بلاغات معروضة',
      activeFilterWilaya: 'الولاية',
    },
    feed: {
      emptyTitle: 'لا توجد بلاغات تطابق معايير التصفية',
      emptyBody:
        'جرّب تعديل كلمات البحث أو إعادة ضبط فلاتر الولاية ونوع الحريق والحالة والمصدر.',
      colStatus: 'الحالة',
      colType: 'نوع الحريق',
      colWilaya: 'الولاية',
      colHeadline: 'عنوان البلاغ',
      colSource: 'المصدر',
      colPublished: 'توقيت النشر (UTC)',
      colLink: 'الرابط',
      originalSource: 'المصدر',
    },
    analytics: {
      eyebrow: 'التحليلات الإحصائية',
      title: 'تصنيف الحرائق وتغطية المصادر الإعلامية',
      subtitle:
        'تحليل فوري للبلاغات المصفّاة حسب نوع الحريق، حالة الإخماد، والمؤسسات الإعلامية الناقلة.',
      byTypeTitle: 'توزيع البلاغات حسب نوع الحريق',
      byTypeSub: 'انقر على أي فئة لتصفية السجل',
      byStatusTitle: 'توزيع الحالات الميدانية',
      byStatusSub: 'نسب السيطرة والمتابعة في البلاغات الحالية',
      bySourceTitle: 'المصادر الإعلامية ولغة النشر',
      bySourceSub: 'الصحف الوطنية وبيانات الحماية المدنية',
      languageSplit: 'توزيع اللغات',
      arabicPress: 'بلاغات بالعربية',
      frenchPress: 'بلاغات بالفرنسية',
      shareOfTotal: 'من المعروض',
    },
    footer: {
      brandLine: 'BK FIRE | الحماية ضد الحرائق — مرصد ذكاء حرائق الجزائر',
      automationNote:
        'تجميع آلي 3 مرات يومياً لبلاغات الصحافة الجزائرية والمديرية العامة للحماية المدنية (DGPC).',
      visitSite: 'زيارة bkfire.dz',
      quickLinks: 'روابط سريعة',
      emergencyTitle: 'الحماية المدنية الجزائرية (DGPC)',
      dgpcLine: 'رقم النجدة',
      dgpcGreenLine: 'الرقم الأخضر المجاني',
      rights: 'BK FIRE — هندسة الحماية ضد الحرائق ومراقبة السلامة، الجزائر.',
    },
    fireTypes: {
      'Wildfire / Vegetation': 'حريق غابة / أحراش',
      'Agricultural / Palm': 'فلاحي / واحات النخيل',
      'Urban / Residential': 'حضري / سكني',
      'Industrial / Warehouse': 'صناعي / مستودع',
      'Vehicle / Transport': 'مركبات / نقل',
      'Gas Explosion / Fire': 'انفجار غاز / حريق',
      'General / Unspecified Fire': 'حريق عام',
    },
    fireTypeEyebrows: {
      'Wildfire / Vegetation': 'حريق غابة',
      'Agricultural / Palm': 'حريق فلاحي',
      'Urban / Residential': 'حريق سكني',
      'Industrial / Warehouse': 'حريق صناعي',
      'Vehicle / Transport': 'حريق مركبة',
      'Gas Explosion / Fire': 'انفجار غاز',
      'General / Unspecified Fire': 'الحماية المدنية',
    },
    statuses: {
      Active: 'نشط',
      'Under Surveillance': 'تحت الحراسة',
      'Extinguished / Contained': 'مُخمد / تحت السيطرة',
      Reported: 'مُبلّغ عنه',
    },
  },
};

export function getStatusVisual(status: string): {
  hex: string;
  badgeClass: string;
  dotClass: string;
  barClass: string;
} {
  switch (status) {
    case 'Active':
      return {
        hex: '#DF0A0A',
        badgeClass: 'bg-[#DF0A0A] text-white border border-[#DF0A0A]',
        dotClass: 'bg-[#DF0A0A]',
        barClass: 'bg-[#DF0A0A]',
      };
    case 'Under Surveillance':
      return {
        hex: '#D97706',
        badgeClass: 'bg-amber-50 text-[#B45309] border border-amber-300',
        dotClass: 'bg-[#D97706]',
        barClass: 'bg-[#D97706]',
      };
    case 'Extinguished / Contained':
      return {
        hex: '#059669',
        badgeClass: 'bg-emerald-50 text-[#047857] border border-emerald-300',
        dotClass: 'bg-[#059669]',
        barClass: 'bg-[#059669]',
      };
    default:
      return {
        hex: '#475569',
        badgeClass: 'bg-slate-100 text-[#334155] border border-slate-300',
        dotClass: 'bg-[#475569]',
        barClass: 'bg-[#475569]',
      };
  }
}
