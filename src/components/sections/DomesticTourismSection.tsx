import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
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

export function DomesticTourismSection() {
  const { content, isAdmin, openAdmin } = useSiteContent();
  const dt = content.domesticTourism;
  const [showPlan, setShowPlan] = useState(true);
  const [showActual, setShowActual] = useState(true);

  const diff2024 = Number((dt.y2024Actual - dt.y2024Plan).toFixed(1));
  const diff2025 = Number((dt.y2025Actual - dt.y2025Plan).toFixed(1));

  const combinedData = [
    {
      davr: '2024-yil (yillik)',
      Reja: dt.y2024Plan,
      Amalda: dt.y2024Actual,
    },
    {
      davr: '2025-yil yanvar–avgust (8 oylik)',
      Reja: dt.y2025Plan,
      Amalda: dt.y2025Actual,
    },
  ];

  return (
    <section
      id="ichki-turizm"
      className="relative overflow-hidden bg-[#F7F4EC] py-20 lg:py-28 border-t border-[#171C19]/8"
    >
      <SectionBackdrop
        imageUrl={content.sectionBackgrounds['ichki-turizm']}
        tone="light-ivory"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            chapter="02. Ichki turizm"
            title="Ichki turizm ko‘rsatkichlari"
            subtitle="2024-yil yillik rejasi hamda 2025-yil yanvar–avgust oylari rejasining amalda bajarilishi."
          />
          {isAdmin && (
            <button
              type="button"
              onClick={() => openAdmin('flow')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors self-start lg:self-auto cursor-pointer no-print"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Tahrirlash</span>
            </button>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="bg-[#FFFFFF]/92 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#171C19]/10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#5E6B63]">
                  2024-yil · Yillik yakun
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#171C19]">
                  2024-yil ichki sayyohlari
                </h3>
              </div>
              <div className="text-right">
                <p className="font-mono text-3xl font-semibold text-[#1B5E43] tabular-nums">
                  <AnimatedCounter value={dt.y2024Fulfillment} decimals={1} suffix="%" />
                </p>
                <p className="text-xs text-[#5E6B63]">Reja bajarilishi</p>
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between text-xs text-[#4C5952] mb-2">
                <span>Reja: {formatUzNumber(dt.y2024Plan)} ming</span>
                <span className="font-semibold text-[#171C19]">
                  Amalda: {formatUzNumber(dt.y2024Actual)} ming ({diff2024 >= 0 ? '+' : ''}
                  {formatUzNumber(diff2024)} ming)
                </span>
              </div>
              <div className="h-3 w-full bg-[#EBE5D8] rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full bg-gradient-to-r from-[#1B5E43] to-[#2B7C5B] origin-left rounded-full"
                />
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm border-t border-[#171C19]/10">
                <thead>
                  <tr className="text-xs text-[#5E6B63] border-b border-[#171C19]/10">
                    <th className="py-2.5 text-left font-medium">Ko‘rsatkich</th>
                    <th className="py-2.5 text-right font-medium">Reja</th>
                    <th className="py-2.5 text-right font-medium">Amalda</th>
                    <th className="py-2.5 text-right font-medium">Bajarilishi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-3 font-medium text-[#171C19]">Ichki sayyohlar</td>
                    <td className="py-3 text-right font-mono tabular-nums text-[#4C5952]">
                      {formatUzNumber(dt.y2024Plan)} ming
                    </td>
                    <td className="py-3 text-right font-mono font-semibold tabular-nums text-[#171C19]">
                      {formatUzNumber(dt.y2024Actual)} ming
                    </td>
                    <td className="py-3 text-right font-mono font-semibold tabular-nums text-[#1B5E43]">
                      {formatUzNumber(dt.y2024Fulfillment, 1)}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5 pt-4 border-t border-[#171C19]/10 text-sm text-[#3A443E] leading-relaxed">
              {dt.y2024Text}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="bg-[#FFFFFF]/92 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#171C19]/10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#5E6B63]">
                  2025-yil yanvar–avgust · 8 oylik
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#171C19]">
                  2025-yil yanvar–avgust
                </h3>
              </div>
              <div className="text-right">
                <p className="font-mono text-3xl font-semibold text-[#1B5E43] tabular-nums">
                  <AnimatedCounter value={dt.y2025Fulfillment} decimals={1} suffix="%" />
                </p>
                <p className="text-xs text-[#5E6B63]">Reja bajarilishi</p>
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between text-xs text-[#4C5952] mb-2">
                <span>Reja: {formatUzNumber(dt.y2025Plan, 1)} ming</span>
                <span className="font-semibold text-[#171C19]">
                  Amalda: {formatUzNumber(dt.y2025Actual, 1)} ming ({diff2025 >= 0 ? '+' : ''}
                  {formatUzNumber(diff2025, 1)} ming)
                </span>
              </div>
              <div className="h-3 w-full bg-[#EBE5D8] rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full bg-gradient-to-r from-[#0F2E22] to-[#B89242] origin-left rounded-full"
                />
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm border-t border-[#171C19]/10">
                <thead>
                  <tr className="text-xs text-[#5E6B63] border-b border-[#171C19]/10">
                    <th className="py-2.5 text-left font-medium">Ko‘rsatkich</th>
                    <th className="py-2.5 text-right font-medium">Reja</th>
                    <th className="py-2.5 text-right font-medium">Amalda</th>
                    <th className="py-2.5 text-right font-medium">Bajarilishi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-3 font-medium text-[#171C19]">Ichki sayyohlar</td>
                    <td className="py-3 text-right font-mono tabular-nums text-[#4C5952]">
                      {formatUzNumber(dt.y2025Plan, 1)} ming
                    </td>
                    <td className="py-3 text-right font-mono font-semibold tabular-nums text-[#171C19]">
                      {formatUzNumber(dt.y2025Actual, 1)} ming
                    </td>
                    <td className="py-3 text-right font-mono font-semibold tabular-nums text-[#1B5E43]">
                      {formatUzNumber(dt.y2025Fulfillment, 1)}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5 pt-4 border-t border-[#171C19]/10 text-sm text-[#3A443E] leading-relaxed">
              {dt.y2025Text}
            </p>
          </motion.div>
        </div>

        <div className="mt-8 bg-[#FFFFFF]/92 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#171C19]/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#171C19]/10">
            <div>
              <h3 className="font-display text-xl font-medium text-[#171C19]">
                Reja va amaldagi natijalar taqqoslamasi (ming nafar)
              </h3>
              <p className="text-xs text-[#5E6B63] mt-1">
                Eslatma: 2024-yil ko‘rsatkichi to‘liq yillik, 2025-yil ko‘rsatkichi esa 8 oylik davrni qamrab oladi.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPlan((v) => (showActual ? !v : true))}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showPlan
                    ? 'bg-[#EBE5D8] border-[#B89242] text-[#171C19]'
                    : 'bg-transparent border-[#171C19]/15 text-[#7A8780]'
                }`}
              >
                Reja
              </button>
              <button
                type="button"
                onClick={() => setShowActual((v) => (showPlan ? !v : true))}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showActual
                    ? 'bg-[#0F2E22] border-[#0F2E22] text-[#FCFBF8]'
                    : 'bg-transparent border-[#171C19]/15 text-[#7A8780]'
                }`}
              >
                Amalda
              </button>
            </div>
          </div>

          <div className="mt-6 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={combinedData}
                margin={{ top: 16, right: 16, left: 4, bottom: 8 }}
                barGap={12}
                barSize={48}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#EAE6DC" vertical={false} />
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
                  cursor={{ fill: '#F7F4EC' }}
                  contentStyle={{
                    backgroundColor: '#0F2E22',
                    border: 'none',
                    borderRadius: '10px',
                    color: '#FCFBF8',
                    fontSize: '13px',
                  }}
                  formatter={(value, name) => {
                    const num = Number(value ?? 0);
                    return [
                      `${formatUzNumber(num, num % 1 === 0 ? 0 : 1)} ming nafar`,
                      String(name ?? ''),
                    ];
                  }}
                  labelStyle={{ color: '#D1B067', marginBottom: '4px', fontWeight: 600 }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                {showPlan && (
                  <Bar dataKey="Reja" fill="#B89242" radius={[6, 6, 0, 0]} animationDuration={800} />
                )}
                {showActual && (
                  <Bar dataKey="Amalda" fill="#1B5E43" radius={[6, 6, 0, 0]} animationDuration={950} />
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-10 py-6 border-y border-[#171C19]/12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1B5E43] shrink-0">
            Tahliliy xulosa
          </span>
          <p className="font-display italic text-xl sm:text-2xl text-[#171C19] leading-snug max-w-4xl">
            “{dt.conclusion}”
          </p>
        </div>

        <SourceFooterStrip
          reportingPeriod="2024-yil (yillik) va 2025-yil yanvar–avgust (8 oylik)"
          dataStatus="Reja va amaldagi ijro statistikasi"
          sourceName="2024-yil turizm statistikasi PDF (10-bet) · 2025-yil turizm statistikasi PDF (10-bet)"
        />
      </div>
    </section>
  );
}
