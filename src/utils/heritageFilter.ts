import type {
  ArchiveVisitLog,
  FollowUpStatus,
  HeritageCategory,
  HeritageSite,
  HistoricalEra,
  MemorialTribute,
  PostVisitEmotion,
  TributeEmblem,
  VietnamZone,
} from '../types/heritage';

export function normalizeVietnameseText(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export interface FilterCriteria {
  searchQuery: string;
  vietnamZone?: VietnamZone;
  era?: HistoricalEra;
  category: HeritageCategory | 'all';
}

export function filterHeritageSites(
  sites: HeritageSite[],
  criteria: FilterCriteria
): HeritageSite[] {
  const normalizedQuery = normalizeVietnameseText(criteria.searchQuery);
  const activeZone = criteria.vietnamZone ?? 'all';
  const activeEra = criteria.era ?? 'all';

  return sites.filter((site) => {
    if (activeZone !== 'all' && site.vietnamZone !== activeZone) {
      return false;
    }

    if (activeEra !== 'all' && site.era !== activeEra) {
      return false;
    }

    if (criteria.category !== 'all' && site.category !== criteria.category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = normalizeVietnameseText(
      `${site.name} ${site.location} ${site.country} ${site.vietnamZoneLabel} ${site.period} ${site.categoryLabel} ${site.summary}`
    );

    return searchableText.includes(normalizedQuery);
  });
}

export function getVietnamZoneCounts(sites: HeritageSite[]): Record<VietnamZone, number> {
  return {
    all: sites.length,
    north: sites.filter((s) => s.vietnamZone === 'north').length,
    central: sites.filter((s) => s.vietnamZone === 'central').length,
    south: sites.filter((s) => s.vietnamZone === 'south').length,
  };
}

export function validateTributeInput(author: string, message: string): string | null {
  if (!author.trim()) {
    return 'Vui lòng nhập tên hoặc bút danh của bạn.';
  }
  if (message.trim().length < 10) {
    return 'Vui lòng viết cảm xúc hoặc suy ngẫm tối thiểu 10 ký tự.';
  }
  return null;
}

export interface NormalizedMemorialTribute {
  id: string;
  author: string;
  siteName: string;
  message: string;
  dateLabel: string;
  zone: Exclude<VietnamZone, 'all'>;
  emblem: TributeEmblem;
  emotion: PostVisitEmotion;
  followUpStatus: FollowUpStatus;
  offeringsCount: number;
  postmark: string;
  fact: string;
}

export function buildPostmarkLabel(location: string, date: Date): string {
  const parts = location.split(',').map((part) => part.trim()).filter(Boolean);
  const rawPlace = parts.length > 0 ? parts[parts.length - 1] : 'VIỆT NAM';
  const place = rawPlace
    .replace(/^(Tỉnh|Thành phố|TP\.|Huyện)\s+/i, '')
    .toLocaleUpperCase('vi-VN');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${place} · ${month}.${year}`;
}

export function normalizeTributeRecord(
  tribute: MemorialTribute,
  sites: HeritageSite[]
): NormalizedMemorialTribute {
  const matchedSite = sites.find((s) => s.name === tribute.siteName);
  const fallbackZone: Exclude<VietnamZone, 'all'> = matchedSite?.vietnamZone ?? 'central';
  const fallbackPostmark = matchedSite
    ? buildPostmarkLabel(matchedSite.location, new Date(2026, 10, 1))
    : 'VIỆT NAM · 2026';

  return {
    id: tribute.id,
    author: tribute.author,
    siteName: tribute.siteName,
    message: tribute.message,
    dateLabel: tribute.dateLabel,
    zone: tribute.zone ?? fallbackZone,
    emblem: tribute.emblem ?? 'chrysanthemum',
    emotion: tribute.emotion ?? 'reflective',
    followUpStatus: tribute.followUpStatus ?? 'planning',
    offeringsCount: typeof tribute.offeringsCount === 'number' ? tribute.offeringsCount : 1,
    postmark: tribute.postmark ?? fallbackPostmark,
    fact: typeof tribute.fact === 'string' ? tribute.fact.trim() : '',
  };
}

export function filterTributesByZone(
  tributes: NormalizedMemorialTribute[],
  zone: VietnamZone
): NormalizedMemorialTribute[] {
  if (zone === 'all') {
    return tributes;
  }
  return tributes.filter((item) => item.zone === zone);
}

export function pickDifferentTributeIndex(
  length: number,
  currentIndex: number,
  randomValue = Math.random()
): number {
  if (length <= 1) {
    return 0;
  }
  const safeIdx = ((currentIndex % length) + length) % length;
  const candidate = Math.floor(Math.min(0.999999, Math.max(0, randomValue)) * (length - 1));
  return candidate >= safeIdx ? candidate + 1 : candidate;
}

export interface GuestbookResearchStats {
  total: number;
  researchedCount: number;
  planningCount: number;
  notYetCount: number;
  factsCount: number;
  researchedRatePercent: number;
  emotionCounts: Record<PostVisitEmotion, number>;
}

export function computeGuestbookResearchStats(
  tributes: NormalizedMemorialTribute[]
): GuestbookResearchStats {
  const emotionCounts: Record<PostVisitEmotion, number> = {
    moved: 0,
    grateful: 0,
    reflective: 0,
    troubled: 0,
  };

  let researchedCount = 0;
  let planningCount = 0;
  let notYetCount = 0;
  let factsCount = 0;

  for (const item of tributes) {
    emotionCounts[item.emotion] = (emotionCounts[item.emotion] ?? 0) + 1;
    if (item.followUpStatus === 'researched') {
      researchedCount += 1;
    } else if (item.followUpStatus === 'planning') {
      planningCount += 1;
    } else {
      notYetCount += 1;
    }
    if (item.fact.trim().length > 0) {
      factsCount += 1;
    }
  }

  const total = tributes.length;
  const researchedRatePercent = total > 0 ? Math.round((researchedCount / total) * 100) : 0;

  return {
    total,
    researchedCount,
    planningCount,
    notYetCount,
    factsCount,
    researchedRatePercent,
    emotionCounts,
  };
}

export function createDefaultArchiveVisitLog(): ArchiveVisitLog {
  return {
    totalVisits: 0,
    lastVisitedAt: null,
    recentTimestamps: [],
    siteClicks: {},
  };
}

export function parseArchiveVisitLog(raw: string | null): ArchiveVisitLog {
  if (!raw) {
    return createDefaultArchiveVisitLog();
  }
  try {
    const parsed = JSON.parse(raw) as Partial<ArchiveVisitLog>;
    const totalVisits =
      typeof parsed.totalVisits === 'number' && Number.isFinite(parsed.totalVisits) && parsed.totalVisits >= 0
        ? Math.floor(parsed.totalVisits)
        : 0;
    const lastVisitedAt = typeof parsed.lastVisitedAt === 'string' ? parsed.lastVisitedAt : null;
    const recentTimestamps = Array.isArray(parsed.recentTimestamps)
      ? parsed.recentTimestamps.filter((item): item is string => typeof item === 'string').slice(0, 20)
      : [];
    const siteClicks: Record<string, number> = {};
    if (parsed.siteClicks && typeof parsed.siteClicks === 'object') {
      for (const [key, val] of Object.entries(parsed.siteClicks)) {
        if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
          siteClicks[key] = Math.floor(val);
        }
      }
    }
    return {
      totalVisits,
      lastVisitedAt,
      recentTimestamps,
      siteClicks,
    };
  } catch {
    return createDefaultArchiveVisitLog();
  }
}

export function recordArchiveVisit(
  current: ArchiveVisitLog,
  now: Date = new Date(),
  siteId?: string
): ArchiveVisitLog {
  const iso = now.toISOString();
  if (siteId) {
    return {
      ...current,
      siteClicks: {
        ...current.siteClicks,
        [siteId]: (current.siteClicks[siteId] ?? 0) + 1,
      },
    };
  }
  return {
    totalVisits: current.totalVisits + 1,
    lastVisitedAt: iso,
    recentTimestamps: [iso, ...current.recentTimestamps].slice(0, 20),
    siteClicks: { ...current.siteClicks },
  };
}

export function formatVisitDateLabel(isoString: string | null): string {
  if (!isoString) {
    return 'Chưa có lượt truy cập';
  }
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return 'Chưa có lượt truy cập';
  }
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${year} · ${hours}:${minutes}`;
}


