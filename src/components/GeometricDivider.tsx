interface GeometricDividerProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export default function GeometricDivider({
  tone = 'light',
  className = '',
}: GeometricDividerProps) {
  const stroke = tone === 'light' ? '#000000' : '#FFFFFF';

  return (
    <div
      className={`flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        width="172"
        height="14"
        viewBox="0 0 172 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="0" y1="7" x2="62" y2="7" stroke={stroke} strokeWidth="1.5" />
        <polyline
          points="70,11 76,3 82,11 86,5 90,11 96,3 102,11"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <line x1="110" y1="7" x2="172" y2="7" stroke={stroke} strokeWidth="1.5" />
      </svg>
    </div>
  );
}
