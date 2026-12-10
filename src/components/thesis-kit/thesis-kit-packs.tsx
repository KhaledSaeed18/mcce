import { ThesisNamedCard } from "@/components/thesis/thesis-named-card";
import { ThesisSection } from "@/components/thesis/thesis-section";
import { ThesisKitContributeCard } from "@/components/thesis-kit/thesis-kit-contribute-card";
import { THESIS_KIT_PACKS, THESIS_KIT_SECTIONS } from "@/config/thesis-kit";

export function ThesisKitPacks() {
  const section = THESIS_KIT_SECTIONS.packs;

  return (
    <ThesisSection
      description={section.description}
      id={section.id}
      title={section.title}
    >
      <ul className="grid gap-3 lg:grid-cols-3">
        {THESIS_KIT_PACKS.map((pack) => (
          <li className="flex *:flex-1" key={pack.title}>
            <ThesisNamedCard item={pack} />
          </li>
        ))}
        <li className="flex *:flex-1">
          <ThesisKitContributeCard />
        </li>
      </ul>
    </ThesisSection>
  );
}
