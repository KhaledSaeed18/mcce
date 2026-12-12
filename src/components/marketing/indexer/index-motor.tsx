export function IndexMotor() {
  return (
    <g>
      <path d="M364 306V318H405V306M537 306V318H578V306" fill="#524c49" />
      <path
        className="press-lamp"
        d="M536 63V42Q536 22 554 22Q572 22 572 42V63"
        fill="#ff5a57"
      />
      <path d="M546 43V38L549 34" stroke="#fff" />
      <rect
        fill="url(#press-metal)"
        height="18"
        rx="4"
        width="56"
        x="526"
        y="53"
      />
      <rect fill="#b74c0d" height="238" rx="29" width="254" x="344" y="65" />
      <rect
        fill="url(#press-paint)"
        height="234"
        rx="26"
        width="250"
        x="334"
        y="65"
      />
      <path
        d="M345 137V94Q345 76 364 76H552"
        fill="none"
        stroke="#ffe5a5"
        strokeWidth="6"
      />
      <use href="#press-bolt" x="353" y="86" />
      <use href="#press-bolt" x="562" y="86" />
      <use href="#press-bolt" x="353" y="279" />
      <use href="#press-bolt" x="562" y="279" />
      <path d="M380 123a78 78 0 0 1 156 0Z" fill="#fff8eb" />
      <path
        d="M394 112A65 65 0 0 1 522 112"
        fill="none"
        stroke="#339e87"
        strokeWidth="12"
      />
      <path
        d="M500 74A65 65 0 0 1 522 112"
        fill="none"
        stroke="#e63946"
        strokeWidth="12"
      />
      <path
        d="M396 111A63 63 0 0 1 520 111"
        fill="none"
        strokeDasharray="2 15"
        strokeLinecap="butt"
        strokeWidth="13"
      />
      <path
        className="press-needle"
        d="M458 119L420 87"
        stroke="#c4392d"
        strokeWidth="6"
      />
      <path d="M445 121A13 13 0 0 1 471 121Z" fill="#44404a" />
      <rect fill="#25212c" height="112" rx="17" width="214" x="351" y="142" />
      <g transform="translate(416 199)">
        <g className="press-wheel">
          <use color="#ffdc58" href="#press-gear" />
        </g>
      </g>
      <g transform="translate(496 192)">
        <g className="press-pinion">
          <use color="#01ffcc" href="#press-gear" transform="rotate(10)" />
        </g>
      </g>
      <path
        d="M370 156H475L391 238H368Z"
        fill="white"
        opacity=".09"
        stroke="none"
      />
      <rect fill="#fff7e8" height="43" rx="7" width="149" x="384" y="263" />
      <text
        className="font-head"
        fill="#19171a"
        fontSize="23"
        stroke="none"
        textAnchor="middle"
        x="458"
        y="292"
      >
        INDEX
      </text>
    </g>
  );
}
