import heroPanoramaImg from '../assets/images/andijan_hero_panorama_1797310883762.jpg';
import jomeMosqueImg from '../assets/images/andijan_jome_mosque_1797310887080.jpg';
import boburParkImg from '../assets/images/andijan_bobur_park_1797310887268.jpg';
import xonobodMountainsImg from '../assets/images/andijan_xonobod_mountains_1797310889360.jpg';
import imomOtaImg from '../assets/images/andijan_imom_ota_1797310888592.jpg';
import reservoirNatureImg from '../assets/images/andijan_reservoir_nature_1797310889871.jpg';

export const ANDIJAN_IMAGES = {
  hero: heroPanoramaImg,
  jome: jomeMosqueImg,
  bobur: boburParkImg,
  xonobod: xonobodMountainsImg,
  imom: imomOtaImg,
  reservoir: reservoirNatureImg,
} as const;

export interface NavSectionItem {
  id: string;
  label: string;
  shortLabel?: string;
  group: 'asosiy' | 'statistika' | 'mehmonxonalar' | 'tahlil';
}

export interface SourceMetadata {
  id: string;
  title: string;
  reportingPeriod: string;
  dataStatus: string;
  sourceName: string;
  publishedDate?: string;
  note?: string;
}

export interface AccommodationRow {
  id: string;
  category2024: string;
  category2025: string;
  shortLabel: string;
  facilities2024: number;
  rooms2024: number;
  beds2024: number;
  facilities2025: number;
  rooms2025: number;
  beds2025: number;
  deltaFacilities: number;
  deltaRooms: number;
  deltaBeds: number;
}

export interface RoomDistributionRow {
  bracket: string;
  hotels2024: number;
  hotels2025: number;
}

export interface StarHotel {
  id: string;
  name: string;
  stars: 3 | 4;
  address: string;
  monogram: string;
}

export interface CertifiedCatalogueHotel {
  id: number;
  name: string;
  source: string;
}

export interface OfficialRegistryHotel {
  id: number;
  name: string;
  rooms: number;
  validUntil: string;
  validUntilSort: string; // YYYY-MM-DD for accurate chronological sorting
  location: string | null;
}

export interface HalalFriendlyHotel {
  id: number;
  name: string;
  halalInfo: string;
  status: 'Halal-Friendly';
  noteType: 'taomlar' | 'nonushta';
}

export interface InternationalBrandHotel {
  id: number;
  name: string;
  brand: string;
  statusDescription: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  location: string;
  category: 'Shahar' | 'Tarixiy meros' | 'Tabiat va dam olish' | 'Ziyorat';
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
  aspectClass: string;
}

export const NAV_SECTIONS: NavSectionItem[] = [
  { id: 'bosh-sahifa', label: 'Bosh sahifa', group: 'asosiy' },
  { id: 'turistik-oqim', label: 'Turistik oqim', group: 'statistika' },
  { id: 'ichki-turizm', label: 'Ichki turizm', group: 'statistika' },
  { id: 'joylashtirish-vositalari', label: 'Joylashtirish vositalari', group: 'statistika' },
  { id: 'mehmonxonalar-statistikasi', label: 'Mehmonxonalar statistikasi', group: 'statistika' },
  { id: 'yulduzli-mehmonxonalar', label: 'Yulduzli mehmonxonalar', group: 'mehmonxonalar' },
  { id: 'sertifikatlangan-mehmonxonalar', label: 'Sertifikatlangan mehmonxonalar', group: 'mehmonxonalar' },
  { id: 'halal-mehmonxonalar', label: 'Halal-Friendly mehmonxonalar', group: 'mehmonxonalar' },
  { id: 'xalqaro-brendlar', label: 'Xalqaro mehmonxona brendlari', group: 'mehmonxonalar' },
  { id: 'statistika-2026', label: '2026-yil statistikasi', group: 'tahlil' },
  { id: 'turistik-manzillar', label: 'Turistik manzillar', group: 'tahlil' },
  { id: 'tahlil-va-xulosalar', label: 'Tahlil va xulosalar', group: 'tahlil' },
  { id: 'malumotlar-manbalari', label: 'Ma’lumotlar manbalari', group: 'tahlil' },
];

