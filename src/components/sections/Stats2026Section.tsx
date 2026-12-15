import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Pencil } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatUzNumber } from '../../utils/formatters';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { SectionHeader, SourceFooterStrip } from '../ui/SectionPrimitives';

type CompareMetric = 'foreign' | 'exports';

export function Stats2026Section() {
  const { content, isAdmin, openAdmin } = useSiteContent();
  const s = content.stats2026;
  const [compareMetric, setCompareMetric] = useState<CompareMetric>('foreign');

  const baseVsTargetData =
    compareMetric === 'foreign'
      ? [
          { davr: '2025-yil (Amalda)', qiymat: s.base2025Foreign, fill: '#556B4F' },
          { davr: '2026-yil (Reja)', qiymat: s.targetForeign, fill: '#B89242' },
        ]
      : [
          { davr: '2025-yil (Amalda)', qiymat: s.base2025ExportsUsdMln, fill: '#1B5E43' },
          { davr: '2026-yil (Reja)', qiymat: s.targetExportsUsdMln, fill: '#B89242' },
        ];

  return (
    <section
      id="statistika-2026"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 lg:py-28"
    >
      <SectionBackdrop
        imageUrl={content.sectionBackgrounds['statistika-2026']}
        tone="light-white"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            chapter="10. 2026-yil ko‘rsatkichlari"
            title="Andijon viloyati — 2026-yil turizm statistikasi"
            subtitle="Amaldagi 1-chorak natijalari, 2026-yil yillik maqsadli rejalari, 2025-yil taqqoslash bazasi hamda iqtisodiy xizmatlar ko‘rsatkichlari qat’iy ajratilgan holda."
          />
          {isAdmin && (
            <button
              type="button"
              onClick={() => openAdmin('stats2026')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors self-start lg:self-auto cursor-pointer no-print"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Tahrirlash</span>
            </button>
          )}
        </div>

        <div className="mt-8 p-5 rounded-xl bg-[#F7F4EC]/92 backdrop-blur-xs border border-[#171C19]/10 text-xs sm:text-sm text-[#3A443E] leading-relaxed">
          <strong className="font-semibold text-[#171C19]">Davrlar farqi haqida muhim eslatma:</strong>{' '}
          2026-yil yanvar–mart ko‘rsatkichlari{' '}
          <strong className="font-semibold text-[#1B5E43]">1-chorak amaldagi natijalari</strong>dir
          (3 oy). {formatUzNumber(s.targetForeign)} xorijiy turist,{' '}
          {formatUzNumber(s.targetDomestic)} mahalliy turist va{' '}
          {formatUzNumber(s.targetExportsUsdMln)} mln AQSH dollari eksport esa{' '}
          <strong className="font-semibold text-[#99762F]">2026-yil yillik rejalari</strong>{' '}
          bo‘lib, amalda bajarilgan yillik natija hisoblanmaydi.
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ y: -3 }}
            className="p-6 sm:p-8 rounded-2xl bg-[#EEF4EF]/92 backdrop-blur-sm border border-[#1B5E43]/20"
          >
            <div className="pb-5 border-b border-[#171C19]/10 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B5E43]">
                  Amaldagi 1-chorak natijalari
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#171C19]">
                  2026-yil yanvar–mart
                </h3>
              </div>
              <span className="text-xs text-[#4C5952]">Manba: UzA · 2026-yil 11-iyun</span>
            </div>

            <div className="mt-6 space-y-5">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#171C19]/10">
                <span className="text-sm text-[#3A443E]">Xorijiy turistlar</span>
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#171C19] tabular-nums">
                  <AnimatedCounter value={s.q1Foreign} suffix=" nafar" />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#171C19]/10">
                <span className="text-sm text-[#3A443E]">Mahalliy turistlar</span>
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#171C19] tabular-nums">
                  <AnimatedCounter value={s.q1Domestic} suffix=" nafar" />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-[#3A443E]">Turizm xizmatlari eksporti</span>
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#1B5E43] tabular-nums">
                  <AnimatedCounter value={s.q1ExportsUsdMln} decimals={2} suffix=" mln $" />
                </span>
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-[#171C19]/10 text-xs text-[#4C5952] leading-relaxed">
              O‘zbekiston Milliy axborot agentligi (UzA) tomonidan 2026-yil 11-iyunda e’lon qilingan
              Andijon viloyati turizm boshqarmasi rahbari axborotiga ko‘ra 1-chorak amaldagi natijalari.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="p-6 sm:p-8 rounded-2xl bg-[#FCFBF8]/92 backdrop-blur-sm border border-[#B89242]/45"
          >
            <div className="pb-5 border-b border-[#171C19]/10 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#99762F]">
                  2026-yil rejasi · Maqsadli ko‘rsatkichlar
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#171C19]">
                  2026-yil yillik rejalari
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#99762F]">Amaldagi natija emas</span>
            </div>

            <div className="mt-6 space-y-5">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#171C19]/10">
                <span className="text-sm text-[#3A443E]">Xorijiy turistlar (yillik reja)</span>
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#99762F] tabular-nums">
                  <AnimatedCounter value={s.targetForeign} suffix=" nafar" />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#171C19]/10">
                <span className="text-sm text-[#3A443E]">Mahalliy turistlar (yillik reja)</span>
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#99762F] tabular-nums">
                  <AnimatedCounter value={s.targetDomestic} suffix=" nafar" />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-[#3A443E]">
                  Turizm xizmatlari eksporti (yillik reja)
                </span>
                <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#99762F] tabular-nums">
                  <AnimatedCounter value={s.targetExportsUsdMln} suffix=" mln $" />
                </span>
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-[#171C19]/10 text-xs text-[#4C5952] leading-relaxed">
              Yillik maqsadli ko‘rsatkichlar (12 oy) bilan 1-chorak natijalari (3 oy) turli davrlarga
              tegishli bo‘lgani sababli yillik ijro foizi sifatida tenglashtirilmaydi. Manba: UzA.
            </p>
          </motion.div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#FCFBF8]/92 backdrop-blur-sm border border-[#171C19]/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#171C19]/10">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#5E6B63]">
                  Qiyoslanadigan yillik davrlar
                </p>
                <h3 className="mt-1 font-display text-xl font-medium text-[#171C19]">
                  2025-yil natijalari va 2026-yil rejasi taqqoslamasi
                </h3>
              </div>

              <div className="inline-flex items-center p-1 bg-[#EBE5D8]/70 rounded-lg self-start">
                <button
                  type="button"
                  onClick={() => setCompareMetric('foreign')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    compareMetric === 'foreign'
                      ? 'bg-[#0F2E22] text-[#FCFBF8]'
                      : 'text-[#4C5952] hover:text-[#171C19]'
                  }`}
                >
                  Xorijiy turistlar
                </button>
                <button
                  type="button"
                  onClick={() => setCompareMetric('exports')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    compareMetric === 'exports'
                      ? 'bg-[#0F2E22] text-[#FCFBF8]'
                      : 'text-[#4C5952] hover:text-[#171C19]'
                  }`}
                >
                  Eksport (mln $)
                </button>
              </div>
            </div>

            <div className="mt-6 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={baseVsTargetData}
                  margin={{ top: 12, right: 20, left: 8, bottom: 8 }}
                  barSize={72}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E1D8" vertical={false} />
                  <XAxis
                    dataKey="davr"
                    tick={{ fill: '#3A443E', fontSize: 13, fontWeight: 500 }}
                    axisLine={{ stroke: '#D5D0C4' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#5E6B63', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => formatUzNumber(Number(v))}
                  />
                  <Tooltip
                    cursor={{ fill: '#EEF4EF', opacity: 0.6 }}
                    contentStyle={{
                      backgroundColor: '#0F2E22',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#FCFBF8',
                      fontSize: '13px',
                    }}
                    formatter={(val) => {
                      const num = Number(val ?? 0);
                      return [
                        compareMetric === 'foreign'
                          ? `${formatUzNumber(num)} nafar`
                          : `${formatUzNumber(num)} mln AQSH dollari`,
                        compareMetric === 'foreign' ? 'Xorijiy turistlar' : 'Turizm eksporti',
                      ];
                    }}
                  />
                  <Bar dataKey="qiymat" radius={[8, 8, 0, 0]} animationDuration={850}>
                    {baseVsTargetData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-5 pt-4 border-t border-[#171C19]/10 grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-[#5E6B63]">2025-yil bazasi (amaldagi)</p>
                <p className="mt-1 font-mono font-semibold text-[#171C19] tabular-nums">
                  {formatUzNumber(s.base2025Foreign)} nafar · {formatUzNumber(s.base2025ExportsUsdMln)} mln AQSH dollari
                </p>
              </div>
              <div>
                <p className="text-[#5E6B63]">2026-yil rejasi (maqsad)</p>
                <p className="mt-1 font-mono font-semibold text-[#99762F] tabular-nums">
                  {formatUzNumber(s.targetForeign)} nafar · {formatUzNumber(s.targetExportsUsdMln)} mln AQSH dollari
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 rounded-2xl bg-[#FCFBF8]/92 backdrop-blur-sm border border-[#171C19]/10 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#5E6B63]">
                  SIAT ma’lumotlar bazasi · 2025-yil (mavjud so‘nggi yillik davr)
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-[#171C19]">
                  Ixtisoslashtirilgan joylashtirish vositalari
                </h3>
                <p className="mt-4 font-mono text-4xl font-semibold text-[#171C19] tabular-nums">
                  <AnimatedCounter value={s.siat2025Specialized} suffix=" ta" />
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#171C19]/10 text-xs text-[#4C5952] leading-relaxed">
                O‘zbekiston Milliy statistika qo‘mitasining SIAT bazasida yillik joylashtirish
                statistikasi hozircha 2025-yil yakunigacha mavjud; ushbu ko‘rsatkich 2026-yil
                natijasi emas.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0F2E22] text-[#FCFBF8] border border-white/10 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E4C782]">
                  Andijon viloyati statistika boshqarmasi · 2026-yil yanvar
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-[#FCFBF8]">
                  Bozor xizmatlari umumiy hajmi
                </h3>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#FCFBF8] tabular-nums">
                    <AnimatedCounter value={s.marketServicesVolumeBlns} decimals={1} suffix=" mlrd so‘m" />
                  </span>
                  <span className="font-mono text-lg font-semibold text-[#E4C782] tabular-nums">
                    +{formatUzNumber(s.marketServicesGrowthPct, 1)}%
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#B9C9C0]">
                  2025-yil yanvar oyiga nisbatan o‘sish sur’ati
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-white/15 text-xs text-[#D3DDD7] leading-relaxed">
                Diqqat: Ushbu ko‘rsatkich Andijon viloyatidagi jami bozor xizmatlari hajmini
                ifodalaydi va faqat turizm xizmatlari daromadi hisoblanmaydi.
              </p>
            </div>
          </div>
        </div>

        <SourceFooterStrip
          reportingPeriod="2025-yil yakuni · 2026-yil yanvar · 2026-yil yanvar–mart · 2026-yil yillik reja"
          dataStatus="Amaldagi natija, maqsadli reja va yillik baza alohida ko‘rsatilgan"
          sourceName="UzA (2026-yil 11-iyun) · Milliy statistika qo‘mitasi SIAT · Andijon viloyati statistika boshqarmasi"
        />
      </div>
    </section>
  );
}
