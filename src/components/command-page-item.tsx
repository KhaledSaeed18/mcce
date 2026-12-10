import { useCallback } from "react";
import { CommandItem } from "@/components/ui/command";
import type { NavPageEntry } from "@/config/navigation";
import type { NavPageMatch } from "@/lib/nav-search";

interface CommandPageItemProps {
  match: NavPageMatch;
  onSelect: (entry: NavPageEntry) => void;
}

export function CommandPageItem({ match, onSelect }: CommandPageItemProps) {
  const { entry, groupLabel } = match;
  const handleSelect = useCallback(() => onSelect(entry), [entry, onSelect]);
  const Icon = entry.icon;

  return (
    <CommandItem
      className="gap-2"
      onSelect={handleSelect}
      value={`page-${entry.to}`}
    >
      <Icon className="text-muted-foreground" />
      <div className="flex min-w-0 flex-col">
        <span className="truncate">
          {groupLabel}: {entry.label}
        </span>
        <span className="text-muted-foreground truncate text-xs">
          {entry.description}
        </span>
      </div>
    </CommandItem>
  );
}
