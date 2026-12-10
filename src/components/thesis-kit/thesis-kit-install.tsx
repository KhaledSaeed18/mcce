import { ThesisCodeBlock } from "@/components/thesis/thesis-code-block";
import { ThesisSection } from "@/components/thesis/thesis-section";
import { ThesisKitInstallStep } from "@/components/thesis-kit/thesis-kit-install-step";
import { ThesisKitSkillLinks } from "@/components/thesis-kit/thesis-kit-skill-links";
import { ThesisKitStepText } from "@/components/thesis-kit/thesis-kit-step-text";
import {
  THESIS_KIT_INSTALL_COPY as COPY,
  THESIS_KIT_ENGINE_SKILLS,
  THESIS_KIT_FIRST_SESSION,
  THESIS_KIT_INSTALL_PLUGIN,
  THESIS_KIT_INSTALL_TERMINAL,
  THESIS_KIT_OTHER_AGENTS,
  THESIS_KIT_SECTIONS,
  THESIS_KIT_UPDATE,
} from "@/config/thesis-kit";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitInstallProps {
  kit: ThesisKitData;
}

export function ThesisKitInstall({ kit }: ThesisKitInstallProps) {
  const section = THESIS_KIT_SECTIONS.install;

  return (
    <ThesisSection
      description={section.description}
      id={section.id}
      title={section.title}
    >
      <div className="grid gap-x-6 gap-y-8 lg:grid-cols-2">
        <ThesisKitInstallStep title={COPY.pluginTitle}>
          <ThesisKitStepText text={COPY.pluginIntro} />
          <ThesisCodeBlock {...THESIS_KIT_INSTALL_PLUGIN} shouldWrap={false} />
          <ThesisKitStepText text={COPY.terminalIntro} />
          <ThesisCodeBlock
            {...THESIS_KIT_INSTALL_TERMINAL}
            shouldWrap={false}
          />
        </ThesisKitInstallStep>
        <ThesisKitInstallStep title={COPY.firstSessionTitle}>
          <ThesisKitStepText text={COPY.firstSession} />
          <ThesisCodeBlock {...THESIS_KIT_FIRST_SESSION} shouldWrap={false} />
          <ThesisKitStepText text={COPY.firstSessionAfter} />
        </ThesisKitInstallStep>
        <ThesisKitInstallStep title={COPY.updateTitle}>
          <ThesisCodeBlock {...THESIS_KIT_UPDATE} shouldWrap={false} />
          <ThesisKitStepText text={COPY.update} />
        </ThesisKitInstallStep>
        <ThesisKitInstallStep title={COPY.agentsTitle}>
          <ThesisCodeBlock {...THESIS_KIT_OTHER_AGENTS} shouldWrap={false} />
          <ThesisKitStepText text={COPY.agents} />
          <ThesisKitSkillLinks kit={kit} names={THESIS_KIT_ENGINE_SKILLS} />
        </ThesisKitInstallStep>
      </div>
    </ThesisSection>
  );
}
