type EmptyBooksIllustrationProps = {
  className?: string
}

export default function EmptyBooksIllustration({
  className,
}: EmptyBooksIllustrationProps) {
  return (
    <svg
      viewBox="0 0 420 320"
      className={className}
      role="img"
      aria-label="An empty bookshelf waiting for books"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="empty-sky" x1="210" y1="20" x2="210" y2="280" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F1FF" />
          <stop offset="1" stopColor="#EDE7FA" />
        </linearGradient>
        <linearGradient id="empty-book-cover" x1="150" y1="150" x2="270" y2="250" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7C5CDB" />
          <stop offset="1" stopColor="#5B3FC4" />
        </linearGradient>
        <linearGradient id="empty-book-spine" x1="150" y1="150" x2="175" y2="250" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6A4BCF" />
          <stop offset="1" stopColor="#4C31A8" />
        </linearGradient>
        <linearGradient id="empty-page" x1="175" y1="160" x2="265" y2="235" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFCF5" />
          <stop offset="1" stopColor="#F1EBDD" />
        </linearGradient>
        <linearGradient id="empty-shelf" x1="60" y1="252" x2="360" y2="270" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D9CEF5" />
          <stop offset="1" stopColor="#C4B5EA" />
        </linearGradient>
      </defs>

      {/* background blob */}
      <ellipse cx="210" cy="170" rx="170" ry="120" fill="url(#empty-sky)" />
      <circle cx="92" cy="96" r="28" fill="#E9E1FA" />
      <circle cx="332" cy="110" r="20" fill="#E9E1FA" />
      <circle cx="340" cy="228" r="14" fill="#E4DAF8" />

      {/* sparkles */}
      <g className="empty-sparkle" fill="#8B6FE0">
        <path d="M88 148l4.5 9 9 4.5-9 4.5-4.5 9-4.5-9-9-4.5 9-4.5 4.5-9Z" />
      </g>
      <g className="empty-sparkle empty-sparkle-delay-1" fill="#F0B429">
        <path d="M322 72l3.5 7 7 3.5-7 3.5-3.5 7-3.5-7-7-3.5 7-3.5 3.5-7Z" />
      </g>
      <g className="empty-sparkle empty-sparkle-delay-2" fill="#8B6FE0">
        <path d="M344 170l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" />
      </g>
      <g className="empty-sparkle empty-sparkle-delay-3" fill="#D4A017">
        <path d="M70 210l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5 2.5-5Z" />
      </g>

      {/* floating book group */}
      <g className="empty-book-float">
        {/* back cover / pages block */}
        <path
          d="M154 150h102c8.837 0 16 7.163 16 16v70c0 4.418-3.582 8-8 8H154V150Z"
          fill="url(#empty-book-cover)"
        />
        {/* spine */}
        <path
          d="M154 150h18v94h-18c-5.523 0-10-4.477-10-10v-74c0-5.523 4.477-10 10-10Z"
          fill="url(#empty-book-spine)"
        />
        {/* page edge */}
        <path
          d="M172 156h88c3.314 0 6 2.686 6 6v68c0 3.314-2.686 6-6 6h-88V156Z"
          fill="url(#empty-page)"
        />
        {/* page lines */}
        <g stroke="#D8D0C0" strokeWidth="2" strokeLinecap="round">
          <path d="M190 178h58" />
          <path d="M190 190h52" />
          <path d="M190 202h56" />
          <path d="M190 214h34" />
        </g>
        {/* flipping page */}
        <g className="empty-page-flip">
          <path
            d="M200 156h56c3.314 0 6 2.686 6 6v62c0 3.314-2.686 6-6 6h-56c10-10 16-22 16-37s-6-27-16-37Z"
            fill="#FBF8F1"
            stroke="#E8E0D0"
            strokeWidth="1.5"
          />
          <path d="M220 178h28" stroke="#DDD4C2" strokeWidth="2" strokeLinecap="round" />
          <path d="M222 190h22" stroke="#DDD4C2" strokeWidth="2" strokeLinecap="round" />
        </g>
        {/* bookmark */}
        <path d="M238 150v28l-8-6-8 6v-28h16Z" fill="#F0B429" />
        {/* cover decoration */}
        <circle cx="212" cy="126" r="18" fill="#F3EEFF" stroke="#D7CCF2" strokeWidth="2" />
        <path
          d="M212 118v16M204 126h16"
          stroke="#7C5CDB"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* little stars around book */}
        <path d="M286 146l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="#E6C96A" />
        <path d="M132 132l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5 1.5-3Z" fill="#C9B8F0" />
      </g>

      {/* shelf */}
      <g>
        <path
          d="M86 252h248l-10 18H96l-10-18Z"
          fill="url(#empty-shelf)"
        />
        <rect x="78" y="248" width="264" height="8" rx="4" fill="#DCD2F5" />
        <rect x="96" y="270" width="228" height="4" rx="2" fill="#CABBEC" />
      </g>

      {/* shadow */}
      <ellipse className="empty-book-shadow" cx="210" cy="292" rx="78" ry="8" fill="#5B3FC4" />
    </svg>
  )
}
