import { ExternalLinkIcon } from "lucide-react";
import { ThesisSection } from "@/components/thesis/thesis-section";
import { Button } from "@/components/ui/button";
import {
  THESIS_KIT_DEMO,
  THESIS_KIT_DEMO_URL,
  THESIS_KIT_SECTIONS,
} from "@/config/thesis-kit";

export function ThesisKitDemo() {
  const section = THESIS_KIT_SECTIONS.demo;

  return (
    <ThesisSection
      description={section.description}
      id={section.id}
      title={section.title}
    >
      <p className="max-w-3xl text-sm">{THESIS_KIT_DEMO.description}</p>
      <ul className="flex max-w-3xl list-disc flex-col gap-1 pl-5 text-sm">
        {THESIS_KIT_DEMO.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div>
        <Button
          nativeButton={false}
          render={
            <a href={THESIS_KIT_DEMO_URL} rel="noopener" target="_blank" />
          }
          variant="outline"
        >
          {THESIS_KIT_DEMO.linkLabel}
          <ExternalLinkIcon data-icon="inline-end" />
        </Button>
      </div>
    </ThesisSection>
  );
}
