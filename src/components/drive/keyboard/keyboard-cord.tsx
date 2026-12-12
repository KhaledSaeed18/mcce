const WINDINGS = Array.from({ length: 11 }, (_, i) => 66 + i * 14);
const CORD = "M19 83V61Q19 27 50 27H65M217 27H312";

export function KeyboardCord() {
  return (
    <svg
      aria-hidden="true"
      className="keyboard-cord pointer-events-none absolute right-full bottom-0 hidden h-[85px] w-[300px] translate-y-[35px] overflow-visible max-[520px]:block max-[520px]:h-[65px] max-[520px]:w-[min(48vw,210px)] max-[520px]:translate-y-[25px] lg:block"
      fill="none"
      preserveAspectRatio="none"
      stroke="#171513"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 312 85"
    >
      <path d={CORD} strokeWidth="13" />
      <path d={CORD} stroke="#ff9f1c" strokeWidth="8" />
      <path
        d="M17 76V61Q17 24 50 24H66M217 24H297"
        stroke="#ffdc79"
        strokeWidth="2"
      />
      {WINDINGS.map((x) => (
        <g key={x} transform={`translate(${x} 27)`}>
          <path d="M0 0C-4 -30 20 -30 14 0S-4 30 0 0" strokeWidth="12" />
          <path
            d="M0 0C-4 -30 20 -30 14 0S-4 30 0 0"
            stroke="#ff9f1c"
            strokeWidth="7"
          />
          <path d="M2 -12Q5 -24 12 -20" stroke="#fff3b0" strokeWidth="3" />
        </g>
      ))}
      <g fill="#423d38" strokeWidth="3">
        <path d="M10 66H28V78H34V90H4V78H10Z" />
        <path d="M275 18H293V12H312V42H293V36H275Z" />
      </g>
      <path
        d="M11 70H27M11 75H27M280 20V34M286 20V34"
        stroke="#a39984"
        strokeWidth="2"
      />
    </svg>
  );
}
