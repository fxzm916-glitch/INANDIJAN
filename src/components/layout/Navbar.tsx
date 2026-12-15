import { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileDown, Lock, Menu, ShieldCheck, X } from 'lucide-react';
import { NAV_SECTIONS } from '../../data/andijanData';
import { useSiteContent } from '../../context/SiteContentContext';
import { scrollToSection } from '../../utils/formatters';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
  onOpenReport: () => void;
}

const PRIMARY_LINKS = [
  { id: 'bosh-sahifa', label: 'Bosh sahifa' },
  { id: 'turistik-oqim', label: 'Turistik oqim' },
  { id: 'joylashtirish-vositalari', label: 'Joylashtirish' },
  { id: 'yulduzli-mehmonxonalar', label: 'Mehmonxonalar' },
  { id: 'statistika-2026', label: '2026-yil' },
];

export function Navbar({ activeSection, scrollProgress, onOpenReport }: NavbarProps) {
  const { isAdmin, openAdmin } = useSiteContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  const activeItem = NAV_SECTIONS.find((s) => s.id === activeSection);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 no-print ${
        isScrolled || mobileOpen
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#171C19]/10 text-[#171C19]'
          : 'bg-gradient-to-b from-[#091D15]/75 to-transparent text-[#FCFBF8]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Wordmark */}
        <a
          href="#bosh-sahifa"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('bosh-sahifa');
          }}
          className="font-display text-xl font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89242] rounded-sm"
        >
          INANDIJAN
        </a>

        {/* Zone 2: Primary navigation + 13-section dropdown */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {PRIMARY_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isScrolled
                    ? isActive
                      ? 'text-[#1B5E43]'
                      : 'text-[#3A443E] hover:text-[#171C19]'
                    : isActive
                    ? 'text-[#E4C782]'
                    : 'text-[#EDF2EE] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] transition-transform duration-200 origin-left ${
                    isScrolled ? 'bg-[#1B5E43]' : 'bg-[#D1B067]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </button>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={`flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isScrolled
                  ? 'text-[#3A443E] hover:text-[#171C19]'
                  : 'text-[#EDF2EE] hover:text-white'
              }`}
            >
              <span>Bo‘limlar</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-3 w-[540px] bg-[#FFFFFF] text-[#171C19] border border-[#171C19]/10 shadow-xl rounded-xl p-6 grid grid-cols-2 gap-x-8 gap-y-2">
                <div className="col-span-2 pb-3 mb-2 border-b border-[#171C19]/10 flex items-center justify-between">
                  <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#5E6B63]">
                    Barcha 13 ta bo‘lim
                  </span>
                  {activeItem && (
                    <span className="text-xs text-[#1B5E43] font-medium">
                      Joriy: {activeItem.label}
                    </span>
                  )}
                </div>
                {NAV_SECTIONS.map((sec, idx) => {
                  const isCurrent = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleNavClick(sec.id)}
                      className={`text-left py-2 px-2.5 rounded-lg text-[13px] transition-colors flex items-baseline gap-2.5 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#EEF4EF] text-[#1B5E43] font-semibold'
                          : 'text-[#3A443E] hover:bg-[#F7F4EC] hover:text-[#171C19]'
                      }`}
                    >
                      <span className="font-mono text-[11px] text-[#7A8780] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{sec.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Admin Profile trigger + Primary PDF action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openAdmin()}
            aria-label="Admin profili"
            title={isAdmin ? 'Admin paneli (faol)' : 'Admin profiliga kirish'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isAdmin
                ? 'bg-[#B89242] text-[#091D15] border-[#B89242] hover:bg-[#D1B067]'
                : isScrolled
                ? 'border-[#171C19]/15 text-[#171C19] hover:bg-[#F7F4EC]'
                : 'border-white/25 text-[#FCFBF8] hover:bg-white/10'
            }`}
          >
            {isAdmin ? <ShieldCheck className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isAdmin ? 'Admin' : 'Admin'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenReport}
            className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isScrolled
                ? 'bg-[#0F2E22] text-[#FCFBF8] hover:bg-[#1B5E43]'
                : 'bg-[#FCFBF8] text-[#0F2E22] hover:bg-[#EBE5D8]'
            }`}
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>PDF hisobot</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors cursor-pointer ${
              isScrolled || mobileOpen
                ? 'text-[#171C19] hover:bg-[#F7F4EC]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Horizontal reading progress bar */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full bg-[#B89242] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] text-[#171C19] border-t border-[#171C19]/10 max-h-[82vh] overflow-y-auto px-5 py-5 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {NAV_SECTIONS.map((sec, idx) => {
              const isCurrent = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleNavClick(sec.id)}
                  className={`min-h-[44px] px-3 py-2.5 rounded-lg text-left text-sm flex items-center gap-3 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#EEF4EF] text-[#1B5E43] font-semibold'
                      : 'text-[#3A443E] hover:bg-[#F7F4EC]'
                  }`}
                >
                  <span className="font-mono text-xs text-[#7A8780] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-[#171C19]/10 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openAdmin();
              }}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg border border-[#171C19]/15 text-[#171C19] hover:bg-[#F7F4EC] transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Admin profili</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReport();
              }}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg bg-[#0F2E22] text-[#FCFBF8] hover:bg-[#1B5E43] transition-colors cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>PDF hisobot</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
