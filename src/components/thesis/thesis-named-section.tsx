import type { ReactNode } from "react";
import { ThesisNamedGrid } from "@/components/thesis/thesis-named-grid";
import { ThesisSection } from "@/components/thesis/thesis-section";
import type { ThesisNamedItem } from "@/lib/thesis/types";

interface ThesisNamedSectionProps {
  /** Anything that belongs under the cards, such as a note. */
  children?: ReactNode;
  description?: string;
  id: string;
  items: ThesisNamedItem[];
  title: string;
}

export function ThesisNamedSection({
  children,
  description,
  id,
  items,
  title,
}: ThesisNamedSectionProps) {
  return (
    <ThesisSection description={description} id={id} title={title}>
      <ThesisNamedGrid items={items} />
      {children}
    </ThesisSection>
  );
}
