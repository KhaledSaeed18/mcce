import { m, useTransform } from "motion/react";
import { AboutBrandSpoke } from "@/components/about/about-brand-spoke";
import { BrandGlobe } from "@/components/brand/brand-globe";
import { BrandWindow } from "@/components/brand/brand-window";
import {
  ABOUT_BRAND_TRANSFORM,
  ABOUT_GLOBE_RANGE,
  ABOUT_HUB_RANGE,
  ABOUT_MARK_LOOP,
  ABOUT_MARK_SIZE,
  ABOUT_SPOKES,
} from "@/config/about-mark";
import { useLoopingProgress } from "@/hooks/use-looping-progress";

export function AboutBrandMark() {
  const { progress, opacity } = useLoopingProgress(ABOUT_MARK_LOOP);
  const hub = useTransform(progress, [...ABOUT_HUB_RANGE], [0, 1]);
  const globe = useTransform(progress, [...ABOUT_GLOBE_RANGE], [0, 1]);

  return (
    <m.svg
      aria-hidden="true"
      overflow="visible"
      style={{ opacity }}
      viewBox={`0 0 ${ABOUT_MARK_SIZE} ${ABOUT_MARK_SIZE}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Arms first, so the hub covers where they meet rather than the other
       * way round. */}
      {ABOUT_SPOKES.map((spoke, index) => (
        <AboutBrandSpoke index={index} key={spoke.color} progress={progress} />
      ))}

      <g transform={ABOUT_BRAND_TRANSFORM}>
        <m.g style={{ opacity: hub, scale: hub }}>
          <BrandWindow />
        </m.g>
        <m.g style={{ opacity: globe, scale: globe }}>
          <BrandGlobe />
        </m.g>
      </g>
    </m.svg>
  );
}
