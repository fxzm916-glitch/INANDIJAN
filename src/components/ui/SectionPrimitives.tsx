import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface SectionHeaderProps {
  chapter: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}

export function SectionHeader({
  chapter,
  title,
  subtitle,
  dark = false,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <div className={align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      <p
        className={`text-xs font-medium tracking-[0.14em] uppercase mb-3 ${
          dark ? 'text-[#D1B067]' : 'text-[#1B5E43]'
        }`}
      >
        {chapter}
      </p>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.15] tracking-[-0.015em] ${
          dark ? 'text-[#FCFBF8]' : 'text-[#171C19]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          } ${dark ? 'text-[#D3DDD7]' : 'text-[#4C5952]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface SourceFooterStripProps {
  reportingPeriod: string;
  dataStatus: string;
  sourceName: string;
  publishedDate?: string;
  dark?: boolean;
}

export function SourceFooterStrip({
  reportingPeriod,
  dataStatus,
  sourceName,
  publishedDate,
  dark = false,
}: SourceFooterStripProps) {
  return (
    <div
      className={`mt-10 pt-5 border-t flex flex-wrap items-center gap-x-4 gap-y-2 text-xs leading-relaxed ${
        dark
          ? 'border-white/15 text-[#B9C9C0]'
          : 'border-[#171C19]/10 text-[#5E6B63]'
      }`}
    >
      <span>
        <strong className={dark ? 'text-[#FCFBF8] font-medium' : 'text-[#171C19] font-medium'}>
          Hisobot davri:
        </strong>{' '}
        {reportingPeriod}
      </span>
      <span aria-hidden="true">·</span>
      <span>
        <strong className={dark ? 'text-[#FCFBF8] font-medium' : 'text-[#171C19] font-medium'}>
          Holati:
        </strong>{' '}
        {dataStatus}
      </span>
      <span aria-hidden="true">·</span>
      <span>
        <strong className={dark ? 'text-[#FCFBF8] font-medium' : 'text-[#171C19] font-medium'}>
          Manba:
        </strong>{' '}
        {sourceName}
      </span>
      {publishedDate && (
        <>
          <span aria-hidden="true">·</span>
          <span>
            <strong className={dark ? 'text-[#FCFBF8] font-medium' : 'text-[#171C19] font-medium'}>
              E’lon qilingan sana:
            </strong>{' '}
            {publishedDate}
          </span>
        </>
      )}
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2E22] via-[#1B5E43] to-[#2B4E3C] text-[#FCFBF8] p-6 text-center ${className}`}
      >
        <Mountain className="w-8 h-8 text-[#D1B067] mb-3 opacity-85" />
        <p className="font-display text-lg font-medium">{title || alt}</p>
        <p className="text-xs text-[#D3DDD7] mt-1">Andijon viloyati · INANDIJAN</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
