import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Edit3,
  Heart,
  Plus,
  Search,
  Shuffle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  LANGUAGES,
  MOOD_SECTIONS,
  MOODS,
  MoodSectionMeta,
  Poem,
  PoemLanguage,
  PoemMood,
} from '../data/poems';
import { CloudPoem } from '../services/poemService';
import { getCardShayariClass, getLangTag } from '../utils/scriptStyles';

interface AnthologySectionProps {
  poems: CloudPoem[];
  isAuthor: boolean;
  selectedMood: 'all' | PoemMood;
  selectedLanguage: 'all' | PoemLanguage;
  onSelectMood: (mood: 'all' | PoemMood) => void;
  onSelectLanguage: (lang: 'all' | PoemLanguage) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenPoem: (poem: Poem) => void;
  onNewPoem: () => void;
  onEditPoem: (poem: CloudPoem) => void;
  onNotify: (message: string) => void;
}

interface MoodChapterBlockProps {
  section: MoodSectionMeta;
  sectionPoems: CloudPoem[];
  isAuthor: boolean;
  showTranslations: boolean;
  savedIds: string[];
  copiedId: string | null;
  highlightedId: string | null;
  onOpenPoem: (poem: Poem) => void;
  onEditPoem: (poem: CloudPoem) => void;
  onCopyPoem: (poem: Poem) => void;
  onToggleSave: (id: string) => void;
}

