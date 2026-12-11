import React from 'react';

/**
 * Crisp monochrome astronomical SVG vector glyphs for all 12 zodiac signs.
 * Prevents OS-colored emoji substitution and keeps every chart engraved in antique brass.
 */
export function renderZodiacGlyphPaths(signIndex: number): React.ReactNode {
  switch (signIndex % 12) {
    case 0: // Aries
      return (
        <>
          <path d="M12 20V9" />
          <path d="M12 9C12 5.2 9.2 4 7.2 4C5 4 4 5.6 4 7.2C4 8.5 4.8 9.4 5.8 9.8" />
          <path d="M12 9C12 5.2 14.8 4 16.8 4C19 4 20 5.6 20 7.2C20 8.5 19.2 9.4 18.2 9.8" />
        </>
      );
    case 1: // Taurus
      return (
        <>
          <circle cx="12" cy="14.5" r="5" />
          <path d="M6.5 4.5C7 7.8 9.2 9.5 12 9.5C14.8 9.5 17 7.8 17.5 4.5" />
        </>
      );
    case 2: // Gemini
      return (
        <>
          <path d="M5.5 5.5C8 7 16 7 18.5 5.5" />
          <path d="M5.5 18.5C8 17 16 17 18.5 18.5" />
          <path d="M9.5 6.8V17.2" />
          <path d="M14.5 6.8V17.2" />
        </>
      );
    case 3: // Cancer
      return (
        <>
          <circle cx="7.5" cy="9" r="2.6" />
          <path d="M8.5 6.5C12.5 5 17 6.5 19 10" />
          <circle cx="16.5" cy="15" r="2.6" />
          <path d="M15.5 17.5C11.5 19 7 17.5 5 14" />
        </>
      );
    case 4: // Leo
      return (
        <>
          <circle cx="7.2" cy="14.2" r="2.7" />
          <path d="M9.6 13C9.2 8.2 11.2 5 14 5C16.5 5 18 7 17.4 9.8C16.8 12.6 14.2 15.2 14.8 17.4C15.2 18.8 17.2 19.2 18.8 17.8" />
        </>
      );
    case 5: // Virgo
      return (
        <>
          <path d="M4.5 6.5V16.5" />
          <path d="M4.5 8.5C5.6 6.8 7.5 6.8 8.2 8.8V16.5" />
          <path d="M8.2 8.8C9.3 6.8 11.4 6.8 12.1 8.8V16.5" />
          <path d="M12.1 8.8C13.3 6.8 15.5 6.8 16.2 8.8V15.5C16.2 17.8 17.6 19 19.2 19" />
          <path d="M16.2 11.5C18.5 10.8 19.6 12.4 18.6 14.5C17.5 16.8 15 18.4 12.8 19.4" />
        </>
      );
    case 6: // Libra
      return (
        <>
          <path d="M4.5 17.5H19.5" />
          <path d="M4.5 13.8H8.5C8 12.8 7.8 11.6 8.3 10.3C9 8.5 10.4 7.5 12 7.5C13.6 7.5 15 8.5 15.7 10.3C16.2 11.6 16 12.8 15.5 13.8H19.5" />
        </>
      );
    case 7: // Scorpio
      return (
        <>
          <path d="M4.5 6.5V16.5" />
          <path d="M4.5 8.5C5.8 6.8 7.8 6.8 8.6 8.8V16.5" />
          <path d="M8.6 8.8C9.9 6.8 12 6.8 12.8 8.8V16.5" />
          <path d="M12.8 8.8C14.1 6.8 16 6.8 16.8 8.8V15.6C16.8 17.5 18.2 18.4 19.8 17.2" />
          <path d="M17.5 15.5L20 17.2L18.4 19.5" />
        </>
      );
    case 8: // Sagittarius
      return (
        <>
          <path d="M5.5 18.5L18.5 5.5" />
          <path d="M12 5.5H18.5V12" />
          <path d="M7.5 11.5L12.5 16.5" />
        </>
      );
    case 9: // Capricorn
      return (
        <>
          <path d="M4.5 7.5L7.5 16.5L11 7.5L14 14.5" />
          <path d="M14 14.5C14.8 12.2 17.8 11.8 18.8 13.8C19.6 15.5 18.2 17.8 16 17.8C13.8 17.8 12.5 16 13.4 14.2" />
          <path d="M13.5 17.2C12.8 18.8 11.5 19.5 10 19.5" />
        </>
      );
    case 10: // Aquarius
      return (
        <>
          <path d="M4 9.8L6.7 7.4L9.3 9.8L12 7.4L14.7 9.8L17.3 7.4L20 9.8" />
          <path d="M4 15.6L6.7 13.2L9.3 15.6L12 13.2L14.7 15.6L17.3 13.2L20 15.6" />
        </>
      );
    case 11: // Pisces
    default:
      return (
        <>
          <path d="M6.8 5C9.5 8 9.5 16 6.8 19" />
          <path d="M17.2 5C14.5 8 14.5 16 17.2 19" />
          <path d="M5 12H19" />
        </>
      );
  }
}

interface ZodiacGlyphProps {
  signIndex: number;
  className?: string;
}

export const ZodiacGlyph: React.FC<ZodiacGlyphProps> = ({
  signIndex,
  className = 'h-6 w-6',
}) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {renderZodiacGlyphPaths(signIndex)}
    </svg>
  );
};
