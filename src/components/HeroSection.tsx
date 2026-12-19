import { ArrowRight, BookOpen, Feather } from 'lucide-react';
import { HERO_IMAGE_URL, HERITAGE_SITES } from '../data/heritageData';
import { HeritageImage } from './HeritageImage';

interface HeroSectionProps {
  onOpenArchive?: () => void;
}

export function HeroSection({ onOpenArchive }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E2DACB] bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#9E2A2B] mb-4">
              Du lịch Ký ức Lịch sử · Việt Nam
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.12] text-[#231E1A] text-balance">
              Tìm về quá khứ để trân trọng từng khoảnh khắc hiện tại
            </h1>

            <p className="mt-6 text-base leading-[1.75] text-[#635950] max-w-lg">
              Hành trình lặng lẽ đi qua {HERITAGE_SITES.length} di tích ký ức từ Bắc chí Nam để thấu cảm lịch sử, tri ân thế hệ đi trước và gìn giữ hòa bình.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ban-do"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#FAF7F2] bg-[#6B3E26] hover:bg-[#55301D] transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B3E26]"
              >
                <span>Khám phá bản đồ</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#luu-but"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#6B3E26] bg-[#FFFDF9] border border-[#D4C7B2] hover:border-[#6B3E26] transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B3E26]"
              >
                <Feather className="w-4 h-4 text-[#9E2A2B]" aria-hidden="true" />
                <span>Viết lưu bút cảm xúc</span>
              </a>
            </div>

            {onOpenArchive && (
              <p className="mt-5 text-sm text-[#5C5248] flex flex-wrap items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#9E2A2B] shrink-0" aria-hidden="true" />
                <span>Muốn tìm hiểu sâu hơn?</span>
                <button
                  type="button"
                  onClick={onOpenArchive}
                  className="font-medium text-[#9E2A2B] underline underline-offset-4 decoration-[#9E2A2B]/50 hover:decoration-[#9E2A2B] transition-colors cursor-pointer"
                >
                  Mở kho tư liệu {HERITAGE_SITES.length} di tích →
                </button>
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <figure>
              <div className="aspect-[4/3] overflow-hidden bg-[#EFE8DA]">
                <HeritageImage
                  src={HERO_IMAGE_URL}
                  alt="Mái ngói cổ và hình tượng rồng đá trên nóc Đoan Môn, Hoàng thành Thăng Long, Hà Nội"
                  title="Không gian Di sản Ký ức Việt Nam"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs text-[#635950] font-serif italic">
                <span>Ảnh thực tế · Hoàng thành Thăng Long, Hà Nội</span>
                <span className="font-sans not-italic tabular-nums">{HERITAGE_SITES.length} di tích</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
