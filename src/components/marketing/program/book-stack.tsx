import { PROGRAM_STOPS, STACK_WIDTH } from "@/config/program-steps";
import { stackTop } from "@/lib/curriculum/semester";
import { SatelliteDish } from "./satellite-dish";
import { SecurityLaptop } from "./security-laptop";
import { SignalScope } from "./signal-scope";
import { Textbook } from "./textbook";
import { WirelessRouter } from "./wireless-router";

const INSTRUMENTS = [
  SignalScope,
  WirelessRouter,
  SecurityLaptop,
  SatelliteDish,
];
interface BookStackProps {
  active: boolean;
  index: number;
}
export function BookStack({ active, index }: BookStackProps) {
  const Instrument = INSTRUMENTS[index];
  return (
    <g
      className="book-stack"
      data-active={active}
      transform={`translate(${STACK_WIDTH * (index + 0.5)} 0)`}
    >
      <ellipse cy="357" fill="#241721" rx="124" ry="8" stroke="none" />
      {PROGRAM_STOPS.slice(0, index + 1).map((stop, i) => (
        <Textbook isTop={i === index} key={stop.id} level={i} />
      ))}
      <g transform={`translate(0 ${stackTop(index) - 6})`}>
        <ellipse
          className="lab-light"
          cy="-54"
          fill="url(#board-light)"
          rx="125"
          ry="115"
          stroke="none"
        />
        <ellipse fill="#151627" opacity=".65" rx="87" ry="8" stroke="none" />
        <Instrument />
      </g>
    </g>
  );
}
