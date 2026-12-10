import { SectionDividerDots } from "@/components/marketing/section-divider-dots";
import { ThesisJump } from "@/components/thesis/thesis-jump";
import { ThesisNamedSection } from "@/components/thesis/thesis-named-section";
import { ThesisKitChecks } from "@/components/thesis-kit/thesis-kit-checks";
import { ThesisKitDemo } from "@/components/thesis-kit/thesis-kit-demo";
import { ThesisKitFaq } from "@/components/thesis-kit/thesis-kit-faq";
import { ThesisKitFooterNote } from "@/components/thesis-kit/thesis-kit-footer-note";
import { ThesisKitHero } from "@/components/thesis-kit/thesis-kit-hero";
import { ThesisKitInstall } from "@/components/thesis-kit/thesis-kit-install";
import { ThesisKitIntegrity } from "@/components/thesis-kit/thesis-kit-integrity";
import { ThesisKitJsonLd } from "@/components/thesis-kit/thesis-kit-json-ld";
import { ThesisKitPacks } from "@/components/thesis-kit/thesis-kit-packs";
import { ThesisKitSetup } from "@/components/thesis-kit/thesis-kit-setup";
import { ThesisKitSkillList } from "@/components/thesis-kit/thesis-kit-skill-list";
import { ThesisKitStageMap } from "@/components/thesis-kit/thesis-kit-stage-map";
import { ThesisKitStartPoints } from "@/components/thesis-kit/thesis-kit-start-points";
import { THESIS_KIT_PATH } from "@/config/thesis";
import {
  THESIS_KIT_LIMITS,
  THESIS_KIT_ORDER,
  THESIS_KIT_PRIVACY,
  THESIS_KIT_SECTIONS,
} from "@/config/thesis-kit";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitPageProps {
  kit: ThesisKitData;
}

const { limits, privacy } = THESIS_KIT_SECTIONS;

export function ThesisKitPage({ kit }: ThesisKitPageProps) {
  return (
    <div className="flex flex-col gap-10">
      <ThesisKitHero kit={kit} />
      <ThesisJump sections={THESIS_KIT_ORDER} to={THESIS_KIT_PATH} />
      <ThesisKitStartPoints kit={kit} />
      <ThesisKitStageMap kit={kit} />
      <ThesisKitSetup />
      <ThesisKitInstall kit={kit} />
      <SectionDividerDots />
      <ThesisKitSkillList kit={kit} />
      <ThesisKitChecks />
      <ThesisKitIntegrity />
      <ThesisNamedSection
        description={privacy.description}
        id={privacy.id}
        items={THESIS_KIT_PRIVACY}
        title={privacy.title}
      />
      <ThesisNamedSection
        description={limits.description}
        id={limits.id}
        items={THESIS_KIT_LIMITS}
        title={limits.title}
      />
      <SectionDividerDots />
      <ThesisKitDemo />
      <ThesisKitPacks />
      <ThesisKitFaq />
      <ThesisKitFooterNote />
      <ThesisKitJsonLd kit={kit} />
    </div>
  );
}
