import { useEffect } from "react";

/** Cmd+K or Ctrl+K toggles the palette from anywhere on the page. */
export function useCommandPaletteHotkey(
  open: boolean,
  onOpenChange: (nextOpen: boolean) => void
) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);
}
