import { Link } from "@tanstack/react-router";
import { ArrowRightIcon, SearchIcon } from "lucide-react";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useSound } from "@/hooks/use-sound";
import { clickSoftSound } from "@/lib/click-soft";

const MATERIALS_SECTION_HREF = "#materials";

export function HeroActions() {
  const [playClick] = useSound(clickSoftSound, { volume: 0.4 });
  const handleClick = useCallback(() => playClick(), [playClick]);

  return (
    <div className="flex flex-wrap gap-3 lg:gap-4">
      <Button
        className="max-lg:flex-1 max-lg:px-2 max-lg:text-sm lg:max-xl:px-4"
        nativeButton={false}
        onClick={handleClick}
        render={<a href={MATERIALS_SECTION_HREF} />}
        size="lg"
      >
        Browse materials
        <ArrowRightIcon className="max-[360px]:hidden" data-icon="inline-end" />
      </Button>
      <Button
        className="bg-card max-lg:px-3 max-lg:text-sm"
        nativeButton={false}
        onClick={handleClick}
        render={<Link search={{ q: "" }} to="/search" />}
        size="lg"
        variant="outline"
      >
        <SearchIcon />
        Search
      </Button>
    </div>
  );
}
