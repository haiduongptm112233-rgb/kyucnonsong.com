import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Flame,
  Lightbulb,
  Trash2,
} from 'lucide-react';
import { HERITAGE_SITES, SEED_TRIBUTES, TRIBUTE_PROMPTS } from '../data/heritageData';
import type {
  FollowUpStatus,
  MemorialTribute,
  PostVisitEmotion,
  TributeEmblem,
  VietnamZone,
} from '../types/heritage';
import {
  buildPostmarkLabel,
  computeGuestbookResearchStats,
  filterTributesByZone,
  normalizeTributeRecord,
  validateTributeInput,
} from '../utils/heritageFilter';

const STORAGE_KEY = 'ky_uc_non_song_tributes_v3';
const LIT_STORAGE_KEY = 'ky_uc_non_song_lit_tributes_v2';

const EMOTION_OPTIONS: {
  id: PostVisitEmotion;
  label: string;
  meaning: string;
  emblem: TributeEmblem;
}[] = [
  { id: 'moved', label: 'Xúc động', meaning: 'Nghẹn ngào, đồng cảm', emblem: 'chrysanthemum' },
  { id: 'grateful', label: 'Biết ơn', meaning: 'Trân trọng hòa bình', emblem: 'peach-blossom' },
  { id: 'reflective', label: 'Lặng người', meaning: 'Suy ngẫm sâu sắc', emblem: 'lantern' },
  { id: 'troubled', label: 'Trăn trở', meaning: 'Day dứt, muốn hiểu rõ', emblem: 'lantern' },
];

const FOLLOW_UP_OPTIONS: {
  id: FollowUpStatus;
  label: string;
  shortLabel: string;
  hint: string;
}[] = [
  {
    id: 'researched',
    label: 'Đã chủ động tìm hiểu',
    shortLabel: 'Đã tìm hiểu thêm',
    hint: 'Đọc sách, xem tư liệu hoặc tra cứu sau khi về',
  },
  {
    id: 'planning',
    label: 'Sẽ tìm hiểu thêm',
    shortLabel: 'Sẽ tìm hiểu thêm',
    hint: 'Muốn đọc sâu hơn qua kho tư liệu tổng hợp',
  },
  {
    id: 'not-yet',
    label: 'Chưa tìm hiểu thêm',
    shortLabel: 'Chưa tìm hiểu',
    hint: 'Hiện mới dừng ở trải nghiệm trực tiếp tại di tích',
  },
];

const ZONE_TABS: { id: VietnamZone; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'north', label: 'Miền Bắc' },
  { id: 'central', label: 'Miền Trung' },
  { id: 'south', label: 'Miền Nam' },
];

function EmblemIcon({ emblem, className = 'w-4 h-4' }: { emblem: TributeEmblem; className?: string }) {
  if (emblem === 'lantern') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
        <path d="M12 3c1.2 1.8 1.6 3.1.8 4.4-.5.8-1.1.8-1.6 0C10.4 6.1 10.8 4.8 12 3Z" />
        <path d="M5 13c2.4-2.8 4.8-4.2 7-4.2s4.6 1.4 7 4.2c-1.8 3.2-4.2 5-7 5s-5.2-1.8-7-5Z" />
        <path d="M8.5 18h7" />
        <path d="M6.5 20.5h11" />
      </svg>
    );
  }
  if (emblem === 'peach-blossom') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2" />
        <path d="M12 4.5c1.8 0 2.6 2.1 1.5 3.8M19.1 9.6c.5 1.7-1.1 3.2-3 2.7M16.4 18.1c-1.4 1.1-3.3.1-3.4-1.8M7.6 18.1c-1.4-1.1-.6-3.1 1.3-3.5M4.9 9.6c.5-1.7 2.7-1.9 3.9-.3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5" />
    </svg>
  );
}

function getEmotionMeta(id: PostVisitEmotion) {
  return EMOTION_OPTIONS.find((item) => item.id === id) ?? EMOTION_OPTIONS[2];
}

function getFollowUpMeta(id: FollowUpStatus) {
  return FOLLOW_UP_OPTIONS.find((item) => item.id === id) ?? FOLLOW_UP_OPTIONS[1];
}

