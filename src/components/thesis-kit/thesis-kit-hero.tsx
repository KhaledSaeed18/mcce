import { ArrowDownIcon, ExternalLinkIcon } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { PageHeroMotion } from "@/components/marketing/page-hero-motion";
import { ThesisKitMark } from "@/components/thesis-kit/thesis-kit-mark";
import { ThesisKitReleaseLine } from "@/components/thesis-kit/thesis-kit-release-line";
import { ThesisKitRequirements } from "@/components/thesis-kit/thesis-kit-requirements";
import { Button } from "@/components/ui/button";
import {
  THESIS_KIT_HERO,
  THESIS_KIT_REPO_URL,
  THESIS_KIT_SECTIONS,
} from "@/config/thesis-kit";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitHeroProps {
  kit: ThesisKitData;
}

export function ThesisKitHero({ kit }: ThesisKitHeroProps) {
  return (
    <PageHero
      badge={THESIS_KIT_HERO.badge}
      decoration={
        <PageHeroMotion width="w-36">
          <ThesisKitMark />
        </PageHeroMotion>
      }
      description={THESIS_KIT_HERO.description}
      highlight={THESIS_KIT_HERO.highlight}
      title={THESIS_KIT_HERO.title}
    >
      <ThesisKitReleaseLine kit={kit} />
      <ThesisKitRequirements />
      <div className="flex flex-wrap gap-3 pt-1">
        <Button
          nativeButton={false}
          render={<a href={`#${THESIS_KIT_SECTIONS.install.id}`} />}
          size="lg"
        >
          {THESIS_KIT_HERO.installLabel}
          <ArrowDownIcon data-icon="inline-end" />
        </Button>
        <Button
          nativeButton={false}
          render={
            <a href={THESIS_KIT_REPO_URL} rel="noopener" target="_blank" />
          }
          size="lg"
          variant="outline"
        >
          {THESIS_KIT_HERO.sourceLabel}
          <ExternalLinkIcon data-icon="inline-end" />
        </Button>
      </div>
    </PageHero>
  );
}
