import { splitInlineCode } from "@/lib/split-inline-code";

interface InlineCodeTextProps {
  text: string;
}

export function InlineCodeText({ text }: InlineCodeTextProps) {
  return (
    <>
      {splitInlineCode(text).map((part, index) =>
        part.isCode ? (
          <code
            className="bg-muted rounded px-1 py-0.5 font-mono text-[0.85em] whitespace-nowrap"
            // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one fixed string never reorder
            key={index}
          >
            {part.text}
          </code>
        ) : (
          part.text
        )
      )}
    </>
  );
}
