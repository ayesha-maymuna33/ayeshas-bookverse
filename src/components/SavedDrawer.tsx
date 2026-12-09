import { BookOpen, Copy, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { Poem } from '../data/poems';

interface SavedDrawerProps {
  open: boolean;
  savedPoems: Poem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onOpenPoem: (poem: Poem) => void;
  onNotify: (message: string) => void;
}

export function SavedDrawer({
  open,
  savedPoems,
  onClose,
  onRemove,
  onClearAll,
  onOpenPoem,
  onNotify,
}: SavedDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyAll = async () => {
    if (savedPoems.length === 0) return;
    const bundle = savedPoems
      .map(
        (p) =>
          `${p.title} (${p.language} · ${p.mood})\n${p.lines.join('\n')}${
            p.translation ? `\n${p.translation}` : ''
          }`
      )
      .join('\n\n---\n\n');
    try {
      await navigator.clipboard.writeText(`${bundle}\n\n— Ayesha's BookVerse`);
      onNotify(`Copied ${savedPoems.length} saved verses`);
    } catch {
      onNotify('Unable to copy automatically');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1A24]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#E4DDD3] bg-[#FBF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4DDD3] px-6 py-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9E2A4B]">
              Personal Notebook
            </p>
            <h2
              id="saved-drawer-title"
              className="font-editorial mt-1 text-2xl font-medium text-[#1F1A24]"
            >
              Saved Verses ({savedPoems.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved verses"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DDD3] bg-white text-[#1F1A24] transition-colors hover:bg-[#F3EDE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {savedPoems.length === 0 ? (
            <div className="rounded-xl border border-[#E4DDD3] bg-white p-8 text-center">
              <p className="font-editorial text-xl text-[#1F1A24]">
                Your reading notebook is empty.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5E5466]">
                Select the heart icon on any poem card to bookmark it here. Saved verses
                stay available in this browser across visits.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {savedPoems.map((poem) => (
                <li
                  key={poem.id}
                  className="rounded-xl border border-[#E4DDD3] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#5E5466]">
                        <span className="text-[#9E2A4B]">{poem.language}</span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{poem.mood}</span>
                      </p>
                      <h3 className="font-editorial mt-1 text-lg font-medium text-[#1F1A24]">
                        {poem.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemove(poem.id)}
                      aria-label={`Remove ${poem.title} from saved`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#5E5466] transition-colors hover:bg-[#F3EDE4] hover:text-[#9E2A4B]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#1F1A24]">
                    {poem.lines[0]}
                  </p>

                  <div className="mt-3 flex items-center justify-end border-t border-[#F0EAE1] pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenPoem(poem);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E2A4B] hover:text-[#7E1F3A]"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Folio</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {savedPoems.length > 0 && (
          <div className="flex items-center justify-between gap-3 border-t border-[#E4DDD3] bg-white px-6 py-4">
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex h-10 items-center rounded-md px-3 text-xs font-semibold text-[#5E5466] transition-colors hover:bg-[#F3EDE4] hover:text-[#1F1A24]"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={handleCopyAll}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#1F1A24] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9E2A4B]"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Collection</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
