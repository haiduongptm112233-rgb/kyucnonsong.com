import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Feather } from 'lucide-react';
import { ArchiveSpotlightSection } from './components/ArchiveSpotlightSection';
import { DestinationCatalog } from './components/DestinationCatalog';
import { EthicalGuidelines } from './components/EthicalGuidelines';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MemorialGuestbook } from './components/MemorialGuestbook';
import { Navbar } from './components/Navbar';
import { ResourceArchiveModal } from './components/ResourceArchiveModal';
import { SiteGuideModal } from './components/SiteGuideModal';
import { VietnamHeritageMap } from './components/VietnamHeritageMap';
import { HERITAGE_SITES } from './data/heritageData';
import type {
  ArchiveVisitLog,
  HeritageCategory,
  HeritageSite,
  HistoricalEra,
  VietnamZone,
} from './types/heritage';
import {
  createDefaultArchiveVisitLog,
  filterHeritageSites,
  getVietnamZoneCounts,
  parseArchiveVisitLog,
  recordArchiveVisit,
} from './utils/heritageFilter';

const ARCHIVE_VISITS_KEY = 'ky_uc_non_song_archive_visits_v1';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [vietnamZone, setVietnamZone] = useState<VietnamZone>('all');
  const [era, setEra] = useState<HistoricalEra>('all');
  const [category, setCategory] = useState<HeritageCategory | 'all'>('all');
  const [selectedMapSiteId, setSelectedMapSiteId] = useState<string>(HERITAGE_SITES[0].id);
  const [selectedGuideSite, setSelectedGuideSite] = useState<HeritageSite | null>(null);
  const [prefillGuestbookSite, setPrefillGuestbookSite] = useState<{
    name: string;
    token: number;
  } | null>(null);

  const [archiveLog, setArchiveLog] = useState<ArchiveVisitLog>(() => {
    if (typeof window === 'undefined') {
      return createDefaultArchiveVisitLog();
    }
    try {
      return parseArchiveVisitLog(window.localStorage.getItem(ARCHIVE_VISITS_KEY));
    } catch {
      return createDefaultArchiveVisitLog();
    }
  });
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [copiedArchiveLink, setCopiedArchiveLink] = useState(false);
  const hashHandledRef = useRef(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(ARCHIVE_VISITS_KEY, JSON.stringify(archiveLog));
    } catch {
      // Ignore storage write errors
    }
  }, [archiveLog]);

  useEffect(() => {
    if (typeof window === 'undefined' || hashHandledRef.current) {
      return;
    }
    if (window.location.hash === '#tu-lieu') {
      hashHandledRef.current = true;
      setArchiveLog((prev) => recordArchiveVisit(prev, new Date()));
      setIsArchiveOpen(true);
    }
  }, []);

  const vietnamZoneCounts = useMemo(() => getVietnamZoneCounts(HERITAGE_SITES), []);

  const filteredSites = useMemo(
    () =>
      filterHeritageSites(HERITAGE_SITES, {
        searchQuery,
        vietnamZone,
        era,
        category,
      }),
    [searchQuery, vietnamZone, era, category]
  );

  const handleOpenArchive = () => {
    setArchiveLog((prev) => recordArchiveVisit(prev, new Date()));
    setIsArchiveOpen(true);
  };

  const handleSiteResourceClick = (siteId: string) => {
    setArchiveLog((prev) => recordArchiveVisit(prev, new Date(), siteId));
  };

  const handleCopyArchiveLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#tu-lieu`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopiedArchiveLink(true);
      window.setTimeout(() => setCopiedArchiveLink(false), 2200);
    } catch {
      setCopiedArchiveLink(true);
    }
  };

  const handleLocateOnMap = (siteId: string) => {
    setSelectedMapSiteId(siteId);
    const mapElement = document.getElementById('ban-do');
    mapElement?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWriteReflectionFromGuide = (site: HeritageSite) => {
    setSelectedGuideSite(null);
    setPrefillGuestbookSite({ name: site.name, token: Date.now() });
    window.setTimeout(() => {
      document.getElementById('luu-but')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setVietnamZone('all');
    setEra('all');
    setCategory('all');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#231E1A]">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenArchive={handleOpenArchive} />

        <ArchiveSpotlightSection
          visitLog={archiveLog}
          copiedLink={copiedArchiveLink}
          onOpenArchive={handleOpenArchive}
          onCopyLink={handleCopyArchiveLink}
        />

        <VietnamHeritageMap
          sites={filteredSites}
          selectedSiteId={selectedMapSiteId}
          vietnamZone={vietnamZone}
          zoneCounts={vietnamZoneCounts}
          onSelectSite={setSelectedMapSiteId}
          onZoneChange={setVietnamZone}
          onOpenGuide={setSelectedGuideSite}
        />

        {/* Compact mid-page entry strip pointing to Guestbook & Archive before scrolling past all 39 cards */}
        <section
          aria-label="Lối tắt sổ lưu bút và kho tư liệu"
          className="border-b border-[#E2DACB] bg-[#F3EDE2]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-[#231E1A]">
              <span className="font-serif italic text-base text-[#6B3E26] mr-2">
                Vừa rời khỏi một di tích?
              </span>
              <span className="text-[#5C5248]">
                Ghi lại cảm xúc của bạn &amp; chia sẻ một fact lịch sử bạn biết về nơi ấy.
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="#luu-but"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FAF7F2] bg-[#6B3E26] hover:bg-[#55301D] transition-colors whitespace-nowrap min-h-[36px]"
              >
                <Feather className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Viết lưu bút</span>
              </a>
              <button
                type="button"
                onClick={handleOpenArchive}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#6B3E26] border border-[#D4C7B2] bg-[#FFFDF9] hover:border-[#6B3E26] transition-colors whitespace-nowrap min-h-[36px]"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kho tư liệu tổng hợp</span>
              </button>
            </div>
          </div>
        </section>

        <DestinationCatalog
          sites={filteredSites}
          totalCount={HERITAGE_SITES.length}
          vietnamZoneCounts={vietnamZoneCounts}
          searchQuery={searchQuery}
          vietnamZone={vietnamZone}
          era={era}
          category={category}
          onSearchChange={setSearchQuery}
          onVietnamZoneChange={setVietnamZone}
          onEraChange={setEra}
          onCategoryChange={setCategory}
          onResetFilters={handleResetFilters}
          onLocateOnMap={handleLocateOnMap}
          onOpenGuide={setSelectedGuideSite}
        />
        <EthicalGuidelines />
        <MemorialGuestbook
          prefillSite={prefillGuestbookSite}
          archiveVisitCount={archiveLog.totalVisits}
          onOpenArchive={handleOpenArchive}
        />
      </main>

      <Footer />

      <SiteGuideModal
        site={selectedGuideSite}
        onClose={() => setSelectedGuideSite(null)}
        onWriteReflection={handleWriteReflectionFromGuide}
      />

      <ResourceArchiveModal
        isOpen={isArchiveOpen}
        visitLog={archiveLog}
        onSiteResourceClick={handleSiteResourceClick}
        onClose={() => setIsArchiveOpen(false)}
      />
    </div>
  );
}