function MoodChapterBlock({
  section,
  sectionPoems,
  isAuthor,
  showTranslations,
  savedIds,
  copiedId,
  highlightedId,
  onOpenPoem,
  onEditPoem,
  onCopyPoem,
  onToggleSave,
}: MoodChapterBlockProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
  }, [sectionPoems.length]);

  const safeIndex = sectionPoems.length > 0 ? activeIndex % sectionPoems.length : 0;

  const stepVerse = (direction: -1 | 1) => {
    if (sectionPoems.length === 0) return;
    setActiveIndex((prev) => (prev + direction + sectionPoems.length) % sectionPoems.length);
  };

  const displayedEntries = useMemo(() => {
    if (showAll) {
      return sectionPoems.map((poem, idx) => ({
        poem,
        verseNumber: idx + 1,
        slotClass: 'flex',
      }));
    }
    const count = Math.min(3, sectionPoems.length);
    return Array.from({ length: count }, (_, offset) => {
      const idx = (safeIndex + offset) % sectionPoems.length;
      const slotClass =
        offset === 0
          ? 'flex'
          : offset === 1
            ? 'hidden md:flex'
            : 'hidden lg:flex';
      return {
        poem: sectionPoems[idx],
        verseNumber: idx + 1,
        slotClass,
      };
    });
  }, [sectionPoems, showAll, safeIndex]);

  return (
    <section
      id={`mood-${section.mood.toLowerCase()}`}
      aria-labelledby={`heading-${section.mood.toLowerCase()}`}
      className="relative overflow-hidden rounded-2xl border border-[#E4DDD3] bg-gradient-to-br from-[#231A26] via-[#342333] to-[#1A141D] p-6 text-[#FBF8F3] sm:p-8 md:p-10"
    >
      {/* Full-bleed mood photograph */}
      {!imgFailed && (
        <img
          src={section.image}
          alt={section.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#17111A]/82 via-[#17111A]/68 to-[#17111A]/86"
      />

      <div className="relative z-10">
        <div className="flex flex-col gap-4 border-b border-[#FBF8F3]/18 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F4A2BA] tabular-nums">
              {section.indexLabel} · {section.mood}
            </p>
            <h3
              id={`heading-${section.mood.toLowerCase()}`}
              className="font-editorial mt-1.5 text-3xl font-medium tracking-tight text-[#FBF8F3] sm:text-4xl"
            >
              {section.title}
            </h3>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#DED6E2]">
              {section.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="mr-1 text-xs font-medium text-[#D8CEDE] tabular-nums">
              {showAll
                ? `${sectionPoems.length} ${sectionPoems.length === 1 ? 'verse' : 'verses'}`
                : `${String(safeIndex + 1).padStart(2, '0')} / ${String(sectionPoems.length).padStart(2, '0')}`}
            </span>

            {sectionPoems.length > 1 && !showAll && (
              <>
                <button
                  type="button"
                  onClick={() => stepVerse(-1)}
                  aria-label={`Previous verse in ${section.mood}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#FBF8F3]/30 bg-[#1A141D]/60 text-[#FBF8F3] backdrop-blur-xs transition-colors hover:border-[#F4A2BA] hover:bg-[#9E2A4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepVerse(1)}
                  aria-label={`Next verse in ${section.mood}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#FBF8F3]/30 bg-[#1A141D]/60 text-[#FBF8F3] backdrop-blur-xs transition-colors hover:border-[#F4A2BA] hover:bg-[#9E2A4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            {sectionPoems.length > 1 && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex h-10 items-center rounded-md border border-[#FBF8F3]/25 bg-[#1A141D]/55 px-3.5 text-xs font-semibold text-[#FBF8F3] whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors hover:border-[#FBF8F3]/60 hover:bg-[#FBF8F3]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
              >
                {showAll ? 'Carousel View' : `View All (${sectionPoems.length})`}
              </button>
            )}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {displayedEntries.map(({ poem, verseNumber, slotClass }) => {
            const isSaved = savedIds.includes(poem.id);
            const isHighlighted = highlightedId === poem.id;
            const isCopied = copiedId === poem.id;

            return (
              <article
                key={poem.id}
                className={`${slotClass} flex-col justify-between rounded-xl border bg-[#1A141D]/72 p-6 backdrop-blur-sm transition-colors duration-200 ${
                  isHighlighted
                    ? 'border-[#F4A2BA] ring-1 ring-[#F4A2BA]/40'
                    : 'border-[#FBF8F3]/20 hover:border-[#FBF8F3]/45'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#D8CEDE]">
                    <div className="flex items-center gap-2 font-medium">
                      <span className="text-[#F4A2BA]">{poem.language}</span>
                      <span aria-hidden="true">·</span>
                      <span>{poem.note}</span>
                      {poem.status === 'draft' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#B8ADC0]">Draft</span>
                        </>
                      )}
                    </div>
                    <span className="tabular-nums text-[#B8ADC0]">
                      {String(verseNumber).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="mt-5">
                    <p
                      lang={getLangTag(poem.language)}
                      className={`text-[#FBF8F3] ${getCardShayariClass(poem.language)}`}
                    >
                      {poem.lines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>

                  {showTranslations && poem.translation && (
                    <p className="mt-4 border-t border-[#FBF8F3]/14 pt-3 text-xs leading-relaxed text-[#DED6E2]">
                      {poem.translation}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#FBF8F3]/16 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenPoem(poem)}
                    className="inline-flex h-10 items-center gap-1.5 text-xs font-semibold text-[#FBF8F3] transition-colors hover:text-[#F4A2BA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="truncate max-w-[130px]">{poem.title}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    {isAuthor && (
                      <button
                        type="button"
                        onClick={() => onEditPoem(poem)}
                        aria-label={`Edit ${poem.title}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#DED6E2] transition-colors hover:bg-[#FBF8F3]/15 hover:text-[#F4A2BA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onCopyPoem(poem)}
                      aria-label={`Copy ${poem.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#DED6E2] transition-colors hover:bg-[#FBF8F3]/15 hover:text-[#FBF8F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-[#F4A2BA]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(poem.id)}
                      aria-label={isSaved ? `Remove ${poem.title} from saved` : `Save ${poem.title}`}
                      aria-pressed={isSaved}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA] ${
                        isSaved
                          ? 'bg-[#9E2A4B] text-white'
                          : 'text-[#DED6E2] hover:bg-[#FBF8F3]/15 hover:text-[#FBF8F3]'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AnthologySection({
  poems,
  isAuthor,
  selectedMood,
  selectedLanguage,
  onSelectMood,
  onSelectLanguage,
  savedIds,
  onToggleSave,
  onOpenPoem,
  onNewPoem,
  onEditPoem,
  onNotify,
}: AnthologySectionProps) {
  const [query, setQuery] = useState('');
  const [showTranslations, setShowTranslations] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return poems.filter((poem) => {
      if (selectedMood !== 'all' && poem.mood !== selectedMood) return false;
      if (selectedLanguage !== 'all' && poem.language !== selectedLanguage) return false;
      if (!q) return true;
      const haystack = [
        poem.title,
        poem.language,
        poem.mood,
        poem.note,
        ...poem.lines,
        ...(poem.transliteration ?? []),
        poem.translation ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [poems, selectedMood, selectedLanguage, query]);

  const groupedSections = useMemo(() => {
    return MOOD_SECTIONS.filter(
      (sec) => selectedMood === 'all' || sec.mood === selectedMood
    )
      .map((sec) => ({
        section: sec,
        poems: filtered.filter((p) => p.mood === sec.mood),
      }))
      .filter((group) => group.poems.length > 0);
  }, [filtered, selectedMood]);

  const handleSurprise = () => {
    const pool = filtered.length > 0 ? filtered : poems;
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setHighlightedId(pick.id);
    onOpenPoem(pick);
    setTimeout(() => setHighlightedId(null), 1600);
  };

  const handleCopyPoem = async (poem: Poem) => {
    const text = `${poem.lines.join('\n')}\n— ${poem.title}, Ayesha's BookVerse`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(poem.id);
      onNotify(`Copied "${poem.title}"`);
      setTimeout(() => setCopiedId((prev) => (prev === poem.id ? null : prev)), 1600);
    } catch {
      onNotify('Select the poem in the reader view to copy');
    }
  };

  const resetAllFilters = () => {
    setQuery('');
    onSelectMood('all');
    onSelectLanguage('Hinglish');
  };

  return (
    <section id="shayari" className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E2A4B]">
            Shayari Chapters
          </p>
          <h2 className="font-editorial text-balance mt-2 text-3xl font-medium tracking-tight text-[#1F1A24] sm:text-4xl">
            Explore by Mood &amp; Emotion
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5E5466]">
            Showing Hinglish verses by default across Ishq, Zindagi, Dard, and Hope—switch
            languages anytime to read in Bangla or English.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isAuthor && (
            <button
              type="button"
              onClick={onNewPoem}
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#9E2A4B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#7E1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Poetry</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowTranslations((prev) => !prev)}
            aria-pressed={showTranslations}
            className="inline-flex h-10 items-center rounded-md border border-[#E4DDD3] bg-white px-4 py-2 text-xs font-semibold text-[#5E5466] whitespace-nowrap shrink-0 transition-colors hover:border-[#1F1A24] hover:text-[#1F1A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            {showTranslations ? 'Hide Translations' : 'Show Translations'}
          </button>

          <button
            type="button"
            onClick={handleSurprise}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[#1F1A24] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#9E2A4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Random Verse</span>
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mt-8 space-y-4 border-y border-[#E4DDD3] py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#5E5466]">
              Section
            </span>
            <div
              role="group"
              aria-label="Filter by mood"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F3EDE4] p-1"
            >
              {MOODS.map((m) => {
                const active = selectedMood === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onSelectMood(m)}
                    aria-pressed={active}
                    className={`h-8 rounded-md px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B] ${
                      active
                        ? 'bg-white text-[#1F1A24] shadow-xs'
                        : 'text-[#5E5466] hover:text-[#1F1A24]'
                    }`}
                  >
                    {m === 'all' ? 'All Sections' : m}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#5E5466]">
              Language
            </span>
            <div
              role="group"
              aria-label="Filter by language"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F3EDE4] p-1"
            >
              {LANGUAGES.map((l) => {
                const active = selectedLanguage === l;
                return (
                  <button
                    key={l}
                    type="button"
                    onClick={() => onSelectLanguage(l)}
                    aria-pressed={active}
                    className={`h-8 rounded-md px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B] ${
                      active
                        ? 'bg-white text-[#1F1A24] shadow-xs'
                        : 'text-[#5E5466] hover:text-[#1F1A24]'
                    }`}
                  >
                    {l === 'all' ? 'All Languages' : l}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5E5466]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search verse, keyword, or translation..."
              aria-label="Search poetry anthology"
              className="h-10 w-full rounded-md border border-[#E4DDD3] bg-white pr-4 pl-9 text-sm text-[#1F1A24] placeholder:text-[#8A7F91] focus:border-[#9E2A4B] focus:outline-none"
            />
          </div>

          <p className="text-xs font-medium text-[#5E5466] tabular-nums">
            Showing {filtered.length} of {poems.length} verses across{' '}
            {groupedSections.length}{' '}
            {groupedSections.length === 1 ? 'section' : 'sections'}
          </p>
        </div>
      </div>

      {/* Dedicated Photo-Backed Sections per Shayari Mood */}
      {groupedSections.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#E4DDD3] bg-white px-6 py-14 text-center">
          <p className="font-editorial text-2xl text-[#1F1A24]">
            No verses match this combination.
          </p>
          <p className="mt-2 text-sm text-[#5E5466]">
            Try clearing your search term or viewing all languages and sections.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-6 inline-flex h-10 items-center rounded-md bg-[#9E2A4B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7E1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {groupedSections.map(({ section, poems: sectionPoems }) => (
            <MoodChapterBlock
              key={section.mood}
              section={section}
              sectionPoems={sectionPoems}
              isAuthor={isAuthor}
              showTranslations={showTranslations}
              savedIds={savedIds}
              copiedId={copiedId}
              highlightedId={highlightedId}
              onOpenPoem={onOpenPoem}
              onEditPoem={onEditPoem}
              onCopyPoem={handleCopyPoem}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </section>
  );
}
