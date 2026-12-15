import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ACCOMMODATION_CATEGORIES_LIST,
  ACCOMMODATION_ROWS,
  ACCOMMODATION_TOTALS,
  AccommodationRow,
  ANDIJAN_IMAGES,
  CERTIFIED_CATALOGUE_HOTELS,
  CertifiedCatalogueHotel,
  DATA_SOURCES,
  DESTINATIONS,
  DestinationItem,
  DOMESTIC_TOURISM,
  EXECUTIVE_CONCLUSIONS,
  FOREIGN_TOURISTS_ANNUAL,
  FOREIGN_TOURISTS_CONCLUSION,
  FOREIGN_TOURISTS_PARTIAL,
  HALAL_FRIENDLY_HOTELS,
  HalalFriendlyHotel,
  HERO_IMAGE,
  HERO_STATS,
  HOTEL_CAPACITY,
  INTERNATIONAL_BRAND_HOTELS,
  InternationalBrandHotel,
  OFFICIAL_REGISTRY_HOTELS,
  OfficialRegistryHotel,
  QUICK_OVERVIEW_CARDS,
  RoomDistributionRow,
  SourceMetadata,
  STAR_RATED_HOTELS,
  StarHotel,
  STATS_2026,
} from '../data/andijanData';

export interface HeroSlideImage {
  id: string;
  url: string;
  caption: string;
}

export interface HeroStatItem {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  targetSection: string;
}

export interface QuickOverviewCard {
  label: string;
  value: string;
  period: string;
  delta: string;
  target: string;
}

export interface StarHotelWithPhoto extends StarHotel {
  photo?: string | null;
}

export interface ExecutiveConclusionItem {
  index: string;
  title: string;
  metric: string;
  body: string;
}

export interface SectionBackgroundMap {
  'turistik-oqim': string | null;
  'ichki-turizm': string | null;
  'joylashtirish-vositalari': string | null;
  'mehmonxonalar-statistikasi': string | null;
  'yulduzli-mehmonxonalar': string | null;
  'sertifikatlangan-mehmonxonalar': string | null;
  'halal-mehmonxonalar': string | null;
  'xalqaro-brendlar': string | null;
  'statistika-2026': string | null;
  'turistik-manzillar': string | null;
  'tahlil-va-xulosalar': string | null;
  'malumotlar-manbalari': string | null;
}

export const SECTION_BG_LABELS: Record<keyof SectionBackgroundMap, string> = {
  'turistik-oqim': 'Xorijiy sayyohlar oqimi foni',
  'ichki-turizm': 'Ichki turizm bo‘limi foni',
  'joylashtirish-vositalari': 'Joylashtirish vositalari foni',
  'mehmonxonalar-statistikasi': 'Mehmonxonalar sig‘imi foni',
  'yulduzli-mehmonxonalar': 'Yulduzli mehmonxonalar foni',
  'sertifikatlangan-mehmonxonalar': 'Sertifikatlangan va reyestr foni',
  'halal-mehmonxonalar': 'Halal-Friendly bo‘limi foni',
  'xalqaro-brendlar': 'Xalqaro brendlar bo‘limi foni',
  'statistika-2026': '2026-yil statistikasi foni',
  'turistik-manzillar': 'Turistik manzillar foni',
  'tahlil-va-xulosalar': 'Tahlil va xulosalar foni',
  'malumotlar-manbalari': 'Ma’lumotlar manbalari foni',
};

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    slides: HeroSlideImage[];
    stats: HeroStatItem[];
    quickCards: QuickOverviewCard[];
  };
  sectionBackgrounds: SectionBackgroundMap;
  foreignTourists: {
    y2023: number;
    y2024: number;
    growthRateAnnual: number;
    annualText: string;
    y2024JanAug: number;
    y2025JanAug: number;
    growthRatePartial: number;
    partialText: string;
    conclusion: string;
  };
  domesticTourism: {
    y2024Plan: number;
    y2024Actual: number;
    y2024Fulfillment: number;
    y2024Text: string;
    y2025Plan: number;
    y2025Actual: number;
    y2025Fulfillment: number;
    y2025Text: string;
    conclusion: string;
  };
  accommodation: {
    categoriesList: string[];
    rows: AccommodationRow[];
    conclusion: string;
  };
  hotelCapacity: {
    y2024Hotels: number;
    y2024Rooms: number;
    y2024Beds: number;
    y2025Hotels: number;
    y2025Rooms: number;
    y2025Beds: number;
    distribution: RoomDistributionRow[];
  };
  starHotels: StarHotelWithPhoto[];
  certifiedCatalogue: CertifiedCatalogueHotel[];
  officialRegistry: OfficialRegistryHotel[];
  halalHotels: HalalFriendlyHotel[];
  internationalBrands: InternationalBrandHotel[];
  stats2026: {
    q1Foreign: number;
    q1Domestic: number;
    q1ExportsUsdMln: number;
    targetForeign: number;
    targetDomestic: number;
    targetExportsUsdMln: number;
    base2025Foreign: number;
    base2025ExportsUsdMln: number;
    siat2025Specialized: number;
    marketServicesVolumeBlns: number;
    marketServicesGrowthPct: number;
  };
  destinations: DestinationItem[];
  conclusions: ExecutiveConclusionItem[];
  sources: SourceMetadata[];
}

