import { m } from "motion/react";
import { HeroActions } from "@/components/marketing/hero-actions";
import { HeroQuickLinks } from "@/components/marketing/hero-quick-links";
import { HeroStats } from "@/components/marketing/hero-stats";
import { StudyStack } from "@/components/marketing/stack/study-stack";

import { Badge } from "@/components/ui/badge";
import { ENTRANCE_TRANSITION } from "@/config/motion";
import { PROGRAM_UNIVERSITY_SHORT } from "@/config/site";
import { useEntrance } from "@/hooks/use-entrance";
import { useIsServerRendered } from "@/hooks/use-is-server-rendered";
import type { CourseSummary, DriveIndexStats } from "@/lib/drive/types";

interface HeroSectionProps {
  courses: CourseSummary[];
  stats: DriveIndexStats;
}

export function HeroSection({ courses, stats }: HeroSectionProps) {
  const entrance = useEntrance();
  const isServerRendered = useIsServerRendered();

  return (
    <section className="grid grid-cols-1 items-center gap-6 py-6 sm:py-10 md:grid-cols-[minmax(0,46fr)_minmax(0,54fr)]">
      <m.div className="flex flex-col gap-5" {...entrance}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="w-fit gap-1.5" variant="outline">
            <span className="bg-primary size-1.5 rounded-full" />
            {PROGRAM_UNIVERSITY_SHORT} · MCCE
          </Badge>
        </div>

        <h1 className="font-head max-w-xl text-[clamp(3rem,12vw,5rem)] leading-[.98] tracking-[-.055em] md:text-[clamp(3rem,7vw,5.15rem)]">
          The whole <br />
          program, <br />
          <span className="text-primary [-webkit-text-stroke:0.035em_var(--border)] [text-shadow:.05em_.05em_var(--border)]">
            indexed.
          </span>
        </h1>

        <p className="text-muted-foreground max-w-xl text-base lg:text-lg">
          Find slides, past exams, problem sets, and recordings for both years
          of MCCE at LIU. The index syncs weekly with the shared Drive folders.
        </p>

        <HeroActions />
      </m.div>

      <m.div
        animate={{ opacity: 1, scale: 1 }}
        initial={isServerRendered ? false : { opacity: 0, scale: 0.96 }}
        transition={{ ...ENTRANCE_TRANSITION, delay: 0.1 }}
      >
        <StudyStack courses={courses} />
      </m.div>
      <div className="flex flex-col gap-4 md:col-span-2">
        <HeroQuickLinks />
        <HeroStats stats={stats} />
      </div>
    </section>
  );
}