interface MemorialGuestbookProps {
  prefillSite?: { name: string; token: number } | null;
  archiveVisitCount: number;
  onOpenArchive: () => void;
}

export function MemorialGuestbook({
  prefillSite = null,
  archiveVisitCount,
  onOpenArchive,
}: MemorialGuestbookProps) {
  const [rawTributes, setRawTributes] = useState<MemorialTribute[]>(() => {
    if (typeof window === 'undefined') {
      return SEED_TRIBUTES;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MemorialTribute[];
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
    return SEED_TRIBUTES;
  });

  const [litIds, setLitIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') {
      return [];
    }
    try {
      const saved = window.localStorage.getItem(LIT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const tributes = useMemo(
    () => rawTributes.map((item) => normalizeTributeRecord(item, HERITAGE_SITES)),
    [rawTributes]
  );

  const researchStats = useMemo(
    () => computeGuestbookResearchStats(tributes),
    [tributes]
  );

  const [zoneFilter, setZoneFilter] = useState<VietnamZone>('all');
  const visibleTributes = useMemo(
    () => filterTributesByZone(tributes, zoneFilter),
    [tributes, zoneFilter]
  );

  const [author, setAuthor] = useState('');
  const [siteName, setSiteName] = useState(HERITAGE_SITES[0].name);
  const [emotion, setEmotion] = useState<PostVisitEmotion>('moved');
  const [followUpStatus, setFollowUpStatus] = useState<FollowUpStatus>('researched');
  const [message, setMessage] = useState('');
  const [fact, setFact] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rawTributes));
    } catch {
      // Ignore storage write errors
    }
  }, [rawTributes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LIT_STORAGE_KEY, JSON.stringify(litIds));
    } catch {
      // Ignore storage write errors
    }
  }, [litIds]);

  useEffect(() => {
    if (prefillSite?.name) {
      setSiteName(prefillSite.name);
    }
  }, [prefillSite?.token, prefillSite?.name]);

  const selectedSite = useMemo(
    () => HERITAGE_SITES.find((site) => site.name === siteName) ?? HERITAGE_SITES[0],
    [siteName]
  );

  const selectedEmotionMeta = getEmotionMeta(emotion);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validateTributeInput(author, message);
    if (validationError) {
      setErrorMessage(validationError);
      setSubmittedNote(false);
      return;
    }

    const now = new Date();
    const monthLabel = `Tháng ${String(now.getMonth() + 1).padStart(2, '0')}, ${now.getFullYear()}`;
    const newId = `tribute-${Date.now()}`;
    const newTribute: MemorialTribute = {
      id: newId,
      author: author.trim(),
      siteName: selectedSite.name,
      message: message.trim(),
      dateLabel: monthLabel,
      zone: selectedSite.vietnamZone,
      emblem: selectedEmotionMeta.emblem,
      emotion,
      followUpStatus,
      offeringsCount: 1,
      postmark: buildPostmarkLabel(selectedSite.location, now),
      fact: fact.trim() || undefined,
    };

    setRawTributes((prev) => [newTribute, ...prev]);
    setLitIds((prev) => (prev.includes(newId) ? prev : [...prev, newId]));
    setZoneFilter('all');
    setAuthor('');
    setMessage('');
    setFact('');
    setErrorMessage(null);
    setSubmittedNote(true);
  };

  const handleToggleOffering = (tributeId: string) => {
    const alreadyLit = litIds.includes(tributeId);
    setLitIds((prev) =>
      alreadyLit ? prev.filter((id) => id !== tributeId) : [...prev, tributeId]
    );
    setRawTributes((prev) =>
      prev.map((item) => {
        if (item.id !== tributeId) {
          return item;
        }
        const current = typeof item.offeringsCount === 'number' ? item.offeringsCount : 1;
        return {
          ...item,
          offeringsCount: Math.max(0, current + (alreadyLit ? -1 : 1)),
        };
      })
    );
  };

  const handleApplyPrompt = (promptText: string) => {
    setMessage((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) {
        return promptText;
      }
      if (trimmed.includes(promptText)) {
        return prev;
      }
      return `${trimmed} ${promptText}`;
    });
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleCopyQuote = async (item: (typeof tributes)[number]) => {
    const emotionText = getEmotionMeta(item.emotion).label;
    const followUpText = getFollowUpMeta(item.followUpStatus).label;
    const factPart = item.fact ? ` | Fact: ${item.fact}` : '';
    const formatted = `“${item.message}” — ${item.author} (${item.siteName} · Cảm xúc: ${emotionText} · ${followUpText}${factPart})`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formatted);
      }
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 2200);
    } catch {
      setCopiedId(item.id);
    }
  };

  const handleDeleteTribute = (tributeId: string) => {
    setRawTributes((prev) => prev.filter((item) => item.id !== tributeId));
    setLitIds((prev) => prev.filter((id) => id !== tributeId));
    if (copiedId === tributeId) {
      setCopiedId(null);
    }
  };

  return (
    <section id="luu-but" className="scroll-mt-16 py-10 lg:py-14 border-b border-[#E2DACB] bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 border-b border-[#E2DACB]">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9E2A2B] mb-1">
              Sổ lưu bút cảm xúc &amp; Theo dõi tìm hiểu
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231E1A] text-balance">
              Cảm xúc đọng lại &amp; Hành trình tiếp nối
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-sm text-[#635950] tabular-nums shrink-0">
            <span>
              <strong className="font-semibold text-[#231E1A]">{tributes.length}</strong> phản hồi
            </span>
            <span aria-hidden="true" className="text-[#D2C6B2]">·</span>
            <span>
              <strong className="font-semibold text-[#231E1A]">{researchStats.researchedCount}</strong> đã tìm hiểu
            </span>
            <span aria-hidden="true" className="text-[#D2C6B2]">·</span>
            <span>
              <strong className="font-semibold text-[#231E1A]" data-testid="header-facts-count">
                {researchStats.factsCount}
              </strong>{' '}
              fact
            </span>
            <span aria-hidden="true" className="text-[#D2C6B2]">·</span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#9E2A2B]" aria-hidden="true" />
              <strong className="font-semibold text-[#231E1A]" data-testid="header-archive-visits">
                {archiveVisitCount}
              </strong>{' '}
              lượt mở tư liệu
            </span>
          </div>
        </div>

        {/* 2-Column Compact Archival Desk */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Compact Emotion, Research & Fact Composer */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 bg-[#FFFDF9] border border-[#D4C7B2] p-4 sm:p-5 space-y-3.5"
          >
            <div className="pb-2.5 border-b border-[#E6DEC8]">
              <p className="font-serif text-lg font-semibold text-[#231E1A]">
                Ghi lại cảm xúc &amp; fact lịch sử
              </p>
            </div>

            {/* Compact 4-Column Emotion Selector */}
            <div>
              <span className="block text-xs text-[#635950] mb-1.5">
                Cảm xúc rõ nhất
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="radiogroup" aria-label="Cảm xúc sau khi tham quan">
                {EMOTION_OPTIONS.map((opt) => {
                  const isActive = emotion === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      title={opt.meaning}
                      onClick={() => setEmotion(opt.id)}
                      className={`px-2 py-2 text-center border transition-colors min-h-[38px] flex items-center justify-center gap-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-[#6B3E26] ${
                        isActive
                          ? 'bg-[#EFE8DA] border-[#6B3E26] text-[#231E1A]'
                          : 'bg-[#FAF7F2] border-[#E2DACB] text-[#635950] hover:border-[#B58938] hover:text-[#231E1A]'
                      }`}
                    >
                      <EmblemIcon emblem={opt.emblem} className="w-3.5 h-3.5 text-[#6B3E26] shrink-0" />
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Site & Author Side-by-Side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="tribute-site" className="block text-xs text-[#635950] mb-1">
                  Di tích vừa tham quan
                </label>
                <select
                  id="tribute-site"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="w-full h-9 px-0 text-sm text-[#231E1A] bg-transparent border-b border-[#D2C6B2] focus:outline-none focus:border-[#6B3E26] transition-colors"
                >
                  {HERITAGE_SITES.map((site) => (
                    <option key={site.id} value={site.name}>
                      {site.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="tribute-author" className="block text-xs text-[#635950] mb-1">
                  Tên hoặc bút danh
                </label>
                <input
                  id="tribute-author"
                  type="text"
                  value={author}
                  onChange={(e) => {
                    setAuthor(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="VD: Minh Anh (Hà Nội)"
                  className="w-full h-9 px-0 text-sm text-[#231E1A] bg-transparent border-b border-[#D2C6B2] placeholder:text-[#635950]/55 focus:outline-none focus:border-[#6B3E26] transition-colors"
                />
              </div>
            </div>

            {/* Compact 3-Column Post-Visit Research Check */}
            <div>
              <span className="block text-xs text-[#635950] mb-1.5">
                Khi về, bạn có chủ động tìm hiểu thêm không?
              </span>
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-1.5"
                role="radiogroup"
                aria-label="Mức độ chủ động tìm hiểu sau khi về"
              >
                {FOLLOW_UP_OPTIONS.map((opt) => {
                  const isActive = followUpStatus === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      aria-label={opt.label}
                      title={opt.hint}
                      onClick={() => setFollowUpStatus(opt.id)}
                      className={`px-2.5 py-2 text-center border transition-colors text-xs font-medium min-h-[38px] focus-visible:outline-2 focus-visible:outline-[#6B3E26] ${
                        isActive
                          ? 'bg-[#6B3E26] border-[#6B3E26] text-[#FAF7F2]'
                          : 'bg-[#FAF7F2] border-[#E2DACB] text-[#635950] hover:border-[#B58938] hover:text-[#231E1A]'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inline Prompts + Compact Textarea */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <label htmlFor="tribute-message" className="text-xs text-[#635950]">
                  Chia sẻ cảm xúc của bạn
                </label>
                <div className="flex flex-wrap gap-1">
                  {TRIBUTE_PROMPTS.map((promptText, idx) => (
                    <button
                      key={promptText}
                      type="button"
                      onClick={() => handleApplyPrompt(promptText)}
                      className="text-[11px] px-2 py-0.5 bg-[#F3EDE2] hover:bg-[#EAE1D0] text-[#5C5248] border border-[#E2DACB] transition-colors"
                    >
                      + Gợi ý {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                id="tribute-message"
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Điều khiến bạn xúc động nhất và bạn đã / muốn tìm hiểu thêm gì sau khi về..."
                className="w-full py-1.5 px-0 text-sm leading-relaxed text-[#231E1A] bg-transparent border-b border-[#D2C6B2] placeholder:text-[#635950]/55 focus:outline-none focus:border-[#6B3E26] transition-colors"
              />
            </div>

            {/* Optional Site Fact Input */}
            <div>
              <label
                htmlFor="tribute-fact"
                className="flex items-center gap-1.5 text-xs text-[#635950] mb-1"
              >
                <Lightbulb className="w-3.5 h-3.5 text-[#B58938] shrink-0" aria-hidden="true" />
                <span>Fact / chi tiết lịch sử bạn biết về nơi này (không bắt buộc)</span>
              </label>
              <input
                id="tribute-fact"
                type="text"
                value={fact}
                onChange={(e) => setFact(e.target.value)}
                placeholder="VD: 17 em bé từng chào đời dưới hầm Vịnh Mốc..."
                className="w-full h-9 px-0 text-sm text-[#231E1A] bg-transparent border-b border-[#D2C6B2] placeholder:text-[#635950]/55 focus:outline-none focus:border-[#B58938] transition-colors"
              />
            </div>

            {errorMessage && (
              <p role="alert" className="text-xs font-medium text-[#9E2A2B]">
                {errorMessage}
              </p>
            )}

            {submittedNote && !errorMessage && (
              <p role="status" className="text-xs font-medium text-[#6B3E26]">
                Đã lưu cảm xúc của bạn.{' '}
                <button
                  type="button"
                  onClick={onOpenArchive}
                  className="text-[#9E2A2B] underline underline-offset-2 hover:text-[#6B3E26]"
                >
                  Mở kho tư liệu tổng hợp để đọc thêm →
                </button>
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#6B3E26] hover:bg-[#55301D] transition-colors min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B3E26]"
            >
              <span>Lưu chia sẻ</span>
            </button>
          </form>

          {/* Right: Straightforward Research Summary + Reflection & Fact Feed */}
          <div className="lg:col-span-6 space-y-4" data-testid="tribute-ledger">
            {tributes.length === 0 ? (
              <div className="bg-[#FFFDF9] border border-[#E2DACB] p-5 sm:p-6 space-y-3">
                <p className="font-serif text-xl font-semibold text-[#231E1A]">
                  Chưa có chia sẻ nào
                </p>
                <p className="text-sm leading-relaxed text-[#635950]">
                  Sổ lưu bút bắt đầu trống và không dùng lời bình mẫu có sẵn. Sau khi ghé thăm bất kỳ di tích nào, hãy gửi lại:
                </p>
                <ul className="space-y-1.5 text-sm text-[#4C4238] list-disc pl-5">
                  <li>Cảm xúc thật sự đọng lại sau chuyến đi.</li>
                  <li>Khi trở về, bạn có chủ động tìm hiểu thêm hay chưa.</li>
                  <li>Một fact hoặc chi tiết lịch sử bạn biết về địa điểm đó.</li>
                </ul>
              </div>
            ) : (
              <>
                {/* Compact Research Breakdown Strip */}
                <div
                  data-testid="research-summary-strip"
                  className="bg-[#FFFDF9] border border-[#E2DACB] p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                    <p className="text-xs font-medium text-[#231E1A]">
                      Thống kê chủ động tìm hiểu ({researchStats.total} phản hồi)
                    </p>
                    <p className="text-xs text-[#6B3E26] font-semibold tabular-nums">
                      {researchStats.researchedRatePercent}% đã chủ động tìm hiểu
                    </p>
                  </div>

                  <div className="h-2 w-full bg-[#EFE8DA] flex overflow-hidden" aria-hidden="true">
                    {researchStats.researchedCount > 0 && (
                      <div
                        className="bg-[#6B3E26] transition-all"
                        style={{
                          width: `${(researchStats.researchedCount / researchStats.total) * 100}%`,
                        }}
                      />
                    )}
                    {researchStats.planningCount > 0 && (
                      <div
                        className="bg-[#B58938] transition-all"
                        style={{
                          width: `${(researchStats.planningCount / researchStats.total) * 100}%`,
                        }}
                      />
                    )}
                    {researchStats.notYetCount > 0 && (
                      <div
                        className="bg-[#C9BFA9] transition-all"
                        style={{
                          width: `${(researchStats.notYetCount / researchStats.total) * 100}%`,
                        }}
                      />
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#635950] tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-[#6B3E26] inline-block" aria-hidden="true" />
                      Đã tìm hiểu: <strong className="text-[#231E1A]">{researchStats.researchedCount}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-[#B58938] inline-block" aria-hidden="true" />
                      Sẽ tìm hiểu: <strong className="text-[#231E1A]">{researchStats.planningCount}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-[#C9BFA9] inline-block" aria-hidden="true" />
                      Chưa tìm hiểu: <strong className="text-[#231E1A]">{researchStats.notYetCount}</strong>
                    </span>
                  </div>
                </div>

                {/* Regional Filter Tabs */}
                <div role="group" aria-label="Lọc lưu bút theo vùng miền" className="flex flex-wrap items-center gap-1.5">
                  {ZONE_TABS.map((tab) => {
                    const isActive = zoneFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setZoneFilter(tab.id)}
                        aria-pressed={isActive}
                        className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap min-h-[34px] ${
                          isActive
                            ? 'bg-[#6B3E26] text-[#FAF7F2]'
                            : 'text-[#635950] border border-[#E2DACB] hover:border-[#B58938] hover:text-[#231E1A]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Clean Scrollable Reflection & Fact List */}
                {visibleTributes.length > 0 ? (
                  <div className="border border-[#E2DACB] bg-[#FFFDF9] divide-y divide-[#E2DACB] max-h-[420px] overflow-y-auto">
                    {visibleTributes.map((item) => {
                      const isLit = litIds.includes(item.id);
                      return (
                        <article key={item.id} className="p-4 space-y-2.5">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-serif text-lg font-semibold text-[#231E1A] leading-snug">
                              {item.siteName}
                            </h3>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#9E2A2B] shrink-0">
                              <EmblemIcon emblem={item.emblem} className="w-3.5 h-3.5 text-[#6B3E26]" />
                              <span>{getEmotionMeta(item.emotion).label}</span>
                              <span aria-hidden="true" className="text-[#C9BFA9]">·</span>
                              <span>{getFollowUpMeta(item.followUpStatus).shortLabel}</span>
                            </span>
                          </div>

                          <p className="text-sm leading-relaxed text-[#231E1A]">
                            “{item.message}”
                          </p>

                          {item.fact && (
                            <div className="bg-[#FAF7F2] border-l-2 border-[#B58938] px-3 py-2 text-xs text-[#4C4238] leading-relaxed">
                              <span className="inline-flex items-center gap-1 font-semibold text-[#6B3E26] mr-1.5">
                                <Lightbulb className="w-3.5 h-3.5 text-[#B58938]" aria-hidden="true" />
                                Fact về nơi này:
                              </span>
                              <span>{item.fact}</span>
                            </div>
                          )}

                          <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="text-[#635950]">
                              <strong className="font-medium text-[#231E1A]">{item.author}</strong>
                              <span className="mx-1.5">·</span>
                              <span className="tabular-nums">{item.dateLabel}</span>
                            </span>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleCopyQuote(item)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] text-[#635950] border border-[#E2DACB] hover:border-[#6B3E26] hover:text-[#231E1A] transition-colors"
                              >
                                {copiedId === item.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-[#6B3E26]" aria-hidden="true" />
                                    <span>Đã chép</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" aria-hidden="true" />
                                    <span>Sao chép</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleOffering(item.id)}
                                aria-label={`Đồng cảm với chia sẻ của ${item.author}`}
                                aria-pressed={isLit}
                                className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] tabular-nums border transition-colors ${
                                  isLit
                                    ? 'bg-[#9E2A2B] text-[#FAF7F2] border-[#9E2A2B]'
                                    : 'bg-[#FAF7F2] text-[#9E2A2B] border-[#E2DACB] hover:border-[#9E2A2B]'
                                }`}
                              >
                                <Flame className="w-3 h-3" aria-hidden="true" />
                                <span>{item.offeringsCount}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteTribute(item.id)}
                                aria-label={`Xóa chia sẻ của ${item.author}`}
                                className="inline-flex items-center justify-center p-1 text-[#635950] border border-[#E2DACB] hover:border-[#9E2A2B] hover:text-[#9E2A2B] transition-colors"
                              >
                                <Trash2 className="w-3 h-3" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-5 border border-[#E2DACB] bg-[#FFFDF9] text-sm text-[#635950]">
                    Chưa có chia sẻ nào trong khu vực này. Hãy chọn bộ lọc Tất cả.
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Compact continuation link pointing back to the shared archive modal */}
        <div className="mt-8 pt-5 border-t border-[#E2DACB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#5C5248]">
            Vừa chia sẻ cảm xúc? Khám phá tiếp{' '}
            <strong className="font-medium text-[#231E1A]">Kho Tư liệu Lịch sử Tổng hợp ({HERITAGE_SITES.length} di tích)</strong>{' '}
            <span className="tabular-nums text-xs text-[#635950]">({archiveVisitCount} lượt truy cập)</span>.
          </p>
          <button
            type="button"
            onClick={onOpenArchive}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF7F2] bg-[#6B3E26] hover:bg-[#55301D] transition-colors shrink-0 min-h-[38px]"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Mở kho tư liệu</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-[11px] text-[#635950]">
          Lưu ý: Lưu bút và bộ đếm lượt truy cập hiện được lưu trực tiếp trên trình duyệt này.
        </p>
      </div>
    </section>
  );
}
