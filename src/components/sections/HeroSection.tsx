import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowRight, ChevronLeft, ChevronRight, Pencil } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { scrollToSection } from '../../utils/formatters';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { SafeImage } from '../ui/SectionPrimitives';

export function HeroSection() {
  const { content, isAdmin, openAdmin } = useSiteContent();
  const { hero } = content;
  const heroRef = useRef<HTMLElement | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const slides = hero.slides.filter((s) => Boolean(s.url));
  const safeSlideIdx = slides.length > 0 ? slideIdx % slides.length : 0;
  const currentSlide = slides[safeSlideIdx];

  useEffect(() => {
    if (slides.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="bosh-sahifa" ref={heroRef} className="relative bg-[#091D15]">
      {/* Full-width Cinematic Hero — minimal, clean, uncluttered */}
      <div className="relative min-h-[86vh] lg:min-h-[90vh] flex flex-col justify-end overflow-hidden pt-24 pb-12 sm:pb-16 lg:pb-20">
        {/* Interactive Parallax Background Slider */}
        <motion.div
          style={{ y: imageY }}
          className="absolute inset-0 -top-10 -bottom-10 pointer-events-none"
        >
          <AnimatePresence mode="wait">
            {currentSlide ? (
              <motion.div
                key={currentSlide.id + currentSlide.url}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1.02 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <SafeImage
                  src={currentSlide.url}
                  alt={currentSlide.caption || 'Andijon viloyati'}
                  title={currentSlide.caption || 'Andijon viloyati'}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#091D15] via-[#0F2E22] to-[#1B5E43]" />
            )}
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#091D15] via-[#091D15]/55 to-[#091D15]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091D15]/75 via-[#091D15]/30 to-transparent" />
        </motion.div>

        {/* Foreground Content */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            {/* Concise Headline & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-medium text-[#FCFBF8] leading-[1.06] tracking-[-0.02em] max-w-2xl">
                {hero.title}
              </h1>

              {hero.subtitle && (
                <p className="mt-4 text-base sm:text-lg text-[#E0E8E3] leading-relaxed max-w-lg">
                  {hero.subtitle}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('turistik-oqim')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#FCFBF8] text-[#0F2E22] text-sm font-semibold hover:bg-[#EBE5D8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('turistik-manzillar')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm text-[#FCFBF8] text-sm font-medium hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{hero.secondaryCta}</span>
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => openAdmin('hero')}
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Bosh sahifani tahrirlash</span>
                  </button>
                )}
              </div>

              {/* Interactive Ambient Background Slide Controls */}
              {slides.length > 1 && (
                <div className="mt-8 flex items-center gap-3 no-print">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                    }
                    aria-label="Oldingi fon rasmi"
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-[#FCFBF8] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={s.caption || `Rasm ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === safeSlideIdx
                            ? 'w-8 bg-[#D1B067]'
                            : 'w-2 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                    aria-label="Keyingi fon rasmi"
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-[#FCFBF8] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  {currentSlide?.caption && (
                    <span className="text-xs text-[#D3DDD7] ml-1">{currentSlide.caption}</span>
                  )}
                </div>
              )}
            </motion.div>

            {/* 4 Clean Floating Interactive Statistics */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {hero.stats.map((stat, idx) => (
                <motion.button
                  key={stat.id}
                  type="button"
                  onClick={() => scrollToSection(stat.targetSection)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group text-left p-4 sm:p-5 rounded-xl bg-[#0F2E22]/75 backdrop-blur-md border border-white/15 hover:border-[#D1B067]/70 hover:bg-[#0F2E22]/90 transition-colors duration-200 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xl sm:text-[1.7rem] font-semibold text-[#FCFBF8] tracking-tight leading-none">
                      <AnimatedCounter
                        value={stat.value}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </span>
                    <ArrowDownRight className="w-4 h-4 text-[#D1B067] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform shrink-0" />
                  </div>
                  <p className="mt-2.5 text-xs text-[#D3DDD7] leading-snug">{stat.label}</p>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Compact Interactive 6-Metric Overview Strip */}
      <div className="bg-[#0F2E22] border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-4 lg:divide-x divide-white/10">
            {hero.quickCards.map((card, i) => (
              <motion.button
                key={`${card.label}-${i}`}
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => scrollToSection(card.target)}
                className={`text-left ${
                  i > 0 ? 'lg:pl-6' : ''
                } group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D1B067] rounded-sm`}
              >
                <p className="text-xs text-[#A8BCB0] group-hover:text-[#E4C782] transition-colors">
                  {card.label}
                </p>
                <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#FCFBF8] tabular-nums">
                  {card.value}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
