import { ShieldCheckIcon } from "lucide-react";
import { ThesisNamedGrid } from "@/components/thesis/thesis-named-grid";
import { ThesisSection } from "@/components/thesis/thesis-section";
import { THESIS_KIT_INTEGRITY, THESIS_KIT_SECTIONS } from "@/config/thesis-kit";

const [LEAD, ...REST] = THESIS_KIT_INTEGRITY;

export function ThesisKitIntegrity() {
  const section = THESIS_KIT_SECTIONS.integrity;

  return (
    <ThesisSection
      description={section.description}
      id={section.id}
      title={section.title}
    >
      <div className="bg-chart-2 flex flex-col gap-2 rounded border-2 border-black p-5 text-black shadow-md sm:flex-row sm:items-start sm:gap-4 sm:p-6">
        <ShieldCheckIcon aria-hidden="true" className="size-8 shrink-0" />
        <div className="flex flex-col gap-1">
          <h3 className="font-head text-lg sm:text-xl">{LEAD.title}</h3>
          <p className="max-w-3xl text-sm sm:text-base">{LEAD.detail}</p>
        </div>
      </div>
      <ThesisNamedGrid items={REST} />
    </ThesisSection>
  );
}
