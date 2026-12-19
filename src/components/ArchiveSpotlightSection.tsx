import { useMemo } from 'react';
import { ArrowUpRight, BookOpen, Check, Copy, Link2 } from 'lucide-react';
import { HERITAGE_SITES } from '../data/heritageData';
import type { ArchiveVisitLog } from '../types/heritage';
import { formatVisitDateLabel } from '../utils/heritageFilter';

interface ArchiveSpotlightSectionProps {
  visitLog: ArchiveVisitLog;
  copiedLink: boolean;
  onOpenArchive: () => void;
  onCopyLink: () => void;
}

export function ArchiveSpotlightSection({
  visitLog,
  copiedLink,
  onOpenArchive,
  onCopyLink,
}: ArchiveSpotlightSectionProps) {
  const totalResourceClicks = useMemo(
    () => Object.values(visitLog.siteClicks).reduce((sum, count) => sum + count, 0),
    [visitLog.siteClicks]
  );

  return (
    <section
      id="tu-lieu"
      data-testid="archive-link-card"
      aria-labelledby="archive-spotlight-heading"
      className="scroll-mt-16 bg-[#2B211A] text-[#FAF7F2] border-b border-[#46362B]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#E2B96F] mb-2">
              <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Hành trình chưa dừng lại khi rời cổng di tích</span>
            </p>

            <h2
              id="archive-spotlight-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F2] leading-snug text-balance"
            >
              Muốn hiểu sâu hơn về {HERITAGE_SITES.length} di tích ký ức?
            </h2>

            <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#E5DCCB]">
              Một chuyến ghé thăm đôi khi chỉ kịp để lại sự lặng người và những câu hỏi còn bỏ ngỏ.
              Kho tư liệu tổng hợp gom toàn bộ nguồn đọc chính thống, bối cảnh lịch sử và tài liệu tham khảo của {HERITAGE_SITES.length} địa điểm tại một đường dẫn duy nhất — để bạn chủ động tìm hiểu thêm bất cứ lúc nào.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenArchive}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#9E2A2B] hover:bg-[#842223] transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B96F]"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Mở kho tư liệu ngay</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onCopyLink}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FAF7F2] border border-[#6E5A4B] hover:border-[#E2B96F] hover:bg-[#3A2C22] transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B96F]"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-[#E2B96F] shrink-0" aria-hidden="true" />
                    <span>Đã sao chép link (#tu-lieu)</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#E5DCCB] shrink-0" aria-hidden="true" />
                    <span>Sao chép link tổng hợp</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:border-l lg:border-[#4A3A2E] lg:pl-8 shrink-0 flex flex-row lg:flex-col items-baseline lg:items-end justify-between gap-2 pt-4 border-t border-[#4A3A2E] lg:border-t-0 lg:pt-0">
            <div className="lg:text-right">
              <p
                data-testid="archive-visit-count"
                className="font-serif text-4xl sm:text-5xl font-semibold text-[#E2B96F] tabular-nums leading-none"
              >
                {visitLog.totalVisits}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#FAF7F2]">
                lượt truy cập kho tư liệu
              </p>
              {totalResourceClicks > 0 && (
                <p className="mt-0.5 text-[11px] text-[#D2C6B2] tabular-nums">
                  {totalResourceClicks} lượt bấm đọc chi tiết
                </p>
              )}
            </div>

            <p className="text-[11px] text-[#D2C6B2] tabular-nums lg:text-right">
              {visitLog.lastVisitedAt
                ? `Gần nhất: ${formatVisitDateLabel(visitLog.lastVisitedAt)}`
                : 'Chưa có lượt truy cập'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
