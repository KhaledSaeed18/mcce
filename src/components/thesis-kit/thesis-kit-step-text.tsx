import { InlineCodeText } from "@/components/inline-code-text";

interface ThesisKitStepTextProps {
  text: string;
}

export function ThesisKitStepText({ text }: ThesisKitStepTextProps) {
  return (
    <p className="text-muted-foreground text-sm">
      <InlineCodeText text={text} />
    </p>
  );
}
