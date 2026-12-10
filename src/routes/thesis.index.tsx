import { createFileRoute } from "@tanstack/react-router";
import { SectionDividerDots } from "@/components/marketing/section-divider-dots";
import { JsonLd } from "@/components/seo/json-ld";
import { ThesisChapters } from "@/components/thesis/thesis-chapters";
import { ThesisFacts } from "@/components/thesis/thesis-facts";
import { ThesisFirstMeeting } from "@/components/thesis/thesis-first-meeting";
import { ThesisGuideFooter } from "@/components/thesis/thesis-guide-footer";
import { ThesisHero } from "@/components/thesis/thesis-hero";
import { ThesisJump } from "@/components/thesis/thesis-jump";
import { ThesisNonTechnical } from "@/components/thesis/thesis-non-technical";
import { ThesisParts } from "@/components/thesis/thesis-parts";
import { ThesisSlr } from "@/components/thesis/thesis-slr";
import { ThesisTemplateRules } from "@/components/thesis/thesis-template-rules";
import { ThesisTopic } from "@/components/thesis/thesis-topic";
import { ThesisKitCallout } from "@/components/thesis-kit/thesis-kit-callout";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { THESIS_GUIDE_ORDER, THESIS_GUIDE_PATH } from "@/config/thesis";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildThesisGuideHead, THESIS_GUIDE_URL } from "@/lib/seo/thesis-head";

export const Route = createFileRoute("/thesis/")({
  component: ThesisGuidePage,
  head: buildThesisGuideHead,
});

function ThesisGuidePage() {
  return (
    <div className="flex flex-col gap-10">
      <ThesisHero />
      <ThesisJump sections={THESIS_GUIDE_ORDER} to={THESIS_GUIDE_PATH} />
      <ThesisFacts />
      <ThesisParts />
      <ThesisChapters />
      <ThesisNonTechnical />
      <SectionDividerDots />
      <ThesisTopic />
      <ThesisSlr />
      <ThesisFirstMeeting />
      <SectionDividerDots />
      <ThesisTemplateRules />
      <ThesisKitCallout />
      <ThesisGuideFooter />

      <JsonLd
        data={buildBreadcrumbSchema([
          { name: SITE_NAME, url: SITE_URL },
          { name: "Thesis", url: THESIS_GUIDE_URL },
        ])}
      />
    </div>
  );
}
