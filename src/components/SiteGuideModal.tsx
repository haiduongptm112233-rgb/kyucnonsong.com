import { useEffect, useRef, useState } from 'react';
import { Clock, Compass, DollarSign, Feather, MapPin, ShieldAlert, X } from 'lucide-react';
import type { HeritageSite } from '../types/heritage';
import { HeritageImage } from './HeritageImage';

interface SiteGuideModalProps {
  site: HeritageSite | null;
  onClose: () => void;
  onWriteReflection?: (site: HeritageSite) => void;
}

type ModalTab = 'story' | 'highlights' | 'practical' | 'notes';

const MODAL_TABS: { id: ModalTab; label: string }[] = [
  { id: 'story', label: '1. Câu chuyện lịch sử' },
  { id: 'highlights', label: '2. Trải nghiệm nổi bật' },
  { id: 'practical', label: '3. Thông tin thực tế' },
  { id: 'notes', label: '4. Lưu ý riêng' },
];

export function SiteGuideModal({ site, onClose, onWriteReflection }: SiteGuideModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('story');
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!site) {
      return;
    }

    setActiveTab('story');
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
  }, [site, onClose]);

  if (!site) {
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
        aria-labelledby="modal-site-title"
        className="bg-[#FFFDF9] border border-[#DCD3C4] w-full max-w-4xl max-h-[90vh] max-h-[90dvh] flex flex-col overflow-hidden shadow-xl"
      >
        {/* Modal Header */}
        <div className="shrink-0 px-4 sm:px-8 pt-4 sm:pt-5 pb-3.5 sm:pb-4 border-b border-[#DCD3C4] flex items-start justify-between gap-4 bg-[#FAF7F2]">
          <div>
            <p className="text-xs font-medium text-[#9E2A2B]">
              Cẩm nang di tích · {site.categoryLabel}
            </p>
            <h2
              id="modal-site-title"
              className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#2C2520] leading-tight"
            >
              {site.name}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#5C5248] tabular-nums">
              {site.location}, {site.country} <span aria-hidden="true">·</span> Giai đoạn:{' '}
              <span className="font-medium text-[#6B3E26]">{site.period}</span>
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng cẩm nang"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#DCD3C4] bg-[#FFFDF9] text-[#2C2520] hover:bg-[#EDE6D8] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B3E26]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Field Guide Tabs */}
        <div
          role="tablist"
          aria-label="Các mục cẩm nang tham quan"
          className="shrink-0 px-3 sm:px-8 border-b border-[#DCD3C4] bg-[#F5F0E6] flex flex-nowrap overflow-x-auto overscroll-x-contain gap-1"
        >
          {MODAL_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6B3E26] ${
                  isSelected
                    ? 'border-[#6B3E26] text-[#2C2520] bg-[#FFFDF9]'
                    : 'border-transparent text-[#5C5248] hover:text-[#2C2520]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 py-5 sm:py-6">
          {activeTab === 'story' && (
            <div
              role="tabpanel"
              id="panel-story"
              aria-labelledby="tab-story"
              className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              <div className="md:col-span-5">
                <figure className="bg-[#FAF7F2] p-2.5 border border-[#DCD3C4]">
                  <div className="aspect-[4/3] overflow-hidden bg-[#EBE3D5]">
                    <HeritageImage
                      src={site.imageUrl}
                      alt={site.imageCaption}
                      title={site.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="pt-2.5 text-xs font-serif italic text-[#5C5248]">
                    {site.imageCaption}
                  </figcaption>
                </figure>
              </div>

              <div className="md:col-span-7 space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-[#2C2520]">
                  Bối cảnh ra đời &amp; Dấu mốc lịch sử
                </h3>

                {site.historicalStory.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`text-sm sm:text-[0.95rem] leading-[1.8] text-[#2C2520] ${
                      index === 0 ? 'drop-cap' : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}

                <blockquote className="mt-6 py-4 border-y border-[#DCD3C4] font-serif text-lg sm:text-xl italic leading-relaxed text-[#6B3E26]">
                  “{site.historicalReflection}”
                </blockquote>
              </div>
            </div>
          )}

          {activeTab === 'highlights' && (
            <div role="tabpanel" id="panel-highlights" aria-labelledby="tab-highlights">
              <div className="mb-5">
                <h3 className="font-serif text-2xl font-semibold text-[#2C2520]">
                  Không gian &amp; Hiện vật không nên bỏ qua
                </h3>
                <p className="mt-1 text-sm text-[#5C5248]">
                  Những điểm dừng chân quan trọng giúp du khách cảm nhận trọn vẹn chiều sâu ký ức tại di tích.
                </p>
              </div>

              <div className="divide-y divide-[#DCD3C4] border-y border-[#DCD3C4]">
                {site.highlights.map((highlight, idx) => (
                  <div key={highlight.title} className="py-5 flex gap-4 sm:gap-6 items-start">
                    <span className="font-serif text-2xl font-semibold text-[#B58938] tabular-nums shrink-0 w-8">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-[#2C2520]">
                        {highlight.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5C5248]">
                        {highlight.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'practical' && (
            <div role="tabpanel" id="panel-practical" aria-labelledby="tab-practical">
              <div className="mb-5">
                <h3 className="font-serif text-2xl font-semibold text-[#2C2520]">
                  Thông tin thực tế dành cho du khách
                </h3>
                <p className="mt-1 text-sm text-[#5C5248]">
                  Dữ liệu tham khảo giúp bạn chủ động sắp xếp lịch trình và phương tiện di chuyển.
                </p>
              </div>

              <dl className="divide-y divide-[#DCD3C4] border-y border-[#DCD3C4]">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                  <dt className="sm:col-span-4 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6B3E26]">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Địa chỉ cụ thể</span>
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-base text-[#2C2520]">
                    {site.practicalInfo.address}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                  <dt className="sm:col-span-4 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6B3E26]">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Giờ mở cửa tham khảo</span>
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-base text-[#2C2520] tabular-nums">
                    {site.practicalInfo.openingHours}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                  <dt className="sm:col-span-4 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6B3E26]">
                    <DollarSign className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Giá vé ước tính</span>
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-base text-[#2C2520] tabular-nums">
                    {site.practicalInfo.ticketPrice}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                  <dt className="sm:col-span-4 flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6B3E26]">
                    <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Thời gian tham quan lý tưởng</span>
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-base text-[#2C2520] tabular-nums">
                    {site.practicalInfo.idealDuration}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {activeTab === 'notes' && (
            <div role="tabpanel" id="panel-notes" aria-labelledby="tab-notes">
              <div className="mb-5">
                <h3 className="font-serif text-2xl font-semibold text-[#2C2520]">
                  Lưu ý riêng &amp; Quy định tại điểm đến
                </h3>
                <p className="mt-1 text-sm text-[#5C5248]">
                  Tuân thủ quy định nội khu là cách thiết thực nhất để bảo vệ hiện vật và tôn trọng không gian tưởng niệm.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#DCD3C4] pt-5">
                <div className="pb-4 border-b border-[#DCD3C4]">
                  <h4 className="text-sm font-semibold text-[#9E2A2B]">
                    Quy định trang phục
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#2C2520]">
                    {site.guidelines.dressCode}
                  </p>
                </div>

                <div className="pb-4 border-b border-[#DCD3C4]">
                  <h4 className="text-sm font-semibold text-[#9E2A2B]">
                    Quy định chụp ảnh &amp; Ghi hình
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#2C2520]">
                    {site.guidelines.photography}
                  </p>
                </div>

                <div className="pb-4 border-b border-[#DCD3C4] sm:border-b-0">
                  <h4 className="text-sm font-semibold text-[#6B3E26]">
                    Hướng dẫn viên &amp; Audio Guide
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#2C2520]">
                    {site.guidelines.guideService}
                  </p>
                </div>

                <div className="pb-2">
                  <h4 className="flex items-center gap-1.5 text-sm font-semibold text-[#6B3E26]">
                    <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                    <span>Lưu ý ứng xử đặc thù</span>
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#2C2520]">
                    {site.guidelines.specialNote}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="shrink-0 px-4 sm:px-8 py-3.5 sm:py-4 border-t border-[#DCD3C4] bg-[#FAF7F2] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs text-[#5C5248] italic">
            Thông tin giờ mở cửa và giá vé mang tính tham khảo, có thể thay đổi theo mùa hoặc dịp lễ.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {onWriteReflection && (
              <button
                type="button"
                onClick={() => onWriteReflection(site)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#6B3E26] border border-[#D4C7B2] bg-[#FFFDF9] hover:border-[#6B3E26] transition-colors min-h-[40px]"
              >
                <Feather className="w-3.5 h-3.5 text-[#9E2A2B]" aria-hidden="true" />
                <span>Ghi cảm xúc</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFFDF9] bg-[#6B3E26] hover:bg-[#55301D] transition-colors min-h-[40px]"
            >
              Đóng cẩm nang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
