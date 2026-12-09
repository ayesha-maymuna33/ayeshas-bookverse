import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenStudio: () => void;
}

export function Footer({ onOpenStudio }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4DDD3] bg-[#FBF8F3]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#5E5466] sm:flex-row">
        <div className="flex items-center gap-2.5">
          <BrandLogo className="h-6 w-6" />
          <p>
            © <span className="tabular-nums">{year}</span> Ayesha&apos;s BookVerse · Words that
            feel like home
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a href="#shayari" className="transition-colors hover:text-[#1F1A24]">
            Anthology
          </a>
          <a href="#about" className="transition-colors hover:text-[#1F1A24]">
            About
          </a>
          <button
            type="button"
            onClick={onOpenStudio}
            className="transition-colors hover:text-[#9E2A4B]"
          >
            Author Studio
          </button>
          <a href="#home" className="transition-colors hover:text-[#1F1A24]">
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
