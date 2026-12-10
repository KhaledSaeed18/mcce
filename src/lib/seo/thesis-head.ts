import { SITE_NAME, SITE_URL } from "@/config/site";
import {
  THESIS_GUIDE_PATH,
  THESIS_KIT_PATH,
  THESIS_RESOURCES_PATH,
} from "@/config/thesis";
import { THESIS_KIT_HEAD, THESIS_KIT_OG_IMAGE_PATH } from "@/config/thesis-kit";
import { buildPageMeta } from "@/lib/seo/meta";
import { formatPageTitle } from "@/lib/seo/page-title";

export const THESIS_GUIDE_URL = `${SITE_URL}${THESIS_GUIDE_PATH}`;
export const THESIS_RESOURCES_URL = `${SITE_URL}${THESIS_RESOURCES_PATH}`;
export const THESIS_KIT_URL = `${SITE_URL}${THESIS_KIT_PATH}`;

export function buildThesisGuideHead() {
  return {
    links: [{ href: THESIS_GUIDE_URL, rel: "canonical" }],
    meta: buildPageMeta({
      description:
        "The MCCE master thesis at LIU: CENG695A and CENG695B eligibility, deliverables and grading, template chapters, topic selection, and the literature review.",
      title: formatPageTitle("Master Thesis Guide", SITE_NAME),
      url: THESIS_GUIDE_URL,
    }),
  };
}

/** Filtered states share the bare canonical, so search engines index one URL. */
export function buildThesisResourcesHead() {
  return {
    links: [{ href: THESIS_RESOURCES_URL, rel: "canonical" }],
    meta: buildPageMeta({
      description:
        "Tools for CENG695A and CENG695B in thesis order: framing, search, screening, citing, writing, experiments, and the final presentation.",
      title: formatPageTitle("Thesis resources", SITE_NAME),
      url: THESIS_RESOURCES_URL,
    }),
  };
}

export function buildThesisKitHead() {
  return {
    links: [{ href: THESIS_KIT_URL, rel: "canonical" }],
    meta: buildPageMeta({
      description: THESIS_KIT_HEAD.description,
      image: {
        alt: THESIS_KIT_HEAD.imageAlt,
        url: `${SITE_URL}${THESIS_KIT_OG_IMAGE_PATH}`,
      },
      title: formatPageTitle(THESIS_KIT_HEAD.title, SITE_NAME),
      url: THESIS_KIT_URL,
    }),
  };
}
