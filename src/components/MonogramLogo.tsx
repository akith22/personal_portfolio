interface MonogramLogoProps {
  className?: string;
  color?: string;
  variant?: 'solid' | 'watermark';
}

export default function MonogramLogo({
  className = 'w-11 h-11',
  color = 'currentColor',
  variant = 'solid',
}: MonogramLogoProps) {
  if (variant === 'watermark') {
    return (
      <svg
        viewBox="0 0 240 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Architectural double-line geometric A + D */}
        <path
          d="M16 144L68 16H90L142 144H118L105 110H53L40 144H16ZM61 90H97L79 42L61 90Z"
          stroke={color}
          strokeWidth="2.5"
        />
        <path
          d="M128 16H168C204 16 226 40 226 80C226 120 204 144 168 144H128V122H166C190 122 203 107 203 80C203 53 190 38 166 38H128V16Z"
          stroke={color}
          strokeWidth="2.5"
        />
        <line x1="8" y1="80" x2="232" y2="80" stroke={color} strokeWidth="1" strokeDasharray="4 6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 60 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sharp Swiss geometric AD monogram */}
      <path
        d="M3 39L16.5 5H22.5L36 39H29.4L26.2 30.6H12.8L9.6 39H3ZM14.9 25.2H24.1L19.5 12.8L14.9 25.2Z"
        fill={color}
      />
      <path
        d="M33 5H43.5C52.6 5 58 11.1 58 22C58 32.9 52.6 39 43.5 39H33V33.2H43.1C48.8 33.2 51.6 29.4 51.6 22C51.6 14.6 48.8 10.8 43.1 10.8H33V5Z"
        fill={color}
      />
    </svg>
  );
}
