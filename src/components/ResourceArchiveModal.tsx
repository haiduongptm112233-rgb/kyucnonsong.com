import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ExternalLink, Search, X } from 'lucide-react';
import { CURATED_RESOURCES } from '../data/archiveResources';
import { HERITAGE_SITES } from '../data/heritageData';
import type { ArchiveVisitLog, VietnamZone } from '../types/heritage';
import {
  formatVisitDateLabel,
  getVietnamZoneCounts,
  normalizeVietnameseText,
} from '../utils/heritageFilter';

interface ResourceArchiveModalProps {
  isOpen: boolean;
  visitLog: ArchiveVisitLog;
  onSiteResourceClick: (siteId: string) => void;
  onClose: () => void;
}

const ARCHIVE_ZONE_COUNTS = getVietnamZoneCounts(HERITAGE_SITES);

const ZONE_OPTIONS: { id: VietnamZone; label: string }[] = [
  { id: 'all', label: `Tất cả (${ARCHIVE_ZONE_COUNTS.all})` },
  { id: 'north', label: `Miền Bắc (${ARCHIVE_ZONE_COUNTS.north})` },
  { id: 'central', label: `Miền Trung (${ARCHIVE_ZONE_COUNTS.central})` },
  { id: 'south', label: `Miền Nam (${ARCHIVE_ZONE_COUNTS.south})` },
];

export function ResourceArchiveModal({
  isOpen,
  visitLog,
  onSiteResourceClick,
  onClose,
}: ResourceArchiveModalProps) {
  const [zone, setZone] = useState<VietnamZone>('all');
  const [query, setQuery] = useState('');
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  const filteredSites = useMemo(() => {
    const normalized = normalizeVietnameseText(query);
    return HERITAGE_SITES.filter((site) => {
      if (zone !== 'all' && site.vietnamZone !== zone) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      const res = CURATED_RESOURCES[site.id];
      const text = normalizeVietnameseText(
        `${site.name} ${site.location} ${site.period} ${res?.sourceLabel ?? ''} ${res?.readingNote ?? ''}`
      );
      return text.includes(normalized);
    });
  }, [zone, query]);

  const totalResourceClicks = useMemo(
    () => Object.values(visitLog.siteClicks).reduce((sum, count) => sum + count, 0),
    [visitLog.siteClicks]
  );

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2C2520]/60 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="archive-modal-title"
        data-testid="resource-archive-modal"
        className="bg-[#FFFDF9] border border-[#DCD3C4] w-full max-w-4xl max-h-[90vh] max-h-[90dvh] flex flex-col overflow-hidden shadow-xl"
      >
        {/* Header */}
        <div className="shrink-0 px-4 sm:px-8 pt-4 sm:pt-5 pb-3.5 sm:pb-4 border-b border-[#DCD3C4] bg-[#FAF7F2] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#9E2A2B] inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kho tư liệu tổng hợp · {HERITAGE_SITES.length} di tích Việt Nam</span>
            </p>
            <h2
              id="archive-modal-title"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#2C2520] leading-tight"
            >
              Tổng hợp nguồn tìm hiểu lịch sử sau chuyến đi
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#5C5248] tabular-nums">
              Đã ghi nhận{' '}
              <strong className="font-semibold text-[#2C2520]">{visitLog.totalVisits}</strong> lượt mở kho tư liệu
              {totalResourceClicks > 0 && (
                <>
                  {' '}
                  <span aria-hidden="true">·</span>{' '}
                  <strong className="font-semibold text-[#2C2520]">{totalResourceClicks}</strong> lượt bấm vào bài viết chi tiết
                </>
              )}
              {visitLog.lastVisitedAt && (
                <>
                  {' '}
                  <span aria-hidden="true">·</span> Gần nhất: {formatVisitDateLabel(visitLog.lastVisitedAt)}
                </>
              )}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng kho tư liệu tổng hợp"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#DCD3C4] bg-[#FFFDF9] text-[#2C2520] hover:bg-[#EDE6D8] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B3E26]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="shrink-0 px-4 sm:px-8 py-3 border-b border-[#DCD3C4] bg-[#F5F0E6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div role="group" aria-label="Lọc tư liệu theo vùng miền" className="flex flex-wrap items-center gap-1.5">
            {ZONE_OPTIONS.map((opt) => {
              const isSelected = zone === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setZone(opt.id)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap min-h-[34px] ${
                    isSelected
                      ? 'bg-[#6B3E26] text-[#FAF7F2]'
                      : 'bg-[#FFFDF9] text-[#5C5248] border border-[#DCD3C4] hover:border-[#6B3E26] hover:text-[#2C2520]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="relative sm:w-64">
            <Search
              className="w-3.5 h-3.5 text-[#635950] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên di tích, tỉnh thành..."
              aria-label="Tìm tư liệu di tích"
              className="w-full h-9 pl-5 pr-2 text-xs text-[#2C2520] bg-transparent border-b border-[#C9BFA9] placeholder:text-[#635950]/65 focus:outline-none focus:border-[#6B3E26]"
            />
          </div>
        </div>

        {/* Scrollable Resource List */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 py-4 divide-y divide-[#E6DEC8]">
          {filteredSites.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#635950]">
              Không tìm thấy tư liệu phù hợp với từ khóa hiện tại.
            </p>
          ) : (
            filteredSites.map((site, idx) => {
              const resource = CURATED_RESOURCES[site.id];
              const clickCount = visitLog.siteClicks[site.id] ?? 0;
              return (
                <div
                  key={site.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="font-serif text-base text-[#B58938] tabular-nums w-6 shrink-0 pt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#9E2A2B] font-medium">
                        {site.vietnamZoneLabel} <span aria-hidden="true">·</span> {site.location} <span aria-hidden="true">·</span> {site.period}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-[#2C2520] leading-snug mt-0.5">
                        {site.name}
                      </h3>
                      {resource && (
                        <p className="text-xs text-[#635950] mt-1 leading-relaxed">
                          {resource.readingNote}
                        </p>
                      )}
                    </div>
                  </div>

                  {resource && (
                    <div className="flex items-center gap-3 sm:shrink-0 pl-9 sm:pl-0">
                      {clickCount > 0 && (
                        <span className="text-[11px] text-[#635950] tabular-nums whitespace-nowrap">
                          {clickCount} lượt đọc
                        </span>
                      )}
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onSiteResourceClick(site.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#6B3E26] border border-[#D4C7B2] bg-[#FAF7F2] hover:bg-[#EFE8DA] hover:border-[#6B3E26] transition-colors whitespace-nowrap min-h-[36px]"
                      >
                        <span>{resource.sourceLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="shrink-0 px-4 sm:px-8 py-3.5 sm:py-4 border-t border-[#DCD3C4] bg-[#FAF7F2] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs text-[#635950] italic">
            Lượt truy cập hiện được lưu cục bộ trên trình duyệt này (chưa bật đồng bộ đám mây).
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFFDF9] bg-[#6B3E26] hover:bg-[#55301D] transition-colors min-h-[40px]"
          >
            Đóng kho tư liệu
          </button>
        </div>
      </div>
    </div>
  );
}
