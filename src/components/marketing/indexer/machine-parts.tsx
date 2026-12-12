export function MachineParts() {
  return (
    <defs>
      <linearGradient id="press-paint" x2="0" y2="1">
        <stop stopColor="#ffda72" />
        <stop offset=".2" stopColor="#ffac21" />
        <stop offset="1" stopColor="#f4790e" />
      </linearGradient>
      <linearGradient id="press-metal" x2="0" y2="1">
        <stop stopColor="#fffbec" />
        <stop offset=".45" stopColor="#e1d8c1" />
        <stop offset=".5" stopColor="#b6aa92" />
        <stop offset="1" stopColor="#8c806e" />
      </linearGradient>
      <pattern
        height="22"
        id="press-hatch"
        patternTransform="rotate(30)"
        patternUnits="userSpaceOnUse"
        width="22"
      >
        <rect fill="#ffdc58" height="22" stroke="none" width="22" />
        <rect fill="#242027" height="22" stroke="none" width="10" />
      </pattern>
      <g id="press-bolt" strokeWidth="2.5">
        <circle fill="#fff7e8" r="6" />
        <path d="M-3 2L3 -2" />
      </g>
      <g id="press-gear">
        <circle
          fill="none"
          r="35"
          strokeDasharray="12 10"
          strokeLinecap="butt"
          strokeWidth="19"
        />
        <circle fill="currentColor" r="34" />
        <circle
          r="33"
          stroke="currentColor"
          strokeDasharray="10 10.74"
          strokeLinecap="butt"
          strokeWidth="13"
        />
        <circle fill="none" opacity=".35" r="25" strokeWidth="3" />
        <path d="M0 -18V18M-18 0H18" strokeWidth="8" />
        <circle fill="url(#press-metal)" r="10" />
        <path d="M-3 2L3 -2" strokeWidth="3" />
      </g>
      <path
        d="M201 226H263Q285 226 285 204V120Q285 98 308 98H392"
        id="feed-line"
      />
      <path d="M574 177H798" id="exit-line" />
    </defs>
  );
}
