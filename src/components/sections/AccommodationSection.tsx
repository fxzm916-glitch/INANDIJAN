import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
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
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { SectionHeader, SourceFooterStrip } from '../ui/SectionPrimitives';

type YearTab = '2025' | '2024' | 'compare';
type MetricMode = 'facilities' | 'rooms' | 'beds';

const PIE_COLORS = ['#0F2E22', '#1B5E43', '#B89242', '#647D61', '#A69A80'];

export function AccommodationSection() {
  const { content, isAdmin, openAdmin } = useSiteContent();
  const { categoriesList, rows, conclusion } = content.accommodation;

  const [yearTab, setYearTab] = useState<YearTab>('compare');
  const [metricMode, setMetricMode] = useState<MetricMode>('facilities');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const totals = useMemo(() => {
    const facilities2024 = rows.reduce((s, r) => s + r.facilities2024, 0);
    const rooms2024 = rows.reduce((s, r) => s + r.rooms2024, 0);
    const beds2024 = rows.reduce((s, r) => s + r.beds2024, 0);
    const facilities2025 = rows.reduce((s, r) => s + r.facilities2025, 0);
    const rooms2025 = rows.reduce((s, r) => s + r.rooms2025, 0);
    const beds2025 = rows.reduce((s, r) => s + r.beds2025, 0);
    return {
      facilities2024,
      rooms2024,
      beds2024,
      facilities2025,
      rooms2025,
      beds2025,
      deltaFacilities: facilities2025 - facilities2024,
      deltaRooms: rooms2025 - rooms2024,
      deltaBeds: beds2025 - beds2024,
    };
  }, [rows]);

  const metricLabel =
    metricMode === 'facilities'
      ? 'Obyektlar soni'
      : metricMode === 'rooms'
      ? 'Xonalar soni'
      : 'Joylar soni';

  const donutData = useMemo(() => {
    const is2024 = yearTab === '2024';
    return rows.map((row) => ({
      name: row.shortLabel,
      value: is2024
        ? metricMode === 'facilities'
          ? row.facilities2024
          : metricMode === 'rooms'
          ? row.rooms2024
          : row.beds2024
        : metricMode === 'facilities'
        ? row.facilities2025
        : metricMode === 'rooms'
        ? row.rooms2025
        : row.beds2025,
    }));
  }, [rows, yearTab, metricMode]);

  const donutTotal = useMemo(
    () => donutData.reduce((acc, item) => acc + item.value, 0) || 1,
    [donutData]
  );

  const comparisonChartData = useMemo(() => {
    return rows.map((row) => ({
      name: row.shortLabel,
      '2024-yil':
        metricMode === 'facilities'
          ? row.facilities2024
          : metricMode === 'rooms'
          ? row.rooms2024
          : row.beds2024,
      '2025-yil 1-sentabr':
        metricMode === 'facilities'
          ? row.facilities2025
          : metricMode === 'rooms'
          ? row.rooms2025
          : row.beds2025,
    }));
  }, [rows, metricMode]);

  const filteredRows = useMemo(() => {
    if (selectedCategory === 'all') return rows;
    return rows.filter((r) => r.id === selectedCategory);
  }, [rows, selectedCategory]);

  return (
    <section
      id="joylashtirish-vositalari"
      className="relative overflow-hidden bg-[#EEF4EF] py-20 lg:py-28 border-t border-[#171C19]/8"
    >
      <SectionBackdrop
        imageUrl={content.sectionBackgrounds['joylashtirish-vositalari']}
        tone="light-sage"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            chapter="03. Joylashtirish infratuzilmasi"
            title="Joylashtirish vositalari statistikasi"
            subtitle="2024-yil yakunlari va 2025-yil 1-sentabr holati bo‘yicha joylashtirish obyektlari, xonalar va o‘rinlar tarkibi."
          />

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            {isAdmin && (
              <button
                type="button"
                onClick={() => openAdmin('infra')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors cursor-pointer no-print"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Tahrirlash</span>
              </button>
            )}
            <div
              role="tablist"
              aria-label="Joylashtirish vositalari davri"
              className="inline-flex items-center p-1 bg-[#FFFFFF]/90 backdrop-blur-xs border border-[#171C19]/10 rounded-lg"
            >
              {(
                [
                  { id: 'compare', label: '2024–2025 taqqoslash' },
                  { id: '2025', label: '2025-yil 1-sentabr' },
                  { id: '2024', label: '2024-yil yakuni' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={yearTab === tab.id}
                  onClick={() => setYearTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    yearTab === tab.id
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

        <div className="mt-8 pb-6 border-b border-[#171C19]/10">
          <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#5E6B63] mb-2">
            Qamrab olingan joylashtirish vositalari toifalari
          </p>
          <p className="text-sm text-[#3A443E] leading-relaxed">
            {categoriesList.join(' · ')}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -3 }}
            className="bg-[#FFFFFF]/92 backdrop-blur-sm p-6 rounded-2xl border border-[#171C19]/10"
          >
            <p className="text-xs text-[#5E6B63]">Jami joylashtirish obyektlari (2025.09.01)</p>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#171C19] tabular-nums">
                <AnimatedCounter value={totals.facilities2025} suffix=" ta" />
              </span>
              <span className="font-mono text-sm font-semibold text-[#1B5E43] tabular-nums">
                {formatSignedDelta(totals.deltaFacilities)} ta (2024: {formatUzNumber(totals.facilities2024)})
              </span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="bg-[#FFFFFF]/92 backdrop-blur-sm p-6 rounded-2xl border border-[#171C19]/10"
          >
            <p className="text-xs text-[#5E6B63]">Jami xonalar soni (2025.09.01)</p>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#171C19] tabular-nums">
                <AnimatedCounter value={totals.rooms2025} suffix=" ta" />
              </span>
              <span className="font-mono text-sm font-semibold text-[#1B5E43] tabular-nums">
                {formatSignedDelta(totals.deltaRooms)} ta (2024: {formatUzNumber(totals.rooms2024)})
              </span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            className="bg-[#FFFFFF]/92 backdrop-blur-sm p-6 rounded-2xl border border-[#171C19]/10"
          >
            <p className="text-xs text-[#5E6B63]">Jami joylar (o‘rinlar) soni (2025.09.01)</p>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#171C19] tabular-nums">
                <AnimatedCounter value={totals.beds2025} suffix=" ta" />
              </span>
              <span className="font-mono text-sm font-semibold text-[#1B5E43] tabular-nums">
                {formatSignedDelta(totals.deltaBeds)} ta (2024: {formatUzNumber(totals.beds2024)})
              </span>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-[#FFFFFF]/92 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#171C19]/10 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#171C19]/10">
              <div>
                <h3 className="font-display text-xl font-medium text-[#171C19]">
                  Tarkibiy taqsimot ({yearTab === '2024' ? '2024-yil' : '2025-yil 1-sentabr'})
                </h3>
                <p className="text-xs text-[#5E6B63] mt-0.5">{metricLabel} bo‘yicha ulush</p>
              </div>
            </div>

            <div className="mt-4 inline-flex items-center p-1 bg-[#F7F4EC] rounded-lg self-start">
              {(
                [
                  { id: 'facilities', label: 'Obyektlar' },
                  { id: 'rooms', label: 'Xonalar' },
                  { id: 'beds', label: 'Joylar' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMetricMode(m.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    metricMode === m.id
                      ? 'bg-[#FFFFFF] text-[#171C19] shadow-xs'
                      : 'text-[#5E6B63] hover:text-[#171C19]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-4 h-64 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={62}
                    outerRadius={98}
                    paddingAngle={2}
                    animationDuration={850}
                  >
                    {donutData.map((_, idx) => (
                      <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0F2E22',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#FCFBF8',
                      fontSize: '13px',
                    }}
                    formatter={(val, name) => {
                      const num = Number(val ?? 0);
                      return [
                        `${formatUzNumber(num)} (${((num / donutTotal) * 100)
                          .toFixed(1)
                          .replace('.', ',')}%)`,
                        String(name ?? ''),
                      ];
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="font-mono text-2xl font-semibold text-[#171C19] tabular-nums">
                  {formatUzNumber(donutTotal)}
                </span>
                <span className="text-[11px] text-[#5E6B63]">Jami</span>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-[#171C19]/10 pt-4">
              {donutData.map((item, idx) => {
                const pct = ((item.value / donutTotal) * 100).toFixed(1).replace('.', ',');
                return (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-[#3A443E]">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                      />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-mono tabular-nums text-[#171C19] font-medium">
                      {formatUzNumber(item.value)} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF]/92 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#171C19]/10 flex flex-col justify-between">
            <div>
              <div className="pb-4 border-b border-[#171C19]/10">
                <h3 className="font-display text-xl font-medium text-[#171C19]">
                  2024-yil va 2025-yil 1-sentabr taqqoslamasi ({metricLabel})
                </h3>
                <p className="text-xs text-[#5E6B63] mt-1">
                  Toifalar kesimida obyektlar, xonalar va joylar o‘zgarishi
                </p>
              </div>

              <div className="mt-6 h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={comparisonChartData}
                    margin={{ top: 12, right: 16, left: 0, bottom: 20 }}
                    barGap={6}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DA" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#3A443E', fontSize: 11 }}
                      interval={0}
                      angle={-12}
                      textAnchor="end"
                      axisLine={{ stroke: '#D5D0C4' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#5E6B63', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: '#EEF4EF', opacity: 0.7 }}
                      contentStyle={{
                        backgroundColor: '#0F2E22',
                        border: 'none',
                        borderRadius: '10px',
                        color: '#FCFBF8',
                        fontSize: '13px',
                      }}
                      formatter={(val, name) => [
                        formatUzNumber(Number(val ?? 0)),
                        String(name ?? ''),
                      ]}
                      labelStyle={{ color: '#D1B067', marginBottom: '4px', fontWeight: 600 }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                    <Bar
                      dataKey="2024-yil"
                      fill="#B89242"
                      radius={[5, 5, 0, 0]}
                      animationDuration={800}
                    />
                    <Bar
                      dataKey="2025-yil 1-sentabr"
                      fill="#1B5E43"
                      radius={[5, 5, 0, 0]}
                      animationDuration={950}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#171C19]/10">
              <p className="text-sm text-[#171C19] leading-relaxed">
                <strong className="font-semibold text-[#1B5E43]">Asosiy o‘sish nuqtasi:</strong>{' '}
                {conclusion}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-[#FFFFFF]/92 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-[#171C19]/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#171C19]/10">
            <div>
              <h3 className="font-display text-xl font-medium text-[#171C19]">
                {yearTab === '2024'
                  ? `2024-yil yakunlari jadvali (Jami: ${formatUzNumber(totals.facilities2024)} ta obyekt)`
                  : yearTab === '2025'
                  ? `2025-yil 1-sentabr holati jadvali (Jami: ${formatUzNumber(totals.facilities2025)} ta obyekt)`
                  : '2024–2025-yillar qiyosiy jadvali'}
              </h3>
              <p className="text-xs text-[#5E6B63] mt-1">
                {yearTab === '2024'
                  ? 'Manba: 2024-yil PDF, 10-bet'
                  : yearTab === '2025'
                  ? 'Manba: 2025-yil PDF, 10-bet'
                  : 'Manba: 2024-yil PDF (10-bet) va 2025-yil PDF (10-bet)'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#0F2E22] text-[#FCFBF8]'
                    : 'bg-[#F7F4EC] text-[#4C5952] hover:text-[#171C19]'
                }`}
              >
                Barcha toifalar
              </button>
              {rows.map((row) => (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSelectedCategory(row.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === row.id
                      ? 'bg-[#0F2E22] text-[#FCFBF8]'
                      : 'bg-[#F7F4EC] text-[#4C5952] hover:text-[#171C19]'
                  }`}
                >
                  {row.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            {yearTab === 'compare' ? (
              <table className="w-full text-sm min-w-[680px]">
                <thead>
                  <tr className="text-xs text-[#5E6B63] border-b border-[#171C19]/12">
                    <th className="py-3 text-left font-medium">Ko‘rsatkich / Toifa</th>
                    <th className="py-3 text-right font-medium">2024-yil</th>
                    <th className="py-3 text-right font-medium">2025-yil 1-sentabr</th>
                    <th className="py-3 text-right font-medium">O‘zgarish</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171C19]/8">
                  {filteredRows.map((row) => {
                    const delta = row.facilities2025 - row.facilities2024;
                    return (
                      <tr key={row.id} className="hover:bg-[#FCFBF8] transition-colors">
                        <td className="py-3.5 pr-4 text-[#171C19] font-medium">
                          {row.category2025}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums text-[#4C5952]">
                          {formatUzNumber(row.facilities2024)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums font-semibold text-[#171C19]">
                          {formatUzNumber(row.facilities2025)}
                        </td>
                        <td
                          className={`py-3.5 text-right font-mono tabular-nums font-semibold ${
                            delta > 0 ? 'text-[#1B5E43]' : 'text-[#5E6B63]'
                          }`}
                        >
                          {formatSignedDelta(delta)}
                        </td>
                      </tr>
                    );
                  })}
                  {selectedCategory === 'all' && (
                    <>
                      <tr className="bg-[#F7F4EC]/70 font-semibold">
                        <td className="py-3.5 pr-4 text-[#171C19]">Jami joylashtirish obyektlari</td>
                        <td className="py-3.5 text-right font-mono tabular-nums">
                          {formatUzNumber(totals.facilities2024)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums">
                          {formatUzNumber(totals.facilities2025)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums text-[#1B5E43]">
                          {formatSignedDelta(totals.deltaFacilities)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-[#171C19] font-medium">Xonalar soni</td>
                        <td className="py-3.5 text-right font-mono tabular-nums text-[#4C5952]">
                          {formatUzNumber(totals.rooms2024)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums font-semibold">
                          {formatUzNumber(totals.rooms2025)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums font-semibold text-[#1B5E43]">
                          {formatSignedDelta(totals.deltaRooms)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-[#171C19] font-medium">Joylar soni</td>
                        <td className="py-3.5 text-right font-mono tabular-nums text-[#4C5952]">
                          {formatUzNumber(totals.beds2024)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums font-semibold">
                          {formatUzNumber(totals.beds2025)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums font-semibold text-[#1B5E43]">
                          {formatSignedDelta(totals.deltaBeds)}
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="text-xs text-[#5E6B63] border-b border-[#171C19]/12">
                    <th className="py-3 text-left font-medium">Joylashtirish vositasi turi</th>
                    <th className="py-3 text-right font-medium">Obyektlar soni</th>
                    <th className="py-3 text-right font-medium">Xonalar soni</th>
                    <th className="py-3 text-right font-medium">Joylar soni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171C19]/8">
                  {filteredRows.map((row) => {
                    const is2024 = yearTab === '2024';
                    return (
                      <tr key={row.id} className="hover:bg-[#FCFBF8] transition-colors">
                        <td className="py-3.5 pr-4 text-[#171C19] font-medium">
                          {is2024 ? row.category2024 : row.category2025}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums font-semibold">
                          {formatUzNumber(is2024 ? row.facilities2024 : row.facilities2025)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums text-[#3A443E]">
                          {formatUzNumber(is2024 ? row.rooms2024 : row.rooms2025)}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums text-[#3A443E]">
                          {formatUzNumber(is2024 ? row.beds2024 : row.beds2025)}
                        </td>
                      </tr>
                    );
                  })}
                  {selectedCategory === 'all' && (
                    <tr className="bg-[#F7F4EC]/80 font-semibold text-[#171C19]">
                      <td className="py-3.5 pr-4">JAMI</td>
                      <td className="py-3.5 text-right font-mono tabular-nums">
                        {formatUzNumber(
                          yearTab === '2024' ? totals.facilities2024 : totals.facilities2025
                        )}
                      </td>
                      <td className="py-3.5 text-right font-mono tabular-nums">
                        {formatUzNumber(yearTab === '2024' ? totals.rooms2024 : totals.rooms2025)}
                      </td>
                      <td className="py-3.5 text-right font-mono tabular-nums">
                        {formatUzNumber(yearTab === '2024' ? totals.beds2024 : totals.beds2025)}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <SourceFooterStrip
          reportingPeriod="2024-yil yakunlari va 2025-yil 1-sentabr holati"
          dataStatus="Rasmiy infratuzilma statistikasi"
          sourceName="2024-yil PDF (10-bet) · 2025-yil PDF (10-bet)"
        />
      </div>
    </section>
  );
}
