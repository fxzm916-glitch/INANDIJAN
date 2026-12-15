import { useEffect, useState } from 'react';
import { NAV_SECTIONS } from './data/andijanData';
import { SiteContentProvider } from './context/SiteContentContext';
import { Navbar } from './components/layout/Navbar';
import { FloatingSectionRail } from './components/ui/FloatingSectionRail';
import { HeroSection } from './components/sections/HeroSection';
import { ForeignTouristsSection } from './components/sections/ForeignTouristsSection';
import { DomesticTourismSection } from './components/sections/DomesticTourismSection';
import { AccommodationSection } from './components/sections/AccommodationSection';
import { HotelCapacitySection } from './components/sections/HotelCapacitySection';
import { HotelDirectoriesSection } from './components/sections/HotelDirectoriesSection';
import { Stats2026Section } from './components/sections/Stats2026Section';
import { DestinationGallerySection } from './components/sections/DestinationGallerySection';
import { AnalyticsAndConclusionsSection } from './components/sections/AnalyticsAndConclusionsSection';
import { SourcesAndFooterSection } from './components/sections/SourcesAndFooterSection';
import { PdfReportModal } from './components/modals/PdfReportModal';
import { AdminPanelModal } from './components/modals/AdminPanelModal';

function AppShell() {
  const [activeSection, setActiveSection] = useState<string>('bosh-sahifa');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [reportOpen, setReportOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: [0, 0.15, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#171C19]">
      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenReport={() => setReportOpen(true)}
      />

      <FloatingSectionRail activeSection={activeSection} />

      {/* Print-only Uzbek Report Cover Header */}
      <div className="hidden print-only border-b border-[#171C19] pb-4 mb-6 px-6 pt-4">
        <p className="text-xs uppercase tracking-widest text-[#5E6B63]">
          INANDIJAN · Rasmiy hududiy turizm statistikasi hisoboti
        </p>
        <h1 className="font-display text-2xl font-semibold text-[#171C19] mt-1">
          Andijon viloyati turizm statistikasi va tahlili
        </h1>
      </div>

      <main>
        <HeroSection />
        <ForeignTouristsSection />
        <DomesticTourismSection />
        <AccommodationSection />
        <HotelCapacitySection />
        <HotelDirectoriesSection />
        <Stats2026Section />
        <DestinationGallerySection />
        <AnalyticsAndConclusionsSection />
        <SourcesAndFooterSection onOpenReport={() => setReportOpen(true)} />
      </main>

      <PdfReportModal open={reportOpen} onClose={() => setReportOpen(false)} />
      <AdminPanelModal />
    </div>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <AppShell />
    </SiteContentProvider>
  );
}
