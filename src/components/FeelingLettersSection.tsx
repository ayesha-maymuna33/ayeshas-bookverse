import { BookOpen, Download, Heart, MailOpen, RefreshCw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MOOD_SECTIONS, Poem, PoemLanguage, PoemMood } from '../data/poems';
import { CloudPoem } from '../services/poemService';
import { downloadKeepsakeCard } from '../utils/keepsakeCard';
import { getCardShayariClass, getLangTag } from '../utils/scriptStyles';

interface FeelingPrompt {
  id: string;
  label: string;
  subtitle: string;
  mood: PoemMood;
}

const FEELING_PROMPTS: FeelingPrompt[] = [
  {
    id: 'missing',
    label: 'Missing Someone Quietly',
    subtitle: 'Tender words for longing across silence',
    mood: 'Ishq',
  },
  {
    id: 'heavy',
    label: 'Carrying a Heavy Heart',
    subtitle: 'Honest ink for unspoken aches',
    mood: 'Dard',
  },
  {
    id: 'light',
    label: 'Waiting for Dawn',
    subtitle: 'Warm reassurance when days feel slow',
    mood: 'Hope',
  },
  {
    id: 'wander',
    label: 'Reflecting on Life',
    subtitle: 'Gentle counsel for seasons of change',
    mood: 'Zindagi',
  },
  {
    id: 'devotion',
    label: 'Softly in Love',
    subtitle: 'Couplets of quiet closeness and care',
    mood: 'Ishq',
  },
  {
    id: 'courage',
    label: 'Starting Over',
    subtitle: 'Quiet strength for your next chapter',
    mood: 'Hope',
  },
];

interface FeelingLettersSectionProps {
  poems: CloudPoem[];
  selectedLanguage: 'all' | PoemLanguage;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenPoem: (poem: Poem) => void;
  onNotify: (message: string) => void;
}