export const HERO_STATS = [
  {
    id: 'foreign-2024',
    value: 499.7,
    decimals: 1,
    suffix: ' ming',
    label: '2024-yil xorijiy sayyohlar',
    targetSection: 'turistik-oqim',
  },
  {
    id: 'domestic-2024',
    value: 1469,
    decimals: 0,
    suffix: ' ming',
    label: '2024-yil ichki sayyohlar',
    targetSection: 'ichki-turizm',
  },
  {
    id: 'facilities-2025',
    value: 175,
    decimals: 0,
    suffix: ' ta',
    label: '2025-yil 1-sentabr joylashtirish obyektlari',
    targetSection: 'joylashtirish-vositalari',
  },
  {
    id: 'beds-2025',
    value: 4305,
    decimals: 0,
    suffix: ' ta',
    label: '2025-yil 1-sentabr joylashtirish o‘rinlari',
    targetSection: 'joylashtirish-vositalari',
  },
];

export const QUICK_OVERVIEW_CARDS = [
  {
    label: 'Xorijiy sayyohlar',
    value: '499,7 ming',
    period: '2024-yil yakuni',
    delta: '322,8% (2023-yilga nisbatan)',
    target: 'turistik-oqim',
  },
  {
    label: 'Ichki sayyohlar',
    value: '1 469 ming',
    period: '2024-yil yakuni',
    delta: '102,0% (reja bajarilishi)',
    target: 'ichki-turizm',
  },
  {
    label: 'Mehmonxonalar',
    value: '26 ta',
    period: '2025-yil 1-sentabr',
    delta: '+2 ta (2024-yilga nisbatan)',
    target: 'mehmonxonalar-statistikasi',
  },
  {
    label: 'Joylashtirish obyektlari',
    value: '175 ta',
    period: '2025-yil 1-sentabr',
    delta: '+13 ta (2024-yilga nisbatan)',
    target: 'joylashtirish-vositalari',
  },
  {
    label: 'Xonalar soni',
    value: '2 028 ta',
    period: '2025-yil 1-sentabr',
    delta: '+241 ta (2024-yilga nisbatan)',
    target: 'joylashtirish-vositalari',
  },
  {
    label: 'Joylashtirish o‘rinlari',
    value: '4 305 ta',
    period: '2025-yil 1-sentabr',
    delta: '+519 ta (2024-yilga nisbatan)',
    target: 'joylashtirish-vositalari',
  },
];

// SECTION 6: FOREIGN TOURIST FLOW
export const FOREIGN_TOURISTS_ANNUAL = {
  period: '2023–2024-yillar (yillik yakunlar)',
  y2023: 154.8,
  y2024: 499.7,
  growthRate: 322.8,
  chartData: [
    { davr: '2023-yil', qiymat: 154.8, label: '154,8 ming' },
    { davr: '2024-yil', qiymat: 499.7, label: '499,7 ming' },
  ],
  analysisText:
    '2024-yilda Andijon viloyatiga 499,7 ming nafar xorijiy sayyoh tashrif buyurgan. Bu 2023-yilga nisbatan sezilarli o‘sishni anglatadi.',
};

export const FOREIGN_TOURISTS_PARTIAL = {
  period: '2024–2025-yillar yanvar–avgust (8 oylik)',
  y2024JanAug: 284.1,
  y2025JanAug: 345.8,
  growthRate: 121.7,
  growthPercentAdd: 21.7,
  chartData: [
    { davr: '2024-yil yanvar–avgust', qiymat: 284.1, label: '284,1 ming' },
    { davr: '2025-yil yanvar–avgust', qiymat: 345.8, label: '345,8 ming' },
  ],
  analysisText:
    '2025-yilning dastlabki sakkiz oyida xorijiy sayyohlar oqimi o‘tgan yilning mos davriga nisbatan 21,7% oshgan.',
};

export const FOREIGN_TOURISTS_CONCLUSION =
  'Andijon viloyatida xorijiy sayyohlar oqimi 2024-yilda keskin o‘sgan. 2025-yilning dastlabki sakkiz oyida ham ijobiy dinamika saqlangan.';

