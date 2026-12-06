import React, { useId } from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const oGradId = `onver-o-${uid}`;
  const vGradId = `onver-v-${uid}`;
  const shadowId = `onver-shadow-${uid}`;

  const sizeMap = {
    sm: { width: 28, height: 26, text: 'text-lg', tagline: 'text-[9px]', divider: 'h-5' },
    md: { width: 36, height: 33, text: 'text-xl', tagline: 'text-[10px]', divider: 'h-7' },
    lg: { width: 46, height: 42, text: 'text-2xl', tagline: 'text-[11px]', divider: 'h-9' },
  };

  const currentSize = sizeMap[size];
  const isWhite = variant === 'white';
  const textColor = isWhite ? 'text-white' : 'text-[#1E293B]';
  const taglineColor = isWhite ? 'text-amber-200' : 'text-[#64748B]';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none group ${className}`}>
      {/* Refined Vector O/V Interlocking Monogram */}
      <svg
        width={currentSize.width}
        height={currentSize.height}
        viewBox="0 0 46 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      >
        <defs>
          <linearGradient id={oGradId} x1="4" y1="7" x2="29" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isWhite ? '#FFFFFF' : '#1E293B'} />
            <stop offset="100%" stopColor={isWhite ? '#FEF3C7' : '#334155'} />
          </linearGradient>

          <linearGradient id={vGradId} x1="19" y1="8" x2="38" y2="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isWhite ? '#FDE68A' : '#FBBF24'} />
            <stop offset="55%" stopColor={isWhite ? '#FBBF24' : '#F59E0B'} />
            <stop offset="100%" stopColor={isWhite ? '#F59E0B' : '#D97706'} />
          </linearGradient>

          <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="1.5"
              stdDeviation="1.4"
              floodColor={isWhite ? '#111827' : '#1E293B'}
              floodOpacity="0.22"
            />
          </filter>
        </defs>

        {/* Outer O Ring */}
        <circle
          cx="16.5"
          cy="20"
          r="11.2"
          stroke={`url(#${oGradId})`}
          strokeWidth="5.4"
        />

        {/* Interlocking Dynamic V */}
        <path
          d="M19.5 11.2L27.2 32.8L38.2 9.8"
          stroke={`url(#${vGradId})`}
          strokeWidth="5.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${shadowId})`}
        />
      </svg>

      {/* Vertical Divider */}
      <span
        aria-hidden="true"
        className={`w-[2px] rounded-full flex-shrink-0 ${currentSize.divider} ${
          isWhite ? 'bg-white/35' : 'bg-[#1E293B]/30'
        }`}
      />

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className={`font-bold tracking-[-0.025em] font-sans ${currentSize.text} ${textColor}`}>
          ONVER
        </span>
        {showTagline && (
          <span className={`tracking-wider uppercase font-medium mt-0.5 ${currentSize.tagline} ${taglineColor}`}>
            Digital Identity
          </span>
        )}
      </div>
    </div>
  );
};
