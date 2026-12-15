import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, ImagePlus, MapPin, Trash2, X } from 'lucide-react';
import { DestinationItem } from '../../data/andijanData';
import { useSiteContent } from '../../context/SiteContentContext';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { SafeImage, SectionHeader } from '../ui/SectionPrimitives';

type CategoryFilter = 'Barchasi' | DestinationItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'Barchasi',
  'Tarixiy meros',
  'Tabiat va dam olish',
  'Ziyorat',
  'Shahar',
];

export function DestinationGallerySection() {
  const { content, isAdmin, openAdmin, saveContent, deleteUploadedImage } = useSiteContent();
  const [category, setCategory] = useState<CategoryFilter>('Barchasi');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (category === 'Barchasi') return content.destinations;
    return content.destinations.filter((d) => d.category === category);
  }, [content.destinations, category]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const handleDeleteDestinationCell = async (dest: DestinationItem) => {
    const nextDestinations = content.destinations.filter((d) => d.id !== dest.id);
    await saveContent({ ...content, destinations: nextDestinations });
    if (dest.image) {
      await deleteUploadedImage(dest.image);
    }
    setLightboxIndex(null);
  };

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="turistik-manzillar"
      className="relative overflow-hidden bg-[#F7F4EC] py-20 lg:py-28 border-t border-[#171C19]/8"
    >
      <SectionBackdrop
        imageUrl={content.sectionBackgrounds['turistik-manzillar']}
        tone="light-ivory"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            chapter="11. Hududiy meros va tabiat"
            title="Andijon viloyatining turistik manzillari"
            subtitle="Tarixiy me’moriy obidalar, ziyorat maskanlari, tog‘oldi dam olish hududlari va Farg‘ona vodiysining tabiiy landshaftlari."
          />

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => openAdmin('images')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#B89242] text-[#091D15] hover:bg-[#D1B067] transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Rasmlarni boshqarish</span>
              </button>
            )}
            <div role="tablist" aria-label="Manzillar toifasi" className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => {
                    setCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === cat
                      ? 'bg-[#0F2E22] text-[#FCFBF8]'
                      : 'bg-[#FFFFFF]/90 text-[#4C5952] border border-[#171C19]/10 hover:text-[#171C19]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <div className="mt-10 p-10 text-center rounded-2xl bg-[#FFFFFF]/92 border border-[#171C19]/10">
            <p className="text-sm text-[#4C5952]">Bu toifada hozircha manzil rasmlari yo‘q.</p>
            {isAdmin && (
              <button
                type="button"
                onClick={() => openAdmin('images')}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F2E22] text-[#FCFBF8] cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Yangi rasm yacheykasi qo‘shish</span>
              </button>
            )}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
            {visibleItems.map((dest, idx) => {
              const colSpan =
                category === 'Barchasi'
                  ? dest.aspectClass || (idx % 2 === 0 ? 'md:col-span-7 aspect-[16/10]' : 'md:col-span-5 aspect-[4/3]')
                  : 'md:col-span-6 aspect-[4/3]';
              return (
                <motion.article
                  key={dest.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
                  className={`group relative rounded-2xl overflow-hidden bg-[#0F2E22] ${colSpan}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${dest.name} — kattalashtirib ko‘rish`}
                    className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89242]"
                  >
                    <SafeImage
                      src={dest.image}
                      alt={dest.alt || dest.name}
                      title={dest.name}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091D15]/90 via-[#091D15]/30 to-transparent" />

                    <span className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#091D15]/60 backdrop-blur-xs text-[#FCFBF8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Expand className="w-4 h-4" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <div className="flex items-center gap-2 text-xs text-[#E4C782] font-medium">
                        <span>{dest.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#D3DDD7]">
                          <MapPin className="w-3 h-3" />
                          {dest.location}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl sm:text-[1.65rem] font-medium text-[#FCFBF8] leading-tight">
                        {dest.name}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#DDE6E1] leading-relaxed line-clamp-2 max-w-xl">
                        {dest.description}
                      </p>
                    </div>
                  </button>

                  {/* Direct Admin quick-delete cell button when logged in */}
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteDestinationCell(dest);
                      }}
                      title="Yacheykani o‘chirish"
                      aria-label={`${dest.name} yacheykasini o‘chirish`}
                      className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#9A2E2E]/90 hover:bg-[#B83232] text-white text-xs font-semibold backdrop-blur-xs transition-colors cursor-pointer no-print"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>O‘chirish</span>
                    </button>
                  )}
                </motion.article>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-[#5E6B63]">
          Rasmni to‘liq o‘lchamda ko‘rish uchun istalgan manzilni tanlang. Klaviaturada chap/o‘ng
          strelkalar va Esc tugmasi qo‘llab-quvvatlanadi.
        </p>
      </div>

      {/* Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.name}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#091D15]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 no-print"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#0F2E22] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
          >
            <div className="relative aspect-[16/10] bg-[#091D15]">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.alt || activePhoto.name}
                title={activePhoto.name}
                loading="eager"
                className="w-full h-full object-cover"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Galereyani yopish"
                className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#091D15]/75 text-[#FCFBF8] hover:bg-[#091D15] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Oldingi rasm"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#091D15]/75 text-[#FCFBF8] hover:bg-[#091D15] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    aria-label="Keyingi rasm"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-[#091D15]/75 text-[#FCFBF8] hover:bg-[#091D15] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#FCFBF8]">
              <div>
                <p className="text-xs text-[#E4C782] font-medium">
                  {activePhoto.category} · {activePhoto.location}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium">{activePhoto.name}</h3>
                <p className="mt-2 text-sm text-[#D3DDD7] leading-relaxed max-w-2xl">
                  {activePhoto.description}
                </p>
              </div>
              <span className="font-mono text-xs text-[#AFC2B7] tabular-nums shrink-0">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
