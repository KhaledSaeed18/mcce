export function SatelliteDish() {
  return (
    <g>
      <path d="M-31-52L-61-4H12L-14-53Z" fill="#9796b2" />
      <rect fill="#f5e7d3" height="12" rx="4" width="97" x="-73" y="-13" />
      <g className="dish-bowl">
        <path d="M-85-83Q-81 12 34-25Z" fill="#dbd7eb" />
        <path
          d="M-74-76Q-37-23 23-26M-48-61Q-32-26-12-22"
          stroke="#90879d"
          strokeWidth="4"
        />
        <ellipse
          cx="-26"
          cy="-55"
          fill="#fff3dd"
          rx="69"
          ry="21"
          transform="rotate(26 -26 -55)"
        />
        <path d="M-69-74L4-91L13-40M-26-55L4-91" strokeWidth="4" />
        <rect
          fill="#ff796b"
          height="21"
          rx="5"
          transform="rotate(31 5 -89)"
          width="25"
          x="-7"
          y="-100"
        />
        <circle cx="-24" cy="-33" fill="#ff796b" r="10" />
      </g>
      <g className="radio-wave" stroke="#ffde78" strokeWidth="6">
        <path d="M46-54q15-9 11-25M60-41q27-14 16-46M76-29q32-21 19-66" />
      </g>
    </g>
  );
}