const API_BASE = ((import.meta.env.VITE_API_BASE_URL as string | undefined) || '')
  .trim()
  .replace(/\/+$/, '');

function apiUrl(endpoint: string): string {
  return `${API_BASE}${endpoint}`;
}

function isJsonResponse(res: Response): boolean {
  const ct = res.headers.get('content-type') || '';
  return ct.toLowerCase().includes('application/json');
}

function normalizeAssetUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith('/src/assets/')) {
    const base = import.meta.env.BASE_URL || '/';
    return `${base.replace(/\/+$/, '')}${url}`;
  }
  if (url.startsWith('/api/uploads/') && API_BASE) {
    return `${API_BASE}${url}`;
  }
  return url;
}

export function createDefaultSiteContent(): SiteContent {
  const jomeImg = ANDIJAN_IMAGES.jome;
  const boburImg = ANDIJAN_IMAGES.bobur;
  const xonobodImg = ANDIJAN_IMAGES.xonobod;
  const imomImg = ANDIJAN_IMAGES.imom;
  const reservoirImg = ANDIJAN_IMAGES.reservoir;

  return {
    hero: {
      title: 'Andijon — turizm raqamlarda',
      subtitle: 'Viloyat turistik oqimi, mehmonxona infratuzilmasi va 2026-yil ko‘rsatkichlari.',
      primaryCta: 'Ko‘rsatkichlar',
      secondaryCta: 'Manzillar',
      slides: [
        { id: 'slide-1', url: HERO_IMAGE, caption: 'Andijon shahri' },
        { id: 'slide-2', url: boburImg, caption: 'Bog‘i Bobur' },
        { id: 'slide-3', url: xonobodImg, caption: 'Xonobod' },
        { id: 'slide-4', url: reservoirImg, caption: 'Andijon suv ombori' },
      ],
      stats: HERO_STATS.map((s) => ({
        ...s,
        label:
          s.id === 'foreign-2024'
            ? 'Xorijiy sayyohlar (2024)'
            : s.id === 'domestic-2024'
            ? 'Ichki sayyohlar (2024)'
            : s.id === 'facilities-2025'
            ? 'Joylashtirish obyektlari'
            : 'Joylashtirish o‘rinlari',
      })),
      quickCards: QUICK_OVERVIEW_CARDS.map((c) => ({ ...c })),
    },
    sectionBackgrounds: {
      'turistik-oqim': boburImg,
      'ichki-turizm': xonobodImg,
      'joylashtirish-vositalari': reservoirImg,
      'mehmonxonalar-statistikasi': jomeImg,
      'yulduzli-mehmonxonalar': HERO_IMAGE,
      'sertifikatlangan-mehmonxonalar': imomImg,
      'halal-mehmonxonalar': jomeImg,
      'xalqaro-brendlar': boburImg,
      'statistika-2026': reservoirImg,
      'turistik-manzillar': xonobodImg,
      'tahlil-va-xulosalar': HERO_IMAGE,
      'malumotlar-manbalari': imomImg,
    },
    foreignTourists: {
      y2023: FOREIGN_TOURISTS_ANNUAL.y2023,
      y2024: FOREIGN_TOURISTS_ANNUAL.y2024,
      growthRateAnnual: FOREIGN_TOURISTS_ANNUAL.growthRate,
      annualText: FOREIGN_TOURISTS_ANNUAL.analysisText,
      y2024JanAug: FOREIGN_TOURISTS_PARTIAL.y2024JanAug,
      y2025JanAug: FOREIGN_TOURISTS_PARTIAL.y2025JanAug,
      growthRatePartial: FOREIGN_TOURISTS_PARTIAL.growthRate,
      partialText: FOREIGN_TOURISTS_PARTIAL.analysisText,
      conclusion: FOREIGN_TOURISTS_CONCLUSION,
    },
    domesticTourism: {
      y2024Plan: DOMESTIC_TOURISM.y2024.plan,
      y2024Actual: DOMESTIC_TOURISM.y2024.actual,
      y2024Fulfillment: DOMESTIC_TOURISM.y2024.fulfillment,
      y2024Text: DOMESTIC_TOURISM.y2024.text,
      y2025Plan: DOMESTIC_TOURISM.y2025JanAug.plan,
      y2025Actual: DOMESTIC_TOURISM.y2025JanAug.actual,
      y2025Fulfillment: DOMESTIC_TOURISM.y2025JanAug.fulfillment,
      y2025Text: DOMESTIC_TOURISM.y2025JanAug.text,
      conclusion: DOMESTIC_TOURISM.conclusion,
    },
    accommodation: {
      categoriesList: [...ACCOMMODATION_CATEGORIES_LIST],
      rows: ACCOMMODATION_ROWS.map((r) => ({ ...r })),
      conclusion: ACCOMMODATION_TOTALS.conclusion,
    },
    hotelCapacity: {
      y2024Hotels: HOTEL_CAPACITY.y2024.hotels,
      y2024Rooms: HOTEL_CAPACITY.y2024.rooms,
      y2024Beds: HOTEL_CAPACITY.y2024.beds,
      y2025Hotels: HOTEL_CAPACITY.y2025.hotels,
      y2025Rooms: HOTEL_CAPACITY.y2025.rooms,
      y2025Beds: HOTEL_CAPACITY.y2025.beds,
      distribution: HOTEL_CAPACITY.distribution.map((d) => ({ ...d })),
    },
    starHotels: STAR_RATED_HOTELS.map((h) => ({ ...h, photo: null })),
    certifiedCatalogue: CERTIFIED_CATALOGUE_HOTELS.map((c) => ({ ...c })),
    officialRegistry: OFFICIAL_REGISTRY_HOTELS.map((o) => ({ ...o })),
    halalHotels: HALAL_FRIENDLY_HOTELS.map((h) => ({ ...h })),
    internationalBrands: INTERNATIONAL_BRAND_HOTELS.map((b) => ({ ...b })),
    stats2026: {
      q1Foreign: STATS_2026.q1Actual.foreignTourists,
      q1Domestic: STATS_2026.q1Actual.domesticTourists,
      q1ExportsUsdMln: STATS_2026.q1Actual.exportsUsdMln,
      targetForeign: STATS_2026.annualTargets2026.foreignTourists,
      targetDomestic: STATS_2026.annualTargets2026.domesticTourists,
      targetExportsUsdMln: STATS_2026.annualTargets2026.exportsUsdMln,
      base2025Foreign: STATS_2026.comparisonBase2025.foreignTourists,
      base2025ExportsUsdMln: STATS_2026.comparisonBase2025.exportsUsdMln,
      siat2025Specialized: STATS_2026.siatAccommodation2025.specializedFacilities,
      marketServicesVolumeBlns: STATS_2026.marketServicesJan2026.volumeBlns,
      marketServicesGrowthPct: STATS_2026.marketServicesJan2026.growthRatePct,
    },
    destinations: DESTINATIONS.map((d) => ({ ...d })),
    conclusions: EXECUTIVE_CONCLUSIONS.map((c) => ({ ...c })),
    sources: DATA_SOURCES.map((s) => ({ ...s })),
  };
}

