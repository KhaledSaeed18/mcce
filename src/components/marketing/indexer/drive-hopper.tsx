import { DriveGlyph } from "@/components/drive/drive-glyph";
import type { IndexSample } from "@/lib/drive/index-samples";

interface DriveHopperProps {
  sample: IndexSample;
}
export function DriveHopper({ sample }: DriveHopperProps) {
  return (
    <g>
      <path
        d="M55 290V118Q55 108 65 108H118L137 127H220Q230 127 230 137V289Z"
        fill="#e88711"
      />
      <g transform="rotate(-12 99 191)">
        <rect fill="#c4a1ff" height="154" rx="6" width="112" x="58" y="79" />
        <path d="M71 92H136M71 105H124" strokeWidth="3" />
      </g>
      <g transform="rotate(10 171 184)">
        <rect fill="#01ffcc" height="154" rx="6" width="105" x="110" y="69" />
        <path d="M129 85H200M129 99H170" strokeWidth="3" />
      </g>
      <g className="press-file">
        <path d="M84 218V38Q84 31 91 31H169L199 62V218Z" fill="#fffdf6" />
        <path d="M169 31V62H199" fill="#c9bfae" />
        <rect
          fill={sample.format.color}
          height="31"
          rx="4"
          strokeWidth="3"
          width="86"
          x="98"
          y="70"
        />
        <text
          className="font-head"
          fill="#19171a"
          fontSize="14"
          stroke="none"
          textAnchor="middle"
          x="141"
          y="91"
        >
          {sample.format.label}
        </text>
        <path d="M103 117H176M103 129H154M103 141H166" strokeWidth="4" />
      </g>
      <g className="press-laser">
        <path d="M68 131H214" opacity=".65" stroke="#01ffcc" strokeWidth="15" />
        <path d="M68 131H214" stroke="#fff" strokeWidth="4" />
      </g>
      <path
        d="M37 154Q35 144 46 144H220Q229 144 231 155L241 265H56Z"
        fill="url(#press-paint)"
      />
      <path d="M46 154H217" stroke="#fff2ab" strokeWidth="6" />
      <circle cx="136" cy="202" fill="#fffdf6" r="42" strokeWidth="4" />
      <g stroke="none" transform="translate(106 175)">
        <svg aria-hidden="true" height="54" width="60">
          <DriveGlyph className="size-full" />
        </svg>
      </g>
      <rect
        fill="url(#press-metal)"
        height="47"
        rx="10"
        width="221"
        x="34"
        y="254"
      />
      <rect
        fill="url(#press-hatch)"
        height="21"
        rx="4"
        strokeWidth="3"
        width="180"
        x="54"
        y="267"
      />
      <path d="M54 302v12h36v-12M191 302v12h36v-12" fill="#524c49" />
      <path
        d="M30 85L16 77M36 68L26 51M48 57L44 43"
        stroke="#ff9f1c"
        strokeWidth="6"
      />
    </g>
  );
}
