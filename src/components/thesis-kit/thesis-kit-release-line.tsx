import { THESIS_KIT_HERO } from "@/config/thesis-kit";
import { formatDate } from "@/lib/drive/format";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitReleaseLineProps {
  kit: ThesisKitData;
}

export function ThesisKitReleaseLine({ kit }: ThesisKitReleaseLineProps) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <span className="font-head">
        {THESIS_KIT_HERO.versionPrefix} {kit.version}
      </span>
      <span className="text-muted-foreground">
        {THESIS_KIT_HERO.releasedPrefix} {formatDate(kit.release.publishedAt)}
      </span>
      <span className="text-muted-foreground">{kit.license}</span>
      <a
        className="hover:text-primary underline underline-offset-2"
        href={kit.release.url}
        rel="noopener"
        target="_blank"
      >
        {THESIS_KIT_HERO.releaseNotesLabel}
      </a>
    </p>
  );
}
