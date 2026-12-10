import { m, useTransform } from "motion/react";
import { AboutBrandSpoke } from "@/components/about/about-brand-spoke";
import { BrandSpark } from "@/components/brand/brand-spark";
import { BrandThesisPage } from "@/components/brand/brand-thesis-page";
import {
  ABOUT_BRAND_TRANSFORM,
  ABOUT_GLOBE_RANGE,
  ABOUT_HUB_RANGE,
  ABOUT_MARK_LOOP,
  ABOUT_MARK_SIZE,
  ABOUT_SPOKES,
} from "@/config/about-mark";
import { useLoopingProgress } from "@/hooks/use-looping-progress";

/** The about page's animated mark with the kit's hub and corner swapped in, so
 * the two read as members of the same icon family. */
export function ThesisKitMark() {
  const { progress, opacity } = useLoopingProgress(ABOUT_MARK_LOOP);
  const hub = useTransform(progress, [...ABOUT_HUB_RANGE], [0, 1]);
  const spark = useTransform(progress, [...ABOUT_GLOBE_RANGE], [0, 1]);

  return (
    <m.svg
      aria-hidden="true"
      overflow="visible"
      style={{ opacity }}
      viewBox={`0 0 ${ABOUT_MARK_SIZE} ${ABOUT_MARK_SIZE}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {ABOUT_SPOKES.map((spoke, index) => (
        <AboutBrandSpoke index={index} key={spoke.color} progress={progress} />
      ))}

      <g transform={ABOUT_BRAND_TRANSFORM}>
        <m.g style={{ opacity: hub, scale: hub }}>
          <BrandThesisPage />
        </m.g>
        <m.g style={{ opacity: spark, scale: spark }}>
          <BrandSpark />
        </m.g>
      </g>
    </m.svg>
  );
}
