import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1812] via-[#120F0B] to-[#0B0A08] border border-[#C9A45C]/25 p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#C9A45C]"
        >
          <path
            d="M18 4C18 4 24 11 24 17C24 20.3137 21.3137 23 18 23C14.6863 23 12 20.3137 12 17C12 11 18 4 18 4Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M18 23V31M18 23C12.5 23 7 19 6 13C10.5 13 14.5 15.5 16.5 19.5M18 23C23.5 23 29 19 30 13C25.5 13 21.5 15.5 19.5 19.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display text-base tracking-wide text-[#E2C585]">
          {title ?? 'Electronic City Thai Spa'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
