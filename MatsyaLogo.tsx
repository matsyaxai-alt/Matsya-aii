import React from 'react';

interface MatsyaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const MatsyaLogo: React.FC<MatsyaLogoProps> = ({
  className = '',
  size = 'md',
  showText = true
}) => {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Matsya AI Symbol Mark: Minimalist geometric creative intelligence insignia */}
      <div className={`relative flex items-center justify-center ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-white"
        >
          {/* Subtle outer geometric frame */}
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="8"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-zinc-800"
          />
          {/* Elegant Matsya M/Delta geometric confluence with electric blue precision vertex */}
          <path
            d="M10 28V14L20 22L30 14V28"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-zinc-200"
          />
          <circle
            cx="20"
            cy="14"
            r="2.5"
            className="fill-blue-500"
          />
          <path
            d="M15 28L20 24L25 28"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-blue-400"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex items-baseline gap-1.5 font-display tracking-tight font-bold">
          <span className={`${textSizes[size]} text-white tracking-wider`}>MATSYA</span>
          <span className={`${textSizes[size]} text-blue-500 font-extrabold tracking-widest`}>AI</span>
        </div>
      )}
    </div>
  );
};