function mergeWithDefaults(saved: Partial<SiteContent> | null): SiteContent {
  const def = createDefaultSiteContent();
  if (!saved) return def;
  const mergedBackgrounds = {
    ...def.sectionBackgrounds,
    ...(saved.sectionBackgrounds || {}),
  };
  (Object.keys(mergedBackgrounds) as Array<keyof SectionBackgroundMap>).forEach((k) => {
    const val = mergedBackgrounds[k];
    if (typeof val === 'string') {
      mergedBackgrounds[k] = normalizeAssetUrl(val);
    }
  });

  return {
    hero: {
      ...def.hero,
      ...(saved.hero || {}),
      slides: (Array.isArray(saved.hero?.slides) ? saved.hero.slides : def.hero.slides).map(
        (slide) => ({ ...slide, url: normalizeAssetUrl(slide.url) })
      ),
      stats: Array.isArray(saved.hero?.stats) ? saved.hero.stats : def.hero.stats,
      quickCards: Array.isArray(saved.hero?.quickCards)
        ? saved.hero.quickCards
        : def.hero.quickCards,
    },
    sectionBackgrounds: mergedBackgrounds,
    foreignTourists: {
      ...def.foreignTourists,
      ...(saved.foreignTourists || {}),
    },
    domesticTourism: {
      ...def.domesticTourism,
      ...(saved.domesticTourism || {}),
    },
    accommodation: {
      ...def.accommodation,
      ...(saved.accommodation || {}),
      rows: Array.isArray(saved.accommodation?.rows)
        ? saved.accommodation.rows
        : def.accommodation.rows,
      categoriesList: Array.isArray(saved.accommodation?.categoriesList)
        ? saved.accommodation.categoriesList
        : def.accommodation.categoriesList,
    },
    hotelCapacity: {
      ...def.hotelCapacity,
      ...(saved.hotelCapacity || {}),
      distribution: Array.isArray(saved.hotelCapacity?.distribution)
        ? saved.hotelCapacity.distribution
        : def.hotelCapacity.distribution,
    },
    starHotels: (Array.isArray(saved.starHotels) ? saved.starHotels : def.starHotels).map((h) => ({
      ...h,
      photo: typeof h.photo === 'string' ? normalizeAssetUrl(h.photo) : h.photo,
    })),
    certifiedCatalogue: Array.isArray(saved.certifiedCatalogue)
      ? saved.certifiedCatalogue
      : def.certifiedCatalogue,
    officialRegistry: Array.isArray(saved.officialRegistry)
      ? saved.officialRegistry
      : def.officialRegistry,
    halalHotels: Array.isArray(saved.halalHotels) ? saved.halalHotels : def.halalHotels,
    internationalBrands: Array.isArray(saved.internationalBrands)
      ? saved.internationalBrands
      : def.internationalBrands,
    stats2026: {
      ...def.stats2026,
      ...(saved.stats2026 || {}),
    },
    destinations: (Array.isArray(saved.destinations) ? saved.destinations : def.destinations).map(
      (d) => ({ ...d, image: normalizeAssetUrl(d.image) })
    ),
    conclusions: Array.isArray(saved.conclusions) ? saved.conclusions : def.conclusions,
    sources: Array.isArray(saved.sources) ? saved.sources : def.sources,
  };
}

