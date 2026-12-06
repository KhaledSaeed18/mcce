const UNSAFE_CHARACTERS = /[<>&\u2028\u2029]/gu;

const ESCAPES: Readonly<Record<string, string>> = {
  "&": "\\u0026",
  "<": "\\u003c",
  ">": "\\u003e",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

/**
 * JSON for an inline script tag. JSON.stringify leaves "<" as it is, so a
 * value holding a closing script tag would end the element early; folder
 * names come from Drive, which this site does not control.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(
    UNSAFE_CHARACTERS,
    (character) => ESCAPES[character] ?? character
  );
}
