import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Pencil } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatSignedDelta, formatUzNumber } from '../../utils/formatters';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { SectionHeader, SourceFooterStrip } from '../ui/SectionPrimitives';

type AnalyticsTab = 'all' | 'flow' | 'infra' | '2026';

const DONUT_PALETTE = ['#0F2E22', '#1B5E43', '#B89242', '#647D61', '#A69A80'];

export function AnalyticsAndConclusionsSection() {
  const { content, isAdmin, openAdmin } = useSiteContent();
  const [tab, setTab] = useState<AnalyticsTab>('all');

  const ft = content.foreignTourists;
  const dt = content.domesticTourism;
  const accRows = content.accommodation.rows;
  const hc = content.hotelCapacity;
  const s26 = content.stats2026;

  const totalFac2024 = accRows.reduce((s, r) => s + r.facilities2024, 0);
  const totalFac2025 = accRows.reduce((s, r) => s + r.facilities2025, 0);

  const showFlow = tab === 'all' || tab === 'flow';
  const showInfra = tab === 'all' || tab === 'infra';
  const show2026 = tab === 'all' || tab === '2026';

  const tooltipStyle = {
    backgroundColor: '#0F2E22',
    border: 'none',
    borderRadius: '8px',
    color: '#FCFBF8',
    fontSize: '12px',
  };

  return (
    <section
      id="tahlil-va-xulosalar"
      className="relative overflow-hidden bg-[#FFFFFF] py-20 lg:py-28 border-t border-[#171C19]/8"
    >
      <SectionBackdrop
        imageUrl={content.sectionBackgrounds['tahlil-va-xulosalar']}
        tone="light-white"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            chapter="12. Interaktiv tahlil va xulosalar"
            title="Qiyosiy vizual tahlil markazi (14 ta ko‘rsatkich)"
            subtitle="Barcha asosiy turistik oqim, joylashtirish infratuzilmasi, mehmonxona sig‘imi va 2026-yil ko‘rsatkichlari yagona tahliliy ko‘rinishda."
          />

          <div
            role="tablist"
            aria-label="Grafiklar guruhi"
            className="inline-flex flex-wrap items-center p-1 bg-[#F7F4EC]/95 border border-[#171C19]/10 rounded-lg self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: 'Barcha 14 grafik' },
                { id: 'flow', label: 'Sayyohlar oqimi (4)' },
                { id: 'infra', label: 'Infratuzilma (6)' },
                { id: '2026', label: '2026-yil va xizmatlar (4)' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#0F2E22] text-[#FCFBF8]'
                    : 'text-[#4C5952] hover:text-[#171C19]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* 14-CHART COMPARATIVE GRID */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {showFlow && (
            <ChartCard
              index="01"
              title="Xorijiy sayyohlar: 2023 va 2024"
              period="Yillik yakun · ming nafar"
              highlight={`${formatUzNumber(ft.growthRateAnnual, 1)}%`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { davr: '2023-yil', qiymat: ft.y2023 },
                    { davr: '2024-yil', qiymat: ft.y2024 },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="davr" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${formatUzNumber(Number(v ?? 0), 1)} ming`, 'Sayyohlar']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#8AA088" />
                    <Cell fill="#1B5E43" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showFlow && (
            <ChartCard
              index="02"
              title="Xorijiy sayyohlar: yanvar–avgust"
              period="8 oylik qiyoslash · ming nafar"
              highlight={`${formatUzNumber(ft.growthRatePartial, 1)}%`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { davr: '2024 (8 oy)', qiymat: ft.y2024JanAug },
                    { davr: '2025 (8 oy)', qiymat: ft.y2025JanAug },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="davr" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${formatUzNumber(Number(v ?? 0), 1)} ming`, 'Sayyohlar']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#B89242" />
                    <Cell fill="#0F2E22" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showFlow && (
            <ChartCard
              index="03"
              title="Ichki turizm: 2024-yil"
              period="Reja va amalda · ming nafar"
              highlight={`${formatUzNumber(dt.y2024Fulfillment, 1)}%`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { turi: 'Reja', qiymat: dt.y2024Plan },
                    { turi: 'Amalda', qiymat: dt.y2024Actual },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="turi" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${formatUzNumber(Number(v ?? 0))} ming`, 'Ichki sayyohlar']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#B89242" />
                    <Cell fill="#1B5E43" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showFlow && (
            <ChartCard
              index="04"
              title="Ichki turizm: 2025 yanvar–avgust"
              period="8 oylik reja va amalda · ming nafar"
              highlight={`${formatUzNumber(dt.y2025Fulfillment, 1)}%`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { turi: 'Reja', qiymat: dt.y2025Plan },
                    { turi: 'Amalda', qiymat: dt.y2025Actual },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="turi" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${formatUzNumber(Number(v ?? 0), 1)} ming`, 'Ichki sayyohlar']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#B89242" />
                    <Cell fill="#0F2E22" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showInfra && (
            <ChartCard
              index="05"
              title="Joylashtirish obyektlari: 2024 vs 2025"
              period="2024 yakuni va 2025.09.01 · dona"
              highlight={`${formatSignedDelta(totalFac2025 - totalFac2024)} ta`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { davr: '2024-yil', qiymat: totalFac2024 },
                    { davr: '2025.09.01', qiymat: totalFac2025 },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="davr" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v ?? 0)} ta`, 'Obyektlar']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#7F9678" />
                    <Cell fill="#1B5E43" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showInfra && (
            <ChartCard
              index="06"
              title="Joylashtirish toifalari tarkibi"
              period={`2025-yil 1-sentabr · ${totalFac2025} ta obyekt`}
              highlight={`${accRows.length} toifa`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={accRows.map((r) => ({ name: r.shortLabel, value: r.facilities2025 }))}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={38}
                    outerRadius={70}
                    paddingAngle={2}
                  >
                    {accRows.map((_, idx) => (
                      <Cell key={idx} fill={DONUT_PALETTE[idx % DONUT_PALETTE.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v, n) => [`${Number(v ?? 0)} ta`, String(n ?? '')]} />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showInfra && (
            <ChartCard
              index="07"
              title="Mehmonxonalar soni taqqoslamasi"
              period="2024 yakuni va 2025.09.01 · dona"
              highlight={`${hc.y2024Hotels} → ${hc.y2025Hotels}`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { davr: '2024-yil', qiymat: hc.y2024Hotels },
                    { davr: '2025.09.01', qiymat: hc.y2025Hotels },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="davr" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v ?? 0)} ta`, 'Mehmonxonalar']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#8AA088" />
                    <Cell fill="#0F2E22" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showInfra && (
            <ChartCard
              index="08"
              title="Mehmonxona xonalari sig‘imi"
              period="2024 yakuni va 2025.09.01 · xonalar"
              highlight={`${formatSignedDelta(hc.y2025Rooms - hc.y2024Rooms)} xona`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { davr: '2024-yil', qiymat: hc.y2024Rooms },
                    { davr: '2025.09.01', qiymat: hc.y2025Rooms },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="davr" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${formatUzNumber(Number(v ?? 0))} ta`, 'Xonalar']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#B89242" />
                    <Cell fill="#1B5E43" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showInfra && (
            <ChartCard
              index="09"
              title="Xona sig‘imi taqsimoti — 2024-yil"
              period={`Jami ${hc.y2024Hotels} ta mehmonxona`}
              highlight="2024"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hc.distribution} barSize={22}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="bracket" tick={{ fontSize: 10, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v ?? 0)} ta`, '2024-yil']} />
                  <Bar dataKey="hotels2024" fill="#647D61" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {showInfra && (
            <ChartCard
              index="10"
              title="Xona sig‘imi taqsimoti — 2025.09.01"
              period={`Jami ${hc.y2025Hotels} ta mehmonxona`}
              highlight="2025"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hc.distribution} barSize={22}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="bracket" tick={{ fontSize: 10, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v ?? 0)} ta`, '2025-yil 1-sentabr']} />
                  <Bar dataKey="hotels2025" fill="#1B5E43" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {show2026 && (
            <ChartCard
              index="11"
              title="2026-yil 1-chorak sayyohlar oqimi"
              period="Yanvar–mart (amaldagi) · ming nafar"
              highlight="1-chorak"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { turi: 'Xorijiy', qiymat: Number((s26.q1Foreign / 1000).toFixed(1)) },
                    { turi: 'Mahalliy', qiymat: Number((s26.q1Domestic / 1000).toFixed(1)) },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="turi" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${formatUzNumber(Number(v ?? 0), 1)} ming nafar`, '2026 1-chorak']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#1B5E43" />
                    <Cell fill="#0F2E22" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {show2026 && (
            <ChartCard
              index="12"
              title="Xorijiy turistlar: 2025 baza vs 2026 reja"
              period="Yillik baza va reja · ming nafar"
              highlight={`${formatUzNumber(s26.targetForeign / 1000)} ming reja`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { davr: '2025 (Amalda)', qiymat: Number((s26.base2025Foreign / 1000).toFixed(1)) },
                    { davr: '2026 (Reja)', qiymat: Number((s26.targetForeign / 1000).toFixed(1)) },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="davr" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${formatUzNumber(Number(v ?? 0), 1)} ming nafar`, 'Xorijiy turistlar']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#556B4F" />
                    <Cell fill="#B89242" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {show2026 && (
            <ChartCard
              index="13"
              title="Turizm eksporti: 2025 vs 2026 reja"
              period="mln AQSH dollari (yillik)"
              highlight={`$${formatUzNumber(s26.targetExportsUsdMln)} mln reja`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { davr: '2025 (Amalda)', qiymat: s26.base2025ExportsUsdMln },
                    { davr: '2026 (Reja)', qiymat: s26.targetExportsUsdMln },
                  ]}
                  barSize={44}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="davr" tick={{ fontSize: 11, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${Number(v ?? 0)} mln AQSH dollari`, 'Eksport']} />
                  <Bar dataKey="qiymat" radius={[6, 6, 0, 0]}>
                    <Cell fill="#1B5E43" />
                    <Cell fill="#B89242" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          )}

          {show2026 && (
            <ChartCard
              index="14"
              title="Bozor xizmatlari hajmi (2026 yanvar)"
              period="Viloyat bo‘yicha jami · mlrd so‘m"
              highlight={`+${formatUzNumber(s26.marketServicesGrowthPct, 1)}%`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={[
                    { label: 'Baza (100%)', indeks: 100 },
                    {
                      label: `2026 yanvar (${formatUzNumber(100 + s26.marketServicesGrowthPct, 1)}%)`,
                      indeks: Number((100 + s26.marketServicesGrowthPct).toFixed(1)),
                    },
                  ]}
                  margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE8DF" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#3A443E' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[90, 125]} tick={{ fontSize: 11, fill: '#5E6B63' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v) => [
                      Number(v ?? 0) > 100
                        ? `${formatUzNumber(s26.marketServicesVolumeBlns, 1)} mlrd so‘m`
                        : '2025-yil yanvar bazasi (100%)',
                      'Indeks',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="indeks"
                    stroke="#1B5E43"
                    strokeWidth={2.5}
                    fill="#1B5E43"
                    fillOpacity={0.18}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          )}
        </div>

        {/* SECTION 19: FINAL EXECUTIVE CONCLUSIONS */}
        <div className="mt-20 pt-16 border-t border-[#171C19]/12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              chapter="Yakuniy tahliliy xulosa"
              title="Andijon viloyati turizmining umumiy tahlili"
              subtitle={`Rasmiy taqdim etilgan statistik ma’lumotlarga tayangan ${content.conclusions.length} ta asosiy xulosa.`}
            />
            {isAdmin && (
              <button
                type="button"
                onClick={() => openAdmin('meta')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors self-start lg:self-auto cursor-pointer no-print"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Xulosalarni tahrirlash</span>
              </button>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {content.conclusions.map((item) => (
              <div
                key={`${item.index}-${item.title}`}
                className="pb-6 border-b border-[#171C19]/10 flex items-start gap-4"
              >
                <span className="font-mono text-xs font-semibold text-[#99762F] tabular-nums pt-1 shrink-0">
                  {item.index}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-medium text-[#171C19]">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#1B5E43] tabular-nums">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#4C5952] leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <SourceFooterStrip
            reportingPeriod="2023–2026-yillar kesimi"
            dataStatus="Yig‘ma tahliliy sintez (qo‘shimcha taxminlarsiz)"
            sourceName="2024–2025-yil PDF hisobotlari · UzA · SIAT · Andijon viloyati statistika boshqarmasi"
          />
        </div>
      </div>
    </section>
  );
}

interface ChartCardProps {
  index: string;
  title: string;
  period: string;
  highlight: string;
  children: React.ReactNode;
}

function ChartCard({ index, title, period, highlight, children }: ChartCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="p-5 rounded-2xl bg-[#FCFBF8]/92 backdrop-blur-sm border border-[#171C19]/10 flex flex-col"
    >
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#171C19]/8">
        <div>
          <p className="font-mono text-[11px] text-[#7A8780] tabular-nums">
            {index} · {period}
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[#171C19] leading-snug">{title}</h3>
        </div>
        <span className="font-mono text-xs font-semibold text-[#1B5E43] tabular-nums whitespace-nowrap shrink-0">
          {highlight}
        </span>
      </div>
      <div className="mt-4 h-48 w-full">{children}</div>
    </motion.div>
  );
}
