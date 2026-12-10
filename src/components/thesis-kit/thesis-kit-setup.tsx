import { ThesisCodeBlock } from "@/components/thesis/thesis-code-block";
import { ThesisSection } from "@/components/thesis/thesis-section";
import { ThesisKitStepText } from "@/components/thesis-kit/thesis-kit-step-text";
import {
  THESIS_KIT_SECTIONS,
  THESIS_KIT_SETUP_NOTE,
  THESIS_KIT_SETUP_PROMPT,
} from "@/config/thesis-kit";

export function ThesisKitSetup() {
  const section = THESIS_KIT_SECTIONS.setup;

  return (
    <ThesisSection
      description={section.description}
      id={section.id}
      title={section.title}
    >
      <ThesisCodeBlock {...THESIS_KIT_SETUP_PROMPT} />
      <ThesisKitStepText text={THESIS_KIT_SETUP_NOTE} />
    </ThesisSection>
  );
}