// SECTION 7: DOMESTIC TOURISM
export const DOMESTIC_TOURISM = {
  y2024: {
    period: '2024-yil (yillik)',
    plan: 1441,
    actual: 1469,
    fulfillment: 102.0,
    diff: 28,
    text: '2024-yilda Andijon viloyatida 1 mln 469 ming nafar ichki sayyohning sayohati tashkil etilgan.',
    chartData: [
      { turi: 'Reja', qiymat: 1441, label: '1 441 ming' },
      { turi: 'Amalda', qiymat: 1469, label: '1 469 ming' },
    ],
  },
  y2025JanAug: {
    period: '2025-yil yanvar–avgust (8 oylik)',
    plan: 1099.6,
    actual: 1163.8,
    fulfillment: 105.8,
    diff: 64.2,
    text: '2025-yilning dastlabki sakkiz oyida ichki sayyohlar soni reja ko‘rsatkichidan 64,2 ming nafarga ko‘p bo‘lgan.',
    chartData: [
      { turi: 'Reja', qiymat: 1099.6, label: '1 099,6 ming' },
      { turi: 'Amalda', qiymat: 1163.8, label: '1 163,8 ming' },
    ],
  },
  conclusion:
    'Ichki turizm bo‘yicha Andijon viloyatida ham 2024-yilda, ham 2025-yilning dastlabki sakkiz oyida reja ortig‘i bilan bajarilgan.',
};

// SECTION 8: ACCOMMODATION FACILITIES
export const ACCOMMODATION_CATEGORIES_LIST = [
  'Mehmonxonalar',
  'Apart-otellar',
  'Butik-otellar',
  'Motellar',
  'Spa-mehmonxonalar',
  'Oilaviy mehmon uylari',
  'Xostellar',
  'Sanatoriy va sog‘lomlashtirish obyektlari',
  'Boshqa joylashtirish vositalari',
];

export const ACCOMMODATION_ROWS: AccommodationRow[] = [
  {
    id: 'hotels',
    category2024: 'Mehmonxona, apart-otel, butik-otel, motel, spa-mehmonxona',
    category2025: 'Mehmonxona va o‘xshash obyektlar',
    shortLabel: 'Mehmonxonalar',
    facilities2024: 24,
    rooms2024: 901,
    beds2024: 1556,
    facilities2025: 26,
    rooms2025: 1013,
    beds2025: 1694,
    deltaFacilities: 2,
    deltaRooms: 112,
    deltaBeds: 138,
  },
  {
    id: 'guesthouses',
    category2024: 'Oilaviy mehmon uylari',
    category2025: 'Oilaviy mehmon uylari',
    shortLabel: 'Oilaviy mehmon uylari',
    facilities2024: 105,
    rooms2024: 379,
    beds2024: 983,
    facilities2025: 106,
    rooms2025: 384,
    beds2025: 993,
    deltaFacilities: 1,
    deltaRooms: 5,
    deltaBeds: 10,
  },
  {
    id: 'hostels',
    category2024: 'Xostellar',
    category2025: 'Xostellar',
    shortLabel: 'Xostellar',
    facilities2024: 26,
    rooms2024: 304,
    beds2024: 822,
    facilities2025: 36,
    rooms2025: 428,
    beds2025: 1193,
    deltaFacilities: 10,
    deltaRooms: 124,
    deltaBeds: 371,
  },
  {
    id: 'sanatoriums',
    category2024: 'Sanatoriy va sog‘lomlashtirish obyektlari',
    category2025: 'Sanatoriy va sog‘lomlashtirish obyektlari',
    shortLabel: 'Sanatoriylar',
    facilities2024: 6,
    rooms2024: 200,
    beds2024: 413,
    facilities2025: 6,
    rooms2025: 200,
    beds2025: 413,
    deltaFacilities: 0,
    deltaRooms: 0,
    deltaBeds: 0,
  },
  {
    id: 'other',
    category2024: 'Boshqa joylashtirish vositalari',
    category2025: 'Boshqa joylashtirish vositalari',
    shortLabel: 'Boshqa obyektlar',
    facilities2024: 1,
    rooms2024: 3,
    beds2024: 12,
    facilities2025: 1,
    rooms2025: 3,
    beds2025: 12,
    deltaFacilities: 0,
    deltaRooms: 0,
    deltaBeds: 0,
  },
];

