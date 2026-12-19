import { MapPin, Search, X } from 'lucide-react';
import { DARK_TOURISM_TYPOLOGIES, HISTORICAL_ERAS } from '../data/heritageData';
import type {
  HeritageCategory,
  HeritageSite,
  HistoricalEra,
  VietnamZone,
} from '../types/heritage';
import { HeritageImage } from './HeritageImage';

interface DestinationCatalogProps {
  sites: HeritageSite[];
  totalCount: number;
  vietnamZoneCounts: Record<VietnamZone, number>;
  searchQuery: string;
  vietnamZone: VietnamZone;
  era: HistoricalEra;
  category: HeritageCategory | 'all';
  onSearchChange: (value: string) => void;
  onVietnamZoneChange: (value: VietnamZone) => void;
  onEraChange: (value: HistoricalEra) => void;
  onCategoryChange: (value: HeritageCategory | 'all') => void;
  onResetFilters: () => void;
  onLocateOnMap: (siteId: string) => void;
  onOpenGuide: (site: HeritageSite) => void;
}

const VIETNAM_ZONE_OPTIONS: { id: VietnamZone; label: string }[] = [
  { id: 'all', label: 'Cả 3 miền' },
  { id: 'north', label: 'Miền Bắc' },
  { id: 'central', label: 'Miền Trung' },
  { id: 'south', label: 'Miền Nam' },
];

export function DestinationCatalog({
  sites,
  totalCount,
  vietnamZoneCounts,
  searchQuery,
  vietnamZone,
  era,
  category,
  onSearchChange,
  onVietnamZoneChange,
  onEraChange,
  onCategoryChange,
  onResetFilters,
  onLocateOnMap,
  onOpenGuide,
}: DestinationCatalogProps) {
  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    vietnamZone !== 'all' ||
    era !== 'all' ||
    category !== 'all';

  return (
    <section id="diem-den" className="py-16 lg:py-24 border-b border-[#E2DACB] bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="cam-nang" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#9E2A2B] mb-2">
              Danh mục di tích &amp; Cẩm nang tham quan
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231E1A] text-balance">
              {totalCount} không gian ký ức tại Việt Nam
            </h2>
          </div>

          <p className="text-sm text-[#635950] tabular-nums shrink-0">
            Hiển thị <strong className="font-semibold text-[#231E1A]">{sites.length}</strong> /{' '}
            <span>{totalCount}</span> di tích
          </p>
        </div>

        {/* Minimalist Hairline Filter Toolbar */}
        <div className="border-y border-[#E2DACB] py-5 mb-12 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-4 relative">
              <label htmlFor="site-search" className="sr-only">
                Tìm kiếm địa điểm
              </label>
              <Search
                className="w-4 h-4 text-[#635950] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="site-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm tên di tích hoặc tỉnh thành..."
                className="w-full h-10 pl-7 pr-8 text-sm text-[#231E1A] bg-transparent border-b border-[#D2C6B2] placeholder:text-[#635950]/70 focus:outline-none focus:border-[#6B3E26] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#635950] hover:text-[#231E1A]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Lọc theo vùng miền Việt Nam"
              className="lg:col-span-5 flex flex-wrap sm:flex-nowrap items-center gap-1"
            >
              {VIETNAM_ZONE_OPTIONS.map((zone) => {
                const isZoneActive = vietnamZone === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => onVietnamZoneChange(zone.id)}
                    aria-pressed={isZoneActive}
                    className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums min-h-[34px] ${
                      isZoneActive
                        ? 'bg-[#6B3E26] text-[#FAF7F2]'
                        : 'text-[#635950] hover:text-[#231E1A]'
                    }`}
                  >
                    {zone.label} ({vietnamZoneCounts[zone.id]})
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="category-filter" className="sr-only">
                Phân nhóm di sản
              </label>
              <select
                id="category-filter"
                value={category}
                onChange={(e) => onCategoryChange(e.target.value as HeritageCategory | 'all')}
                className="w-full h-10 px-0 text-sm text-[#231E1A] bg-transparent border-b border-[#D2C6B2] focus:outline-none focus:border-[#6B3E26] transition-colors"
              >
                <option value="all">Tất cả phân nhóm</option>
                {DARK_TOURISM_TYPOLOGIES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Single-line Historical Era Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#ECE4D6]">
            <div
              role="group"
              aria-label="Lọc theo giai đoạn lịch sử"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {HISTORICAL_ERAS.map((item) => {
                const isEraActive = era === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onEraChange(item.id)}
                    aria-pressed={isEraActive}
                    className={`text-xs py-1 border-b transition-colors whitespace-nowrap tabular-nums ${
                      isEraActive
                        ? 'font-semibold text-[#9E2A2B] border-[#9E2A2B]'
                        : 'text-[#635950] border-transparent hover:text-[#231E1A]'
                    }`}
                  >
                    {item.periodLabel} · {item.title}
                  </button>
                );
              })}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs font-medium text-[#9E2A2B] hover:text-[#231E1A] underline underline-offset-4 transition-colors tabular-nums shrink-0"
              >
                Đặt lại ({totalCount})
              </button>
            )}
          </div>
        </div>

        {/* Unboxed Gallery Grid */}
        {sites.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto">
            <p className="font-serif text-2xl font-semibold text-[#231E1A]">
              Không tìm thấy di tích phù hợp
            </p>
            <p className="mt-2 text-sm text-[#635950] leading-relaxed">
              Thử thay đổi từ khóa tìm kiếm hoặc xem lại toàn bộ {totalCount} di tích tại Việt Nam.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#6B3E26] hover:bg-[#55301D] transition-colors min-h-[42px]"
            >
              Xem toàn bộ di tích
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12" data-testid="heritage-grid">
            {sites.map((site) => (
              <article key={site.id} className="group flex flex-col justify-between">
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#EFE8DA]">
                    <HeritageImage
                      src={site.imageUrl}
                      alt={site.imageCaption}
                      title={site.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="pt-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#635950] tabular-nums">
                      <span className="text-[#9E2A2B] font-medium">{site.vietnamZoneLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{site.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{site.period}</span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-[#231E1A]">
                      {site.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#635950] line-clamp-2">
                      {site.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2DACB] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenGuide(site)}
                    className="text-xs font-medium text-[#6B3E26] hover:text-[#231E1A] underline underline-offset-4 decoration-[#D2C6B2] hover:decoration-[#6B3E26] transition-colors py-1"
                  >
                    Xem thông tin chi tiết →
                  </button>

                  <button
                    type="button"
                    onClick={() => onLocateOnMap(site.id)}
                    aria-label={`Định vị ${site.name} trên bản đồ`}
                    className="inline-flex items-center gap-1 text-xs text-[#635950] hover:text-[#231E1A] transition-colors py-1"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Bản đồ</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
