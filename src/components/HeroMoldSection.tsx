export function HeroMoldSection({ dismissed }: { dismissed: boolean }) {
  return (
    <svg
      className="hero-mold"
      data-dismissed={dismissed}
      viewBox="0 0 380 178"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id="mold-hatching" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M-1 1L1 -1M0 9L9 0M8 10L10 8" strokeWidth=".7" opacity=".48" />
        </pattern>
      </defs>
      <g className="hero-mold__drawing">
        <g className="hero-mold__guides" strokeWidth=".9">
          <path d="M190 8V169M16 92H364" strokeDasharray="12 4 2 4" />
          <path d="M44 112V158M336 112V158M44 152H336M40 156L48 148M332 156L340 148" />
        </g>
        <g fill="url(#mold-hatching)" strokeWidth="1.6">
          <path className="hero-mold__profile" pathLength="1"
            d="M44 34H336V80H257L251 72H218Q213 72 211 66L208 58H172L169 66Q167 72 162 72H129L123 80H44Z" />
          <path className="hero-mold__profile" pathLength="1"
            d="M44 104H123L129 112H162Q167 112 169 118L172 126H208L211 118Q213 112 218 112H251L257 104H336V140H44Z" />
        </g>
      </g>
    </svg>
  );
}
