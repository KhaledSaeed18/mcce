export function MachinePipes() {
  return (
    <g fill="none">
      <use href="#feed-line" strokeWidth="38" />
      <use href="#feed-line" stroke="#86c6c1" strokeWidth="29" />
      <use href="#feed-line" stroke="#cef5e6" strokeWidth="20" />
      <use
        className="press-feed"
        href="#feed-line"
        stroke="#14756a"
        strokeDasharray="7 35"
        strokeWidth="12"
      />
      <use
        href="#feed-line"
        opacity=".86"
        stroke="white"
        strokeWidth="4"
        transform="translate(-5 -6)"
      />
      <g className="press-exit">
        <use href="#exit-line" strokeWidth="46" />
        <use href="#exit-line" stroke="#86c6c1" strokeWidth="37" />
        <use href="#exit-line" stroke="#cef5e6" strokeWidth="26" />
        <use
          className="press-out"
          href="#exit-line"
          stroke="#14756a"
          strokeDasharray="9 34"
          strokeWidth="15"
        />
        <path d="M586 165H798" stroke="white" />
      </g>
      <g fill="url(#press-metal)" strokeWidth="4">
        <rect height="16" rx="4" width="48" x="261" y="129" />
        <rect height="16" rx="4" width="48" x="261" y="182" />
        <rect
          className="press-exit"
          height="56"
          rx="4"
          width="20"
          x="601"
          y="149"
        />
        <rect
          className="press-exit"
          height="56"
          rx="4"
          width="20"
          x="660"
          y="149"
        />
      </g>
    </g>
  );
}
