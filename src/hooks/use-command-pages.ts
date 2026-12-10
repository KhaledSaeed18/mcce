import { useNavigate } from "@tanstack/react-router";
import { useCallback, useMemo } from "react";
import type { NavPageEntry } from "@/config/navigation";
import { COMMAND_PAGE_LIMIT, NAV_GROUPS } from "@/config/navigation";
import { searchNavPages } from "@/lib/nav-search";

/** Site pages that match the palette's query, ahead of the file results. */
export function useCommandPages(query: string, onLeave: () => void) {
  const navigate = useNavigate();

  const pages = useMemo(
    () => searchNavPages(NAV_GROUPS, query).slice(0, COMMAND_PAGE_LIMIT),
    [query]
  );

  const goToPage = useCallback(
    (entry: NavPageEntry) => {
      onLeave();
      navigate({ to: entry.to });
    },
    [navigate, onLeave]
  );

  return { goToPage, pages };
}