export const ACCOMMODATION_TOTALS = {
  facilities2024: 162,
  rooms2024: 1787,
  beds2024: 3786,
  facilities2025: 175,
  rooms2025: 2028,
  beds2025: 4305,
  deltaFacilities: 13,
  deltaRooms: 241,
  deltaBeds: 519,
  conclusion:
    'Andijon viloyatida joylashtirish obyektlari soni 13 taga oshgan. Eng katta o‘sish xostellar yo‘nalishida kuzatilgan: ularning soni 26 tadan 36 taga yetgan.',
};

// SECTION 9: HOTEL CAPACITY & ROOM DISTRIBUTION
export const HOTEL_CAPACITY = {
  y2024: {
    hotels: 24,
    rooms: 901,
    beds: 1556,
  },
  y2025: {
    hotels: 26,
    rooms: 1013,
    beds: 1694,
  },
  distribution: [
    { bracket: '1–10 xona', hotels2024: 1, hotels2025: 1 },
    { bracket: '11–20 xona', hotels2024: 8, hotels2025: 9 },
    { bracket: '21–30 xona', hotels2024: 5, hotels2025: 5 },
    { bracket: '31–50 xona', hotels2024: 5, hotels2025: 5 },
    { bracket: '51–100 xona', hotels2024: 3, hotels2025: 4 },
    { bracket: '101–400 xona', hotels2024: 2, hotels2025: 2 },
  ] as RoomDistributionRow[],
};

// SECTION 10: STAR-RATED HOTELS
export const STAR_RATED_HOTELS: StarHotel[] = [
  {
    id: 'hamkor',
    name: 'Hamkor',
    stars: 4,
    address: 'Andijon shahri',
    monogram: 'HK',
  },
  {
    id: 'plaza-palace',
    name: 'Plaza Palace',
    stars: 3,
    address: 'Mustaqillik ko‘chasi, 11',
    monogram: 'PP',
  },
  {
    id: 'royal-3',
    name: 'Royal 3',
    stars: 3,
    address: 'Milliy Tiklanish ko‘chasi, 43',
    monogram: 'R3',
  },
  {
    id: 'elite',
    name: 'Elite',
    stars: 3,
    address: 'Bobur shoh ko‘chasi, 13B',
    monogram: 'EL',
  },
];

// SECTION 11: CERTIFIED CATALOGUE (SANATORI.UZ — 12 PROPERTIES)
export const CERTIFIED_CATALOGUE_HOTELS: CertifiedCatalogueHotel[] = [
  { id: 1, name: 'Sultan Hotel Boutique', source: 'Sanatori.uz katalogi' },
  { id: 2, name: 'Leo Hotel', source: 'Sanatori.uz katalogi' },
  { id: 3, name: 'Çinor', source: 'Sanatori.uz katalogi' },
  { id: 4, name: 'Saadat', source: 'Sanatori.uz katalogi' },
  { id: 5, name: 'Andijon Xalqaro Mehmonxonasi', source: 'Sanatori.uz katalogi' },
  { id: 6, name: 'Premier Hotel', source: 'Sanatori.uz katalogi' },
  { id: 7, name: 'Safinat Great', source: 'Sanatori.uz katalogi' },
  { id: 8, name: 'Oriental Hotel', source: 'Sanatori.uz katalogi' },
  { id: 9, name: 'Yulduz', source: 'Sanatori.uz katalogi' },
  { id: 10, name: 'Oltin Vodiy', source: 'Sanatori.uz katalogi' },
  { id: 11, name: 'Toshkent', source: 'Sanatori.uz katalogi' },
  { id: 12, name: 'Vella Elegant', source: 'Sanatori.uz katalogi' },
];

