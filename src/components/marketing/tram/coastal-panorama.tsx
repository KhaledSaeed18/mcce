import type { MotionValue } from "motion/react";
import { m, useTransform } from "motion/react";
import { HILLSIDE, STARS, WAVES } from "@/lib/curriculum/coastal-town";
import { CoastalSymbols } from "./coastal-symbols";

interface CoastalPanoramaProps {
  progress: MotionValue<number>;
}
export function CoastalPanorama({ progress }: CoastalPanoramaProps) {
  const clouds = useTransform(progress, [0, 1], [15, -110]);
  const boat = useTransform(progress, [0, 1], [-24, 140]);
  const shore = useTransform(progress, [0, 1], [14, -46]);
  const birds = useTransform(progress, [0, 1], [0, 225]);

  return (
    <svg
      aria-hidden="true"
      className="tram-panorama absolute inset-0 size-full"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1100 324"
    >
      <CoastalSymbols />
      <rect fill="url(#tram-sky)" height="324" width="1100" />
      <g className="tram-stars" fill="#fff7e8">
        {STARS.map((star) => (
          <circle cx={star.x} cy={star.y} key={star.x} r="1.5" />
        ))}
      </g>
      <g className="tram-sun">
        <circle cx="487" cy="131" fill="var(--sun)" opacity=".18" r="72" />
        <circle cx="487" cy="131" fill="var(--sun)" r="57" />
      </g>
      <m.g className="tram-clouds" style={{ x: clouds }}>
        <use href="#tram-cloud" transform="translate(-40 86) scale(1.3)" />
        <use href="#tram-cloud" transform="translate(225 76) scale(.74)" />
        <use href="#tram-cloud" transform="translate(376 146) scale(.95)" />
        <use href="#tram-cloud" transform="translate(733 65) scale(1.3)" />
        <use href="#tram-cloud" transform="translate(963 106)" />
      </m.g>
      <path
        d="M0 170L40 155L91 180L134 168L244 207L317 219L419 206L495 177L533 181L609 148L660 160L768 114L789 128L853 112L910 119L968 83L996 87L1073 42L1100 58V254H0Z"
        fill="var(--ridge)"
      />
      <path
        d="M471 203L609 148L593 163L523 196L545 178ZM624 185L768 114L737 143L706 151L696 165ZM870 146L968 83L947 107L922 112ZM992 103L1073 42L1048 77Z"
        fill="#fff7e8"
        opacity=".5"
      />
      <path
        d="M0 185Q115 180 285 235L454 235Q532 209 634 200T847 142L912 153L1100 83V250H0Z"
        fill="var(--hill)"
      />
      <path
        d="M0 183Q98 199 223 226L295 237H415L592 217L775 196L859 154L1100 88V246H0Z"
        fill="url(#tram-ink)"
      />
      <path d="M0 241H754V324H0Z" fill="var(--sea)" />
      <path
        d="M392 246h94v3h-94zm18 8h92v3h-92zm-15 8h69v2h-69zm35 8h62v4h-62zm-9 12h48v2h-48zm-19 11h80v2h-80z"
        fill="var(--sun)"
        opacity=".66"
      />
      <path d="M0 241H713" stroke="#fff2ce" strokeWidth="3" />
      <g fill="#fff7e8" opacity=".5">
        {WAVES.map((wave) => (
          <rect key={wave.x} {...wave} height="1.6" rx="1" />
        ))}
      </g>
      <m.g style={{ x: boat }}>
        <use href="#tram-sail" transform="translate(312 287) scale(.85)" />
        <path d="M302 298h40m-34 4h16" stroke="#fffbef" strokeWidth="2" />
      </m.g>
      <use href="#tram-sail" transform="translate(394 257) scale(.38)" />
      <path
        d="M467 247L740 169L1100 114V324H640L575 293L664 279Z"
        fill="var(--trees)"
      />
      {HILLSIDE.map((house) => (
        <use href={house.roof} key={house.id} transform={house.transform} />
      ))}
      <path
        d="M450 243Q632 260 605 279T525 301L646 324H876L785 301L682 270Z"
        fill="var(--trees)"
      />
      <m.g color="var(--trees)" style={{ x: shore }}>
        <use href="#tram-cedar" transform="translate(24 329) scale(1.74)" />
        <use href="#tram-cedar" transform="translate(102 340) scale(1.04)" />
        <use href="#tram-cedar" transform="translate(863 345) scale(1.1)" />
        <use href="#tram-cedar" transform="translate(1031 370) scale(2.13)" />
      </m.g>
      <path
        d="M0 274Q80 255 231 324H0ZM696 324Q822 260 955 289L1100 217V324Z"
        fill="var(--trees)"
      />
      <path
        d="M0 289Q85 267 185 324H0ZM777 324Q869 277 952 303L1100 245V324Z"
        fill="url(#tram-ink)"
      />
      <m.g
        fill="none"
        stroke="#1a2632"
        strokeLinecap="round"
        strokeWidth="3"
        style={{ x: birds }}
      >
        <path d="M267 154q8 -4 14 4q5 -11 15 -11m-49 24q6 -2 10 3q4 -8 9 -8M317 140q6 -3 10 4q5 -8 11 -8" />
      </m.g>
    </svg>
  );
}
