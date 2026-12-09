import { Check, ChevronLeft, ChevronRight, Copy, Download, Heart, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MOOD_SECTIONS, Poem } from '../data/poems';
import { downloadKeepsakeCard } from '../utils/keepsakeCard';
import { getLangTag, getModalShayariClass } from '../utils/scriptStyles';

interface PoemModalProps {
  poem: Poem | null;
  poems: Poem[];
  isSaved: boolean;
  onClose: () => void;
  onSelectPoem: (poem: Poem) => void;
  onToggleSave: (id: string) => void;
  onNotify: (message: string) => void;
}

export function PoemModal({
  poem,
  poems,
  isSaved,
  onClose,
  onSelectPoem,
  onToggleSave,
  onNotify,
}: PoemModalProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [poem?.id, poem?.mood]);

  useEffect(() => {
    if (!poem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = poems.findIndex((p) => p.id === poem.id);
        if (idx >= 0) onSelectPoem(poems[(idx + 1) % poems.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = poems.findIndex((p) => p.id === poem.id);
        if (idx >= 0) onSelectPoem(poems[(idx - 1 + poems.length) % poems.length]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [poem, poems, onClose, onSelectPoem]);

  if (!poem) return null;

  const currentIndex = poems.findIndex((p) => p.id === poem.id);
  const moodBg =
    MOOD_SECTIONS.find((m) => m.mood === poem.mood) ?? MOOD_SECTIONS[0];

  const handleStep = (dir: -1 | 1) => {
    if (currentIndex < 0) return;
    const next = poems[(currentIndex + dir + poems.length) % poems.length];
    onSelectPoem(next);
  };

  const handleCopy = async () => {
    const parts = [poem.lines.join('\n')];
    if (poem.transliteration) {
      parts.push(poem.transliteration.join('\n'));
    }
    if (poem.translation) {
      parts.push(`“${poem.translation}”`);
    }
    parts.push(`— ${poem.title}, Ayesha's BookVerse`);
    try {
      await navigator.clipboard.writeText(parts.join('\n\n'));
      setCopied(true);
      onNotify(`Copied "${poem.title}"`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Select the text directly to copy');
    }
  };

  const handleDownloadCard = async () => {
    setDownloading(true);
    try {
      await downloadKeepsakeCard(poem);
      onNotify(`Saved "${poem.title}" keepsake card`);
    } catch {
      onNotify('Unable to generate keepsake card right now');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-poem-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A24]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl border border-[#E4DDD3] bg-[#FBF8F3] p-6 sm:p-10 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DDD3] pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#5E5466]">
              <span className="font-semibold text-[#9E2A4B]">{poem.language}</span>
              <span aria-hidden="true">·</span>
              <span>{poem.mood}</span>
              <span aria-hidden="true">·</span>
              <span>{poem.note}</span>
            </div>
            <h3
              id="modal-poem-title"
              className="font-editorial mt-1.5 text-2xl font-medium text-[#1F1A24] sm:text-3xl"
            >
              {poem.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader view"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DDD3] bg-white text-[#1F1A24] transition-colors hover:bg-[#F3EDE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative my-7 overflow-hidden rounded-xl border border-[#E4DDD3] bg-[#231A26] p-6 text-[#FBF8F3] sm:p-8">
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
            className="absolute inset-0 bg-gradient-to-b from-[#17111A]/82 via-[#17111A]/72 to-[#17111A]/86"
          />

          <div className="relative z-10">
            <p
              lang={getLangTag(poem.language)}
              className={`text-[#FBF8F3] ${getModalShayariClass(poem.language)}`}
            >
              {poem.lines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </p>

            {poem.transliteration && (
              <div className="mt-6 border-t border-[#FBF8F3]/18 pt-4">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#F4A2BA]">
                  Transliteration
                </p>
                <p className="font-editorial mt-1.5 text-lg italic leading-relaxed text-[#EAE2EE]">
                  {poem.transliteration.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            )}

            {poem.translation && (
              <div className="mt-5 border-t border-[#FBF8F3]/18 pt-4">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#F4A2BA]">
                  English Rendering
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#EAE2EE]">
                  {poem.translation}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#D8CFC3] bg-white px-4 py-2 text-xs font-semibold text-[#1F1A24] transition-colors hover:bg-[#F3EDE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#9E2A4B]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Verse</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={downloading}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[#D8CFC3] bg-white px-4 py-2 text-xs font-semibold text-[#1F1A24] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F3EDE4] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{downloading ? 'Saving Card...' : 'Save Card'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(poem.id)}
              aria-pressed={isSaved}
              className={`inline-flex h-10 items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B] ${
                isSaved
                  ? 'bg-[#9E2A4B] text-white hover:bg-[#7E1F3A]'
                  : 'border border-[#D8CFC3] bg-white text-[#1F1A24] hover:bg-[#F3EDE4]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{isSaved ? 'Saved' : 'Save Verse'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-xs text-[#5E5466] tabular-nums">
              {currentIndex + 1} / {poems.length}
            </span>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous poem"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D8CFC3] bg-white text-[#1F1A24] transition-colors hover:bg-[#F3EDE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next poem"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D8CFC3] bg-white text-[#1F1A24] transition-colors hover:bg-[#F3EDE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
