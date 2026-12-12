export function CoastalSymbols() {
  return (
    <defs>
      <linearGradient id="tram-sky" x2="0" y2="1">
        <stop stopColor="var(--top)" />
        <stop offset=".72" stopColor="var(--bottom)" />
      </linearGradient>
      <pattern height="5" id="tram-ink" patternUnits="userSpaceOnUse" width="5">
        <circle cx="2" cy="2" fill="#171622" opacity=".36" r=".85" />
      </pattern>
      <g id="tram-flat">
        <path d="M0 0H32V65H0Z" fill="var(--town)" />
        <path d="M32 0L44 6V65H32Z" fill="var(--shadow)" />
        <path d="M-2 0H32L46 6" fill="none" stroke="#542d42" strokeWidth="3" />
        <path
          d="M6 9h5m8 0h6M6 21h5m8 0h6M6 34h5m8 0h6"
          stroke="var(--window)"
          strokeWidth="6"
        />
        <path d="M0 15H32M0 28H32" stroke="var(--shadow)" strokeWidth="2" />
      </g>
      <g id="tram-villa">
        <use href="#tram-flat" />
        <path
          d="M-4 0L10 -12H34L46 6L32 0Z"
          fill="#df5340"
          stroke="#73364a"
          strokeWidth="1.4"
        />
        <path d="M12 -10H32L21 -2H1Z" fill="#ff9541" />
      </g>
      <g id="tram-cedar">
        <path
          d="M-3 0L0 -108L4 0M0 -23L-34 -44L0 -30L32 -47ZM0 -52L-28 -69L0 -57L23 -74Z"
          fill="#182538"
        />
        <path
          d="M-42 -40L-27 -50L-18 -49L-4 -61L12 -57L19 -53L29 -54L45 -42L21 -43L12 -39L-6 -41L-18 -38ZM-34 -65L-19 -73L-11 -73L-1 -84L10 -77L19 -77L35 -65L11 -67L4 -63L-13 -66ZM-24 -86L-11 -94L-6 -93L0 -106L8 -98L25 -87L5 -89L0 -86Z"
          fill="currentColor"
        />
      </g>
      <path
        d="M0 0Q7 -13 31 -12Q49 -44 86 -25Q100 -18 104 -11Q125 -15 146 0Z"
        fill="#fffbef"
        id="tram-cloud"
      />
      <g id="tram-sail">
        <path d="M0 0H42L34 8H8Z" fill="#263246" />
        <path d="M19 -3V-47L0 -3Z" fill="#fffdf2" />
        <path d="M22 -3V-36L39 -3Z" fill="#ff7756" />
      </g>
    </defs>
  );
}
