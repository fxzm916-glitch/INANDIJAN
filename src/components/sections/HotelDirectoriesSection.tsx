import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpDown,
  Building2,
  Globe,
  MapPin,
  Pencil,
  Search,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { SafeImage, SectionHeader, SourceFooterStrip } from '../ui/SectionPrimitives';

interface HotelModalData {
  name: string;
  categoryLabel: string;
  stars?: number;
  address?: string | null;
  rooms?: number | null;
  validUntil?: string | null;
  brand?: string | null;
  halalStatus?: string | null;
  halalInfo?: string | null;
  source: string;
  note?: string;
}

type SortField = 'name' | 'rooms' | 'validUntilSort';

export function HotelDirectoriesSection() {
  const { content, isAdmin, openAdmin } = useSiteContent();

  const [starSearch, setStarSearch] = useState('');
  const [starFilter, setStarFilter] = useState<'all' | 4 | 3>('all');

  const [catSearch, setCatSearch] = useState('');
  const [catSortAsc, setCatSortAsc] = useState(true);

  const [regSearch, setRegSearch] = useState('');
  const [regSortField, setRegSortField] = useState<SortField>('rooms');
  const [regSortAsc, setRegSortAsc] = useState(false);

  const [halalSearch, setHalalSearch] = useState('');
  const [halalFilter, setHalalFilter] = useState<'all' | 'taomlar' | 'nonushta'>('all');

  const [activeHotel, setActiveHotel] = useState<HotelModalData | null>(null);

  useEffect(() => {
    if (!activeHotel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveHotel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeHotel]);

  const filteredStarHotels = useMemo(() => {
    return content.starHotels.filter((h) => {
      const matchesStar = starFilter === 'all' || h.stars === starFilter;
      const q = starSearch.trim().toLowerCase();
      const matchesText =
        !q || h.name.toLowerCase().includes(q) || h.address.toLowerCase().includes(q);
      return matchesStar && matchesText;
    });
  }, [content.starHotels, starFilter, starSearch]);

  const filteredCatalogue = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    const list = content.certifiedCatalogue.filter(
      (h) => !q || h.name.toLowerCase().includes(q)
    );
    return [...list].sort((a, b) =>
      catSortAsc ? a.name.localeCompare(b.name, 'uz') : b.name.localeCompare(a.name, 'uz')
    );
  }, [content.certifiedCatalogue, catSearch, catSortAsc]);

  const maxRegistryRooms = useMemo(
    () => Math.max(1, ...content.officialRegistry.map((r) => r.rooms)),
    [content.officialRegistry]
  );

  const filteredRegistry = useMemo(() => {
    const q = regSearch.trim().toLowerCase();
    const list = content.officialRegistry.filter(
      (h) => !q || h.name.toLowerCase().includes(q) || h.validUntil.toLowerCase().includes(q)
    );
    return [...list].sort((a, b) => {
      let cmp = 0;
      if (regSortField === 'rooms') {
        cmp = a.rooms - b.rooms;
      } else if (regSortField === 'name') {
        cmp = a.name.localeCompare(b.name, 'uz');
      } else {
        cmp = a.validUntilSort.localeCompare(b.validUntilSort);
      }
      return regSortAsc ? cmp : -cmp;
    });
  }, [content.officialRegistry, regSearch, regSortField, regSortAsc]);

  const filteredHalal = useMemo(() => {
    const q = halalSearch.trim().toLowerCase();
    return content.halalHotels.filter((h) => {
      const matchesType = halalFilter === 'all' || h.noteType === halalFilter;
      const matchesText =
        !q || h.name.toLowerCase().includes(q) || h.halalInfo.toLowerCase().includes(q);
      return matchesType && matchesText;
    });
  }, [content.halalHotels, halalSearch, halalFilter]);

  const toggleRegSort = (field: SortField) => {
    if (regSortField === field) {
      setRegSortAsc((v) => !v);
    } else {
      setRegSortField(field);
      setRegSortAsc(field === 'name');
    }
  };

  return (
    <>
      {/* SECTION 10: STAR-RATED HOTELS */}
      <section
        id="yulduzli-mehmonxonalar"
        className="relative overflow-hidden bg-[#FFFFFF] py-20 lg:py-28"
      >
        <SectionBackdrop
          imageUrl={content.sectionBackgrounds['yulduzli-mehmonxonalar']}
          tone="light-white"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              chapter="05. Yulduzli toifalar"
              title="Yulduz toifasi ko‘rsatilgan mehmonxonalar"
              subtitle="Andijon viloyatida yulduz darajasi va manzili ko‘rsatilgan mehmonxonalar katalogi. Batafsil ko‘rish uchun kartani tanlang."
            />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => openAdmin('hotels')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors cursor-pointer no-print"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Tahrirlash</span>
                </button>
              )}

              <div className="relative">
                <Search className="w-4 h-4 text-[#5E6B63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={starSearch}
                  onChange={(e) => setStarSearch(e.target.value)}
                  placeholder="Mehmonxona yoki manzil..."
                  aria-label="Yulduzli mehmonxonalarni qidirish"
                  className="pl-10 pr-4 py-2.5 text-sm bg-[#FCFBF8]/95 border border-[#171C19]/15 rounded-lg focus:outline-none focus:border-[#1B5E43] w-full sm:w-56"
                />
              </div>

              <div className="inline-flex items-center p-1 bg-[#F7F4EC] border border-[#171C19]/10 rounded-lg">
                {(
                  [
                    { id: 'all', label: `Barchasi (${content.starHotels.length})` },
                    { id: 4, label: '4 yulduz' },
                    { id: 3, label: '3 yulduz' },
                  ] as const
                ).map((btn) => (
                  <button
                    key={String(btn.id)}
                    type="button"
                    onClick={() => setStarFilter(btn.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      starFilter === btn.id
                        ? 'bg-[#0F2E22] text-[#FCFBF8]'
                        : 'text-[#4C5952] hover:text-[#171C19]'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredStarHotels.length === 0 ? (
            <div className="mt-10 p-10 text-center rounded-2xl bg-[#FCFBF8]/92 border border-[#171C19]/10">
              <p className="text-sm text-[#4C5952]">
                So‘rov bo‘yicha yulduzli mehmonxona topilmadi.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStarSearch('');
                  setStarFilter('all');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F2E22] text-[#FCFBF8] cursor-pointer"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredStarHotels.map((hotel, idx) => (
                <motion.button
                  key={hotel.id}
                  type="button"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                  onClick={() =>
                    setActiveHotel({
                      name: hotel.name,
                      categoryLabel: 'Yulduz toifasi ko‘rsatilgan mehmonxona',
                      stars: hotel.stars,
                      address: hotel.address,
                      rooms: null,
                      validUntil: null,
                      source: 'Taqdim etilgan yulduzli mehmonxonalar ro‘yxati',
                    })
                  }
                  className="group text-left rounded-2xl overflow-hidden bg-[#FCFBF8]/95 backdrop-blur-xs border border-[#171C19]/10 hover:border-[#B89242] transition-colors flex flex-col cursor-pointer"
                >
                  {hotel.photo ? (
                    <div className="relative h-44 w-full overflow-hidden bg-[#0F2E22]">
                      <SafeImage
                        src={hotel.photo}
                        alt={hotel.name}
                        title={hotel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#091D15]/75 via-transparent to-transparent" />
                      <div
                        className="absolute top-3 right-3 flex items-center gap-0.5 bg-[#091D15]/70 backdrop-blur-xs px-2 py-1 rounded-md"
                        aria-label={`${hotel.stars} yulduz`}
                      >
                        {Array.from({ length: hotel.stars }).map((_, s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-[#D1B067] text-[#D1B067]" />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-44 w-full bg-gradient-to-br from-[#0F2E22] via-[#164030] to-[#1D4E3A] p-6 flex flex-col justify-between overflow-hidden">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#D1B067] tabular-nums">
                          {String(idx + 1).padStart(2, '0')} · ANDIJON
                        </span>
                        <div className="flex items-center gap-0.5" aria-label={`${hotel.stars} yulduz`}>
                          {Array.from({ length: hotel.stars }).map((_, s) => (
                            <Star key={s} className="w-4 h-4 fill-[#D1B067] text-[#D1B067]" />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-end justify-between">
                        <span className="font-display text-4xl font-semibold text-[#FCFBF8]/90 tracking-tight group-hover:text-[#E4C782] transition-colors">
                          {hotel.monogram}
                        </span>
                        <span className="text-xs font-medium text-[#D3DDD7]">
                          {hotel.stars} yulduz
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#171C19] group-hover:text-[#1B5E43] transition-colors">
                        {hotel.name}
                      </h3>
                      <p className="mt-2.5 flex items-start gap-2 text-xs text-[#4C5952] leading-relaxed">
                        <MapPin className="w-3.5 h-3.5 text-[#99762F] shrink-0 mt-0.5" />
                        <span>{hotel.address}</span>
                      </p>
                    </div>
                    <p className="mt-5 pt-3 border-t border-[#171C19]/8 text-xs font-medium text-[#1B5E43]">
                      Batafsil ma’lumot →
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          )}

          <SourceFooterStrip
            reportingPeriod="Joriy taqdim etilgan ma’lumotlar"
            dataStatus={`Yulduz toifasi ko‘rsatilgan ${content.starHotels.length} ta mehmonxona`}
            sourceName="Taqdim etilgan Andijon viloyati yulduzli mehmonxonalar ro‘yxati"
          />
        </div>
      </section>

      {/* SECTIONS 11 & 12: CERTIFIED CATALOGUE & OFFICIAL REGISTRY */}
      <section
        id="sertifikatlangan-mehmonxonalar"
        className="relative overflow-hidden bg-[#F7F4EC] py-20 lg:py-28 border-t border-[#171C19]/8"
      >
        <SectionBackdrop
          imageUrl={content.sectionBackgrounds['sertifikatlangan-mehmonxonalar']}
          tone="light-ivory"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              chapter="06. Sertifikatlangan obyektlar · Sanatori.uz katalogi"
              title="Sertifikatlangan joylashtirish vositalari"
              subtitle={`Sanatori.uz katalogida O‘zbekistonning sertifikatlangan joylashtirish vositalari reyestriga kiritilgan deb ko‘rsatilgan ${content.certifiedCatalogue.length} ta obyekt ro‘yxati.`}
            />

            <div className="flex flex-wrap items-center gap-3">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => openAdmin('hotels')}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors cursor-pointer no-print"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Tahrirlash</span>
                </button>
              )}
              <div className="relative">
                <Search className="w-4 h-4 text-[#5E6B63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={catSearch}
                  onChange={(e) => setCatSearch(e.target.value)}
                  placeholder="Katalogdan qidirish..."
                  aria-label="Sanatori.uz katalogidan qidirish"
                  className="pl-10 pr-4 py-2.5 text-sm bg-[#FFFFFF]/95 border border-[#171C19]/15 rounded-lg focus:outline-none focus:border-[#1B5E43] w-full sm:w-60"
                />
              </div>
              <button
                type="button"
                onClick={() => setCatSortAsc((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold bg-[#FFFFFF]/95 border border-[#171C19]/15 rounded-lg text-[#171C19] hover:border-[#1B5E43] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>{catSortAsc ? 'A–Z' : 'Z–A'}</span>
              </button>
            </div>
          </div>

          <p className="mt-5 text-xs text-[#5E6B63]">
            Izoh: Ushbu katalog ro‘yxati quyida keltirilgan Rasmiy davlat reyestri jadvalidan alohida yuritiladi.
          </p>

          {filteredCatalogue.length === 0 ? (
            <div className="mt-8 p-8 text-center rounded-2xl bg-[#FFFFFF]/92 border border-[#171C19]/10">
              <p className="text-sm text-[#4C5952]">Katalogda mos obyekt topilmadi.</p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredCatalogue.map((item, idx) => (
                <motion.button
                  key={`${item.id}-${item.name}`}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() =>
                    setActiveHotel({
                      name: item.name,
                      categoryLabel: 'Sertifikatlangan joylashtirish vositasi (katalog)',
                      address: null,
                      rooms: null,
                      validUntil: null,
                      source: 'Sanatori.uz katalogi — sertifikatlangan joylashtirish vositalari ro‘yxati',
                    })
                  }
                  className="group text-left p-5 rounded-xl bg-[#FFFFFF]/92 backdrop-blur-xs border border-[#171C19]/10 hover:border-[#1B5E43] transition-colors flex flex-col justify-between cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-[#7A8780] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#1B5E43] opacity-70 group-hover:opacity-100 shrink-0" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-medium text-[#171C19] group-hover:text-[#1B5E43] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#5E6B63]">
                    {item.source} · Sertifikatlangan ro‘yxat
                  </p>
                </motion.button>
              ))}
            </div>
          )}

          <div className="my-16 border-t border-[#171C19]/15" />

          {/* PART B: OFFICIAL STATE REGISTRY */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              chapter="07. Rasmiy davlat reyestri · Sertifikatlash markazi"
              title="Rasmiy davlat reyestrida qayd etilgan Andijon mehmonxonalari"
              subtitle={`O‘zbekiston Turizm xizmatlarini sertifikatlash markazi — joylashtirish vositalari reyestridagi ${content.officialRegistry.length} ta mehmonxona, xona soni va sertifikat amal qilish muddatlari.`}
            />

            <div className="relative">
              <Search className="w-4 h-4 text-[#5E6B63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={regSearch}
                onChange={(e) => setRegSearch(e.target.value)}
                placeholder="Reyestrdan qidirish..."
                aria-label="Rasmiy davlat reyestridan qidirish"
                className="pl-10 pr-4 py-2.5 text-sm bg-[#FFFFFF]/95 border border-[#171C19]/15 rounded-lg focus:outline-none focus:border-[#1B5E43] w-full sm:w-64"
              />
            </div>
          </div>

          <div className="mt-8 bg-[#FFFFFF]/95 backdrop-blur-sm rounded-2xl border border-[#171C19]/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[740px]">
                <thead>
                  <tr className="bg-[#FCFBF8] text-xs text-[#5E6B63] border-b border-[#171C19]/10">
                    <th className="py-3.5 pl-6 pr-3 text-left font-medium w-12">№</th>
                    <th className="py-3.5 px-3 text-left font-medium">
                      <button
                        type="button"
                        onClick={() => toggleRegSort('name')}
                        className="inline-flex items-center gap-1.5 hover:text-[#171C19] cursor-pointer"
                      >
                        <span>Mehmonxona</span>
                        <ArrowUpDown className="w-3.5 h-3.5" />
                      </button>
                    </th>
                    <th className="py-3.5 px-3 text-right font-medium">
                      <button
                        type="button"
                        onClick={() => toggleRegSort('rooms')}
                        className="inline-flex items-center gap-1.5 hover:text-[#171C19] cursor-pointer ml-auto"
                      >
                        <span>Reyestrdagi xona soni</span>
                        <ArrowUpDown className="w-3.5 h-3.5" />
                      </button>
                    </th>
                    <th className="py-3.5 px-3 text-left font-medium">
                      <button
                        type="button"
                        onClick={() => toggleRegSort('validUntilSort')}
                        className="inline-flex items-center gap-1.5 hover:text-[#171C19] cursor-pointer"
                      >
                        <span>Sertifikat amal qilish muddati</span>
                        <ArrowUpDown className="w-3.5 h-3.5" />
                      </button>
                    </th>
                    <th className="py-3.5 pl-3 pr-6 text-left font-medium">Manzil</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171C19]/8">
                  {filteredRegistry.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-sm text-[#5E6B63]">
                        Qidiruv bo‘yicha reyestr yozuvi topilmadi.
                      </td>
                    </tr>
                  ) : (
                    filteredRegistry.map((row, idx) => {
                      const barPct = Math.round((row.rooms / maxRegistryRooms) * 100);
                      return (
                        <tr
                          key={`${row.id}-${row.name}`}
                          onClick={() =>
                            setActiveHotel({
                              name: row.name,
                              categoryLabel: 'Rasmiy davlat reyestri yozuvi',
                              rooms: row.rooms,
                              validUntil: row.validUntil,
                              address: row.location,
                              source:
                                'O‘zbekiston Turizm xizmatlarini sertifikatlash markazi — joylashtirish vositalari reyestri',
                            })
                          }
                          className="hover:bg-[#EEF4EF]/60 transition-colors cursor-pointer"
                        >
                          <td className="py-4 pl-6 pr-3 font-mono text-xs text-[#7A8780] tabular-nums">
                            {idx + 1}
                          </td>
                          <td className="py-4 px-3 font-semibold text-[#171C19]">{row.name}</td>
                          <td className="py-4 px-3 text-right">
                            <div className="inline-flex items-center gap-3 justify-end">
                              <div className="hidden sm:block w-24 h-1.5 bg-[#EBE5D8] rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#1B5E43] rounded-full"
                                  style={{ width: `${Math.max(8, barPct)}%` }}
                                />
                              </div>
                              <span className="font-mono font-semibold text-[#171C19] tabular-nums w-12 text-right">
                                {row.rooms} ta
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-3 font-mono text-xs text-[#1B5E43] font-medium tabular-nums">
                            {row.validUntil} · Amaldagi sertifikat
                          </td>
                          <td className="py-4 pl-3 pr-6 text-xs text-[#7A8780]">
                            {row.location ?? 'Ma’lumot keltirilmagan'}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <SourceFooterStrip
            reportingPeriod="Joriy katalog va amaldagi davlat reyestri"
            dataStatus={`${content.certifiedCatalogue.length} ta katalog obyekti · ${content.officialRegistry.length} ta rasmiy reyestr yozuvi`}
            sourceName="Sanatori.uz katalogi · O‘zbekiston Turizm xizmatlarini sertifikatlash markazi"
          />
        </div>
      </section>

      {/* SECTION 13: HALAL-FRIENDLY HOTELS */}
      <section
        id="halal-mehmonxonalar"
        className="relative overflow-hidden bg-[#EEF4EF] py-20 lg:py-28 border-t border-[#171C19]/8"
      >
        <SectionBackdrop
          imageUrl={content.sectionBackgrounds['halal-mehmonxonalar']}
          tone="light-sage"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              chapter="08. Musulmon sayyohlar uchun qulaylik"
              title="Halal va Halal-Friendly mehmonxonalar"
              subtitle="Bronlash platformalari va ochiq ma’lumotlarda halal taomlar yoki halal nonushta mavjudligi qayd etilgan Andijon joylashtirish obyektlari."
            />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => openAdmin('hotels')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors cursor-pointer no-print"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Tahrirlash</span>
                </button>
              )}
              <div className="relative">
                <Search className="w-4 h-4 text-[#5E6B63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={halalSearch}
                  onChange={(e) => setHalalSearch(e.target.value)}
                  placeholder="Mehmonxona qidirish..."
                  aria-label="Halal-Friendly mehmonxonalarni qidirish"
                  className="pl-10 pr-4 py-2.5 text-sm bg-[#FFFFFF]/95 border border-[#171C19]/15 rounded-lg focus:outline-none focus:border-[#1B5E43] w-full sm:w-52"
                />
              </div>

              <div className="inline-flex items-center p-1 bg-[#FFFFFF]/95 border border-[#171C19]/10 rounded-lg">
                {(
                  [
                    { id: 'all', label: `Barchasi (${content.halalHotels.length})` },
                    { id: 'taomlar', label: 'Halal taomlar' },
                    { id: 'nonushta', label: 'Halal nonushta' },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setHalalFilter(btn.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      halalFilter === btn.id
                        ? 'bg-[#0F2E22] text-[#FCFBF8]'
                        : 'text-[#4C5952] hover:text-[#171C19]'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 p-5 rounded-xl bg-[#FFFFFF]/92 backdrop-blur-xs border border-[#171C19]/10 text-xs sm:text-sm text-[#3A443E] leading-relaxed">
            <strong className="font-semibold text-[#171C19]">Metodologik aniqlik:</strong>{' '}
            Quyidagi obyektlar bo‘yicha ma’lumotlar bronlash platformalari va restoran/nonushta
            xizmatlari tavsifiga asoslangan bo‘lib, ular{' '}
            <strong className="font-semibold text-[#1B5E43]">Halal-Friendly</strong> holatida
            ko‘rsatilgan. Ushbu obyektlar rasmiy Halal sertifikatiga ega deb talqin qilinmaydi.
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHalal.map((hotel, idx) => (
              <motion.button
                key={`${hotel.id}-${hotel.name}`}
                type="button"
                whileHover={{ y: -4 }}
                onClick={() =>
                  setActiveHotel({
                    name: hotel.name,
                    categoryLabel: 'Halal-Friendly joylashtirish obyekti',
                    halalStatus: hotel.status,
                    halalInfo: hotel.halalInfo,
                    address: null,
                    rooms: null,
                    validUntil: null,
                    source: 'Taqdim etilgan Halal-Friendly mehmonxonalar ma’lumoti',
                    note: 'Rasmiy Halal sertifikati ma’lumotlarda keltirilmagan; faqat halal taom/nonushta xizmati haqida qayd etilgan.',
                  })
                }
                className="group text-left p-6 rounded-2xl bg-[#FFFFFF]/92 backdrop-blur-sm border border-[#171C19]/10 hover:border-[#1B5E43] transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#7A8780] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-semibold text-[#1B5E43]">{hotel.status}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#171C19] group-hover:text-[#1B5E43] transition-colors">
                    {hotel.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#4C5952] leading-relaxed">{hotel.halalInfo}</p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#171C19]/8 text-xs text-[#5E6B63]">
                  Holati: Halal-Friendly · Rasmiy sertifikat emas
                </p>
              </motion.button>
            ))}
          </div>

          <SourceFooterStrip
            reportingPeriod="Joriy taqdim etilgan ma’lumotlar"
            dataStatus={`Halal-Friendly xizmat ma’lumoti (${content.halalHotels.length} ta obyekt)`}
            sourceName="Taqdim etilgan Halal-Friendly obyektlar ro‘yxati"
          />
        </div>
      </section>

      {/* SECTION 14: INTERNATIONAL HOTEL BRANDS */}
      <section
        id="xalqaro-brendlar"
        className="relative overflow-hidden bg-[#0F2E22] text-[#FCFBF8] py-20 lg:py-28"
      >
        <SectionBackdrop
          imageUrl={content.sectionBackgrounds['xalqaro-brendlar']}
          tone="dark-forest"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              chapter="09. Xalqaro tarmoqlar va franchayzing"
              title="Xalqaro mehmonxona brendlari va franchayzing"
              subtitle="Andijon viloyatida xalqaro mehmonxona tarmog‘i nomi ostida faoliyat yuritishi aniqlangan obyekt."
              dark
            />
            {isAdmin && (
              <button
                type="button"
                onClick={() => openAdmin('hotels')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors self-start lg:self-auto cursor-pointer no-print"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Tahrirlash</span>
              </button>
            )}
          </div>

          <div className="mt-12 space-y-6">
            {content.internationalBrands.map((brandHotel, idx) => (
              <div
                key={`${brandHotel.id}-${brandHotel.name}`}
                className="rounded-2xl bg-[#091D15]/70 backdrop-blur-md border border-[#D1B067]/35 p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-xl bg-[#0F2E22]/85 border border-white/10">
                  <div className="flex items-center justify-between text-xs text-[#D1B067]">
                    <span className="tracking-[0.16em] uppercase font-medium">
                      Xalqaro mehmonxona tarmog‘i
                    </span>
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="my-10">
                    <p className="text-xs text-[#AFC2B7] uppercase tracking-[0.14em]">
                      Brend / Tarmoq
                    </p>
                    <p className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#FCFBF8]">
                      {brandHotel.brand.toUpperCase()}
                    </p>
                  </div>
                  <p className="text-xs text-[#9BB2A5]">
                    Andijon viloyati · Xalqaro tarmoq ishtiroki
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E4C782]">
                    {String(idx + 1).padStart(2, '0')} · Aniqlangan xalqaro brend obyekti
                  </p>
                  <h3 className="mt-3 font-display text-3xl sm:text-4xl font-medium text-[#FCFBF8]">
                    {brandHotel.name}
                  </h3>

                  <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/15 pt-6 text-sm">
                    <div>
                      <dt className="text-xs text-[#AFC2B7]">Brend yoki tarmoq</dt>
                      <dd className="mt-1 font-semibold text-[#FCFBF8]">{brandHotel.brand}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#AFC2B7]">Aniqlangan holat</dt>
                      <dd className="mt-1 text-[#E0E8E3] leading-relaxed">
                        {brandHotel.statusDescription}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveHotel({
                          name: brandHotel.name,
                          categoryLabel: 'Xalqaro mehmonxona brendi',
                          brand: brandHotel.brand,
                          rooms: 32,
                          validUntil: '01.12.2027 gacha',
                          address: null,
                          source:
                            'Xalqaro mehmonxona brendlari ma’lumoti · Rasmiy davlat reyestri',
                          note: brandHotel.statusDescription,
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FCFBF8] text-[#0F2E22] text-xs font-semibold hover:bg-[#EBE5D8] transition-colors cursor-pointer"
                    >
                      <Building2 className="w-4 h-4" />
                      <span>Obyekt pasportini ko‘rish</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <SourceFooterStrip
            reportingPeriod="Joriy taqdim etilgan ma’lumotlar"
            dataStatus={`Aniqlangan xalqaro brend obyekti (${content.internationalBrands.length} ta)`}
            sourceName="Taqdim etilgan xalqaro mehmonxona brendlari ma’lumoti"
            dark
          />
        </div>
      </section>

      {/* EXPANDED HOTEL DETAIL MODAL */}
      {activeHotel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeHotel.name}
          onClick={() => setActiveHotel(null)}
          className="fixed inset-0 z-50 bg-[#091D15]/70 backdrop-blur-xs flex items-center justify-center p-4 no-print"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#FFFFFF] text-[#171C19] border border-[#171C19]/15 shadow-2xl overflow-hidden"
          >
            <div className="bg-[#0F2E22] text-[#FCFBF8] px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#D1B067]">
                  {activeHotel.categoryLabel}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium">{activeHotel.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveHotel(null)}
                aria-label="Oynani yopish"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#D3DDD7] hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <dl className="divide-y divide-[#171C19]/10 text-sm">
                {activeHotel.stars && (
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5E6B63]">Yulduz darajasi</dt>
                    <dd className="flex items-center gap-1 font-medium text-[#171C19]">
                      {Array.from({ length: activeHotel.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#B89242] text-[#B89242]" />
                      ))}
                      <span className="ml-1.5">{activeHotel.stars} yulduz</span>
                    </dd>
                  </div>
                )}
                {activeHotel.brand && (
                  <div className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5E6B63]">Brend / Tarmoq</dt>
                    <dd className="font-semibold text-[#1B5E43]">{activeHotel.brand}</dd>
                  </div>
                )}
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#5E6B63]">Manzil</dt>
                  <dd className="text-right text-[#171C19]">
                    {activeHotel.address ?? 'Ma’lumot keltirilmagan'}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#5E6B63]">Xonalar soni</dt>
                  <dd className="font-mono tabular-nums text-[#171C19]">
                    {activeHotel.rooms != null
                      ? `${activeHotel.rooms} ta`
                      : 'Ma’lumot keltirilmagan'}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#5E6B63]">Sertifikat muddati</dt>
                  <dd className="font-mono tabular-nums text-[#171C19]">
                    {activeHotel.validUntil ?? 'Ma’lumot keltirilmagan'}
                  </dd>
                </div>
                {activeHotel.halalStatus && (
                  <div className="py-3 flex items-start justify-between gap-4">
                    <dt className="text-[#5E6B63] shrink-0">Halal-Friendly ma’lumoti</dt>
                    <dd className="text-right text-[#171C19]">{activeHotel.halalInfo}</dd>
                  </div>
                )}
                <div className="py-3 flex items-start justify-between gap-4">
                  <dt className="text-[#5E6B63] shrink-0">Manba</dt>
                  <dd className="text-right text-xs text-[#3A443E]">{activeHotel.source}</dd>
                </div>
              </dl>

              {activeHotel.note && (
                <p className="mt-4 p-3.5 rounded-lg bg-[#F7F4EC] text-xs text-[#4C5952] leading-relaxed">
                  {activeHotel.note}
                </p>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveHotel(null)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F2E22] text-[#FCFBF8] hover:bg-[#1B5E43] transition-colors cursor-pointer"
                >
                  Yopish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
