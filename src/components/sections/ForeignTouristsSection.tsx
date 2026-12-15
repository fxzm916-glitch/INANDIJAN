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
import { Pencil, TrendingUp } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatUzNumber } from '../../utils/formatters';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { SectionHeader, SourceFooterStrip } from '../ui/SectionPrimitives';

type ViewMode = 'annual' | 'partial' | 'both';

export function ForeignTouristsSection() {
  const { content, isAdmin, openAdmin } = useSiteContent();
  const ft = content.foreignTourists;
  const [viewMode, setViewMode] = useState<ViewMode>('both');

  const annualChart = [
    { davr: '2023-yil', qiymat: ft.y2023 },
    { davr: '2024-yil', qiymat: ft.y2024 },
  ];
  const partialChart = [
    { davr: '2024-yil yanvar–avgust', qiymat: ft.y2024JanAug },
    { davr: '2025-yil yanvar–avgust', qiymat: ft.y2025JanAug },
  ];

  return (
    <section
      id="turistik-oqim"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 lg:py-28"
    >
      <SectionBackdrop
        imageUrl={content.sectionBackgrounds['turistik-oqim']}
        tone="light-white"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            chapter="01. Turistik oqim"
            title="Xorijiy sayyohlar oqimi"
            subtitle="2023–2024-yillar yillik yakunlari va 2025-yilning dastlabki sakkiz oyi (yanvar–avgust) bo‘yicha taqqoslama dinamika."
          />

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            {isAdmin && (
              <button
                type="button"
                onClick={() => openAdmin('flow')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors cursor-pointer no-print"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Tahrirlash</span>
              </button>
            )}
            <div
              role="tablist"
              aria-label="Davr kesimini tanlash"
              className="inline-flex items-center p-1 bg-[#F7F4EC]/90 backdrop-blur-xs border border-[#171C19]/10 rounded-lg"
            >
              {(
                [
                  { id: 'both', label: 'Barcha davrlar' },
                  { id: 'annual', label: '2024-yil yakuni' },
                  { id: 'partial', label: '2025 yanvar–avgust' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === tab.id}
                  onClick={() => setViewMode(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === tab.id
                      ? 'bg-[#0F2E22] text-[#FCFBF8]'
                      : 'text-[#4C5952] hover:text-[#171C19]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`mt-12 grid grid-cols-1 ${
            viewMode === 'both' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-4xl'
          } gap-8`}
        >
          {(viewMode === 'both' || viewMode === 'annual') && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="p-6 sm:p-8 rounded-2xl bg-[#FCFBF8]/92 backdrop-blur-sm border border-[#171C19]/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#171C19]/10">
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#5E6B63]">
                      Yillik yakuniy ko‘rsatkich · 2023–2024
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-[#171C19]">
                      2024-yil yakunlari
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 font-mono text-2xl font-semibold text-[#1B5E43] tabular-nums">
                      <TrendingUp className="w-5 h-5" />
                      <AnimatedCounter value={ft.growthRateAnnual} decimals={1} suffix="%" />
                    </span>
                    <p className="text-xs text-[#5E6B63]">O‘sish sur’ati (2023-yilga nisbatan)</p>
                  </div>
                </div>

                <div className="mt-7 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={annualChart}
                      margin={{ top: 16, right: 16, left: 0, bottom: 8 }}
                      barSize={64}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E2D9" vertical={false} />
                      <XAxis
                        dataKey="davr"
                        tick={{ fill: '#3A443E', fontSize: 13, fontWeight: 500 }}
                        axisLine={{ stroke: '#D5D0C4' }}
                        tickLine={false}
                      />
                      <YAxis
                        unit=" ming"
                        tick={{ fill: '#5E6B63', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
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
                        formatter={(val) => [
                          `${formatUzNumber(Number(val ?? 0), 1)} ming nafar`,
                          'Xorijiy sayyohlar',
                        ]}
                        labelStyle={{ color: '#D1B067', marginBottom: '4px', fontWeight: 600 }}
                      />
                      <Bar dataKey="qiymat" radius={[8, 8, 0, 0]} animationDuration={900}>
                        <Cell fill="#8AA088" />
                        <Cell fill="#1B5E43" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-sm border-t border-[#171C19]/10">
                    <thead>
                      <tr className="text-xs text-[#5E6B63] border-b border-[#171C19]/10">
                        <th className="py-2.5 text-left font-medium">Ko‘rsatkich</th>
                        <th className="py-2.5 text-right font-medium">Miqdor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171C19]/8">
                      <tr>
                        <td className="py-2.5 text-[#3A443E]">2023-yilda xorijiy sayyohlar</td>
                        <td className="py-2.5 text-right font-mono font-medium tabular-nums">
                          {formatUzNumber(ft.y2023, 1)} ming
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#171C19] font-medium">
                          2024-yilda xorijiy sayyohlar
                        </td>
                        <td className="py-2.5 text-right font-mono font-semibold text-[#1B5E43] tabular-nums">
                          {formatUzNumber(ft.y2024, 1)} ming
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#3A443E]">O‘sish sur’ati</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-[#99762F] tabular-nums">
                          {formatUzNumber(ft.growthRateAnnual, 1)}%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="mt-5 pt-4 border-t border-[#171C19]/10 text-sm text-[#3A443E] leading-relaxed">
                {ft.annualText}
              </p>
            </motion.div>
          )}

          {(viewMode === 'both' || viewMode === 'partial') && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="p-6 sm:p-8 rounded-2xl bg-[#FCFBF8]/92 backdrop-blur-sm border border-[#171C19]/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#171C19]/10">
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#5E6B63]">
                      Oraliq 8 oylik davr · Yanvar–avgust
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-[#171C19]">
                      2025-yil yanvar–avgust
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 font-mono text-2xl font-semibold text-[#1B5E43] tabular-nums">
                      <TrendingUp className="w-5 h-5" />
                      <AnimatedCounter value={ft.growthRatePartial} decimals={1} suffix="%" />
                    </span>
                    <p className="text-xs text-[#5E6B63]">Mos davrga nisbatan</p>
                  </div>
                </div>

                <div className="mt-7 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={partialChart}
                      margin={{ top: 16, right: 16, left: 0, bottom: 8 }}
                      barSize={64}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E2D9" vertical={false} />
                      <XAxis
                        dataKey="davr"
                        tick={{ fill: '#3A443E', fontSize: 12, fontWeight: 500 }}
                        axisLine={{ stroke: '#D5D0C4' }}
                        tickLine={false}
                      />
                      <YAxis
                        unit=" ming"
                        tick={{ fill: '#5E6B63', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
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
                        formatter={(val) => [
                          `${formatUzNumber(Number(val ?? 0), 1)} ming nafar`,
                          'Xorijiy sayyohlar',
                        ]}
                        labelStyle={{ color: '#D1B067', marginBottom: '4px', fontWeight: 600 }}
                      />
                      <Bar dataKey="qiymat" radius={[8, 8, 0, 0]} animationDuration={900}>
                        <Cell fill="#B89242" />
                        <Cell fill="#0F2E22" />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-sm border-t border-[#171C19]/10">
                    <thead>
                      <tr className="text-xs text-[#5E6B63] border-b border-[#171C19]/10">
                        <th className="py-2.5 text-left font-medium">Ko‘rsatkich</th>
                        <th className="py-2.5 text-right font-medium">Miqdor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171C19]/8">
                      <tr>
                        <td className="py-2.5 text-[#3A443E]">2024-yil yanvar–avgust</td>
                        <td className="py-2.5 text-right font-mono font-medium tabular-nums">
                          {formatUzNumber(ft.y2024JanAug, 1)} ming
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#171C19] font-medium">2025-yil yanvar–avgust</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-[#1B5E43] tabular-nums">
                          {formatUzNumber(ft.y2025JanAug, 1)} ming
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#3A443E]">O‘sish sur’ati</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-[#99762F] tabular-nums">
                          {formatUzNumber(ft.growthRatePartial, 1)}%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="mt-5 pt-4 border-t border-[#171C19]/10 text-sm text-[#3A443E] leading-relaxed">
                {ft.partialText}
              </p>
            </motion.div>
          )}
        </div>

        <div className="mt-10 py-6 border-y border-[#171C19]/12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1B5E43] shrink-0">
            Tahliliy xulosa
          </span>
          <p className="font-display italic text-xl sm:text-2xl text-[#171C19] leading-snug max-w-4xl">
            “{ft.conclusion}”
          </p>
        </div>

        <SourceFooterStrip
          reportingPeriod="2023–2024-yillar (yillik) va 2024–2025-yillar yanvar–avgust (8 oylik)"
          dataStatus="Rasmiy yillik yakun va oraliq hisobot"
          sourceName="2024-yil turizm statistikasi PDF (10-bet) · 2025-yil turizm statistikasi PDF (10-bet)"
        />
      </div>
    </section>
  );
}
