import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

type BackdropTone = 'light-white' | 'light-ivory' | 'light-sage' | 'dark-forest';

interface SectionBackdropProps {
  imageUrl?: string | null;
  tone: BackdropTone;
}

const TONE_OVERLAY: Record<BackdropTone, string> = {
  'light-white':
    'bg-gradient-to-b from-[#FFFFFF]/90 via-[#FFFFFF]/86 to-[#FFFFFF]/94',
  'light-ivory':
    'bg-gradient-to-b from-[#F7F4EC]/90 via-[#F7F4EC]/85 to-[#F7F4EC]/93',
  'light-sage':
    'bg-gradient-to-b from-[#EEF4EF]/90 via-[#EEF4EF]/84 to-[#EEF4EF]/93',
  'dark-forest':
    'bg-gradient-to-b from-[#0F2E22]/90 via-[#0F2E22]/82 to-[#091D15]/92',
};

function SectionBackdropInner({
  imageUrl,
  tone,
}: {
  imageUrl: string;
  tone: BackdropTone;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none no-print"
    >
      <motion.img
        src={imageUrl}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        style={{ y }}
        className={`w-full h-[116%] -mt-[8%] object-cover object-center ${
          tone === 'dark-forest' ? 'opacity-35' : 'opacity-28'
        }`}
      />
      <div className={`absolute inset-0 ${TONE_OVERLAY[tone]}`} />
    </div>
  );
}

export function SectionBackdrop({ imageUrl, tone }: SectionBackdropProps) {
  if (!imageUrl) return null;
  return <SectionBackdropInner imageUrl={imageUrl} tone={tone} />;
}
