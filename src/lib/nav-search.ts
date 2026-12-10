import type { NavEntry, NavGroup, NavPageEntry } from "@/config/navigation";

export interface NavPageMatch {
  entry: NavPageEntry;
  groupLabel: string;
}

const WHITESPACE = /\s+/u;
const LABEL_WEIGHT = 3;
const KEYWORD_WEIGHT = 2;
const DESCRIPTION_WEIGHT = 1;

function isPageEntry(entry: NavEntry): entry is NavPageEntry {
  return "to" in entry && entry.to !== "/browse/$folderId";
}

/** Every token has to land somewhere; a hit in the name outranks one in the keywords or the description. */
function scoreEntry(entry: NavPageEntry, groupLabel: string, tokens: string[]) {
  const name = `${groupLabel} ${entry.label}`.toLowerCase();
  const keywords = (entry.keywords ?? []).join(" ").toLowerCase();
  const description = entry.description.toLowerCase();
  let score = 0;

  for (const token of tokens) {
    if (name.includes(token)) {
      score += LABEL_WEIGHT;
    } else if (keywords.includes(token)) {
      score += KEYWORD_WEIGHT;
    } else if (description.includes(token)) {
      score += DESCRIPTION_WEIGHT;
    } else {
      return 0;
    }
  }

  return score;
}

export function searchNavPages(
  groups: NavGroup[],
  query: string
): NavPageMatch[] {
  const tokens = query.trim().toLowerCase().split(WHITESPACE).filter(Boolean);
  if (tokens.length === 0) {
    return [];
  }

  return groups
    .flatMap((group) =>
      group.entries.filter(isPageEntry).map((entry) => ({
        match: { entry, groupLabel: group.label },
        score: scoreEntry(entry, group.label, tokens),
      }))
    )
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ match }) => match);
}
