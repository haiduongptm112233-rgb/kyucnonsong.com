import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface HeritageImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function HeritageImage({ src, alt, title, className = '' }: HeritageImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EBE3D5] text-[#5C5248] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 mb-2 text-[#6B3E26]" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-serif text-base font-semibold text-[#2C2520]">{title}</span>
        <span className="text-xs text-[#5C5248] mt-1">Tư liệu di tích lịch sử</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`heritage-photo-grade ${className}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#6B3E26]/[0.05] mix-blend-multiply ring-1 ring-inset ring-[#231E1A]/10"
      />
    </div>
  );
}
