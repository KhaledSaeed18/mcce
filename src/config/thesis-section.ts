import type { FeatureCardItem } from "@/config/features";
import { THESIS_NAV_ENTRIES, THESIS_NAV_GROUP } from "@/config/navigation";
import type { ThesisSectionPath } from "@/config/thesis";

export const HOME_THESIS_HEADING = "Starting the thesis?";

export const HOME_THESIS_LEDE =
  "One project over the last two terms. The guide covers the rules and the chapters, the kit is a set of agent skills that works through the stages with you, and the resources cover the tools for each stage.";

const HOME_THESIS_CARD_COPY: Record<
  ThesisSectionPath,
  Pick<FeatureCardItem, "description" | "label" | "title">
> = {
  "/thesis": {
    description:
      "Who can register, what each part delivers, the template's chapters, and how to find a topic.",
    label: "Read the guide",
    title: "The thesis guide",
  },
  "/thesis/resources": {
    description:
      "From framing the topic to the final presentation, with a first pick and alternates for every step.",
    label: "See the resources",
    title: "Tools for each stage",
  },
  "/thesis/kit": {
    description:
      "agentic-thesis-kit: Claude Code skills for topics, sources, chapters, experiments, and the report in LIU's Word template.",
    label: "See the kit",
    title: "The thesis kit",
  },
};

export const HOME_THESIS_CARDS: FeatureCardItem[] = THESIS_NAV_ENTRIES.map(
  (entry) => ({
    ...HOME_THESIS_CARD_COPY[entry.to],
    color: THESIS_NAV_GROUP.color,
    icon: entry.icon,
    to: entry.to,
  })
);
