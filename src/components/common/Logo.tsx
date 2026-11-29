import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  light?: boolean;
}

/**
 * 2ND COLLEGE Official Vector Logo
 * Features:
 * - Large architectural number 2
 * - Smaller ND lettering
 * - Official graduation cap (mortarboard) positioned directly above the D
 * - Black-and-white appearance with Burnt Orange tassel highlight
 */
export const SecondCollegeLogo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showWordmark = true,
  light = false,
}) => {
  const primaryColor = light ? '#FFFFFF' : '#202124';
  const secondaryColor = light ? '#CBD5E1' : '#62666B';
  const accentColor = '#D66A36'; // Burnt Orange signature accent

  const dimensions = {
    sm: { height: 28, markWidth: 38 },
    md: { height: 38, markWidth: 50 },
    lg: { height: 52, markWidth: 68 },
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* 2ND Symbol with Graduation Cap */}
      <svg
        width={dimensions.markWidth}
        height={dimensions.height}
        viewBox="0 0 110 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* === GRADUATION CAP (MORTARBOARD) ABOVE THE 'D' === */}
        {/* Mortarboard Diamond Top */}
        <polygon
          points="82,6 102,14 82,22 62,14"
          fill={primaryColor}
        />
        {/* Cap Crown / Skullcap under diamond */}
        <path
          d="M 69 17 C 69 22, 95 22, 95 17 L 93 23 C 93 26.5, 71 26.5, 71 23 Z"
          fill={primaryColor}
        />
        {/* Cap Center Button */}
        <circle cx="82" cy="14" r="1.8" fill={accentColor} />
        {/* Hanging Tassel */}
        <path
          d="M 82 14 C 74 15, 68 18, 67 25 L 67 33"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Tassel Bobble / Fringe */}
        <rect x="65.5" y="32" width="3" height="5" rx="1.2" fill={accentColor} />

        {/* === LARGE NUMBER '2' === */}
        {/* Architectural, bold geometric number 2 */}
        <path
          d="M 8 36 C 8 20, 26 14, 38 14 C 50 14, 56 22, 54 32 C 52 42, 38 48, 22 59 L 10 68 L 56 68 L 56 78 L 8 78 L 8 68 C 24 55, 42 45, 43 34 C 44 26, 38 23, 31 23 C 21 23, 18 29, 18 36 Z"
          fill={primaryColor}
        />

        {/* === SMALLER 'ND' LETTERING === */}
        {/* 'N' */}
        <path
          d="M 58 44 L 58 76 L 65 76 L 65 55.5 L 75 76 L 82 76 L 82 44 L 75 44 L 75 64.5 L 65 44 Z"
          fill={primaryColor}
        />
        {/* 'D' */}
        <path
          d="M 86 44 L 86 76 L 98 76 C 106 76, 110 70, 110 60 C 110 50, 106 44, 98 44 Z M 93 51.5 L 97 51.5 C 102 51.5, 103.5 55, 103.5 60 C 103.5 65, 102 68.5, 97 68.5 L 93 68.5 Z"
          fill={primaryColor}
        />
      </svg>

      {/* Brand Wordmark */}
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className="font-extrabold tracking-tight font-display"
              style={{
                color: primaryColor,
                fontSize: size === 'sm' ? '1rem' : size === 'md' ? '1.25rem' : '1.75rem',
                letterSpacing: '-0.02em',
              }}
            >
              2ND COLLEGE
            </span>
          </div>
          <span
            className="font-mono uppercase tracking-[0.22em] mt-0.5"
            style={{
              color: secondaryColor,
              fontSize: size === 'sm' ? '8px' : size === 'md' ? '9.5px' : '11px',
              fontWeight: 600,
            }}
          >
            CREATIVE COMPANY
          </span>
        </div>
      )}
    </div>
  );
};