export function FeelingLettersSection({
  poems,
  selectedLanguage,
  savedIds,
  onToggleSave,
  onOpenPoem,
  onNotify,
}: FeelingLettersSectionProps) {
  const [selectedPromptId, setSelectedPromptId] = useState<string>(FEELING_PROMPTS[0].id);
  const [isUnsealed, setIsUnsealed] = useState(false);
  const [cycleOffset, setCycleOffset] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activePrompt =
    FEELING_PROMPTS.find((p) => p.id === selectedPromptId) ?? FEELING_PROMPTS[0];

  const matchingPool = useMemo(() => {
    const langFiltered =
      selectedLanguage === 'all'
        ? poems
        : poems.filter((p) => p.language === selectedLanguage);
    const moodPool = langFiltered.filter((p) => p.mood === activePrompt.mood);
    if (moodPool.length > 0) return moodPool;
    if (langFiltered.length > 0) return langFiltered;
    return poems;
  }, [poems, selectedLanguage, activePrompt.mood]);

  const matchedPoem =
    matchingPool.length > 0
      ? matchingPool[cycleOffset % matchingPool.length]
      : null;

  const moodMeta =
    MOOD_SECTIONS.find((m) => m.mood === (matchedPoem?.mood ?? activePrompt.mood)) ??
    MOOD_SECTIONS[0];

  useEffect(() => {
    setImgFailed(false);
  }, [moodMeta.image]);

  useEffect(() => {
    setCycleOffset(0);
  }, [selectedLanguage, selectedPromptId]);

  if (!matchedPoem) return null;

  const isSaved = savedIds.includes(matchedPoem.id);

  const handleSelectPrompt = (promptId: string) => {
    if (promptId === selectedPromptId) {
      setIsUnsealed(true);
      return;
    }
    setSelectedPromptId(promptId);
    setCycleOffset(0);
    setIsUnsealed(true);
  };

  const handleDrawAnother = () => {
    setIsUnsealed(true);
    setCycleOffset((prev) => prev + 1);
  };

  const handleDownloadCard = async () => {
    setDownloading(true);
    try {
      await downloadKeepsakeCard(matchedPoem);
      onNotify(`Saved "${matchedPoem.title}" keepsake card`);
    } catch {
      onNotify('Unable to create keepsake image right now');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="letters"
      aria-labelledby="letters-heading"
      className="border-t border-[#E4DDD3] bg-[#F3EDE4]/55"
    >
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E2A4B]">
              Signature Experience
            </p>
            <h2
              id="letters-heading"
              className="font-editorial text-balance mt-2 text-3xl font-medium tracking-tight text-[#1F1A24] sm:text-4xl"
            >
              A Verse for How Your Heart Feels
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5E5466]">
            Choose what matches your moment to unseal a hand-picked couplet—or download it
            as an illustrated poetry keepsake card.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Feeling Selector Column */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {FEELING_PROMPTS.map((item, idx) => {
              const selected = item.id === selectedPromptId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPrompt(item.id)}
                  aria-pressed={selected}
                  className={`flex items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B] ${
                    selected
                      ? 'border-[#9E2A4B] bg-white shadow-xs'
                      : 'border-[#E4DDD3] bg-white/75 hover:border-[#CBBFB1] hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        selected ? 'text-[#9E2A4B]' : 'text-[#1F1A24]'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#5E5466]">
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-medium tabular-nums ${
                      selected ? 'text-[#9E2A4B]' : 'text-[#8A7F91]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sealed / Unsealed Letter Stage */}
          <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#231A26] p-7 text-[#FBF8F3] sm:p-10 lg:col-span-7">
            {!imgFailed && (
              <img
                key={moodMeta.image}
                src={moodMeta.image}
                alt={moodMeta.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#17111A]/88 via-[#17111A]/74 to-[#17111A]/88"
            />

            {!isUnsealed ? (
              <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F4A2BA]/45 bg-[#9E2A4B]/85 text-white shadow-lg">
                  <MailOpen className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-semibold tracking-[0.2em] uppercase text-[#F4A2BA]">
                  Sealed for You · {activePrompt.mood}
                </p>
                <h3 className="font-editorial mt-2 max-w-md text-3xl font-medium text-[#FBF8F3]">
                  {activePrompt.label}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#DED6E2]">
                  {activePrompt.subtitle}. Tap below to open a quiet verse in{' '}
                  {selectedLanguage === 'all' ? 'any language' : selectedLanguage}.
                </p>
                <button
                  type="button"
                  onClick={() => setIsUnsealed(true)}
                  className="mt-7 inline-flex h-11 items-center gap-2 rounded-md bg-[#9E2A4B] px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#B8345A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
                >
                  <MailOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Unseal Your Verse</span>
                </button>
              </div>
            ) : (
              <div className="relative z-10 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FBF8F3]/18 pb-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#D8CEDE]">
                      <span className="font-semibold text-[#F4A2BA]">
                        {matchedPoem.language}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{matchedPoem.mood}</span>
                      <span aria-hidden="true">·</span>
                      <span>{matchedPoem.title}</span>
                    </div>
                    <span className="text-xs text-[#D8CEDE] tabular-nums">
                      {(cycleOffset % matchingPool.length) + 1} / {matchingPool.length}
                    </span>
                  </div>

                  <blockquote
                    lang={getLangTag(matchedPoem.language)}
                    className={`mt-7 text-[#FBF8F3] ${getCardShayariClass(
                      matchedPoem.language
                    )} sm:text-2xl`}
                  >
                    {matchedPoem.lines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </blockquote>

                  {matchedPoem.translation && (
                    <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#DED6E2]">
                      {matchedPoem.translation}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#FBF8F3]/18 pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDrawAnother}
                      className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#FBF8F3]/30 bg-[#1A141D]/60 px-3.5 text-xs font-semibold text-[#FBF8F3] whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors hover:border-[#F4A2BA] hover:bg-[#9E2A4B]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Another Verse</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadCard}
                      disabled={downloading}
                      className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#9E2A4B] px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#B8345A] disabled:opacity-60"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{downloading ? 'Preparing...' : 'Download Card'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPoem(matchedPoem)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#FBF8F3]/25 bg-[#1A141D]/55 px-3.5 text-xs font-semibold text-[#FBF8F3] whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors hover:bg-[#FBF8F3]/15"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Read</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(matchedPoem.id)}
                      aria-label={isSaved ? 'Remove from saved verses' : 'Save verse'}
                      aria-pressed={isSaved}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
                        isSaved
                          ? 'border-[#9E2A4B] bg-[#9E2A4B] text-white'
                          : 'border-[#FBF8F3]/25 bg-[#1A141D]/55 text-[#FBF8F3] hover:bg-[#FBF8F3]/15'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