// SECTION 12: OFFICIAL STATE REGISTRY (8 PROPERTIES)
export const OFFICIAL_REGISTRY_HOTELS: OfficialRegistryHotel[] = [
  {
    id: 1,
    name: 'CHINOR',
    rooms: 66,
    validUntil: '10.06.2027 gacha',
    validUntilSort: '2027-06-10',
    location: null,
  },
  {
    id: 2,
    name: 'SULTAN HOTEL BOUTIQUE',
    rooms: 19,
    validUntil: '14.04.2030 gacha',
    validUntilSort: '2030-04-14',
    location: null,
  },
  {
    id: 3,
    name: 'LEO HOTEL',
    rooms: 6,
    validUntil: '03.04.2030 gacha',
    validUntilSort: '2030-04-03',
    location: null,
  },
  {
    id: 4,
    name: 'ANDIJON INTERNATIONAL HOTEL',
    rooms: 107,
    validUntil: '22.12.2027 gacha',
    validUntilSort: '2027-12-22',
    location: null,
  },
  {
    id: 5,
    name: 'REIKARTZ PAYITAXT HOTEL',
    rooms: 32,
    validUntil: '01.12.2027 gacha',
    validUntilSort: '2027-12-01',
    location: null,
  },
  {
    id: 6,
    name: 'EMERY HOTEL',
    rooms: 25,
    validUntil: '30.09.2029 gacha',
    validUntilSort: '2029-09-30',
    location: null,
  },
  {
    id: 7,
    name: 'PLAZA 2',
    rooms: 20,
    validUntil: '13.06.2027 gacha',
    validUntilSort: '2027-06-13',
    location: null,
  },
  {
    id: 8,
    name: 'O‘ZBEKXON HOTEL',
    rooms: 9,
    validUntil: '05.10.2031 gacha',
    validUntilSort: '2031-10-05',
    location: null,
  },
];

// SECTION 13: HALAL-FRIENDLY HOTELS (5 PROPERTIES)
export const HALAL_FRIENDLY_HOTELS: HalalFriendlyHotel[] = [
  {
    id: 1,
    name: 'Chinor Hotel',
    halalInfo: 'Ayrim bronlash platformalarida halal taomlar mavjudligi ko‘rsatilgan',
    status: 'Halal-Friendly',
    noteType: 'taomlar',
  },
  {
    id: 2,
    name: 'Safia Guest House',
    halalInfo: 'Nonushta menyusida halal variantlar qayd etilgan',
    status: 'Halal-Friendly',
    noteType: 'nonushta',
  },
  {
    id: 3,
    name: 'Mehran Hotel',
    halalInfo: 'Restoranida halal taomlar mavjudligi haqida ma’lumot bor',
    status: 'Halal-Friendly',
    noteType: 'taomlar',
  },
  {
    id: 4,
    name: 'Bahra Hostel',
    halalInfo: 'Nonushta variantlari orasida halal taomlar qayd etilgan',
    status: 'Halal-Friendly',
    noteType: 'nonushta',
  },
  {
    id: 5,
    name: 'Toshkent Hotel',
    halalInfo: 'Ayrim bronlash platformalarida halal nonushta qayd etilgan',
    status: 'Halal-Friendly',
    noteType: 'nonushta',
  },
];

// SECTION 14: INTERNATIONAL HOTEL BRANDS
export const INTERNATIONAL_BRAND_HOTELS: InternationalBrandHotel[] = [
  {
    id: 1,
    name: 'Reikartz Payitaxt Andizhan',
    brand: 'Reikartz',
    statusDescription: 'Xalqaro mehmonxona tarmog‘i nomi ostida faoliyat yuritishi ko‘rsatilgan',
  },
];

