/**
 * Кыргыздын улуттук «кочкор мүйүз» жана геометриялык оймо-чиймелерине
 * негизделген назик, минималисттик алтын түстөгү вектордук бөлгүчтөр.
 */

interface OrnamentProps {
  className?: string;
}

export function KyrgyzDivider({ className = '' }: OrnamentProps) {
  return (
    <div
      className={`flex items-center justify-center gap-4 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="ornament-hairline flex-1 max-w-[180px]" />
      <svg
        width="44"
        height="16"
        viewBox="0 0 44 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C9A24A] opacity-80 shrink-0"
      >
        <path
          d="M22 1L27.5 8L22 15L16.5 8L22 1Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M15 8H7C4.5 8 3 6.2 4.2 4.5C5.1 3.2 7 3.8 6.5 5.4"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M29 8H37C39.5 8 41 6.2 39.8 4.5C38.9 3.2 37 3.8 37.5 5.4"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <circle cx="22" cy="8" r="1.5" fill="currentColor" />
      </svg>
      <span className="ornament-hairline flex-1 max-w-[180px]" />
    </div>
  );
}

export function KyrgyzCornerMark({
  className = '',
  flip = false,
}: OrnamentProps & { flip?: boolean }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-[#C9A24A]/45 pointer-events-none select-none ${
        flip ? 'scale-x-[-1] scale-y-[-1]' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <path d="M1 27V4C1 2.34315 2.34315 1 4 1H27" stroke="currentColor" strokeWidth="1" />
      <path
        d="M6 19V8C6 6.89543 6.89543 6 8 6H19"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.65"
      />
      <rect x="4" y="4" width="3" height="3" transform="rotate(45 4 4)" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

export function KyrgyzOrnamentBand({ className = '' }: OrnamentProps) {
  return (
    <div
      className={`w-full overflow-hidden flex items-center justify-center opacity-25 ${className}`}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="18"
        viewBox="0 0 1200 18"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C9A24A]"
      >
        <defs>
          <pattern
            id="kyrgyz-oimo-border"
            x="0"
            y="0"
            width="48"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 9L12 2L24 9L12 16L0 9Z"
              stroke="currentColor"
              strokeWidth="0.75"
              fill="none"
            />
            <path
              d="M24 9L36 2L48 9L36 16L24 9Z"
              stroke="currentColor"
              strokeWidth="0.75"
              fill="none"
            />
            <circle cx="12" cy="9" r="1.3" fill="currentColor" />
            <circle cx="36" cy="9" r="1.3" fill="currentColor" />
            <line x1="0" y1="0.5" x2="48" y2="0.5" stroke="currentColor" strokeWidth="0.4" />
            <line x1="0" y1="17.5" x2="48" y2="17.5" stroke="currentColor" strokeWidth="0.4" />
          </pattern>
        </defs>
        <rect width="1200" height="18" fill="url(#kyrgyz-oimo-border)" />
      </svg>
    </div>
  );
}
