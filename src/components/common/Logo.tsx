import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  light?: boolean;
}

/**
 * 2ND COLLEGE Official Logo
 * Exact visual specification:
 * - Pure black background
 * - Large bold white number 2
 * - Smaller ND lettering
 * - Graduation cap positioned directly above the D
 * - Checks for supplied image 'Bold 2ND Graduation Logo.png' in /assets/
 */
export const SecondCollegeLogo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showWordmark = true,
  light = false,
}) => {
  const [imageError, setImageError] = useState(false);

  const primaryColor = light ? '#FFFFFF' : '#202124';
  const secondaryColor = light ? '#CBD5E1' : '#62666B';

  const badgeDimensions = {
    sm: { box: 'w-8 h-8', imgHeight: 28, svgW: 36, svgH: 28, text: 'text-sm', sub: 'text-[8px]' },
    md: { box: 'w-10 h-10', imgHeight: 38, svgW: 48, svgH: 36, text: 'text-base sm:text-lg', sub: 'text-[9.5px]' },
    lg: { box: 'w-14 h-14', imgHeight: 52, svgW: 64, svgH: 48, text: 'text-xl sm:text-2xl', sub: 'text-[11px]' },
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official 2ND Graduation Mark Badge (Pure Black Background) */}
      <div
        className={`${badgeDimensions.box} rounded-xl bg-[#000000] border border-black/40 flex items-center justify-center overflow-hidden shrink-0 shadow-md p-1`}
      >
        {!imageError ? (
          <img
            src="/assets/Bold 2ND Graduation Logo.png"
            alt="2ND COLLEGE Official Logo"
            className="w-full h-full object-contain scale-[1.55] transition-transform"
            onError={() => setImageError(true)}
          />
        ) : (
          /* Exact Vector Fallback: White typography on pure black ground */
          <svg
            width={badgeDimensions.svgW}
            height={badgeDimensions.svgH}
            viewBox="0 0 110 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0"
            aria-hidden="true"
          >
            {/* === GRADUATION CAP (MORTARBOARD) ABOVE THE 'D' === */}
            <polygon points="82,6 102,14 82,22 62,14" fill="#FFFFFF" />
            <path
              d="M 69 17 C 69 22, 95 22, 95 17 L 93 23 C 93 26.5, 71 26.5, 71 23 Z"
              fill="#FFFFFF"
            />
            <circle cx="82" cy="14" r="1.8" fill="#D66A36" />
            <path
              d="M 82 14 C 74 15, 68 18, 67 25 L 67 33"
              stroke="#D66A36"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
            <rect x="65.5" y="32" width="3" height="5" rx="1.2" fill="#D66A36" />

            {/* === LARGE BOLD WHITE NUMBER '2' === */}
            <path
              d="M 8 36 C 8 20, 26 14, 38 14 C 50 14, 56 22, 54 32 C 52 42, 38 48, 22 59 L 10 68 L 56 68 L 56 78 L 8 78 L 8 68 C 24 55, 42 45, 43 34 C 44 26, 38 23, 31 23 C 21 23, 18 29, 18 36 Z"
              fill="#FFFFFF"
            />

            {/* === SMALLER WHITE 'ND' LETTERING === */}
            <path
              d="M 58 44 L 58 76 L 65 76 L 65 55.5 L 75 76 L 82 76 L 82 44 L 75 44 L 75 64.5 L 65 44 Z"
              fill="#FFFFFF"
            />
            <path
              d="M 86 44 L 86 76 L 98 76 C 106 76, 110 70, 110 60 C 110 50, 106 44, 98 44 Z M 93 51.5 L 97 51.5 C 102 51.5, 103.5 55, 103.5 60 C 103.5 65, 102 68.5, 97 68.5 L 93 68.5 Z"
              fill="#FFFFFF"
            />
          </svg>
        )}
      </div>

      {/* Brand Wordmark */}
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-extrabold tracking-tight font-display ${badgeDimensions.text}`}
            style={{ color: primaryColor, letterSpacing: '-0.02em' }}
          >
            2ND COLLEGE
          </span>
          <span
            className={`font-mono uppercase tracking-[0.22em] mt-0.5 ${badgeDimensions.sub} font-semibold`}
            style={{ color: secondaryColor }}
          >
            CREATIVE COMPANY
          </span>
        </div>
      )}
    </div>
  );
};
export default SecondCollegeLogo;