// SECTION 15: 2026 TOURISM STATISTICS
export const STATS_2026 = {
  q1Actual: {
    period: '2026-yil yanvar–mart (1-chorak amaldagi natija)',
    source: 'O‘zbekiston Milliy axborot agentligi (UzA), 2026-yil 11-iyun',
    foreignTourists: 82700,
    domesticTourists: 223200,
    exportsUsdMln: 30.73,
  },
  annualTargets2026: {
    period: '2026-yil yillik reja ko‘rsatkichlari',
    source: 'O‘zbekiston Milliy axborot agentligi (UzA), 2026-yil 11-iyun',
    foreignTourists: 470000,
    domesticTourists: 1800000,
    exportsUsdMln: 140,
  },
  comparisonBase2025: {
    period: '2025-yil yakuniy natijalari (taqqoslash bazasi)',
    source: '2026-yil iyun oyida e’lon qilingan rasmiy ma’lumot (UzA)',
    foreignTourists: 459500,
    exportsUsdMln: 135,
  },
  siatAccommodation2025: {
    period: '2025-yil (mavjud so‘nggi yillik ko‘rsatkich)',
    source: 'O‘zbekiston Milliy statistika qo‘mitasi — SIAT',
    specializedFacilities: 41,
  },
  marketServicesJan2026: {
    period: '2026-yil yanvar oyi',
    source: 'Andijon viloyati statistika boshqarmasi — 2026-yil yanvar press-relizi',
    volumeBlns: 3882.4,
    growthRatePct: 13.5,
  },
};

// SECTION 17: TOURISM DESTINATIONS & REAL LOCAL PHOTOGRAPHY
export const HERO_IMAGE = heroPanoramaImg;

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'andijon-shahri',
    name: 'Andijon shahri',
    location: 'Andijon viloyati',
    category: 'Shahar',
    description:
      'Farg‘ona vodiysining sharqiy qismida joylashgan viloyat markazi — tarixiy me’moriy obidalar, yashil xiyobonlar va zamonaviy mehmonxona infratuzilmasi uyg‘unlashgan hudud.',
    image: heroPanoramaImg,
    alt: 'Andijon shahri va Farg‘ona vodiysi manzarasi quyosh botishi paytida',
    featured: true,
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'jome-masjidi',
    name: 'Andijon Jome masjidi',
    location: 'Andijon shahri',
    category: 'Tarixiy meros',
    description:
      'Farg‘ona vodiysi me’morchilik maktabining nodir namunasi bo‘lgan tarixiy majmua — o‘ymakor yog‘och ustunli ayvon, minora va hovli ansambli.',
    image: jomeMosqueImg,
    alt: 'Andijon Jome masjidi minorasi va o‘ymakor yog‘och ustunli ayvoni',
    aspectClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'bogi-bobur',
    name: 'Bog‘i Bobur yodgorlik majmuasi',
    location: 'Andijon viloyati',
    category: 'Tarixiy meros',
    description:
      'Zahiriddin Muhammad Bobur xotirasiga bag‘ishlangan balandlikdagi bog‘ va yodgorlik maskani, vodiyni kuzatish maydonlari hamda madaniy meros majmuasi.',
    image: boburParkImg,
    alt: 'Bog‘i Bobur yodgorlik bog‘i va vodiyga qaragan an’anaviy pavilon',
    aspectClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'xonobod',
    name: 'Xonobod dam olish hududi',
    location: 'Xonobod, Andijon viloyati',
    category: 'Tabiat va dam olish',
    description:
      'Musaffo tog‘ havosi, yashil adirlar va soylar bo‘yidagi rekreatsiya maskanlari bilan mashhur bo‘lgan viloyatning sharqiy dam olish hududi.',
    image: xonobodMountainsImg,
    alt: 'Xonobod tog‘oldi dam olish hududi, yashil adirlar va tog‘ soyi',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'imom-ota',
    name: 'Imom Ota ziyoratgohi',
    location: 'Andijon viloyati',
    category: 'Ziyorat',
    description:
      'Ko‘p asrlik chinorlar soyasida va tog‘ etagida joylashgan sokin ma’naviy-ziyorat maskani hamda an’anaviy me’moriy yodgorlik.',
    image: imomOtaImg,
    alt: 'Imom Ota ziyoratgohi gumbazi, qadimiy chinorlar va tog‘ etagi manzarasi',
    aspectClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'andijon-suv-ombori',
    name: 'Andijon suv ombori va tabiiy manzaralar',
    location: 'Andijon viloyati',
    category: 'Tabiat va dam olish',
    description:
      'Sharqiy tog‘ tizmalari orasida joylashgan keng suv havzasi va ekoturizm uchun jozibador tabiiy landshaft hududi.',
    image: reservoirNatureImg,
    alt: 'Andijon suv omborining zumrad suvi va atrofdagi tog‘ tizmalari',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
];

