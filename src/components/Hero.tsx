import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { LANGUAGE_META } from '../data/poems';

interface HeroProps {
  totalPoems: number;
  savedCount: number;
  onExplore: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_poetry_backdrop_1796645738487.jpg';

export function Hero({ totalPoems, savedCount, onExplore }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E4DDD3] bg-gradient-to-br from-[#231A26] via-[#3A2835] to-[#1A141D] text-[#FBF8F3]"
    >
      {/* Full-bleed editorial background photograph */}
      {!imgFailed && (
        <img
          src={HERO_IMAGE}
          alt="Open linen-bound poetry notebook with a brass fountain pen and dried blush rose petals on a warm stone desk"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Measured contrast scrim so all foreground text meets WCAG AA+ legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1A141D]/92 via-[#1A141D]/74 to-[#1A141D]/42"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1A141D]/88 via-transparent to-[#1A141D]/30"
      />

      {/* All first-page typography & actions written directly over the photograph */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-20 pb-14 md:pt-28 md:pb-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F4A2BA]">
            A little universe of feelings
          </p>
          <h1 className="font-editorial text-balance mt-4 text-5xl font-medium leading-[1.02] tracking-tight text-[#FBF8F3] sm:text-6xl lg:text-[4.75rem]">
            Words that feel like{' '}
            <em className="italic font-normal text-[#F4A2BA]">home.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed tracking-[0.01em] text-[#EAE2EE] sm:text-[1.0625rem]">
            Welcome to my little corner of the internet — a place for ishq,
            unsaid feelings, soft thoughts and poetry in every language.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#shayari"
              onClick={(e) => {
                e.preventDefault();
                onExplore();
              }}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#9E2A4B] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B8345A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
            >
              <span>Explore Anthology</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex h-11 items-center rounded-md border border-[#FBF8F3]/35 bg-[#1A141D]/45 px-6 py-2.5 text-sm font-semibold text-[#FBF8F3] whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors duration-150 hover:border-[#FBF8F3]/65 hover:bg-[#FBF8F3]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4A2BA]"
            >
              Meet the Writer
            </a>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-[#FBF8F3]/20 pt-8 sm:grid-cols-4">
          <div>
            <dt className="text-xs tracking-wider uppercase text-[#D8CEDE]">Languages</dt>
            <dd className="font-editorial mt-1 text-3xl font-semibold text-[#FBF8F3] tabular-nums">
              {String(LANGUAGE_META.length).padStart(2, '0')}
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-wider uppercase text-[#D8CEDE]">Moods</dt>
            <dd className="font-editorial mt-1 text-3xl font-semibold text-[#FBF8F3] tabular-nums">
              04
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-wider uppercase text-[#D8CEDE]">Curated Verses</dt>
            <dd className="font-editorial mt-1 text-3xl font-semibold text-[#FBF8F3] tabular-nums">
              {String(totalPoems).padStart(2, '0')}
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-wider uppercase text-[#D8CEDE]">Saved Locally</dt>
            <dd className="font-editorial mt-1 text-3xl font-semibold text-[#F4A2BA] tabular-nums">
              {String(savedCount).padStart(2, '0')}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
