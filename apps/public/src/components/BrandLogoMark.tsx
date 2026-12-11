import React from 'react';
import { CHAMFERED_GLYPHS, getBrandMonogram } from '@divyansh/shared';

interface BrandLogoMarkProps {
  websiteName?: string;
  logoMode?: 'letter' | 'image';
  logoLetter?: string;
  logoImageUrl?: string;
  /** 'default' for light/dark header; 'accent' for inside the orange menu drawer */
  tone?: 'default' | 'accent';
}

export function BrandLogoMark({
  websiteName,
  logoMode = 'letter',
  logoLetter,
  logoImageUrl,
  tone = 'default',
}: BrandLogoMarkProps) {
  if (logoMode === 'image' && logoImageUrl?.trim()) {
    return (
      <img
        src={logoImageUrl.trim()}
        alt={websiteName || 'Portfolio logo'}
        className="h-9 w-auto max-w-[140px] object-contain transition-transform duration-state-change group-hover:scale-105"
      />
    );
  }

  const customChar = logoLetter?.trim();
  const displayLetter = customChar ? customChar.slice(0, 1).toUpperCase() : getBrandMonogram(websiteName);
  const glyph = CHAMFERED_GLYPHS[displayLetter];

  const letterClass =
    tone === 'accent'
      ? 'text-primary'
      : 'text-[#111111] dark:text-on-dark-surface';

  const dotClass = tone === 'accent' ? 'text-surface' : 'text-accent';

  return (
    <svg
      viewBox="0 0 34 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-7 w-auto transition-transform duration-state-change group-hover:scale-105"
    >
      {glyph?.fillPath ? (
        <path
          d={glyph.fillPath}
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          className={letterClass}
        />
      ) : glyph?.strokePaths ? (
        <g
          stroke="currentColor"
          strokeWidth={4.8}
          strokeLinejoin="bevel"
          strokeLinecap="butt"
          className={letterClass}
        >
          {glyph.strokePaths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      ) : (
        <text
          x="12"
          y="23"
          textAnchor="middle"
          fill="currentColor"
          fontSize="24"
          fontWeight="800"
          className={letterClass}
        >
          {displayLetter}
        </text>
      )}
      <rect x="25" y="20" width="6" height="6" fill="currentColor" className={dotClass} />
    </svg>
  );
}