// SECTION 18: OFFICIAL SOURCES (EXACT 7 SUPPLIED SOURCES — NO FABRICATED URLS)
export const DATA_SOURCES: SourceMetadata[] = [
  {
    id: 'pdf-2024',
    title: '2024-yil turizm statistikasi PDF — 10-bet',
    reportingPeriod: '2023–2024-yillar (yillik yakunlar)',
    dataStatus: 'Yillik yakuniy ma’lumot',
    sourceName: '2024-yil turizm statistikasi PDF (10-bet)',
    note: 'Xorijiy va ichki sayyohlar oqimi, 2024-yil joylashtirish vositalari va mehmonxona xona sig‘imi taqsimoti.',
  },
  {
    id: 'pdf-2025',
    title: '2025-yil turizm statistikasi PDF — 10-bet',
    reportingPeriod: '2025-yil yanvar–avgust / 2025-yil 1-sentabr holati',
    dataStatus: 'Oraliq hisobot (8 oylik va 1-sentabr holati)',
    sourceName: '2025-yil turizm statistikasi PDF (10-bet)',
    note: '2025-yil 8 oylik turistik oqim, 1-sentabr holatidagi joylashtirish vositalari (175 ta) va mehmonxona sig‘imi (26 ta).',
  },
  {
    id: 'uza-2026',
    title: 'O‘zbekiston Milliy axborot agentligi — UzA',
    reportingPeriod: '2025-yil baza, 2026-yil yanvar–mart va 2026-yil yillik rejalari',
    dataStatus: '1-chorak amaldagi natija va yillik maqsadli reja',
    sourceName: 'O‘zbekiston Milliy axborot agentligi (UzA)',
    publishedDate: '2026-yil 11-iyun',
    note: 'Andijon viloyati turizm boshqarmasi rahbarining 2026-yil 1-chorak natijalari, 2025-yil bazasi va 2026-yil rejalari haqidagi axboroti.',
  },
  {
    id: 'siat-2025',
    title: 'O‘zbekiston Milliy statistika qo‘mitasi — SIAT',
    reportingPeriod: '2025-yil (mavjud so‘nggi yillik davr)',
    dataStatus: 'Mavjud so‘nggi yillik ko‘rsatkich',
    sourceName: 'O‘zbekiston Milliy statistika qo‘mitasi — SIAT ma’lumotlar bazasi',
    note: 'Ixtisoslashtirilgan joylashtirish vositalari soni (2025-yil bo‘yicha 41 ta).',
  },
  {
    id: 'stat-andijan-2026',
    title: 'Andijon viloyati statistika boshqarmasi',
    reportingPeriod: '2026-yil yanvar oyi',
    dataStatus: 'Oylik rasmiy press-reliz',
    sourceName: 'Andijon viloyati statistika boshqarmasi — xizmatlar sohasi press-relizi',
    publishedDate: '2026-yil yanvar',
    note: 'Viloyat bo‘yicha jami bozor xizmatlari hajmi (3 882,4 mlrd so‘m) va 2025-yil yanvariga nisbatan o‘sish (13,5%).',
  },
  {
    id: 'cert-registry',
    title: 'O‘zbekiston Turizm xizmatlarini sertifikatlash markazi',
    reportingPeriod: 'Amaldagi davlat reyestri ma’lumotlari',
    dataStatus: 'Rasmiy davlat reyestri',
    sourceName: 'O‘zbekiston Turizm xizmatlarini sertifikatlash markazi — joylashtirish vositalari reyestri',
    note: '8 ta mehmonxonaning reyestrdagi xona soni va sertifikat amal qilish muddatlari.',
  },
  {
    id: 'sanatori-uz',
    title: 'Sanatori.uz katalogi',
    reportingPeriod: 'Katalogdagi joriy ro‘yxat',
    dataStatus: 'Katalog ma’lumoti',
    sourceName: 'Sanatori.uz katalogi — sertifikatlangan joylashtirish vositalari ro‘yxati',
    note: 'O‘zbekistonning sertifikatlangan joylashtirish vositalari reyestriga kiritilgan 12 ta obyekt ro‘yxati.',
  },
];

