import { MessageCircleQuestionIcon } from "lucide-react";
import { FaqCategory } from "@/components/faq/faq-category";
import { THESIS_KIT_FAQ, THESIS_KIT_SECTIONS } from "@/config/thesis-kit";

export function ThesisKitFaq() {
  const section = THESIS_KIT_SECTIONS.faq;

  return (
    <section className="scroll-mt-20" id={section.id}>
      <FaqCategory
        color="chart-2"
        icon={MessageCircleQuestionIcon}
        items={THESIS_KIT_FAQ}
        label={section.title}
      />
    </section>
  );
}
