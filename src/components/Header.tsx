import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  savedCount: number;
  onOpenSaved: () => void;
}

const NAV_LINKS = [
  { label: 'Anthology', href: '#shayari' },
  { label: 'Heart Match', href: '#letters' },
  { label: 'About', href: '#about' },
  { label: 'Send a Note', href: '#contact' },
];

export function Header({ savedCount, onOpenSaved }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#E4DDD3] bg-[#FBF8F3]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#home"
          className="inline-flex items-center gap-3 font-editorial text-xl font-semibold tracking-tight text-[#1F1A24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E2A4B]"
        >
          <BrandLogo className="h-9 w-9 shrink-0" />
          <span>
            Ayesha&apos;s <span className="italic text-[#9E2A4B]">BookVerse</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5466]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1F1A24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E2A4B] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#9E2A4B] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[#1F1A24] px-4 py-2 text-xs font-semibold tracking-wide text-[#FBF8F3] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9E2A4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            <span>Saved Verses</span>
            <span className="tabular-nums text-[#FBF8F3]/80">({savedCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E4DDD3] text-[#1F1A24] md:hidden hover:bg-[#F3EDE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E4DDD3] bg-[#FBF8F3] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3 text-sm font-medium text-[#5E5466]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 transition-colors hover:text-[#9E2A4B]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
