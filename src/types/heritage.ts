export type VietnamZone = 'all' | 'north' | 'central' | 'south';

export type HistoricalEra = 'all' | 'foundation-colonial' | 'reunification-war' | 'peace-remembrance';

export type HeritageCategory = 'war' | 'prison' | 'disaster' | 'memorial';

export interface TypologyInfo {
  id: HeritageCategory;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  exemplars: string;
}

export interface HighlightItem {
  title: string;
  detail: string;
}

export interface PracticalInfo {
  address: string;
  openingHours: string;
  ticketPrice: string;
  idealDuration: string;
}

export interface SiteGuidelines {
  dressCode: string;
  photography: string;
  guideService: string;
  specialNote: string;
}

export interface SiteCoordinates {
  lat: number;
  lng: number;
}

export interface HeritageSite {
  id: string;
  name: string;
  location: string;
  country: string;
  vietnamZone: Exclude<VietnamZone, 'all'>;
  vietnamZoneLabel: string;
  era: Exclude<HistoricalEra, 'all'>;
  coordinates: SiteCoordinates;
  category: HeritageCategory;
  categoryLabel: string;
  period: string;
  imageUrl: string;
  imageCaption: string;
  summary: string;
  historicalStory: string[];
  historicalReflection: string;
  highlights: HighlightItem[];
  practicalInfo: PracticalInfo;
  guidelines: SiteGuidelines;
}

export interface EthicalPrinciple {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export type TributeEmblem = 'chrysanthemum' | 'lantern' | 'peach-blossom';

export type PostVisitEmotion = 'moved' | 'grateful' | 'reflective' | 'troubled';

export type FollowUpStatus = 'researched' | 'planning' | 'not-yet';

export interface MemorialTribute {
  id: string;
  author: string;
  siteName: string;
  message: string;
  dateLabel: string;
  zone?: Exclude<VietnamZone, 'all'>;
  emblem?: TributeEmblem;
  emotion?: PostVisitEmotion;
  followUpStatus?: FollowUpStatus;
  offeringsCount?: number;
  postmark?: string;
  fact?: string;
}

export interface ArchiveVisitLog {
  totalVisits: number;
  lastVisitedAt: string | null;
  recentTimestamps: string[];
  siteClicks: Record<string, number>;
}

export interface CuratedResource {
  siteId: string;
  sourceLabel: string;
  url: string;
  readingNote: string;
}
