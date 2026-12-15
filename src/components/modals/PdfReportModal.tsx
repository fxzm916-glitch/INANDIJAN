import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { formatUzNumber } from '../../utils/formatters';

interface PdfReportModalProps {
  open: boolean;
  onClose: () => void;
}

export function PdfReportModal({ open, onClose }: PdfReportModalProps) {
  const { content } = useSiteContent();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const ft = content.foreignTourists;
  const dt = content.domesticTourism;
  const s26 = content.stats2026;
  const totalFac2024 = content.accommodation.rows.reduce((s, r) => s + r.facilities2024, 0);
  const totalFac2025 = content.accommodation.rows.reduce((s, r) => s + r.facilities2025, 0);
  const totalRooms2024 = content.accommodation.rows.reduce((s, r) => s + r.rooms2024, 0);
  const totalRooms2025 = content.accommodation.rows.reduce((s, r) => s + r.rooms2025, 0);
  const totalBeds2024 = content.accommodation.rows.reduce((s, r) => s + r.beds2024, 0);
  const totalBeds2025 = content.accommodation.rows.reduce((s, r) => s + r.beds2025, 0);

  const handleDownloadCsv = () => {
    const lines = [
      'Bo‘lim,Ko‘rsatkich,Davr,Qiymat,Manba',
      `Xorijiy sayyohlar,2023-yilda xorijiy sayyohlar,2023-yil,"${formatUzNumber(ft.y2023, 1)} ming",2024-yil PDF 10-bet`,
      `Xorijiy sayyohlar,2024-yilda xorijiy sayyohlar,2024-yil,"${formatUzNumber(ft.y2024, 1)} ming",2024-yil PDF 10-bet`,
      `Xorijiy sayyohlar,O‘sish sur’ati,2024/2023,"${formatUzNumber(ft.growthRateAnnual, 1)}%",2024-yil PDF 10-bet`,
      `Xorijiy sayyohlar,2024 yanvar–avgust,2024 yanvar–avgust,"${formatUzNumber(ft.y2024JanAug, 1)} ming",2025-yil PDF 10-bet`,
      `Xorijiy sayyohlar,2025 yanvar–avgust,2025 yanvar–avgust,"${formatUzNumber(ft.y2025JanAug, 1)} ming",2025-yil PDF 10-bet`,
      `Ichki turizm,2024 reja / amalda,2024-yil,"${formatUzNumber(dt.y2024Plan)} ming / ${formatUzNumber(dt.y2024Actual)} ming (${formatUzNumber(dt.y2024Fulfillment, 1)}%)",2024-yil PDF 10-bet`,
      `Ichki turizm,2025 yanvar–avgust reja / amalda,2025 yanvar–avgust,"${formatUzNumber(dt.y2025Plan, 1)} ming / ${formatUzNumber(dt.y2025Actual, 1)} ming (${formatUzNumber(dt.y2025Fulfillment, 1)}%)",2025-yil PDF 10-bet`,
      `Joylashtirish vositalari,Jami obyektlar,2024 / 2025.09.01,"${totalFac2024} / ${totalFac2025}",2024–2025 PDF 10-bet`,
      `Joylashtirish vositalari,Jami xonalar,2024 / 2025.09.01,"${formatUzNumber(totalRooms2024)} / ${formatUzNumber(totalRooms2025)}",2024–2025 PDF 10-bet`,
      `Joylashtirish vositalari,Jami joylar,2024 / 2025.09.01,"${formatUzNumber(totalBeds2024)} / ${formatUzNumber(totalBeds2025)}",2024–2025 PDF 10-bet`,
      `2026-yil 1-chorak,Xorijiy turistlar (amalda),2026 yanvar–mart,"${formatUzNumber(s26.q1Foreign)} nafar",UzA 11.06.2026`,
      `2026-yil 1-chorak,Mahalliy turistlar (amalda),2026 yanvar–mart,"${formatUzNumber(s26.q1Domestic)} nafar",UzA 11.06.2026`,
      `2026-yil 1-chorak,Turizm eksporti (amalda),2026 yanvar–mart,"${formatUzNumber(s26.q1ExportsUsdMln, 2)} mln AQSH dollari",UzA 11.06.2026`,
      `2026-yil yillik reja,Xorijiy turistlar (reja),2026-yil rejasi,"${formatUzNumber(s26.targetForeign)} nafar",UzA 11.06.2026`,
      `2026-yil yillik reja,Mahalliy turistlar (reja),2026-yil rejasi,"${formatUzNumber(s26.targetDomestic)} nafar",UzA 11.06.2026`,
      `2026-yil yillik reja,Turizm eksporti (reja),2026-yil rejasi,"${formatUzNumber(s26.targetExportsUsdMln)} mln AQSH dollari",UzA 11.06.2026`,
      `2025-yil baza,Xorijiy turistlar,2025-yil,"${formatUzNumber(s26.base2025Foreign)} nafar",UzA 11.06.2026`,
      `2025-yil baza,Turizm eksporti,2025-yil,"${formatUzNumber(s26.base2025ExportsUsdMln)} mln AQSH dollari",UzA 11.06.2026`,
      `SIAT,Ixtisoslashtirilgan joylashtirish vositalari,2025-yil (oxirgi yillik),"${s26.siat2025Specialized} ta",Milliy statistika qo‘mitasi SIAT`,
      `Bozor xizmatlari,Viloyat bo‘yicha jami bozor xizmatlari,2026-yil yanvar,"${formatUzNumber(s26.marketServicesVolumeBlns, 1)} mlrd so‘m (+${formatUzNumber(s26.marketServicesGrowthPct, 1)}%)",Andijon viloyati statistika boshqarmasi`,
    ];
    const bom = '\uFEFF';
    const blob = new Blob([bom + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'INANDIJAN_Andijon_turizm_statistikasi.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 180);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="INANDIJAN — O‘zbekcha PDF hisobot"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#091D15]/75 backdrop-blur-xs flex items-center justify-center p-4 no-print"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[#FFFFFF] text-[#171C19] border border-[#171C19]/15 shadow-2xl overflow-hidden"
      >
        <div className="bg-[#0F2E22] text-[#FCFBF8] px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#E4C782]">
              INANDIJAN · Rasmiy statistik ma’lumotnoma
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium">
              O‘zbekcha PDF hisobot va jadval eksporti
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#D3DDD7] hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          <div className="p-4 rounded-xl bg-[#F7F4EC] border border-[#171C19]/10 text-xs text-[#3A443E] leading-relaxed">
            Brauzerning <strong>“Chop etish / PDF sifatida saqlash”</strong> oynasi orqali joriy
            saqlangan ma’lumotlar asosida o‘zbekcha PDF hisobot olishingiz yoki CSV jadvalni yuklab
            olishingiz mumkin.
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#FCFBF8] border border-[#171C19]/10">
              <p className="text-[11px] text-[#5E6B63]">Xorijiy (2024)</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums">
                {formatUzNumber(ft.y2024, 1)} ming
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FCFBF8] border border-[#171C19]/10">
              <p className="text-[11px] text-[#5E6B63]">Ichki (2024)</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums">
                {formatUzNumber(dt.y2024Actual)} ming
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FCFBF8] border border-[#171C19]/10">
              <p className="text-[11px] text-[#5E6B63]">Obyektlar (2025.09.01)</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums">
                {totalFac2025} ta
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FCFBF8] border border-[#171C19]/10">
              <p className="text-[11px] text-[#5E6B63]">2026 1-chorak eksport</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums">
                {formatUzNumber(s26.q1ExportsUsdMln, 2)} mln $
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-medium text-[#171C19] mb-2">
              Hisobot tarkibi
            </h3>
            <ul className="space-y-1.5 text-xs text-[#3A443E] list-disc pl-5">
              <li>
                Xorijiy sayyohlar oqimi: 2023–2024 yillik ({formatUzNumber(ft.growthRateAnnual, 1)}%) va
                2025 yanvar–avgust ({formatUzNumber(ft.growthRatePartial, 1)}%)
              </li>
              <li>
                Ichki turizm reja va ijrosi: 2024 ({formatUzNumber(dt.y2024Fulfillment, 1)}%) va
                2025 yanvar–avgust ({formatUzNumber(dt.y2025Fulfillment, 1)}%)
              </li>
              <li>
                Joylashtirish vositalari ({content.accommodation.rows.length} toifa, {totalFac2024} →{' '}
                {totalFac2025} obyekt, {formatUzNumber(totalRooms2024)} →{' '}
                {formatUzNumber(totalRooms2025)} xona, {formatUzNumber(totalBeds2024)} →{' '}
                {formatUzNumber(totalBeds2025)} joy)
              </li>
              <li>
                Yulduzli ({content.starHotels.length} ta), Sanatori.uz katalogi (
                {content.certifiedCatalogue.length} ta), Rasmiy davlat reyestri (
                {content.officialRegistry.length} ta), Halal-Friendly ({content.halalHotels.length}{' '}
                ta) va Xalqaro brendlar ({content.internationalBrands.length} ta)
              </li>
              <li>
                2026-yil 1-chorak natijalari, yillik rejalari, 2025 bazasi, SIAT (
                {s26.siat2025Specialized} ta) va yanvar bozor xizmatlari
              </li>
              <li>
                Umumiy tahliliy xulosalar ({content.conclusions.length} band) va{' '}
                {content.sources.length} ta rasmiy manba
              </li>
            </ul>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#FCFBF8] border-t border-[#171C19]/10 flex flex-wrap items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#171C19]/15 bg-[#FFFFFF] text-xs font-semibold text-[#171C19] hover:border-[#1B5E43] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>CSV jadvalni yuklab olish</span>
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2E22] text-xs font-semibold text-[#FCFBF8] hover:bg-[#1B5E43] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>PDF sifatida saqlash / Chop etish</span>
          </button>
        </div>
      </div>
    </div>
  );
}
