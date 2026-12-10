import { ThesisNamedSection } from "@/components/thesis/thesis-named-section";
import { ThesisKitStepText } from "@/components/thesis-kit/thesis-kit-step-text";
import {
  THESIS_KIT_CHECKS,
  THESIS_KIT_CHECKS_NOTE,
  THESIS_KIT_SECTIONS,
} from "@/config/thesis-kit";

export function ThesisKitChecks() {
  const section = THESIS_KIT_SECTIONS.checks;

  return (
    <ThesisNamedSection
      description={section.description}
      id={section.id}
      items={THESIS_KIT_CHECKS}
      title={section.title}
    >
      <ThesisKitStepText text={THESIS_KIT_CHECKS_NOTE} />
    </ThesisNamedSection>
  );
}
