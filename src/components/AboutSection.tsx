import { Feather } from 'lucide-react';

interface AboutSectionProps {
  isAuthor: boolean;
  onOpenStudio: () => void;
}

export function AboutSection({ isAuthor, onOpenStudio }: AboutSectionProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="overflow-hidden rounded-2xl bg-[#1F1A24] px-7 py-10 text-[#FBF8F3] sm:px-12 sm:py-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-4">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-[#FBF8F3]/15 bg-[#2A2331]">
              <svg
                viewBox="0 0 180 180"
                className="absolute inset-0 h-full w-full text-[#D9829A]/40"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="90" cy="90" r="78" stroke="currentColor" strokeDasharray="3 5" />
                <path
                  d="M90 12V24M90 156V168M12 90H24M156 90H168"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
              <div className="text-center">
                <span className="font-editorial block text-6xl font-normal italic text-[#FBF8F3]">
                  A
                </span>
                <span className="mt-1 block text-[10px] tracking-[0.26em] uppercase text-[#D9829A]">
                  BookVerse
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D9829A]">
              About the Author
            </p>
            <h2
              id="about-heading"
              className="font-editorial text-balance mt-2 text-3xl font-medium tracking-tight text-[#FBF8F3] sm:text-4xl"
            >
              A little about Ayesha
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed tracking-[0.01em] text-[#DED6E2] sm:text-base sm:leading-7">
              Hi, I&apos;m Ayesha — a writer and collector of quiet emotions, turning the
              fleeting moments of everyday life into poetry. Ayesha&apos;s BookVerse began as a
              personal notebook across three languages and grew into a shared space for readers
              who find solace in couplets, memory, and tender prose.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#FBF8F3]/12 pt-5">
              <p className="font-editorial text-xl italic text-[#FBF8F3]/95 sm:text-2xl">
                “Every heart has a story. Here, mine finds its words.”
              </p>

              {isAuthor && (
                <button
                  type="button"
                  onClick={onOpenStudio}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-[#FBF8F3]/25 bg-[#2A2331] px-4 py-2 text-xs font-semibold text-[#FBF8F3] whitespace-nowrap shrink-0 transition-colors hover:border-[#D9829A] hover:bg-[#9E2A4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9829A]"
                >
                  <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Author Studio</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
