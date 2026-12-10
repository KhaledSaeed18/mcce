export interface TextPart {
  isCode: boolean;
  text: string;
}

/** Splits copy on backticks, so config strings can mark commands the way Markdown does. */
export function splitInlineCode(text: string): TextPart[] {
  return text
    .split("`")
    .map((part, index) => ({ isCode: index % 2 === 1, text: part }))
    .filter((part) => part.text !== "");
}
