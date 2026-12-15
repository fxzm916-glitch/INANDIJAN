import { motion } from 'motion/react';
import { NAV_SECTIONS } from '../../data/andijanData';
import { scrollToSection } from '../../utils/formatters';

interface FloatingSectionRailProps {
  activeSection: string;
}

export function FloatingSectionRail({ activeSection }: FloatingSectionRailProps) {
  return (
    <aside
      aria-label="Bo‘limlar bo‘ylab tezkor harakat"
      className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2 no-print"
    >
      {NAV_SECTIONS.map((sec, idx) => {
        const isActive = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollToSection(sec.id)}
            aria-label={`${idx + 1}. ${sec.label}`}
            className="group flex items-center gap-2.5 py-0.5 cursor-pointer focus-visible:outline-none"
          >
            <span
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'opacity-100 translate-x-0 bg-[#0F2E22] text-[#FCFBF8] shadow-sm'
                  : 'opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 bg-[#FFFFFF]/95 text-[#171C19] border border-[#171C19]/10 shadow-sm'
              }`}
            >
              {String(idx + 1).padStart(2, '0')} · {sec.label}
            </span>
            <span className="relative flex items-center justify-center w-3 h-3">
              {isActive && (
                <motion.span
                  layoutId="rail-active-ring"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full border border-[#B89242]"
                />
              )}
              <span
                className={`rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-1.5 h-1.5 bg-[#B89242]'
                    : 'w-1.5 h-1.5 bg-[#171C19]/25 group-hover:bg-[#1B5E43] group-hover:scale-125'
                }`}
              />
            </span>
          </button>
        );
      })}
    </aside>
  );
}
