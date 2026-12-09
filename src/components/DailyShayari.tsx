import { Check, ChevronLeft, ChevronRight, Copy, Edit3, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MOOD_SECTIONS } from '../data/poems';
import { CloudPoem } from '../services/poemService';
import { getLangTag, getModalShayariClass } from '../utils/scriptStyles';

interface DailyShayariProps {
  verses: CloudPoem[];
  isAuthor: boolean;
  onEditVerse: (verse: CloudPoem) => void;
  onAddFeatured: () => void;
  onNotify: (message: string) => void;
}

export function DailyShayari({
  verses,
  isAuthor,
  onEditVerse,
  onAddFeatured,
  onNotify,
}: DailyShayariProps) {
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const safeIndex = verses.length > 0 ? index % verses.length : 0;
  const current = verses[safeIndex];
  const moodBg =
    MOOD_SECTIONS.find((m) => m.mood === current?.mood) ?? MOOD_SECTIONS[0];

  useEffect(() => {
    setIndex(0);
  }, [verses]);

  useEffect(() => {
    setImgFailed(false);
  }, [moodBg.image]);

  if (verses.length === 0 || !current) {
    if (!isAuthor) return null;
    return (
      <section aria-labelledby="daily-heading" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="relative overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#231A26] px-6 py-10 text-center text-[#FBF8F3] sm:px-10">
          <img
            src={MOOD_SECTIONS[0].image}
            alt={MOOD_SECTIONS[0].imageAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#1A141D]/72"
          />
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F4A2BA]">
              Featured Selection
            </p>
            <h2
              id="daily-heading"
              className="font-editorial mt-1.5 text-3xl font-medium tracking-tight text-[#FBF8F3]"
            >
              Shayari of the Day
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#DED6E2]">
              No verses are currently marked as featured. Add or feature a verse to display it here.
            </p>
            <button
              type="button"
              onClick={onAddFeatured}
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-md bg-[#9E2A4B] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#7E1F3A]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Featured Shayari</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleCopy = async () => {
    const text = `${current.lines.join('\n')}\n— Ayesha's BookVerse`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onNotify('Verse copied to clipboard');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Unable to copy automatically — please select the text');
    }
  };

  const stepVerse = (direction: -1 | 1) => {
    setImgFailed(false);
    setIndex((prev) => (prev + direction + verses.length) % verses.length);
  };

  return (
    <section aria-labelledby="daily-heading" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <div className="relative overflow-hidden rounded-2xl border border-[#E4DDD3] bg-gradient-to-br from-[#231A26] via-[#342333] to-[#1A141D] px-6 py-10 text-[#FBF8F3] sm:px-10 md:py-12">
        {!imgFailed && (
          <img
            key={moodBg.image}
            src={moodBg.image}
            alt={moodBg.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A141D]/90 via-[#1A141D]/76 to-[#1A141D]/62"
        />

        <div className="relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#FBF8F3]/18 pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F4A2BA]">
                Featured Selection
              </p>
              <h2
                id="daily-heading"
                className="font-editorial mt-1.5 text-3xl font-medium tracking-tight text-[#FBF8F3] sm:text-4xl"
              >
                Shayari of the Day
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {isAuthor && (
                <button
                  type="button"
                  onClick={onAddFeatured}
                  className="mr-1 inline-flex h-10 items-center gap-1.5 rounded-md border border-[#FBF8F3]/25 bg-[#1A141D]/55 px-3.5 text-xs font-semibold text-[#FBF8F3] whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors hover:border-[#F4A2BA] hover:bg-[#9E2A4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Featured</span>
                </button>
              )}
              <span className="mr-2 text-xs font-medium text-[#D8CEDE] tabular-nums">
                {safeIndex + 1} / {verses.length}
              </span>
              <button
                type="button"
                onClick={() => stepVerse(-1)}
                aria-label="Previous daily verse"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#FBF8F3]/25 bg-[#1A141D]/55 text-[#FBF8F3] backdrop-blur-xs transition-colors hover:bg-[#FBF8F3]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepVerse(1)}
                aria-label="Next daily verse"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#FBF8F3]/25 bg-[#1A141D]/55 text-[#FBF8F3] backdrop-blur-xs transition-colors hover:bg-[#FBF8F3]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#D8CEDE]">
                <span>{current.note}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F4A2BA]">{current.language}</span>
                <span aria-hidden="true">·</span>
                <span>{current.mood}</span>
                {current.status === 'draft' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B8ADC0]">Draft</span>
                  </>
                )}
              </div>

              <blockquote
                lang={getLangTag(current.language)}
                className={`mt-4 text-[#FBF8F3] ${getModalShayariClass(current.language)}`}
              >
                {current.lines.map((line, i) => (
                  <span key={i} className="block">
                    {i === 0 ? `“${line}` : `${line}”`}
                  </span>
                ))}
              </blockquote>

              {current.translation && (
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#DED6E2]">
                  {current.translation}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:col-span-3 lg:flex-col lg:items-end lg:pt-4">
              {isAuthor && (
                <button
                  type="button"
                  onClick={() => onEditVerse(current)}
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-[#9E2A4B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B8345A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Shayari</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[#FBF8F3]/30 bg-[#1A141D]/60 px-4 py-2 text-xs font-semibold text-[#FBF8F3] whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors duration-150 hover:border-[#FBF8F3]/60 hover:bg-[#FBF8F3]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F4A2BA]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Verse</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
