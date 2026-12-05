type AddBookIllustrationProps = {
  className?: string
}

export default function AddBookIllustration({
  className,
}: AddBookIllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label="Add a Book, Share Knowledge"
    >
      <defs>
        <linearGradient id="add-book-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4EEFF" />
          <stop offset="45%" stopColor="#CDBAF6" />
          <stop offset="100%" stopColor="#9B7FE6" />
        </linearGradient>
        <radialGradient id="add-book-glow" cx="0.5" cy="0.32" r="0.7">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="add-book-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9A85F2" />
          <stop offset="100%" stopColor="#7A5FE0" />
        </linearGradient>
        <linearGradient id="add-book-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBF3DC" />
          <stop offset="100%" stopColor="#EFE2BE" />
        </linearGradient>
        <linearGradient id="add-book-violet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E4BD4" />
          <stop offset="100%" stopColor="#5A39B8" />
        </linearGradient>
      </defs>

      <rect width="400" height="400" fill="url(#add-book-bg)" />
      <rect width="400" height="400" fill="url(#add-book-glow)" />

      {/* shelf unit */}
      <g fill="#FFFFFF">
        <rect x="258" y="24" width="3" height="206" rx="1.5" opacity="0.4" />
        <rect x="390" y="24" width="3" height="206" rx="1.5" opacity="0.4" />
        <rect x="258" y="70" width="135" height="3" rx="1.5" opacity="0.45" />
        <rect x="258" y="140" width="135" height="3" rx="1.5" opacity="0.45" />
        <rect x="258" y="210" width="135" height="3" rx="1.5" opacity="0.45" />

        <g opacity="0.5">
          <rect x="268" y="30" width="13" height="38" rx="3" />
          <rect x="285" y="36" width="9" height="32" rx="2" />
          <rect x="298" y="30" width="15" height="38" rx="3" />
          <rect x="317" y="40" width="11" height="28" rx="2" />
          <rect x="332" y="32" width="14" height="36" rx="3" />
          <rect x="350" y="38" width="10" height="30" rx="2" />
          <rect x="364" y="30" width="16" height="38" rx="3" />

          <rect x="268" y="80" width="10" height="58" rx="2" />
          <rect x="282" y="88" width="15" height="50" rx="3" />
          <rect x="301" y="80" width="12" height="58" rx="2" />
          <rect x="317" y="92" width="16" height="46" rx="3" />
          <rect x="337" y="82" width="10" height="56" rx="2" />
          <rect x="351" y="88" width="14" height="50" rx="3" />
          <rect x="369" y="80" width="12" height="58" rx="2" />

          <rect x="268" y="150" width="14" height="58" rx="3" />
          <rect x="286" y="158" width="10" height="50" rx="2" />
          <rect x="300" y="150" width="12" height="58" rx="2" />
          <rect x="316" y="160" width="15" height="48" rx="3" />
          <rect x="335" y="152" width="11" height="56" rx="2" />
          <rect x="350" y="158" width="14" height="50" rx="3" />
          <rect x="368" y="150" width="13" height="58" rx="3" />
        </g>
      </g>

      {/* sparkles */}
      <g
        stroke="#6B4EE6"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      >
        <path d="M52 46 L52 26" />
        <path d="M37 40 L25 28" />
        <path d="M41 57 L27 63" />
      </g>

      {/* headline */}
      <g fill="#5B3FD6">
        <text
          x="80"
          y="118"
          fontFamily="'Segoe Script', 'Brush Script MT', cursive"
          fontSize="33"
          fontStyle="italic"
          fontWeight="700"
        >
          Add a Book,
        </text>
        <text
          x="50"
          y="170"
          fontFamily="'Segoe Script', 'Brush Script MT', cursive"
          fontSize="33"
          fontStyle="italic"
          fontWeight="700"
          textLength="300"
          lengthAdjust="spacingAndGlyphs"
        >
          Share Knowledge
        </text>
        <path
          d="M58 186 C104 196 176 196 240 188"
          fill="none"
          stroke="#5B3FD6"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* plants */}
      <g fill="#7C5CD6" opacity="0.85">
        <path d="M48 356 C44 330 38 312 26 296" stroke="#6D4CC9" strokeWidth="3" fill="none" />
        <ellipse cx="24" cy="292" rx="16" ry="7" transform="rotate(-32 24 292)" />
        <ellipse cx="38" cy="308" rx="15" ry="6.5" transform="rotate(-55 38 308)" />
        <ellipse cx="34" cy="332" rx="14" ry="6" transform="rotate(-70 34 332)" />

        <path d="M344 350 C350 322 356 302 368 284" stroke="#6D4CC9" strokeWidth="3" fill="none" />
        <ellipse cx="371" cy="280" rx="15" ry="6.5" transform="rotate(35 371 280)" />
        <ellipse cx="356" cy="302" rx="14" ry="6" transform="rotate(52 356 302)" />
        <ellipse cx="360" cy="326" rx="13" ry="5.5" transform="rotate(66 360 326)" />
      </g>

      {/* book stack */}
      <g>
        <ellipse cx="172" cy="356" rx="105" ry="12" fill="#5A39B8" opacity="0.18" />

        <rect x="70" y="318" width="180" height="40" rx="8" fill="url(#add-book-violet)" />
        <rect x="246" y="322" width="14" height="32" rx="3" fill="#F4EDFF" />

        <rect x="82" y="282" width="172" height="34" rx="8" fill="url(#add-book-cream)" />
        <rect x="82" y="282" width="12" height="34" rx="5" fill="#7A5FE0" />

        <rect x="94" y="250" width="150" height="30" rx="8" fill="url(#add-book-blue)" />
        <path d="M150 256 l0 16 l7 -5 l7 5 l0 -16 Z" fill="#FFD60A" opacity="0.9" />
      </g>

      {/* mug */}
      <g>
        <rect x="272" y="306" width="48" height="48" rx="9" fill="#FFFFFF" />
        <path
          d="M320 316 q18 10 0 26"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <rect x="272" y="336" width="48" height="18" rx="6" fill="#8E6FF0" />
        <path
          d="M296 318 c4 -6 10 -4 10 2 c0 5 -6 8 -10 12 c-4 -4 -10 -7 -10 -12 c0 -6 6 -8 10 -2 Z"
          fill="#6E4BD4"
        />
        <path
          d="M284 296 q4 -8 0 -14"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M300 294 q4 -8 0 -14"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      </g>
    </svg>
  )
}
