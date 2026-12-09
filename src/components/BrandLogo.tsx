interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-8 w-8' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="bvCrestBg" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#261D2C" />
          <stop offset="100%" stopColor="#16111B" />
        </linearGradient>
        <linearGradient id="bvGold" x1="10" y1="8" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C98A" />
          <stop offset="50%" stopColor="#C49A52" />
          <stop offset="100%" stopColor="#9E7432" />
        </linearGradient>
        <linearGradient id="bvRose" x1="22" y1="7" x2="22" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E86A8D" />
          <stop offset="100%" stopColor="#9E2A4B" />
        </linearGradient>
      </defs>

      {/* Deep plum-charcoal medallion with burnished gold rim */}
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="11"
        fill="url(#bvCrestBg)"
        stroke="url(#bvGold)"
        strokeWidth="1.4"
      />
      <rect
        x="4.5"
        y="4.5"
        width="35"
        height="35"
        rx="8.5"
        stroke="url(#bvGold)"
        strokeOpacity="0.32"
        strokeWidth="0.75"
      />

      {/* Lotus / petal halo behind nib */}
      <path
        d="M15.5 18.5C15.8 14.8 18.3 12.8 22 12.8C25.7 12.8 28.2 14.8 28.5 18.5"
        stroke="url(#bvGold)"
        strokeOpacity="0.55"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Crimson fountain-pen nib & floral crown */}
      <path
        d="M22 8.2L26.2 15.2L22 20.2L17.8 15.2L22 8.2Z"
        fill="url(#bvRose)"
        stroke="#FBF8F3"
        strokeOpacity="0.45"
        strokeWidth="0.6"
      />
      <line x1="22" y1="8.6" x2="22" y2="14.2" stroke="#FBF8F3" strokeWidth="0.85" strokeLinecap="round" />
      <circle cx="22" cy="14.8" r="1.25" fill="#FBF8F3" />

      {/* Graceful open poetry folio pages */}
      <path
        d="M9.5 29.8C13.4 27.6 17.7 27.6 22 30.2C26.3 27.6 30.6 27.6 34.5 29.8V18.6C30.6 16.9 26.3 17.1 22 19.6C17.7 17.1 13.4 16.9 9.5 18.6V29.8Z"
        fill="#FBF8F3"
        stroke="url(#bvGold)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M11.6 31.3C15.1 29.6 18.5 29.7 22 31.8C25.5 29.7 28.9 29.6 32.4 31.3"
        stroke="url(#bvGold)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Center spine and delicate ink rule lines */}
      <line x1="22" y1="19.6" x2="22" y2="30.2" stroke="#9E2A4B" strokeWidth="1.15" />
      <path d="M12.5 21.8C14.7 21.1 17 21.2 19.2 22.1" stroke="#C8BCB0" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M12.5 24.7C14.7 24 17 24.1 19.2 25" stroke="#C8BCB0" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M31.5 21.8C29.3 21.1 27 21.2 24.8 22.1" stroke="#C8BCB0" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M31.5 24.7C29.3 24 27 24.1 24.8 25" stroke="#C8BCB0" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}
