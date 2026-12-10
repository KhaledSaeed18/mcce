import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { m } from "motion/react";
import { FeatureLinkCard } from "@/components/marketing/feature-link-card";
import { THESIS_PARTS } from "@/config/thesis";
import {
  HOME_THESIS_CARDS,
  HOME_THESIS_HEADING,
  HOME_THESIS_LEDE,
} from "@/config/thesis-section";
import { useReveal } from "@/hooks/use-reveal";

const LINK_CLASS =
  "font-head inline-flex items-center gap-1.5 text-sm underline underline-offset-2 hover:text-primary";

export function HomeThesisSection() {
  const reveal = useReveal();

  return (
    <section className="flex flex-col gap-6">
      <m.div
        className="flex flex-wrap items-end justify-between gap-3"
        {...reveal.single}
      >
        <div className="flex max-w-2xl flex-col gap-1">
          <h2 className="font-head text-2xl sm:text-3xl">
            {HOME_THESIS_HEADING}
          </h2>
          <p className="text-muted-foreground text-sm">{HOME_THESIS_LEDE}</p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {THESIS_PARTS.map((part) => (
            <Link
              className={LINK_CLASS}
              key={part.code}
              params={{ code: part.code }}
              to="/course/$code"
            >
              {part.code} {part.label}
              <ArrowRightIcon className="size-3.5" />
            </Link>
          ))}
        </div>
      </m.div>

      <m.div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        {...reveal.group}
      >
        {HOME_THESIS_CARDS.map((item) => (
          <m.div key={item.to} {...reveal.item}>
            <FeatureLinkCard item={item} />
          </m.div>
        ))}
      </m.div>
    </section>
  );
}
