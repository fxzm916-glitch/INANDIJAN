import React, { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Check,
  Database,
  FileText,
  Home,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Upload,
  X,
} from 'lucide-react';
import {
  AdminTabId,
  SECTION_BG_LABELS,
  SectionBackgroundMap,
  SiteContent,
  useSiteContent,
} from '../../context/SiteContentContext';
import { DestinationItem } from '../../data/andijanData';

type HotelSubTab = 'star' | 'catalogue' | 'registry' | 'halal' | 'brands';

function PinDigitsInput({
  value,
  onChange,
  onSubmit,
  disabled,
  autoFocus,
  label,
}: {
  value: string;
  onChange: (next: string) => void;
  onSubmit?: () => void;
  disabled?: boolean;
  autoFocus?: boolean;
  label: string;
}) {
  const refs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  useEffect(() => {
    if (autoFocus) {
      refs[0].current?.focus();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFocus]);

  const digits = [value[0] || '', value[1] || '', value[2] || ''];

  const handleDigitChange = (idx: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[idx] = '';
      onChange(next.join(''));
      return;
    }
    if (cleaned.length >= 3) {
      onChange(cleaned.slice(0, 3));
      refs[2].current?.focus();
      return;
    }
    const next = [...digits];
    next[idx] = cleaned[cleaned.length - 1];
    const joined = next.join('');
    onChange(joined);
    if (idx < 2) {
      refs[idx + 1].current?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs[idx - 1].current?.focus();
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      refs[idx - 1].current?.focus();
    } else if (e.key === 'ArrowRight' && idx < 2) {
      refs[idx + 1].current?.focus();
    } else if (e.key === 'Enter' && onSubmit && value.length === 3) {
      e.preventDefault();
      onSubmit();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 3);
    if (pasted) {
      onChange(pasted);
      refs[Math.min(pasted.length, 2)].current?.focus();
    }
  };

  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5E6B63] mb-2">
        {label}
      </label>
      <div className="flex items-center justify-center gap-3">
        {[0, 1, 2].map((idx) => (
          <input
            key={idx}
            ref={refs[idx]}
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={3}
            disabled={disabled}
            value={digits[idx]}
            onChange={(e) => handleDigitChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            aria-label={`${label} ${idx + 1}-raqam`}
            className="w-16 h-16 text-center font-mono text-2xl font-bold rounded-xl border-2 border-[#D9D4C8] bg-[#FAF9F5] text-[#0F2E22] focus:outline-none focus:border-[#1B5E43] focus:bg-white transition-colors"
          />
        ))}
      </div>
    </div>
  );
}

const INPUT_CLASS =
  'w-full px-3 py-2 text-sm bg-white border border-[#DED9CD] rounded-md text-[#171C19] focus:outline-none focus:border-[#1B5E43] transition-colors';
const NUM_INPUT_CLASS =
  'w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-[#DED9CD] rounded-md text-[#171C19] focus:outline-none focus:border-[#1B5E43] transition-colors';
const LABEL_CLASS =
  'block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5E6B63] mb-1';

