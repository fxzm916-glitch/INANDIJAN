import { ArrowUp, FileDown, Lock, Pencil } from 'lucide-react';
import { NAV_SECTIONS } from '../../data/andijanData';
import { useSiteContent } from '../../context/SiteContentContext';
import { scrollToSection } from '../../utils/formatters';
import { SectionBackdrop } from '../ui/SectionBackdrop';
import { SectionHeader } from '../ui/SectionPrimitives';

interface SourcesAndFooterSectionProps {
  onOpenReport: () => void;
}

export function SourcesAndFooterSection({ onOpenReport }: SourcesAndFooterSectionProps) {
  const { content, isAdmin, openAdmin } = useSiteContent();

  return (
    <>
      <section
        id="malumotlar-manbalari"
        className="relative overflow-hidden bg-[#EEF4EF] py-20 lg:py-28 border-t border-[#171C19]/8"
      >
        <SectionBackdrop
          imageUrl={content.sectionBackgrounds['malumotlar-manbalari']}
          tone="light-sage"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              chapter="13. Shaffoflik va metodologiya"
              title="Ma’lumotlar manbalari"
              subtitle={`Platformadagi barcha ko‘rsatkichlar quyidagi ${content.sources.length} ta rasmiy va katalog manbalariga tayangan.`}
            />
            {isAdmin && (
              <button
                type="button"
                onClick={() => openAdmin('meta')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#B89242] text-[#091D15] text-xs font-semibold hover:bg-[#D1B067] transition-colors self-start lg:self-auto cursor-pointer no-print"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Manbalarni tahrirlash</span>
              </button>
            )}
          </div>

          <div className="mt-10 bg-[#FFFFFF]/95 backdrop-blur-sm rounded-2xl border border-[#171C19]/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[760px]">
                <thead>
                  <tr className="bg-[#FCFBF8] text-xs text-[#5E6B63] border-b border-[#171C19]/10">
                    <th className="py-3.5 pl-6 pr-3 text-left font-medium w-12">№</th>
                    <th className="py-3.5 px-3 text-left font-medium">Manba nomi</th>
                    <th className="py-3.5 px-3 text-left font-medium">Hisobot davri</th>
                    <th className="py-3.5 px-3 text-left font-medium">Ma’lumot holati</th>
                    <th className="py-3.5 pl-3 pr-6 text-left font-medium">Sana / Izoh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171C19]/8">
                  {content.sources.map((src, idx) => (
                    <tr key={src.id} className="align-top hover:bg-[#FCFBF8] transition-colors">
                      <td className="py-4 pl-6 pr-3 font-mono text-xs text-[#7A8780] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-4 px-3">
                        <p className="font-semibold text-[#171C19]">{src.sourceName}</p>
                        {src.note && (
                          <p className="mt-1 text-xs text-[#5E6B63] leading-relaxed max-w-md">
                            {src.note}
                          </p>
                        )}
                      </td>
                      <td className="py-4 px-3 text-xs text-[#3A443E]">{src.reportingPeriod}</td>
                      <td className="py-4 px-3 text-xs font-medium text-[#1B5E43]">
                        {src.dataStatus}
                      </td>
                      <td className="py-4 pl-3 pr-6 text-xs text-[#5E6B63]">
                        {src.publishedDate ?? 'Sana manbada ko‘rsatilmagan'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#171C19]/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-10 h-10 rounded-xl bg-[#F7F4EC] border border-[#171C19]/10 flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 text-[#1B5E43]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#171C19]">
                  Admin boshqaruv profili (3 xonali PIN-kod bilan himoyalangan)
                </h3>
                <p className="mt-1.5 text-xs text-[#4C5952] leading-relaxed">
                  Administrator profili orqali barcha statistik raqamlar, mehmonxona reyestrlari,
                  sahifa fon rasmlari va galereya yacheykalarini doimiy saqlash bilan boshqarish
                  mumkin.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 no-print">
              <button
                type="button"
                onClick={() => openAdmin()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#171C19]/15 bg-[#FCFBF8] text-xs font-semibold text-[#171C19] hover:border-[#1B5E43] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin profili</span>
              </button>
              <button
                type="button"
                onClick={onOpenReport}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2E22] text-[#FCFBF8] text-xs font-semibold hover:bg-[#1B5E43] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>PDF hisobot</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#091D15] text-[#D3DDD7] py-14 border-t border-white/10 no-print">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="lg:col-span-5">
              <p className="font-display text-2xl font-semibold tracking-[0.06em] text-[#FCFBF8]">
                INANDIJAN
              </p>
              <p className="mt-3 text-sm text-[#AFC2B7] leading-relaxed max-w-md">
                Andijon viloyati turizm statistikasi, joylashtirish infratuzilmasi, sertifikatlangan
                mehmonxonalar va hududiy rivojlanish ko‘rsatkichlari raqamli tahlil platformasi.
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D1B067] mb-3">
                Tezkor o‘tish
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                {NAV_SECTIONS.slice(0, 12).map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="text-left text-[#C6D5CD] hover:text-[#FCFBF8] transition-colors py-0.5 cursor-pointer"
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col justify-between items-start lg:items-end gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('bosh-sahifa')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-xs font-medium text-[#FCFBF8] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Yuqoriga</span>
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8EA699]">
            <p>© INANDIJAN — Andijon viloyati turizm statistikasi platformasi.</p>
            <p>Hududiy qamrov: faqat Andijon viloyati, O‘zbekiston.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
