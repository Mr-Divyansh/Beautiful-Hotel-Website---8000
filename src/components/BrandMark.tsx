import { HOTEL_CONFIG } from '../config/hotelConfig';

interface BrandMarkProps {
  className?: string;
  strokeColor?: string;
  fillColor?: string;
}

/**
 * Minimal architectural arch emblem representing Hotel Gulmarg's hospitality identity.
 */
export function BrandMark({
  className = 'h-7 w-7',
  strokeColor = '#C8A96E',
  fillColor = '#12271D',
}: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label={`${HOTEL_CONFIG.name} emblem`}
    >
      <rect width="48" height="48" rx="3" fill={fillColor} />
      <rect
        x="3.5"
        y="3.5"
        width="41"
        height="41"
        rx="1.5"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M13 38V22a11 11 0 0 1 22 0v16"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      <text
        x="24"
        y="30.5"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="12.5"
        letterSpacing="0.5"
        fill="#FAF7F2"
      >
        HG
      </text>
      <line x1="16" y1="37.5" x2="32" y2="37.5" stroke={strokeColor} strokeWidth="1" />
    </svg>
  );
}
