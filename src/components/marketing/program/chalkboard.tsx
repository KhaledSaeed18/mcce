export function Chalkboard() {
  return (
    <g>
      <defs>
        <linearGradient id="bench" x2="0" y2="1">
          <stop stopColor="#ffdb95" />
          <stop offset=".45" stopColor="#eb9a56" />
          <stop offset=".47" stopColor="#ae5838" />
          <stop offset="1" stopColor="#633934" />
        </linearGradient>
        <radialGradient id="board-light">
          <stop stopColor="#ffefac" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff4cd" stopOpacity="0" />
        </radialGradient>
        <pattern
          height="13"
          id="scope-grid"
          patternUnits="userSpaceOnUse"
          width="13"
        >
          <path
            d="M0 13V0H13"
            opacity=".42"
            stroke="#77f7db"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <g opacity=".35" stroke="#d5fff2" strokeWidth="2.5">
        <path d="M15 143V76M8 114H111M23 114q10-56 20 0t20 0t20 0t20 0" />
        <path d="M245 177L284 142L248 115L245 177L301 203L284 142" />
        <g fill="#8fcfc7">
          <circle cx="245" cy="177" r="6" />
          <circle cx="284" cy="142" r="6" />
          <circle cx="248" cy="115" r="6" />
          <circle cx="301" cy="203" r="6" />
        </g>
        <path d="M467 181h38v-35h34v35h27M510 106V73h34V38h36M520 116V86h37V54h34" />
        <circle cx="580" cy="38" r="5" />
        <circle cx="591" cy="54" r="5" />
        <path d="M741 24l26 12-26 12M776 50h24M993 92l24-11M997 107l22 3M982 78l14-19" />
        <g
          fill="#d5fff2"
          fontFamily="serif"
          fontSize="22"
          fontStyle="italic"
          stroke="none"
        >
          <text transform="rotate(-7 286 57)" x="286" y="57">
            fₛ ≥ 2fₘₐₓ
          </text>
          <text transform="rotate(-9 757 111)" x="757" y="111">
            1011
          </text>
        </g>
      </g>
      <g opacity=".8" stroke="#fff7da" strokeWidth="3">
        <path d="M213 94q10-1 10-13q0 12 11 13q-11 1-11 14q0-13-10-14M451 49v18m-9-9h18M730 131v20m-10-10h20M31 213v12m-6-6h12M996 26v20m-10-10h20" />
      </g>
      <path d="M-5 348H1045V390H-5Z" fill="url(#bench)" />
      <path d="M0 365H1040" />
    </g>
  );
}
