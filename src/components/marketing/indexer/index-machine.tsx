import type { IndexSample } from "@/lib/drive/index-samples";
import { DriveHopper } from "./drive-hopper";
import { IndexMotor } from "./index-motor";
import { MachineParts } from "./machine-parts";
import { MachinePipes } from "./machine-pipes";

interface IndexMachineProps {
  sample: IndexSample;
}
export function IndexMachine({ sample }: IndexMachineProps) {
  return (
    <svg
      aria-hidden="true"
      className="index-machine"
      fill="none"
      stroke="#19171a"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="5"
      viewBox="0 0 710 350"
    >
      <MachineParts />
      <ellipse cx="148" cy="316" fill="#19171a" rx="122" ry="9" stroke="none" />
      <ellipse
        cx="470"
        cy="320"
        fill="#19171a"
        rx="146"
        ry="10"
        stroke="none"
      />
      <MachinePipes />
      <DriveHopper sample={sample} />
      <IndexMotor />
    </svg>
  );
}