// SECTION 19: EXECUTIVE CONCLUSIONS (STRICTLY 10 SUPPLIED POINTS)
export const EXECUTIVE_CONCLUSIONS = [
  {
    index: '01',
    title: '2024-yilda xorijiy sayyohlar keskin o‘sdi',
    metric: '499,7 ming · 322,8%',
    body: '2023-yildagi 154,8 ming nafardan 2024-yilda 499,7 ming nafargacha o‘sish qayd etilib, o‘sish sur’ati 322,8% ni tashkil etdi.',
  },
  {
    index: '02',
    title: '2025-yil dastlabki 8 oyida ijobiy dinamika saqlandi',
    metric: '345,8 ming · 121,7%',
    body: '2025-yil yanvar–avgust oylarida xorijiy sayyohlar soni 345,8 ming nafarga yetib, 2024-yilning mos davridagi 284,1 ming ko‘rsatkichga nisbatan 21,7% oshdi.',
  },
  {
    index: '03',
    title: 'Ichki turizm rejasi ikki davrda ham ortig‘i bilan bajarildi',
    metric: '102,0% va 105,8%',
    body: '2024-yilda 1 441 ming reja o‘rniga 1 469 ming (102,0%), 2025-yil yanvar–avgustda esa 1 099,6 ming reja o‘rniga 1 163,8 ming (+64,2 ming; 105,8%) ichki sayyoh qayd etildi.',
  },
  {
    index: '04',
    title: 'Joylashtirish obyektlari tarmog‘i kengaydi',
    metric: '162 → 175 (+13 ta)',
    body: '2024-yil yakunidagi 162 ta joylashtirish obyektidan 2025-yil 1-sentabr holatiga 175 taga (+13 ta) yetdi.',
  },
  {
    index: '05',
    title: 'Umumiy xonalar fondi 241 taga oshdi',
    metric: '1 787 → 2 028 (+241)',
    body: 'Viloyat bo‘yicha joylashtirish vositalaridagi jami xonalar soni 1 787 tadan 2 028 taga ko‘paydi.',
  },
  {
    index: '06',
    title: 'Joylashtirish o‘rinlari 519 taga ko‘paydi',
    metric: '3 786 → 4 305 (+519)',
    body: 'Bir vaqtning o‘zida mehmon qabul qilish sig‘imi 3 786 o‘rindan 4 305 o‘ringa yetdi.',
  },
  {
    index: '07',
    title: 'Eng katta tarkibiy o‘sish xostellar hissasiga to‘g‘ri keldi',
    metric: '26 → 36 (+10 ta)',
    body: 'Xostellar soni 26 tadan 36 taga (+10 ta), ulardagi xonalar 304 tadan 428 taga, joylar esa 822 tadan 1 193 taga oshdi.',
  },
  {
    index: '08',
    title: 'Mehmonxonalar soni va sig‘imi o‘sdi',
    metric: '24 → 26 (+2 ta)',
    body: 'Mehmonxona va o‘xshash obyektlar soni 24 tadan 26 taga, xonalari 901 tadan 1 013 taga, o‘rinlari 1 556 tadan 1 694 taga yetdi.',
  },
  {
    index: '09',
    title: '2026-yil 1-chorak amaldagi ko‘rsatkichlari qayd etildi',
    metric: '82 700 · 223 200 · $30,73 mln',
    body: '2026-yil yanvar–mart oylarida 82 700 nafar xorijiy, 223 200 nafar mahalliy turist tashrifi hamda 30,73 mln AQSH dollari turizm xizmatlari eksporti qayd etildi.',
  },
  {
    index: '10',
    title: '2026-yil yillik rejalari amaldagi natijalardan ajratib yuritiladi',
    metric: 'Reja: 470 ming · 1,8 mln · $140 mln',
    body: '2026-yil uchun belgilangan 470 000 xorijiy turist, 1 800 000 mahalliy turist va 140 mln AQSH dollari eksport maqsadli reja ko‘rsatkichlari bo‘lib, 2025-yil bazasi (459 500 va $135 mln) bilan qiyoslanadi.',
  },
];
