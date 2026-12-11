interface RitualArtworkProps {
  variant: 'swedish' | 'fullbody' | 'headshoulder';
}

export function RitualArtwork({ variant }: RitualArtworkProps) {
  return (
    <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#1B1712] via-[#120F0B] to-[#0B0A08] border-b border-[#C9A45C]/15 flex items-center justify-center">
      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[#C9A45C]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(201,164,92,0.14),transparent_65%)]"
      />

      {variant === 'swedish' && (
        <svg
          viewBox="0 0 220 120"
          className="relative h-28 w-52 text-[#C9A45C]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M28 74C58 46 84 86 112 58C140 30 166 70 194 42"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M28 86C58 58 84 98 112 70C140 42 166 82 194 54"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="112" cy="58" r="24" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
          <circle cx="112" cy="58" r="4" fill="currentColor" fillOpacity="0.7" />
        </svg>
      )}

      {variant === 'fullbody' && (
        <svg
          viewBox="0 0 220 120"
          className="relative h-28 w-52 text-[#C9A45C]"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="110" cy="60" rx="54" ry="32" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <ellipse cx="110" cy="60" rx="34" ry="20" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M110 22C110 22 124 38 124 52C124 59.732 117.732 66 110 66C102.268 66 96 59.732 96 52C96 38 110 22 110 22Z"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M110 66V96M94 84H126"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      )}

      {variant === 'headshoulder' && (
        <svg
          viewBox="0 0 220 120"
          className="relative h-28 w-52 text-[#C9A45C]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="110" cy="40" r="14" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M70 86C74 68 90 60 110 60C130 60 146 68 150 86"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="110" cy="40" r="26" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 4" />
          <path
            d="M84 52C76 46 72 38 74 28M136 52C144 46 148 38 146 28"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