export function AdminPanelModal() {
  const {
    content,
    backendAvailable,
    isSaving,
    lastSavedAt,
    adminStatus,
    isAdmin,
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
  } = useSiteContent();

  // PIN Auth state
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [pinBusy, setPinBusy] = useState(false);

  // Change PIN state
  const [curPin, setCurPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Editor state
  const [draft, setDraft] = useState<SiteContent>(content);
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [hotelSubTab, setHotelSubTab] = useState<HotelSubTab>('star');

  // Sync draft when modal opens or content updates from outside
  useEffect(() => {
    setDraft(content);
    setDirty(false);
  }, [content, adminOpen]);

  // Clear PIN error when opening modal
  useEffect(() => {
    if (adminOpen) {
      setPinError(null);
      setPinInput('');
      setConfirmReset(false);
    }
  }, [adminOpen]);

  const showToast = (ok: boolean, text: string) => {
    setToast({ ok, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const updateDraft = (updater: (prev: SiteContent) => SiteContent) => {
    setDraft((prev) => updater(prev));
    setDirty(true);
  };

  const commitImmediate = async (next: SiteContent, successText: string) => {
    setDraft(next);
    const res = await saveContent(next);
    if (res.ok) {
      setDirty(false);
      showToast(true, successText);
    } else {
      showToast(false, res.error || 'Saqlashda xatolik yuz berdi.');
    }
  };

  const handleSave = async () => {
    const res = await saveContent(draft);
    if (res.ok) {
      setDirty(false);
      showToast(true, 'Barcha o‘zgarishlar doimiy saqlandi.');
    } else {
      showToast(false, res.error || 'Saqlashda xatolik yuz berdi.');
    }
  };

  const handleReset = async () => {
    const res = await resetContent();
    setConfirmReset(false);
    if (res.ok) {
      setDirty(false);
      showToast(true, 'Standart ma’lumotlar tiklandi.');
    } else {
      showToast(false, res.error || 'Tiklashda xatolik yuz berdi.');
    }
  };

  const handlePinSubmit = async () => {
    if (!/^\d{3}$/.test(pinInput)) {
      setPinError('3 xonali raqamli PIN-kod kiriting.');
      return;
    }
    setPinBusy(true);
    setPinError(null);
    const res =
      adminStatus.mode === 'setup' ? await setupPin(pinInput) : await loginWithPin(pinInput);
    setPinBusy(false);
    if (!res.ok) {
      setPinError(res.error || 'PIN-kod tasdiqlanmadi.');
      setPinInput('');
    } else {
      setPinInput('');
    }
  };

  const handleChangePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{3}$/.test(curPin) || !/^\d{3}$/.test(newPin)) {
      setPinChangeMsg({ ok: false, text: 'Joriy va yangi PIN-kod 3 ta raqamdan iborat bo‘lsin.' });
      return;
    }
    setPinBusy(true);
    const res = await changePin(curPin, newPin);
    setPinBusy(false);
    if (res.ok) {
      setCurPin('');
      setNewPin('');
      setPinChangeMsg({ ok: true, text: 'Yangi 3 xonali PIN-kod saqlandi.' });
    } else {
      setPinChangeMsg({ ok: false, text: res.error || 'PIN-kodni o‘zgartirib bo‘lmadi.' });
    }
  };

  const parseNum = (val: string, fallback = 0) => {
    const n = Number(val.replace(',', '.'));
    return Number.isFinite(n) ? n : fallback;
  };

  // --- IMAGE HANDLERS (permanent upload + immediate save) ---
  const handleReplaceHeroSlideImage = async (slideId: string, file?: File | null) => {
    if (!file) return;
    setUploadingSlot(`hero-${slideId}`);
    const up = await uploadImageFile(file);
    setUploadingSlot(null);
    if (!up.ok || !up.url) {
      showToast(false, up.error || 'Rasmni yuklab bo‘lmadi.');
      return;
    }
    const prevSlide = draft.hero.slides.find((s) => s.id === slideId);
    const next: SiteContent = {
      ...draft,
      hero: {
        ...draft.hero,
        slides: draft.hero.slides.map((s) => (s.id === slideId ? { ...s, url: up.url! } : s)),
      },
    };
    await commitImmediate(next, 'Bosh sahifa slaydi doimiy yangilandi.');
    if (prevSlide?.url) void deleteUploadedImage(prevSlide.url);
  };

  const handleAddHeroSlide = async (file?: File | null) => {
    if (!file) return;
    setUploadingSlot('hero-new');
    const up = await uploadImageFile(file);
    setUploadingSlot(null);
    if (!up.ok || !up.url) {
      showToast(false, up.error || 'Rasmni yuklab bo‘lmadi.');
      return;
    }
    const newSlide = {
      id: `slide-${Date.now()}`,
      url: up.url,
      caption: 'Andijon manzarasi',
    };
    const next: SiteContent = {
      ...draft,
      hero: {
        ...draft.hero,
        slides: [...draft.hero.slides, newSlide],
      },
    };
    await commitImmediate(next, 'Yangi bosh sahifa slaydi qo‘shildi va saqlandi.');
  };

  const handleDeleteHeroSlide = async (slideId: string) => {
    const target = draft.hero.slides.find((s) => s.id === slideId);
    const next: SiteContent = {
      ...draft,
      hero: {
        ...draft.hero,
        slides: draft.hero.slides.filter((s) => s.id !== slideId),
      },
    };
    await commitImmediate(next, 'Slayd yacheykasi o‘chirildi.');
    if (target?.url) void deleteUploadedImage(target.url);
  };

  const handleReplaceDestinationImage = async (destId: string, file?: File | null) => {
    if (!file) return;
    setUploadingSlot(`dest-${destId}`);
    const up = await uploadImageFile(file);
    setUploadingSlot(null);
    if (!up.ok || !up.url) {
      showToast(false, up.error || 'Rasmni yuklab bo‘lmadi.');
      return;
    }
    const prevDest = draft.destinations.find((d) => d.id === destId);
    const next: SiteContent = {
      ...draft,
      destinations: draft.destinations.map((d) =>
        d.id === destId ? { ...d, image: up.url! } : d
      ),
    };
    await commitImmediate(next, 'Manzil rasmi doimiy saqlandi.');
    if (prevDest?.image) void deleteUploadedImage(prevDest.image);
  };

  const handleAddDestinationWithPhoto = async (file?: File | null) => {
    if (!file) return;
    setUploadingSlot('dest-new');
    const up = await uploadImageFile(file);
    setUploadingSlot(null);
    if (!up.ok || !up.url) {
      showToast(false, up.error || 'Rasmni yuklab bo‘lmadi.');
      return;
    }
    const newItem: DestinationItem = {
      id: `dest-${Date.now()}`,
      name: 'Yangi turistik manzil',
      location: 'Andijon viloyati',
      category: 'Tabiat va dam olish',
      description: 'Andijon viloyatining diqqatga sazovor turistik maskani.',
      image: up.url,
      alt: 'Andijon turistik manzili',
      aspectClass: 'md:col-span-6 aspect-[16/10]',
    };
    const next: SiteContent = {
      ...draft,
      destinations: [...draft.destinations, newItem],
    };
    await commitImmediate(next, 'Yangi manzil yacheykasi va rasmi qo‘shildi.');
  };

  const handleDeleteDestinationCell = async (destId: string) => {
    const target = draft.destinations.find((d) => d.id === destId);
    const next: SiteContent = {
      ...draft,
      destinations: draft.destinations.filter((d) => d.id !== destId),
    };
    await commitImmediate(next, 'Manzil yacheykasi o‘chirib tashlandi.');
    if (target?.image) void deleteUploadedImage(target.image);
  };

  const handleUploadSectionBg = async (
    key: keyof SectionBackgroundMap,
    file?: File | null
  ) => {
    if (!file) return;
    setUploadingSlot(`bg-${key}`);
    const up = await uploadImageFile(file);
    setUploadingSlot(null);
    if (!up.ok || !up.url) {
      showToast(false, up.error || 'Fon rasmini yuklab bo‘lmadi.');
      return;
    }
    const prevUrl = draft.sectionBackgrounds[key];
    const next: SiteContent = {
      ...draft,
      sectionBackgrounds: {
        ...draft.sectionBackgrounds,
        [key]: up.url,
      },
    };
    await commitImmediate(next, 'Bo‘lim orqa fon rasmi yangilandi va saqlandi.');
    if (prevUrl) void deleteUploadedImage(prevUrl);
  };

  const handleDeleteSectionBg = async (key: keyof SectionBackgroundMap) => {
    const prevUrl = draft.sectionBackgrounds[key];
    const next: SiteContent = {
      ...draft,
      sectionBackgrounds: {
        ...draft.sectionBackgrounds,
        [key]: null,
      },
    };
    await commitImmediate(next, 'Bo‘lim orqa fon rasmi o‘chirildi.');
    if (prevUrl) void deleteUploadedImage(prevUrl);
  };

  const handleUploadStarHotelPhoto = async (hotelId: string, file?: File | null) => {
    if (!file) return;
    setUploadingSlot(`star-${hotelId}`);
    const up = await uploadImageFile(file);
    setUploadingSlot(null);
    if (!up.ok || !up.url) {
      showToast(false, up.error || 'Rasmni yuklab bo‘lmadi.');
      return;
    }
    const prevHotel = draft.starHotels.find((h) => h.id === hotelId);
    const next: SiteContent = {
      ...draft,
      starHotels: draft.starHotels.map((h) => (h.id === hotelId ? { ...h, photo: up.url! } : h)),
    };
    await commitImmediate(next, 'Mehmonxona rasmi saqlandi.');
    if (prevHotel?.photo) void deleteUploadedImage(prevHotel.photo);
  };

  const handleDeleteStarHotelPhoto = async (hotelId: string) => {
    const prevHotel = draft.starHotels.find((h) => h.id === hotelId);
    const next: SiteContent = {
      ...draft,
      starHotels: draft.starHotels.map((h) => (h.id === hotelId ? { ...h, photo: null } : h)),
    };
    await commitImmediate(next, 'Mehmonxona rasmi o‘chirildi.');
    if (prevHotel?.photo) void deleteUploadedImage(prevHotel.photo);
  };

  // Floating quick bar when admin is logged in and modal is closed
  if (!adminOpen) {
    if (!isAdmin) return null;
    return (
      <div className="no-print fixed bottom-5 left-5 z-50 flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0F2E22]/95 text-[#F7F4EC] border border-[#C9A858]/40 shadow-2xl backdrop-blur-md">
        <ShieldCheck className="w-4 h-4 text-[#C9A858] shrink-0" />
        <span className="text-xs font-semibold hidden sm:inline">Admin rejimi faol</span>
        <div className="h-4 w-px bg-white/15 mx-1 hidden sm:block" />
        <button
          type="button"
          onClick={() => openAdmin('images')}
          className="px-2.5 py-1 text-xs font-semibold rounded bg-[#C9A858] text-[#0F2E22] hover:bg-[#d7b96d] transition-colors cursor-pointer"
        >
          Rasmlar
        </button>
        <button
          type="button"
          onClick={() => openAdmin('hero')}
          className="px-2.5 py-1 text-xs font-semibold rounded bg-white/12 text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          Boshqaruv paneli
        </button>
        <button
          type="button"
          onClick={logout}
          title="Chiqish"
          className="p-1.5 rounded text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  // PIN Entry Modal (when not logged in)
  if (!isAdmin) {
    const isSetup = adminStatus.mode === 'setup';
    return (
      <div
        className="no-print fixed inset-0 z-50 bg-[#0B1D16]/75 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={closeAdmin}
      >
        <div
          className="w-full max-w-md bg-white border border-[#DED9CD] rounded-2xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-[#0F2E22] px-6 py-5 flex items-center justify-between text-[#F7F4EC]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C9A858]/15 border border-[#C9A858]/40 flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#C9A858]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A858] font-semibold">
                  INANDIJAN Admin
                </p>
                <h2 className="font-display text-lg font-semibold">
                  {isSetup ? '3 xonali PIN-kod o‘rnating' : 'Admin profiliga kirish'}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={closeAdmin}
              aria-label="Yopish"
              className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (backendAvailable) void handlePinSubmit();
            }}
            className="p-6 space-y-5"
          >
            {!backendAvailable && (
              <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#E5D7B1] text-xs text-[#4C3D19] space-y-2 leading-relaxed">
                <p className="font-semibold text-[#0F2E22]">
                  Statik hosting rejimi (GitHub Pages)
                </p>
                <p>
                  Ushbu sayt hozir statik hostingda ishlamoqda. Admin PIN-kod tekshiruvi,
                  ma’lumotlarni serverga doimiy saqlash (<code className="font-mono">/api/admin/content</code>)
                  va rasmlarni yuklash (<code className="font-mono">/api/admin/upload</code>)
                  Node.js Express backend serverini talab qiladi.
                </p>
                <p>
                  To‘liq admin tahrirlash uchun loyihani Node.js serverida (<code className="font-mono">npm run start</code>)
                  ishga tushiring yoki <code className="font-mono">VITE_API_BASE_URL</code> orqali
                  backend manzilini ulang.
                </p>
                <button
                  type="button"
                  onClick={() => void refreshAdminStatus()}
                  className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-[#F7F4EC] text-[11px] font-semibold hover:bg-[#1B5E43] transition-colors cursor-pointer"
                >
                  Server ulanishini qayta tekshirish
                </button>
              </div>
            )}

            <p className="text-sm text-[#4F5D55] leading-relaxed text-center">
              {isSetup
                ? 'Ilk marta kirishda o‘zingiz uchun 3 xonali PIN-kod tanlang. Keyinchalik barcha ma’lumot va rasmlarni shu kod bilan tahrirlaysiz.'
                : 'Saytdagi barcha statistik ma’lumotlar va rasmlarni boshqarish uchun 3 xonali PIN-kodni kiriting.'}
            </p>

            <PinDigitsInput
              label="3 xonali PIN-kod"
              value={pinInput}
              onChange={(v) => {
                setPinInput(v);
                setPinError(null);
              }}
              onSubmit={() => {
                if (backendAvailable) void handlePinSubmit();
              }}
              disabled={pinBusy || !backendAvailable}
              autoFocus={backendAvailable}
            />

            {pinError && (
              <div className="p-3 rounded-lg bg-[#FDF2F2] border border-[#E5B4B4] text-xs font-medium text-[#8B1E1E] text-center">
                {pinError}
              </div>
            )}

            <button
              type="submit"
              disabled={!backendAvailable || pinBusy || pinInput.length < 3}
              className="w-full py-3 rounded-xl bg-[#0F2E22] text-[#F7F4EC] text-sm font-semibold hover:bg-[#1B5E43] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {!backendAvailable
                ? 'Backend server ulanmagan'
                : pinBusy
                ? 'Tekshirilmoqda...'
                : isSetup
                ? 'PIN-kodni saqlash va kirish'
                : 'Kirish'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Logged-in Full Admin CMS Dashboard
  const TABS: { id: AdminTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] =
    [
      { id: 'images', label: 'Rasmlar va fonlar', icon: ImageIcon },
      { id: 'hero', label: 'Bosh sahifa', icon: Home },
      { id: 'flow', label: 'Sayyohlar oqimi', icon: TrendingUp },
      { id: 'infra', label: 'Joylashtirish va sig‘im', icon: Layers },
      { id: 'hotels', label: 'Mehmonxonalar', icon: Building2 },
      { id: 'stats2026', label: '2026-yil statistikasi', icon: Database },
      { id: 'meta', label: 'Xulosalar va manbalar', icon: FileText },
      { id: 'security', label: 'PIN-kod sozlamasi', icon: KeyRound },
    ];

  return (
    <div className="no-print fixed inset-0 z-50 bg-[#0B1D16]/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-6xl h-[92vh] bg-[#FAF9F5] border border-[#DED9CD] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        {/* Top Bar */}
        <div className="bg-[#0F2E22] text-[#F7F4EC] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C9A858]" />
            <div>
              <h2 className="font-display text-lg font-semibold leading-tight">
                INANDIJAN — Admin boshqaruv paneli
              </h2>
              <p className="text-[11px] text-[#DCE6E0]/75">
                {isSaving
                  ? 'Serverga saqlanmoqda...'
                  : dirty
                  ? 'Saqlanmagan matn/raqam o‘zgarishlari bor'
                  : lastSavedAt
                  ? `Oxirgi saqlash: ${new Date(lastSavedAt).toLocaleTimeString('uz-UZ')}`
                  : 'Barcha o‘zgarishlar doimiy saqlanadi'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {confirmReset ? (
              <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg">
                <span className="text-xs text-[#F7F4EC]">Barchasini tiklaysizmi?</span>
                <button
                  type="button"
                  onClick={() => void handleReset()}
                  className="px-2 py-1 text-xs font-semibold rounded bg-[#9E2A2B] text-white hover:bg-[#b53334] cursor-pointer"
                >
                  Ha
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 text-xs rounded bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                >
                  Yo‘q
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-white/20 text-[#F7F4EC]/90 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Standartga qaytarish
              </button>
            )}

            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-[#C9A858] text-[#0F2E22] hover:bg-[#d6b76b] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {dirty ? 'O‘zgarishlarni saqlash' : 'Saqlash'}
            </button>

            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Chiqish
            </button>

            <button
              type="button"
              onClick={closeAdmin}
              aria-label="Panelni yopish"
              className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div
            className={`px-5 py-2.5 text-xs font-semibold flex items-center justify-between ${
              toast.ok
                ? 'bg-[#E5F2EA] text-[#0F2E22] border-b border-[#B7D7C2]'
                : 'bg-[#FDF2F2] text-[#8B1E1E] border-b border-[#E5B4B4]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              {toast.ok && <Check className="w-4 h-4 text-[#1B5E43]" />}
              {toast.text}
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Body Layout */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row">
          {/* Sidebar Tabs */}
          <aside className="md:w-60 shrink-0 bg-[#F2EFE7] border-b md:border-b-0 md:border-r border-[#DED9CD] p-2.5 flex md:flex-col gap-1 overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = adminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAdminTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer text-left ${
                    active
                      ? 'bg-[#0F2E22] text-[#F7F4EC]'
                      : 'text-[#314038] hover:bg-white/80'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#C9A858]' : 'text-[#5E6B63]'}`} />
                  {tab.label}
                </button>
              );
            })}
          </aside>

          {/* Active Editor Pane */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* ==================== TAB: IMAGES & BACKGROUNDS ==================== */}
            {adminTab === 'images' && (
              <div className="space-y-8">
                {/* 1. Hero Slides */}
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD1] pb-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#0F2E22]">
                        Bosh sahifa (Hero) rasmlari
                      </h3>
                      <p className="text-xs text-[#5E6B63]">
                        Har bir slayd yacheykasini almashtiring, o‘chiring yoki qurilmangizdan yangi rasm yuklang.
                      </p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0F2E22] text-[#F7F4EC] text-xs font-semibold hover:bg-[#1B5E43] transition-colors cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[#C9A858]" />
                      {uploadingSlot === 'hero-new' ? 'Yuklanmoqda...' : '+ Yangi slayd yuklash'}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        disabled={uploadingSlot !== null}
                        onChange={(e) => {
                          void handleAddHeroSlide(e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {draft.hero.slides.map((slide, idx) => (
                      <div
                        key={slide.id}
                        className="bg-white border border-[#DED9CD] rounded-xl overflow-hidden flex flex-col"
                      >
                        <div className="relative aspect-[16/10] bg-[#E8E4DA]">
                          <img
                            src={slide.url}
                            alt={slide.caption}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] font-mono font-bold bg-[#0F2E22]/85 text-white rounded">
                            #{idx + 1}
                          </span>
                        </div>
                        <div className="p-3 space-y-2.5 flex-1 flex flex-col justify-between">
                          <div>
                            <label className={LABEL_CLASS}>Slayd nomi</label>
                            <input
                              type="text"
                              value={slide.caption}
                              onChange={(e) =>
                                updateDraft((prev) => ({
                                  ...prev,
                                  hero: {
                                    ...prev.hero,
                                    slides: prev.hero.slides.map((s) =>
                                      s.id === slide.id ? { ...s, caption: e.target.value } : s
                                    ),
                                  },
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-md bg-[#EEF4EF] text-[#0F2E22] text-xs font-semibold hover:bg-[#dce9de] transition-colors cursor-pointer">
                              <Upload className="w-3.5 h-3.5" />
                              {uploadingSlot === `hero-${slide.id}` ? 'Yuklanmoqda...' : 'Almashtirish'}
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="hidden"
                                disabled={uploadingSlot !== null}
                                onChange={(e) => {
                                  void handleReplaceHeroSlideImage(slide.id, e.target.files?.[0]);
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => void handleDeleteHeroSlide(slide.id)}
                              title="Yacheykani o‘chirish"
                              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md bg-[#FDF2F2] text-[#8B1E1E] border border-[#F0CACA] text-xs font-semibold hover:bg-[#fae2e2] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              O‘chirish
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 2. Destination Gallery Cells */}
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD1] pb-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#0F2E22]">
                        Turistik manzillar galereyasi yacheykalari ({draft.destinations.length} ta)
                      </h3>
                      <p className="text-xs text-[#5E6B63]">
                        Istalgan rasm yacheykasini o‘chirib tashlang yoki yangi rasm va manzil qo‘shing.
                      </p>
                    </div>
                    <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0F2E22] text-[#F7F4EC] text-xs font-semibold hover:bg-[#1B5E43] transition-colors cursor-pointer">
                      <Plus className="w-3.5 h-3.5 text-[#C9A858]" />
                      {uploadingSlot === 'dest-new'
                        ? 'Yuklanmoqda...'
                        : '+ Yangi manzil rasmi yuklash'}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        disabled={uploadingSlot !== null}
                        onChange={(e) => {
                          void handleAddDestinationWithPhoto(e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {draft.destinations.map((dest) => (
                      <div
                        key={dest.id}
                        className="bg-white border border-[#DED9CD] rounded-xl overflow-hidden flex flex-col"
                      >
                        <div className="relative aspect-[16/9] bg-[#E8E4DA]">
                          <img
                            src={dest.image}
                            alt={dest.alt || dest.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                            <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#0F2E22]/90 text-white text-[11px] font-semibold hover:bg-[#1B5E43] cursor-pointer">
                              <Upload className="w-3 h-3 text-[#C9A858]" />
                              {uploadingSlot === `dest-${dest.id}` ? 'Yuklanmoqda...' : 'Rasm yuklash'}
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="hidden"
                                disabled={uploadingSlot !== null}
                                onChange={(e) => {
                                  void handleReplaceDestinationImage(dest.id, e.target.files?.[0]);
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => void handleDeleteDestinationCell(dest.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#9E2A2B]/90 text-white text-[11px] font-semibold hover:bg-[#b53334] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              Yacheykani o‘chirish
                            </button>
                          </div>
                        </div>

                        <div className="p-4 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label className={LABEL_CLASS}>Manzil nomi</label>
                              <input
                                type="text"
                                value={dest.name}
                                onChange={(e) =>
                                  updateDraft((prev) => ({
                                    ...prev,
                                    destinations: prev.destinations.map((d) =>
                                      d.id === dest.id
                                        ? { ...d, name: e.target.value, alt: e.target.value }
                                        : d
                                    ),
                                  }))
                                }
                                className={INPUT_CLASS}
                              />
                            </div>
                            <div>
                              <label className={LABEL_CLASS}>Joylashuv</label>
                              <input
                                type="text"
                                value={dest.location}
                                onChange={(e) =>
                                  updateDraft((prev) => ({
                                    ...prev,
                                    destinations: prev.destinations.map((d) =>
                                      d.id === dest.id ? { ...d, location: e.target.value } : d
                                    ),
                                  }))
                                }
                                className={INPUT_CLASS}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label className={LABEL_CLASS}>Toifa</label>
                              <select
                                value={dest.category}
                                onChange={(e) =>
                                  updateDraft((prev) => ({
                                    ...prev,
                                    destinations: prev.destinations.map((d) =>
                                      d.id === dest.id
                                        ? {
                                            ...d,
                                            category: e.target.value as DestinationItem['category'],
                                          }
                                        : d
                                    ),
                                  }))
                                }
                                className={INPUT_CLASS}
                              >
                                <option value="Shahar">Shahar</option>
                                <option value="Tarixiy meros">Tarixiy meros</option>
                                <option value="Tabiat va dam olish">Tabiat va dam olish</option>
                                <option value="Ziyorat">Ziyorat</option>
                              </select>
                            </div>
                            <div>
                              <label className={LABEL_CLASS}>Karta o‘lchami</label>
                              <select
                                value={dest.aspectClass}
                                onChange={(e) =>
                                  updateDraft((prev) => ({
                                    ...prev,
                                    destinations: prev.destinations.map((d) =>
                                      d.id === dest.id ? { ...d, aspectClass: e.target.value } : d
                                    ),
                                  }))
                                }
                                className={INPUT_CLASS}
                              >
                                <option value="md:col-span-7 aspect-[16/10]">Keng (7 ustun)</option>
                                <option value="md:col-span-6 aspect-[16/10]">Teng (6 ustun)</option>
                                <option value="md:col-span-5 aspect-[4/3]">Ixcham (5 ustun)</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className={LABEL_CLASS}>Tavsif</label>
                            <textarea
                              rows={2}
                              value={dest.description}
                              onChange={(e) =>
                                updateDraft((prev) => ({
                                  ...prev,
                                  destinations: prev.destinations.map((d) =>
                                    d.id === dest.id ? { ...d, description: e.target.value } : d
                                  ),
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 3. Section Background Photos */}
                <section className="space-y-4">
                  <div className="border-b border-[#E2DDD1] pb-3">
                    <h3 className="font-display text-xl font-semibold text-[#0F2E22]">
                      Har bir sahifa / bo‘lim orqa fon rasmlari
                    </h3>
                    <p className="text-xs text-[#5E6B63]">
                      Har bir bo‘lim ortidagi fon rasmini almashtirishingiz yoki o‘chirib tashlashingiz mumkin.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(Object.keys(SECTION_BG_LABELS) as Array<keyof SectionBackgroundMap>).map(
                      (key) => {
                        const url = draft.sectionBackgrounds[key];
                        return (
                          <div
                            key={key}
                            className="bg-white border border-[#DED9CD] rounded-xl overflow-hidden flex flex-col"
                          >
                            <div className="relative h-28 bg-[#EAE6DC] flex items-center justify-center">
                              {url ? (
                                <img
                                  src={url}
                                  alt={SECTION_BG_LABELS[key]}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-xs text-[#737F77]">Fon rasmi yo‘q</span>
                              )}
                            </div>
                            <div className="p-3 space-y-2.5">
                              <p className="text-xs font-semibold text-[#0F2E22]">
                                {SECTION_BG_LABELS[key]}
                              </p>
                              <div className="flex items-center gap-2">
                                <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#EEF4EF] text-[#0F2E22] text-xs font-semibold hover:bg-[#dce9de] transition-colors cursor-pointer">
                                  <Upload className="w-3.5 h-3.5" />
                                  {uploadingSlot === `bg-${key}` ? 'Yuklanmoqda...' : 'Yuklash'}
                                  <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="hidden"
                                    disabled={uploadingSlot !== null}
                                    onChange={(e) => {
                                      void handleUploadSectionBg(key, e.target.files?.[0]);
                                      e.target.value = '';
                                    }}
                                  />
                                </label>
                                {url && (
                                  <button
                                    type="button"
                                    onClick={() => void handleDeleteSectionBg(key)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#FDF2F2] text-[#8B1E1E] border border-[#F0CACA] text-xs font-semibold hover:bg-[#fae2e2] cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    O‘chirish
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      }
                    )}
                  </div>
                </section>

                {/* 4. Star-Rated Hotel Photos */}
                <section className="space-y-4">
                  <div className="border-b border-[#E2DDD1] pb-3">
                    <h3 className="font-display text-xl font-semibold text-[#0F2E22]">
                      Yulduzli mehmonxonalar rasmlari
                    </h3>
                    <p className="text-xs text-[#5E6B63]">
                      Yulduzli mehmonxona kartalari uchun rasm yuklang yoki o‘chiring.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {draft.starHotels.map((hotel) => (
                      <div
                        key={hotel.id}
                        className="bg-white border border-[#DED9CD] rounded-xl overflow-hidden flex flex-col"
                      >
                        <div className="h-28 bg-[#EAE6DC] flex items-center justify-center">
                          {hotel.photo ? (
                            <img
                              src={hotel.photo}
                              alt={hotel.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="font-display text-2xl font-bold text-[#8B9790]">
                              {hotel.monogram}
                            </span>
                          )}
                        </div>
                        <div className="p-3 space-y-2">
                          <p className="text-xs font-semibold text-[#0F2E22]">{hotel.name}</p>
                          <div className="flex items-center gap-2">
                            <label className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md bg-[#EEF4EF] text-[#0F2E22] text-xs font-semibold hover:bg-[#dce9de] cursor-pointer">
                              <Upload className="w-3 h-3" />
                              {uploadingSlot === `star-${hotel.id}` ? '...' : 'Yuklash'}
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="hidden"
                                disabled={uploadingSlot !== null}
                                onChange={(e) => {
                                  void handleUploadStarHotelPhoto(hotel.id, e.target.files?.[0]);
                                  e.target.value = '';
                                }}
                              />
                            </label>
                            {hotel.photo && (
                              <button
                                type="button"
                                onClick={() => void handleDeleteStarHotelPhoto(hotel.id)}
                                className="p-1.5 rounded-md bg-[#FDF2F2] text-[#8B1E1E] border border-[#F0CACA] hover:bg-[#fae2e2] cursor-pointer"
                                title="Rasmni o‘chirish"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* ==================== TAB: HERO ==================== */}
            {adminTab === 'hero' && (
              <div className="space-y-6">
                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                    Asosiy ekran matnlari
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Asosiy sarlavha</label>
                      <input
                        type="text"
                        value={draft.hero.title}
                        onChange={(e) =>
                          updateDraft((p) => ({ ...p, hero: { ...p.hero, title: e.target.value } }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Qisqa tavsif</label>
                      <input
                        type="text"
                        value={draft.hero.subtitle}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hero: { ...p.hero, subtitle: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>1-tugma matni</label>
                      <input
                        type="text"
                        value={draft.hero.primaryCta}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hero: { ...p.hero, primaryCta: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2-tugma matni</label>
                      <input
                        type="text"
                        value={draft.hero.secondaryCta}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hero: { ...p.hero, secondaryCta: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                    Asosiy 4 ta statistik KPI karta
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {draft.hero.stats.map((stat, idx) => (
                      <div
                        key={stat.id}
                        className="p-3.5 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7] space-y-2.5"
                      >
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className={LABEL_CLASS}>Qiymat</label>
                            <input
                              type="number"
                              step="0.1"
                              value={stat.value}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  hero: {
                                    ...p.hero,
                                    stats: p.hero.stats.map((s, i) =>
                                      i === idx ? { ...s, value: parseNum(e.target.value) } : s
                                    ),
                                  },
                                }))
                              }
                              className={NUM_INPUT_CLASS}
                            />
                          </div>
                          <div>
                            <label className={LABEL_CLASS}>Birlik</label>
                            <input
                              type="text"
                              value={stat.suffix}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  hero: {
                                    ...p.hero,
                                    stats: p.hero.stats.map((s, i) =>
                                      i === idx ? { ...s, suffix: e.target.value } : s
                                    ),
                                  },
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div>
                            <label className={LABEL_CLASS}>O‘nlik</label>
                            <input
                              type="number"
                              min={0}
                              max={2}
                              value={stat.decimals}
                              onChange={(e) =>
                                updateDraft((p) => ({
                                  ...p,
                                  hero: {
                                    ...p.hero,
                                    stats: p.hero.stats.map((s, i) =>
                                      i === idx ? { ...s, decimals: parseNum(e.target.value) } : s
                                    ),
                                  },
                                }))
                              }
                              className={NUM_INPUT_CLASS}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={LABEL_CLASS}>Izoh yorlig‘i</label>
                          <input
                            type="text"
                            value={stat.label}
                            onChange={(e) =>
                              updateDraft((p) => ({
                                ...p,
                                hero: {
                                  ...p.hero,
                                  stats: p.hero.stats.map((s, i) =>
                                    i === idx ? { ...s, label: e.target.value } : s
                                  ),
                                },
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                    Tezkor ko‘rsatkichlar tasmasi (6 ta karta)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {draft.hero.quickCards.map((card, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7] space-y-2"
                      >
                        <input
                          type="text"
                          value={card.label}
                          placeholder="Nomi"
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              hero: {
                                ...p.hero,
                                quickCards: p.hero.quickCards.map((c, i) =>
                                  i === idx ? { ...c, label: e.target.value } : c
                                ),
                              },
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={card.value}
                            placeholder="Qiymat"
                            onChange={(e) =>
                              updateDraft((p) => ({
                                ...p,
                                hero: {
                                  ...p.hero,
                                  quickCards: p.hero.quickCards.map((c, i) =>
                                    i === idx ? { ...c, value: e.target.value } : c
                                  ),
                                },
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                          <input
                            type="text"
                            value={card.period}
                            placeholder="Davr"
                            onChange={(e) =>
                              updateDraft((p) => ({
                                ...p,
                                hero: {
                                  ...p.hero,
                                  quickCards: p.hero.quickCards.map((c, i) =>
                                    i === idx ? { ...c, period: e.target.value } : c
                                  ),
                                },
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                        </div>
                        <input
                          type="text"
                          value={card.delta}
                          placeholder="O‘zgarish"
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              hero: {
                                ...p.hero,
                                quickCards: p.hero.quickCards.map((c, i) =>
                                  i === idx ? { ...c, delta: e.target.value } : c
                                ),
                              },
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB: TOURIST FLOW ==================== */}
            {adminTab === 'flow' && (
              <div className="space-y-6">
                {/* Foreign */}
                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                    Xorijiy sayyohlar oqimi (ming kishi)
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>2023-yil (ming)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.foreignTourists.y2023}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: {
                              ...p.foreignTourists,
                              y2023: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2024-yil (ming)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.foreignTourists.y2024}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: {
                              ...p.foreignTourists,
                              y2024: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Yillik o‘sish (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.foreignTourists.growthRateAnnual}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: {
                              ...p.foreignTourists,
                              growthRateAnnual: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2024 yan–avg (ming)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.foreignTourists.y2024JanAug}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: {
                              ...p.foreignTourists,
                              y2024JanAug: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2025 yan–avg (ming)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.foreignTourists.y2025JanAug}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: {
                              ...p.foreignTourists,
                              y2025JanAug: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>8 oylik o‘sish (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.foreignTourists.growthRatePartial}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: {
                              ...p.foreignTourists,
                              growthRatePartial: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className={LABEL_CLASS}>Yillik tahlil matni</label>
                      <textarea
                        rows={2}
                        value={draft.foreignTourists.annualText}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: { ...p.foreignTourists, annualText: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>8 oylik tahlil matni</label>
                      <textarea
                        rows={2}
                        value={draft.foreignTourists.partialText}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: { ...p.foreignTourists, partialText: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Bo‘lim xulosasi</label>
                      <textarea
                        rows={2}
                        value={draft.foreignTourists.conclusion}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            foreignTourists: { ...p.foreignTourists, conclusion: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>

                {/* Domestic */}
                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                    Ichki turizm (ming kishi)
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>2024 Reja (ming)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.domesticTourism.y2024Plan}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: {
                              ...p.domesticTourism,
                              y2024Plan: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2024 Amalda (ming)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.domesticTourism.y2024Actual}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: {
                              ...p.domesticTourism,
                              y2024Actual: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2024 Bajarilish (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.domesticTourism.y2024Fulfillment}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: {
                              ...p.domesticTourism,
                              y2024Fulfillment: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2025 yan–avg Reja</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.domesticTourism.y2025Plan}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: {
                              ...p.domesticTourism,
                              y2025Plan: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2025 yan–avg Amalda</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.domesticTourism.y2025Actual}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: {
                              ...p.domesticTourism,
                              y2025Actual: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2025 Bajarilish (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={draft.domesticTourism.y2025Fulfillment}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: {
                              ...p.domesticTourism,
                              y2025Fulfillment: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className={LABEL_CLASS}>2024-yil izohi</label>
                      <textarea
                        rows={2}
                        value={draft.domesticTourism.y2024Text}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: { ...p.domesticTourism, y2024Text: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2025-yil 8 oylik izohi</label>
                      <textarea
                        rows={2}
                        value={draft.domesticTourism.y2025Text}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: { ...p.domesticTourism, y2025Text: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Ichki turizm xulosasi</label>
                      <textarea
                        rows={2}
                        value={draft.domesticTourism.conclusion}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            domesticTourism: { ...p.domesticTourism, conclusion: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB: INFRASTRUCTURE ==================== */}
            {adminTab === 'infra' && (
              <div className="space-y-6">
                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                      Joylashtirish vositalari (2024 va 2025)
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((p) => ({
                          ...p,
                          accommodation: {
                            ...p.accommodation,
                            rows: [
                              ...p.accommodation.rows,
                              {
                                id: `acc-${Date.now()}`,
                                category2024: 'Yangi toifa',
                                category2025: 'Yangi toifa',
                                shortLabel: 'Yangi toifa',
                                facilities2024: 0,
                                rooms2024: 0,
                                beds2024: 0,
                                facilities2025: 0,
                                rooms2025: 0,
                                beds2025: 0,
                                deltaFacilities: 0,
                                deltaRooms: 0,
                                deltaBeds: 0,
                              },
                            ],
                          },
                        }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-white text-xs font-semibold hover:bg-[#1B5E43] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Qator qo‘shish
                    </button>
                  </div>

                  <div className="space-y-3">
                    {draft.accommodation.rows.map((row) => {
                      const patchRow = (patch: Partial<typeof row>) => {
                        updateDraft((p) => ({
                          ...p,
                          accommodation: {
                            ...p.accommodation,
                            rows: p.accommodation.rows.map((r) => {
                              if (r.id !== row.id) return r;
                              const next = { ...r, ...patch };
                              next.deltaFacilities = next.facilities2025 - next.facilities2024;
                              next.deltaRooms = next.rooms2025 - next.rooms2024;
                              next.deltaBeds = next.beds2025 - next.beds2024;
                              return next;
                            }),
                          },
                        }));
                      };
                      return (
                        <div
                          key={row.id}
                          className="p-3.5 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7] space-y-2.5"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={row.shortLabel}
                              onChange={(e) =>
                                patchRow({
                                  shortLabel: e.target.value,
                                  category2024: e.target.value,
                                  category2025: e.target.value,
                                })
                              }
                              className={INPUT_CLASS}
                              placeholder="Toifa nomi"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateDraft((p) => ({
                                  ...p,
                                  accommodation: {
                                    ...p.accommodation,
                                    rows: p.accommodation.rows.filter((r) => r.id !== row.id),
                                  },
                                }))
                              }
                              className="p-2 rounded-md text-[#8B1E1E] hover:bg-[#FDF2F2] cursor-pointer"
                              title="O‘chirish"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            <div>
                              <label className={LABEL_CLASS}>2024 Ob.</label>
                              <input
                                type="number"
                                value={row.facilities2024}
                                onChange={(e) =>
                                  patchRow({ facilities2024: parseNum(e.target.value) })
                                }
                                className={NUM_INPUT_CLASS}
                              />
                            </div>
                            <div>
                              <label className={LABEL_CLASS}>2024 Xona</label>
                              <input
                                type="number"
                                value={row.rooms2024}
                                onChange={(e) => patchRow({ rooms2024: parseNum(e.target.value) })}
                                className={NUM_INPUT_CLASS}
                              />
                            </div>
                            <div>
                              <label className={LABEL_CLASS}>2024 O‘rin</label>
                              <input
                                type="number"
                                value={row.beds2024}
                                onChange={(e) => patchRow({ beds2024: parseNum(e.target.value) })}
                                className={NUM_INPUT_CLASS}
                              />
                            </div>
                            <div>
                              <label className={LABEL_CLASS}>2025 Ob.</label>
                              <input
                                type="number"
                                value={row.facilities2025}
                                onChange={(e) =>
                                  patchRow({ facilities2025: parseNum(e.target.value) })
                                }
                                className={NUM_INPUT_CLASS}
                              />
                            </div>
                            <div>
                              <label className={LABEL_CLASS}>2025 Xona</label>
                              <input
                                type="number"
                                value={row.rooms2025}
                                onChange={(e) => patchRow({ rooms2025: parseNum(e.target.value) })}
                                className={NUM_INPUT_CLASS}
                              />
                            </div>
                            <div>
                              <label className={LABEL_CLASS}>2025 O‘rin</label>
                              <input
                                type="number"
                                value={row.beds2025}
                                onChange={(e) => patchRow({ beds2025: parseNum(e.target.value) })}
                                className={NUM_INPUT_CLASS}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Joylashtirish xulosasi</label>
                    <textarea
                      rows={2}
                      value={draft.accommodation.conclusion}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          accommodation: { ...p.accommodation, conclusion: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Hotel Capacity */}
                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                    Mehmonxonalar sig‘imi va xonalar taqsimoti
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                    <div>
                      <label className={LABEL_CLASS}>2024 Mehm.</label>
                      <input
                        type="number"
                        value={draft.hotelCapacity.y2024Hotels}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hotelCapacity: {
                              ...p.hotelCapacity,
                              y2024Hotels: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2024 Xona</label>
                      <input
                        type="number"
                        value={draft.hotelCapacity.y2024Rooms}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hotelCapacity: {
                              ...p.hotelCapacity,
                              y2024Rooms: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2024 O‘rin</label>
                      <input
                        type="number"
                        value={draft.hotelCapacity.y2024Beds}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hotelCapacity: {
                              ...p.hotelCapacity,
                              y2024Beds: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2025 Mehm.</label>
                      <input
                        type="number"
                        value={draft.hotelCapacity.y2025Hotels}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hotelCapacity: {
                              ...p.hotelCapacity,
                              y2025Hotels: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2025 Xona</label>
                      <input
                        type="number"
                        value={draft.hotelCapacity.y2025Rooms}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hotelCapacity: {
                              ...p.hotelCapacity,
                              y2025Rooms: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>2025 O‘rin</label>
                      <input
                        type="number"
                        value={draft.hotelCapacity.y2025Beds}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            hotelCapacity: {
                              ...p.hotelCapacity,
                              y2025Beds: parseNum(e.target.value),
                            },
                          }))
                        }
                        className={NUM_INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <span className={LABEL_CLASS}>Xona soni bo‘yicha taqsimot</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((p) => ({
                            ...p,
                            hotelCapacity: {
                              ...p.hotelCapacity,
                              distribution: [
                                ...p.hotelCapacity.distribution,
                                { bracket: 'Yangi oraliq', hotels2024: 0, hotels2025: 0 },
                              ],
                            },
                          }))
                        }
                        className="text-xs font-semibold text-[#1B5E43] hover:underline cursor-pointer"
                      >
                        + Oraliq qo‘shish
                      </button>
                    </div>
                    {draft.hotelCapacity.distribution.map((dist, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          value={dist.bracket}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              hotelCapacity: {
                                ...p.hotelCapacity,
                                distribution: p.hotelCapacity.distribution.map((d, i) =>
                                  i === idx ? { ...d, bracket: e.target.value } : d
                                ),
                              },
                            }))
                          }
                          className={`col-span-5 ${INPUT_CLASS}`}
                        />
                        <input
                          type="number"
                          value={dist.hotels2024}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              hotelCapacity: {
                                ...p.hotelCapacity,
                                distribution: p.hotelCapacity.distribution.map((d, i) =>
                                  i === idx ? { ...d, hotels2024: parseNum(e.target.value) } : d
                                ),
                              },
                            }))
                          }
                          className={`col-span-3 ${NUM_INPUT_CLASS}`}
                        />
                        <input
                          type="number"
                          value={dist.hotels2025}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              hotelCapacity: {
                                ...p.hotelCapacity,
                                distribution: p.hotelCapacity.distribution.map((d, i) =>
                                  i === idx ? { ...d, hotels2025: parseNum(e.target.value) } : d
                                ),
                              },
                            }))
                          }
                          className={`col-span-3 ${NUM_INPUT_CLASS}`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              hotelCapacity: {
                                ...p.hotelCapacity,
                                distribution: p.hotelCapacity.distribution.filter(
                                  (_, i) => i !== idx
                                ),
                              },
                            }))
                          }
                          className="col-span-1 p-2 text-[#8B1E1E] hover:bg-[#FDF2F2] rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB: HOTELS DIRECTORIES ==================== */}
            {adminTab === 'hotels' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5 border-b border-[#DED9CD] pb-3">
                  {(
                    [
                      { id: 'star', label: `Yulduzli (${draft.starHotels.length})` },
                      { id: 'catalogue', label: `Katalog (${draft.certifiedCatalogue.length})` },
                      { id: 'registry', label: `Davlat reyestri (${draft.officialRegistry.length})` },
                      { id: 'halal', label: `Halal-Friendly (${draft.halalHotels.length})` },
                      { id: 'brands', label: `Xalqaro (${draft.internationalBrands.length})` },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setHotelSubTab(st.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        hotelSubTab === st.id
                          ? 'bg-[#0F2E22] text-white'
                          : 'bg-white border border-[#DED9CD] text-[#314038] hover:bg-[#EEF4EF]'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                {/* Star Hotels */}
                {hotelSubTab === 'star' && (
                  <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                        Yulduzli mehmonxonalar
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((p) => ({
                            ...p,
                            starHotels: [
                              ...p.starHotels,
                              {
                                id: `star-${Date.now()}`,
                                name: 'Yangi mehmonxona',
                                stars: 3,
                                address: 'Andijon shahri',
                                monogram: 'YM',
                                photo: null,
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Qo‘shish
                      </button>
                    </div>
                    {draft.starHotels.map((h) => (
                      <div
                        key={h.id}
                        className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7]"
                      >
                        <input
                          type="text"
                          value={h.name}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              starHotels: p.starHotels.map((x) =>
                                x.id === h.id ? { ...x, name: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-4 ${INPUT_CLASS}`}
                          placeholder="Nomi"
                        />
                        <select
                          value={h.stars}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              starHotels: p.starHotels.map((x) =>
                                x.id === h.id
                                  ? { ...x, stars: (Number(e.target.value) === 4 ? 4 : 3) }
                                  : x
                              ),
                            }))
                          }
                          className={`col-span-2 ${INPUT_CLASS}`}
                        >
                          <option value={4}>4 yulduz</option>
                          <option value={3}>3 yulduz</option>
                        </select>
                        <input
                          type="text"
                          value={h.address}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              starHotels: p.starHotels.map((x) =>
                                x.id === h.id ? { ...x, address: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-4 ${INPUT_CLASS}`}
                          placeholder="Manzil"
                        />
                        <input
                          type="text"
                          maxLength={3}
                          value={h.monogram}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              starHotels: p.starHotels.map((x) =>
                                x.id === h.id ? { ...x, monogram: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-1 ${INPUT_CLASS}`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              starHotels: p.starHotels.filter((x) => x.id !== h.id),
                            }))
                          }
                          className="col-span-1 p-2 text-[#8B1E1E] hover:bg-[#FDF2F2] rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Certified Catalogue */}
                {hotelSubTab === 'catalogue' && (
                  <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                        Sanatori.uz katalogi
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((p) => ({
                            ...p,
                            certifiedCatalogue: [
                              ...p.certifiedCatalogue,
                              {
                                id: Date.now(),
                                name: 'Yangi obyekt',
                                source: 'Sanatori.uz katalogi',
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Qo‘shish
                      </button>
                    </div>
                    {draft.certifiedCatalogue.map((item) => (
                      <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              certifiedCatalogue: p.certifiedCatalogue.map((x) =>
                                x.id === item.id ? { ...x, name: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-6 ${INPUT_CLASS}`}
                        />
                        <input
                          type="text"
                          value={item.source}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              certifiedCatalogue: p.certifiedCatalogue.map((x) =>
                                x.id === item.id ? { ...x, source: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-5 ${INPUT_CLASS}`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              certifiedCatalogue: p.certifiedCatalogue.filter(
                                (x) => x.id !== item.id
                              ),
                            }))
                          }
                          className="col-span-1 p-2 text-[#8B1E1E] hover:bg-[#FDF2F2] rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Official Registry */}
                {hotelSubTab === 'registry' && (
                  <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                        Rasmiy davlat reyestri
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((p) => ({
                            ...p,
                            officialRegistry: [
                              ...p.officialRegistry,
                              {
                                id: Date.now(),
                                name: 'YANGI MEHMONXONA',
                                rooms: 20,
                                validUntil: '31.12.2028 gacha',
                                validUntilSort: '2028-12-31',
                                location: null,
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Qo‘shish
                      </button>
                    </div>
                    {draft.officialRegistry.map((item) => (
                      <div
                        key={item.id}
                        className="grid grid-cols-12 gap-2 items-center p-2 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7]"
                      >
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              officialRegistry: p.officialRegistry.map((x) =>
                                x.id === item.id ? { ...x, name: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-4 ${INPUT_CLASS}`}
                        />
                        <input
                          type="number"
                          value={item.rooms}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              officialRegistry: p.officialRegistry.map((x) =>
                                x.id === item.id ? { ...x, rooms: parseNum(e.target.value) } : x
                              ),
                            }))
                          }
                          className={`col-span-2 ${NUM_INPUT_CLASS}`}
                          placeholder="Xona"
                        />
                        <input
                          type="text"
                          value={item.validUntil}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              officialRegistry: p.officialRegistry.map((x) =>
                                x.id === item.id ? { ...x, validUntil: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-3 ${INPUT_CLASS}`}
                          placeholder="Muddat"
                        />
                        <input
                          type="text"
                          value={item.validUntilSort}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              officialRegistry: p.officialRegistry.map((x) =>
                                x.id === item.id ? { ...x, validUntilSort: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-2 ${NUM_INPUT_CLASS}`}
                          placeholder="YYYY-MM-DD"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              officialRegistry: p.officialRegistry.filter((x) => x.id !== item.id),
                            }))
                          }
                          className="col-span-1 p-2 text-[#8B1E1E] hover:bg-[#FDF2F2] rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Halal-Friendly */}
                {hotelSubTab === 'halal' && (
                  <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                        Halal-Friendly mehmonxonalar
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((p) => ({
                            ...p,
                            halalHotels: [
                              ...p.halalHotels,
                              {
                                id: Date.now(),
                                name: 'Yangi mehmonxona',
                                halalInfo: 'Halal nonushta va taomlar mavjud',
                                status: 'Halal-Friendly',
                                noteType: 'taomlar',
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Qo‘shish
                      </button>
                    </div>
                    {draft.halalHotels.map((item) => (
                      <div
                        key={item.id}
                        className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7]"
                      >
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              halalHotels: p.halalHotels.map((x) =>
                                x.id === item.id ? { ...x, name: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-3 ${INPUT_CLASS}`}
                        />
                        <input
                          type="text"
                          value={item.halalInfo}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              halalHotels: p.halalHotels.map((x) =>
                                x.id === item.id ? { ...x, halalInfo: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-6 ${INPUT_CLASS}`}
                        />
                        <select
                          value={item.noteType}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              halalHotels: p.halalHotels.map((x) =>
                                x.id === item.id
                                  ? {
                                      ...x,
                                      noteType:
                                        e.target.value === 'nonushta' ? 'nonushta' : 'taomlar',
                                    }
                                  : x
                              ),
                            }))
                          }
                          className={`col-span-2 ${INPUT_CLASS}`}
                        >
                          <option value="taomlar">Taomlar</option>
                          <option value="nonushta">Nonushta</option>
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              halalHotels: p.halalHotels.filter((x) => x.id !== item.id),
                            }))
                          }
                          className="col-span-1 p-2 text-[#8B1E1E] hover:bg-[#FDF2F2] rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* International Brands */}
                {hotelSubTab === 'brands' && (
                  <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                        Xalqaro mehmonxona brendlari
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((p) => ({
                            ...p,
                            internationalBrands: [
                              ...p.internationalBrands,
                              {
                                id: Date.now(),
                                name: 'Yangi xalqaro mehmonxona',
                                brand: 'Brend nomi',
                                statusDescription: 'Xalqaro tarmoq nomi ostida faoliyat yuritadi',
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Qo‘shish
                      </button>
                    </div>
                    {draft.internationalBrands.map((item) => (
                      <div
                        key={item.id}
                        className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7]"
                      >
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              internationalBrands: p.internationalBrands.map((x) =>
                                x.id === item.id ? { ...x, name: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-4 ${INPUT_CLASS}`}
                        />
                        <input
                          type="text"
                          value={item.brand}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              internationalBrands: p.internationalBrands.map((x) =>
                                x.id === item.id ? { ...x, brand: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-2 ${INPUT_CLASS}`}
                        />
                        <input
                          type="text"
                          value={item.statusDescription}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              internationalBrands: p.internationalBrands.map((x) =>
                                x.id === item.id ? { ...x, statusDescription: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-5 ${INPUT_CLASS}`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              internationalBrands: p.internationalBrands.filter(
                                (x) => x.id !== item.id
                              ),
                            }))
                          }
                          className="col-span-1 p-2 text-[#8B1E1E] hover:bg-[#FDF2F2] rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ==================== TAB: 2026 STATS ==================== */}
            {adminTab === 'stats2026' && (
              <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-6">
                <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                  2026-yil statistikasi va maqsadli ko‘rsatkichlar
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={LABEL_CLASS}>2026 Q1 Xorijiy (nafar)</label>
                    <input
                      type="number"
                      value={draft.stats2026.q1Foreign}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: { ...p.stats2026, q1Foreign: parseNum(e.target.value) },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>2026 Q1 Mahalliy (nafar)</label>
                    <input
                      type="number"
                      value={draft.stats2026.q1Domestic}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: { ...p.stats2026, q1Domestic: parseNum(e.target.value) },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>2026 Q1 Eksport ($ mln)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={draft.stats2026.q1ExportsUsdMln}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: { ...p.stats2026, q1ExportsUsdMln: parseNum(e.target.value) },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>2026 Reja Xorijiy (nafar)</label>
                    <input
                      type="number"
                      value={draft.stats2026.targetForeign}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: { ...p.stats2026, targetForeign: parseNum(e.target.value) },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>2026 Reja Mahalliy (nafar)</label>
                    <input
                      type="number"
                      value={draft.stats2026.targetDomestic}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: { ...p.stats2026, targetDomestic: parseNum(e.target.value) },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>2026 Reja Eksport ($ mln)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={draft.stats2026.targetExportsUsdMln}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: {
                            ...p.stats2026,
                            targetExportsUsdMln: parseNum(e.target.value),
                          },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>2025 Baza Xorijiy (nafar)</label>
                    <input
                      type="number"
                      value={draft.stats2026.base2025Foreign}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: { ...p.stats2026, base2025Foreign: parseNum(e.target.value) },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>2025 Baza Eksport ($ mln)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={draft.stats2026.base2025ExportsUsdMln}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: {
                            ...p.stats2026,
                            base2025ExportsUsdMln: parseNum(e.target.value),
                          },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>SIAT 2025 ixtisoslashgan (ta)</label>
                    <input
                      type="number"
                      value={draft.stats2026.siat2025Specialized}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: {
                            ...p.stats2026,
                            siat2025Specialized: parseNum(e.target.value),
                          },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Yan 2026 bozor xizm. (mlrd so‘m)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={draft.stats2026.marketServicesVolumeBlns}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: {
                            ...p.stats2026,
                            marketServicesVolumeBlns: parseNum(e.target.value),
                          },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Yan 2026 o‘sish (%)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={draft.stats2026.marketServicesGrowthPct}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          stats2026: {
                            ...p.stats2026,
                            marketServicesGrowthPct: parseNum(e.target.value),
                          },
                        }))
                      }
                      className={NUM_INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ==================== TAB: CONCLUSIONS & SOURCES ==================== */}
            {adminTab === 'meta' && (
              <div className="space-y-6">
                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                      Asosiy xulosalar ({draft.conclusions.length} ta)
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((p) => ({
                          ...p,
                          conclusions: [
                            ...p.conclusions,
                            {
                              index: String(p.conclusions.length + 1).padStart(2, '0'),
                              title: 'Yangi xulosa sarlavhasi',
                              metric: 'Ko‘rsatkich',
                              body: 'Tahliliy izoh matni.',
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Xulosa qo‘shish
                    </button>
                  </div>

                  {draft.conclusions.map((c, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7] space-y-2"
                    >
                      <div className="grid grid-cols-12 gap-2">
                        <input
                          type="text"
                          value={c.index}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              conclusions: p.conclusions.map((x, i) =>
                                i === idx ? { ...x, index: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-2 ${NUM_INPUT_CLASS}`}
                        />
                        <input
                          type="text"
                          value={c.title}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              conclusions: p.conclusions.map((x, i) =>
                                i === idx ? { ...x, title: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-5 ${INPUT_CLASS}`}
                        />
                        <input
                          type="text"
                          value={c.metric}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              conclusions: p.conclusions.map((x, i) =>
                                i === idx ? { ...x, metric: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-4 ${INPUT_CLASS}`}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              conclusions: p.conclusions.filter((_, i) => i !== idx),
                            }))
                          }
                          className="col-span-1 p-2 text-[#8B1E1E] hover:bg-[#FDF2F2] rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={c.body}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            conclusions: p.conclusions.map((x, i) =>
                              i === idx ? { ...x, body: e.target.value } : x
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-[#DED9CD] rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-[#0F2E22]">
                      Rasmiy manbalar ({draft.sources.length} ta)
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((p) => ({
                          ...p,
                          sources: [
                            ...p.sources,
                            {
                              id: `src-${Date.now()}`,
                              title: 'Yangi manba',
                              reportingPeriod: '2026-yil',
                              dataStatus: 'Rasmiy ma’lumot',
                              sourceName: 'Manba nomi',
                              note: '',
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2E22] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Manba qo‘shish
                    </button>
                  </div>

                  {draft.sources.map((src) => (
                    <div
                      key={src.id}
                      className="p-3.5 rounded-lg bg-[#FAF9F5] border border-[#E6E2D7] space-y-2"
                    >
                      <div className="grid grid-cols-12 gap-2">
                        <input
                          type="text"
                          value={src.title}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              sources: p.sources.map((x) =>
                                x.id === src.id ? { ...x, title: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-5 ${INPUT_CLASS}`}
                          placeholder="Sarlavha"
                        />
                        <input
                          type="text"
                          value={src.reportingPeriod}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              sources: p.sources.map((x) =>
                                x.id === src.id ? { ...x, reportingPeriod: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-3 ${INPUT_CLASS}`}
                          placeholder="Davr"
                        />
                        <input
                          type="text"
                          value={src.dataStatus}
                          onChange={(e) =>
                            updateDraft((p) => ({
                              ...p,
                              sources: p.sources.map((x) =>
                                x.id === src.id ? { ...x, dataStatus: e.target.value } : x
                              ),
                            }))
                          }
                          className={`col-span-3 ${INPUT_CLASS}`}
                          placeholder="Holati"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => ({
                              ...p,
                              sources: p.sources.filter((x) => x.id !== src.id),
                            }))
                          }
                          className="col-span-1 p-2 text-[#8B1E1E] hover:bg-[#FDF2F2] rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={src.note || ''}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            sources: p.sources.map((x) =>
                              x.id === src.id ? { ...x, note: e.target.value } : x
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                        placeholder="Izoh"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== TAB: PIN SECURITY ==================== */}
            {adminTab === 'security' && (
              <div className="max-w-md mx-auto bg-white border border-[#DED9CD] rounded-xl p-6 space-y-5">
                <div className="text-center space-y-1">
                  <KeyRound className="w-8 h-8 text-[#B89242] mx-auto" />
                  <h3 className="font-display text-xl font-semibold text-[#0F2E22]">
                    3 xonali PIN-kodni o‘zgartirish
                  </h3>
                  <p className="text-xs text-[#5E6B63]">
                    PIN-kod serverda xeshlangan holda xavfsiz saqlanadi.
                  </p>
                </div>

                {!adminStatus.canChangePin ? (
                  <div className="p-4 rounded-lg bg-[#FAF6EC] border border-[#E5D7B1] text-xs text-[#5C4A1E] leading-relaxed">
                    Hozirda PIN-kod server muhit sozlamasi (<code className="font-mono">ADMIN_PIN</code>) orqali boshqarilmoqda. Uni o‘zgartirish uchun muhit sozlamalarini yangilang.
                  </div>
                ) : (
                  <form onSubmit={handleChangePinSubmit} className="space-y-5">
                    <PinDigitsInput
                      label="Joriy 3 xonali PIN"
                      value={curPin}
                      onChange={setCurPin}
                      disabled={pinBusy}
                    />
                    <PinDigitsInput
                      label="Yangi 3 xonali PIN"
                      value={newPin}
                      onChange={setNewPin}
                      disabled={pinBusy}
                    />

                    {pinChangeMsg && (
                      <div
                        className={`p-3 rounded-lg text-xs font-medium text-center ${
                          pinChangeMsg.ok
                            ? 'bg-[#E5F2EA] text-[#0F2E22]'
                            : 'bg-[#FDF2F2] text-[#8B1E1E]'
                        }`}
                      >
                        {pinChangeMsg.text}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={pinBusy || curPin.length < 3 || newPin.length < 3}
                      className="w-full py-2.5 rounded-lg bg-[#0F2E22] text-white text-sm font-semibold hover:bg-[#1B5E43] disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      {pinBusy ? 'Yangilanmoqda...' : 'Yangi PIN-kodni saqlash'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
