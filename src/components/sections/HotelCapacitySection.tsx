import { useState } from 'react';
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
import { ArrowDown, Pencil } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatSignedDelta, scrollToSection } from '../../utils/formatters';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { SectionHeader, SourceFooterStrip } from '../ui/SectionPrimitives';

type CapacityYear = 'both' | '2024' | '2025';

export function HotelCapacitySection() {
  const { content, isAdmin, openAdmin } = useSiteContent();
  const hc = content.hotelCapacity;
  const [yearView, setYearView] = useState<CapacityYear>('both');

  const totalDist2024 = hc.distribution.reduce((s, r) => s + r.hotels2024, 0);
  const totalDist2025 = hc.distribution.reduce((s, r) => s + r.hotels2025, 0);

  return (
    <section
      id="mehmonxonalar-statistikasi"
      className="relative overflow-hidden bg-[#0F2E22] text-[#FCFBF8] py-20 lg:py-28"
    >
      <SectionBackdrop
        imageUrl={content.sectionBackgrounds['mehmonxonalar-statistikasi']}
        tone="dark-forest"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            chapter="04. Mehmonxona sig‘imi"
            title="Mehmonxonalar soni, sig‘imi va xona taqsimoti"
            subtitle="2024-yil yakuni va 2025-yil 1-sentabr holati bo‘yicha mehmonxonalar soni, xonalar fondi, o‘rinlar va xona sig‘imi guruhlari."
            dark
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
              aria-label="Mehmonxona sig‘imi yil tanlovi"
              className="inline-flex items-center p-1 bg-white/8 backdrop-blur-xs border border-white/15 rounded-lg"
            >
              {(
                [
                  { id: 'both', label: '2024 va 2025' },
                  { id: '2025', label: '2025-yil 1-sentabr' },
                  { id: '2024', label: '2024-yil' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={yearView === tab.id}
                  onClick={() => setYearView(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    yearView === tab.id
                      ? 'bg-[#FCFBF8] text-[#0F2E22]'
                      : 'text-[#C6D5CD] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#091D15]/55 backdrop-blur-sm border border-white/12">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D1B067]">
              2024-yil yakunlari
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 divide-x divide-white/12">
              <div>
                <p className="text-xs text-[#AFC2B7]">Mehmonxonalar</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#FCFBF8] tabular-nums">
                  <AnimatedCounter value={hc.y2024Hotels} suffix=" ta" />
                </p>
              </div>
              <div className="pl-4">
                <p className="text-xs text-[#AFC2B7]">Xonalar soni</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#FCFBF8] tabular-nums">
                  <AnimatedCounter value={hc.y2024Rooms} suffix=" ta" />
                </p>
              </div>
              <div className="pl-4">
                <p className="text-xs text-[#AFC2B7]">Joylar soni</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#FCFBF8] tabular-nums">
                  <AnimatedCounter value={hc.y2024Beds} suffix=" ta" />
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#164030]/80 backdrop-blur-sm border border-[#D1B067]/35">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E4C782]">
                2025-yil 1-sentabr holati
              </p>
              <span className="font-mono text-xs text-[#D1B067] tabular-nums">
                {formatSignedDelta(hc.y2025Hotels - hc.y2024Hotels)} mehmonxona ·{' '}
                {formatSignedDelta(hc.y2025Rooms - hc.y2024Rooms)} xona ·{' '}
                {formatSignedDelta(hc.y2025Beds - hc.y2024Beds)} joy
              </span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 divide-x divide-white/12">
              <div>
                <p className="text-xs text-[#C6D5CD]">Mehmonxonalar</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#FCFBF8] tabular-nums">
                  <AnimatedCounter value={hc.y2025Hotels} suffix=" ta" />
                </p>
              </div>
              <div className="pl-4">
                <p className="text-xs text-[#C6D5CD]">Xonalar soni</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#FCFBF8] tabular-nums">
                  <AnimatedCounter value={hc.y2025Rooms} suffix=" ta" />
                </p>
              </div>
              <div className="pl-4">
                <p className="text-xs text-[#C6D5CD]">Joylar soni</p>
                <p className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold text-[#FCFBF8] tabular-nums">
                  <AnimatedCounter value={hc.y2025Beds} suffix=" ta" />
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#091D15]/55 backdrop-blur-sm border border-white/12">
            <h3 className="font-display text-xl font-medium text-[#FCFBF8]">
              Xona sig‘imi bo‘yicha mehmonxonalar taqsimoti
            </h3>
            <p className="text-xs text-[#AFC2B7] mt-1">
              Har bir xona oralig‘iga to‘g‘ri keluvchi mehmonxonalar soni
            </p>

            <div className="mt-6 h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={hc.distribution}
                  layout="vertical"
                  margin={{ top: 8, right: 24, left: 12, bottom: 8 }}
                  barGap={6}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.1)"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fill: '#C6D5CD', fontSize: 12 }}
                    axisLine={{ stroke: 'rgba(255,255,255,0.15)' }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="bracket"
                    width={96}
                    tick={{ fill: '#FCFBF8', fontSize: 12, fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.06)' }}
                    contentStyle={{
                      backgroundColor: '#091D15',
                      border: '1px solid rgba(209,176,103,0.4)',
                      borderRadius: '10px',
                      color: '#FCFBF8',
                      fontSize: '13px',
                    }}
                    formatter={(val, name) => [`${Number(val ?? 0)} ta mehmonxona`, String(name ?? '')]}
                    labelStyle={{ color: '#E4C782', marginBottom: '4px', fontWeight: 600 }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px', color: '#D3DDD7' }} />
                  {(yearView === 'both' || yearView === '2024') && (
                    <Bar
                      dataKey="hotels2024"
                      name="2024-yil"
                      fill="#7F9678"
                      radius={[0, 5, 5, 0]}
                      barSize={yearView === 'both' ? 14 : 22}
                      animationDuration={800}
                    />
                  )}
                  {(yearView === 'both' || yearView === '2025') && (
                    <Bar
                      dataKey="hotels2025"
                      name="2025-yil 1-sentabr"
                      fill="#D1B067"
                      radius={[0, 5, 5, 0]}
                      barSize={yearView === 'both' ? 14 : 22}
                      animationDuration={950}
                    />
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#091D15]/55 backdrop-blur-sm border border-white/12 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-xl font-medium text-[#FCFBF8]">
                Sig‘im toifalari jadvali
              </h3>
              <p className="text-xs text-[#AFC2B7] mt-1">
                11–20 xonali va 51–100 xonali guruhlarda o‘sish qayd etilgan
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-xs text-[#AFC2B7] border-b border-white/15">
                      <th className="py-2.5 text-left font-medium">Xonalar soni</th>
                      <th className="py-2.5 text-right font-medium">2024-yil</th>
                      <th className="py-2.5 text-right font-medium">2025-yil 1-sentabr</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {hc.distribution.map((row) => (
                      <tr key={row.bracket}>
                        <td className="py-2.5 text-[#E0E8E3]">{row.bracket}</td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-[#C6D5CD]">
                          {row.hotels2024}
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums font-semibold text-[#FCFBF8]">
                          {row.hotels2025}
                        </td>
                      </tr>
                    ))}
                    <tr className="border-t border-white/20 font-semibold text-[#E4C782]">
                      <td className="py-3">Jami</td>
                      <td className="py-3 text-right font-mono tabular-nums">{totalDist2024}</td>
                      <td className="py-3 text-right font-mono tabular-nums">{totalDist2025}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/12 flex items-center justify-between gap-4">
              <p className="text-xs text-[#C6D5CD] leading-relaxed">
                Yulduz toifasi bo‘yicha alohida tasdiqlangan ro‘yxat quyidagi bo‘limda keltirilgan.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('yulduzli-mehmonxonalar')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E4C782] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Yulduzli ro‘yxat</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <SourceFooterStrip
          reportingPeriod="2024-yil yakunlari va 2025-yil 1-sentabr holati"
          dataStatus="Rasmiy mehmonxona sig‘imi statistikasi"
          sourceName="2024-yil PDF (10-bet) · 2025-yil PDF (10-bet)"
          dark
        />
      </div>
    </section>
  );
}