export type AdminTabId =
  | 'hero'
  | 'flow'
  | 'infra'
  | 'hotels'
  | 'stats2026'
  | 'images'
  | 'meta'
  | 'security';

interface AdminStatus {
  configured: boolean;
  mode: 'env' | 'claimed' | 'setup';
  canChangePin: boolean;
}

interface SiteContentContextValue {
  content: SiteContent;
  isLoaded: boolean;
  backendAvailable: boolean;
  isSaving: boolean;
  lastSavedAt: string | null;
  adminStatus: AdminStatus;
  isAdmin: boolean;
  adminOpen: boolean;
  adminTab: AdminTabId;
  openAdmin: (tab?: AdminTabId) => void;
  closeAdmin: () => void;
  setAdminTab: (tab: AdminTabId) => void;
  refreshAdminStatus: () => Promise<void>;
  setupPin: (pin: string) => Promise<{ ok: boolean; error?: string }>;
  loginWithPin: (pin: string) => Promise<{ ok: boolean; error?: string }>;
  changePin: (currentPin: string, newPin: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  saveContent: (next: SiteContent) => Promise<{ ok: boolean; error?: string }>;
  resetContent: () => Promise<{ ok: boolean; error?: string }>;
  uploadImageFile: (file: File) => Promise<{ ok: boolean; url?: string; error?: string }>;
  deleteUploadedImage: (url: string) => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

async function fileToOptimizedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Faylni o‘qib bo‘lmadi.'));
    reader.onload = () => {
      const result = String(reader.result || '');
      // If small enough (< 2.5MB) and already jpg/png/webp, send directly to preserve exact quality
      if (file.size <= 2.5 * 1024 * 1024 && /^data:image\/(jpeg|png|webp);base64,/.test(result)) {
        resolve(result);
        return;
      }
      // Otherwise resize/compress gracefully to max 1920px wide JPEG
      const img = new Image();
      img.onerror = () => reject(new Error('Rasm formatini qayta ishlab bo‘lmadi.'));
      img.onload = () => {
        const maxDim = 1920;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => createDefaultSiteContent());
  const [isLoaded, setIsLoaded] = useState(false);
  const [backendAvailable, setBackendAvailable] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<AdminTabId>('images');
  const [adminStatus, setAdminStatus] = useState<AdminStatus>({
    configured: false,
    mode: 'setup',
    canChangePin: true,
  });

  const refreshAdminStatus = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/admin/status'));
      if (res.ok && isJsonResponse(res)) {
        const data = (await res.json()) as AdminStatus;
        setAdminStatus(data);
        setBackendAvailable(true);
      } else {
        setBackendAvailable(false);
      }
    } catch {
      setBackendAvailable(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const isStaticGithubPages =
      !API_BASE &&
      typeof window !== 'undefined' &&
      window.location.hostname.endsWith('.github.io');

    if (isStaticGithubPages) {
      setBackendAvailable(false);
      setIsLoaded(true);
      return;
    }

    (async () => {
      try {
        const [contentRes, statusRes] = await Promise.all([
          fetch(apiUrl('/api/content')),
          fetch(apiUrl('/api/admin/status')),
        ]);
        if (active && contentRes.ok && isJsonResponse(contentRes)) {
          const data = (await contentRes.json()) as {
            content: Partial<SiteContent> | null;
            updatedAt: string | null;
          };
          if (data.content) {
            setContent(mergeWithDefaults(data.content));
            setLastSavedAt(data.updatedAt);
          }
        }
        if (active && statusRes.ok && isJsonResponse(statusRes)) {
          const st = (await statusRes.json()) as AdminStatus;
          setAdminStatus(st);
          setBackendAvailable(true);
        } else if (active) {
          setBackendAvailable(false);
        }
      } catch {
        if (active) setBackendAvailable(false);
      } finally {
        if (active) setIsLoaded(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const openAdmin = useCallback((tab?: AdminTabId) => {
    if (tab) setAdminTab(tab);
    setAdminOpen(true);
  }, []);

  const closeAdmin = useCallback(() => {
    setAdminOpen(false);
  }, []);

  const setupPin = useCallback(async (pin: string) => {
    try {
      const res = await fetch(apiUrl('/api/admin/setup'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      if (!isJsonResponse(res)) {
        setBackendAvailable(false);
        return {
          ok: false,
          error: 'Backend server ulanmagan (GitHub Pages statik hosting rejimi).',
        };
      }
      const data = (await res.json()) as {
        token?: string;
        mode?: AdminStatus['mode'];
        canChangePin?: boolean;
        error?: string;
      };
      if (!res.ok || !data.token) {
        return { ok: false, error: data.error || 'PIN-kodni o‘rnatib bo‘lmadi.' };
      }
      setAdminToken(data.token);
      setAdminStatus({
        configured: true,
        mode: data.mode || 'claimed',
        canChangePin: data.canChangePin ?? true,
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Server bilan aloqa uzildi.' };
    }
  }, []);

  const loginWithPin = useCallback(async (pin: string) => {
    try {
      const res = await fetch(apiUrl('/api/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      });
      if (!isJsonResponse(res)) {
        setBackendAvailable(false);
        return {
          ok: false,
          error: 'Backend server ulanmagan (GitHub Pages statik hosting rejimi).',
        };
      }
      const data = (await res.json()) as {
        token?: string;
        mode?: AdminStatus['mode'];
        canChangePin?: boolean;
        error?: string;
      };
      if (!res.ok || !data.token) {
        return { ok: false, error: data.error || 'PIN-kod noto‘g‘ri.' };
      }
      setAdminToken(data.token);
      setAdminStatus({
        configured: true,
        mode: data.mode || 'claimed',
        canChangePin: data.canChangePin ?? true,
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Server bilan aloqa uzildi.' };
    }
  }, []);

  const changePin = useCallback(
    async (currentPin: string, newPin: string) => {
      if (!adminToken) return { ok: false, error: 'Avval admin sifatida kiring.' };
      try {
        const res = await fetch(apiUrl('/api/admin/change-pin'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ currentPin, newPin }),
        });
        if (!isJsonResponse(res)) {
          return { ok: false, error: 'Backend server javob bermadi.' };
        }
        const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
        if (!res.ok || !data.token) {
          return { ok: false, error: data.error || 'PIN-kodni o‘zgartirib bo‘lmadi.' };
        }
        setAdminToken(data.token);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Server bilan aloqa uzildi.' };
      }
    },
    [adminToken]
  );

  const logout = useCallback(() => {
    setAdminToken(null);
    setAdminOpen(false);
  }, []);

  const saveContent = useCallback(
    async (next: SiteContent) => {
      if (!adminToken) return { ok: false, error: 'Admin ruxsati yo‘q.' };
      setIsSaving(true);
      setContent(next);
      try {
        const res = await fetch(apiUrl('/api/admin/content'), {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ content: next }),
        });
        if (!isJsonResponse(res)) {
          return { ok: false, error: 'Backend server ulanmagan.' };
        }
        const data = (await res.json()) as { ok?: boolean; updatedAt?: string; error?: string };
        if (!res.ok) {
          if (res.status === 401) setAdminToken(null);
          return { ok: false, error: data.error || 'Saqlashda xatolik yuz berdi.' };
        }
        setLastSavedAt(data.updatedAt || new Date().toISOString());
        return { ok: true };
      } catch {
        return { ok: false, error: 'Serverga saqlashda xatolik yuz berdi.' };
      } finally {
        setIsSaving(false);
      }
    },
    [adminToken]
  );

  const resetContent = useCallback(async () => {
    if (!adminToken) return { ok: false, error: 'Admin ruxsati yo‘q.' };
    setIsSaving(true);
    try {
      const res = await fetch(apiUrl('/api/admin/reset'), {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!res.ok) {
        return { ok: false, error: 'Standart holatga qaytarib bo‘lmadi.' };
      }
      setContent(createDefaultSiteContent());
      setLastSavedAt(null);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Server bilan aloqa uzildi.' };
    } finally {
      setIsSaving(false);
    }
  }, [adminToken]);

  const uploadImageFile = useCallback(
    async (file: File) => {
      if (!adminToken) return { ok: false, error: 'Admin ruxsati yo‘q.' };
      if (!/^image\/(jpeg|jpg|png|webp)$/i.test(file.type)) {
        return { ok: false, error: 'Faqat JPG, PNG yoki WebP rasm yuklang.' };
      }
      try {
        const dataUrl = await fileToOptimizedDataUrl(file);
        const res = await fetch(apiUrl('/api/admin/upload'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ dataUrl }),
        });
        if (!isJsonResponse(res)) {
          return { ok: false, error: 'Backend server ulanmagan.' };
        }
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !data.url) {
          if (res.status === 401) setAdminToken(null);
          return { ok: false, error: data.error || 'Rasmni yuklab bo‘lmadi.' };
        }
        return { ok: true, url: normalizeAssetUrl(data.url) };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Rasmni qayta ishlashda xato.',
        };
      }
    },
    [adminToken]
  );

  const deleteUploadedImage = useCallback(
    async (url: string) => {
      if (!adminToken) return;
      const idx = url.indexOf('/api/uploads/');
      if (idx === -1) return;
      const filename = url.slice(idx + '/api/uploads/'.length);
      try {
        await fetch(apiUrl(`/api/admin/uploads/${encodeURIComponent(filename)}`), {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      } catch {
        // Non-fatal cleanup
      }
    },
    [adminToken]
  );

  return (
    <SiteContentContext.Provider
      value={{
        content,
        isLoaded,
        backendAvailable,
        isSaving,
        lastSavedAt,
        adminStatus,
        isAdmin: Boolean(adminToken),
        adminOpen,
        adminTab,
        openAdmin,
        closeAdmin,
        setAdminTab,
        refreshAdminStatus,
        setupPin,
        loginWithPin,
        changePin,
        logout,
        saveContent,
        resetContent,
        uploadImageFile,
        deleteUploadedImage,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used within SiteContentProvider');
  }
  return ctx;
}
