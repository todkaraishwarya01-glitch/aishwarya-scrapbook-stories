export function DoodleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]" aria-hidden="true">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="scrapbook-doodles"
            x="0"
            y="0"
            width="320"
            height="320"
            patternUnits="userSpaceOnUse"
          >
            {/* Star */}
            <path
              d="M50 10 L53 20 L63 20 L55 26 L58 36 L50 30 L42 36 L45 26 L37 20 L47 20 Z"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.8"
            />
            {/* Dashed circle */}
            <circle
              cx="160"
              cy="80"
              r="18"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.7"
              strokeDasharray="4,4"
            />
            {/* Squiggly line */}
            <path
              d="M210 25 Q230 10 250 25 T290 25"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.7"
            />
            {/* Triangle */}
            <path
              d="M30 160 L55 125 L80 160 Z"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.7"
            />
            {/* Arrow */}
            <path
              d="M120 210 L190 210 M180 200 L190 210 L180 220"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.7"
            />
            {/* Heart */}
            <path
              d="M260 190 C260 178 272 168 284 178 C296 168 308 178 308 190 C308 208 284 224 284 224 C284 224 260 208 260 190 Z"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.7"
            />
            {/* Cross */}
            <path
              d="M85 265 L105 285 M105 265 L85 285"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.7"
            />
            {/* Spiral */}
            <path
              d="M210 275 Q210 255 230 255 Q250 255 250 275 Q250 295 230 295 Q215 295 215 280"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.7"
            />
            {/* Small diamond */}
            <path
              d="M150 280 L160 270 L170 280 L160 290 Z"
              fill="none"
              stroke="oklch(0.595 0.168 35)"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#scrapbook-doodles)" />
      </svg>
    </div>
  );
}
