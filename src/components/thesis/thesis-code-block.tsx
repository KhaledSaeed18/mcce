import { CheckIcon, CopyIcon } from "lucide-react";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

interface ThesisCodeBlockProps {
  /** Names what the button copies when several blocks share a label. */
  copyLabel?: string;
  label: string;
  lines: readonly string[];
  /** Commands keep each line whole and scroll, since a wrap at a hyphen reads as a break. */
  shouldWrap?: boolean;
}

/** A prompt or query meant to be copied as written. */
export function ThesisCodeBlock({
  copyLabel,
  label,
  lines,
  shouldWrap = true,
}: ThesisCodeBlockProps) {
  const { copy, isCopied } = useCopyToClipboard();
  const text = lines.join("\n");
  const handleCopy = useCallback(() => copy(text), [copy, text]);

  return (
    <figure className="bg-foreground text-background flex flex-col gap-2 rounded border-2 p-4 shadow-md">
      <div className="flex items-center justify-between gap-2">
        <figcaption className="font-head text-primary text-xs tracking-wide uppercase">
          {label}
        </figcaption>
        <Button aria-label={copyLabel} onClick={handleCopy} size="xs">
          {isCopied ? (
            <CheckIcon data-icon="inline-start" />
          ) : (
            <CopyIcon data-icon="inline-start" />
          )}
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre
        className={cn(
          "font-mono text-xs leading-relaxed sm:text-sm",
          shouldWrap ? "whitespace-pre-wrap" : "overflow-x-auto whitespace-pre"
        )}
        tabIndex={shouldWrap ? undefined : 0}
      >
        {text}
      </pre>
    </figure>
  );
}
