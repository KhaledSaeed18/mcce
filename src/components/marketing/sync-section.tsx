import "@/styles/indexer.css";
import { RefreshCwIcon, RotateCcwIcon } from "lucide-react";
import { INDEX_STEPS } from "@/config/indexer";
import { useIndexDemo } from "@/hooks/use-index-demo";
import { formatDateTime } from "@/lib/drive/format";
import type { IndexSample } from "@/lib/drive/index-samples";
import type { DriveIndexStats } from "@/lib/drive/types";
import { IndexMachine } from "./indexer/index-machine";
import { IndexReceipt } from "./indexer/index-receipt";
import { SampleKey } from "./indexer/sample-key";

interface SyncSectionProps {
  samples: IndexSample[];
  stats: DriveIndexStats;
}

export function SyncSection({ samples, stats }: SyncSectionProps) {
  const { sample, handleReplay, handleSelect, run } = useIndexDemo(samples);
  return (
    <section className="flex scroll-mt-24 flex-col gap-5" id="sync">
      <div className="flex flex-col gap-1">
        <h2 className="font-head text-2xl sm:text-3xl">
          Where the files come from
        </h2>
        <p className="text-muted-foreground text-sm">
          The files stay in Google Drive.{" "}
          {sample
            ? "Pick a file type to see what MCCE indexes."
            : "MCCE indexes their details."}
        </p>
      </div>
      <div className="index-panel bg-card overflow-hidden rounded border-2 shadow-md">
        {sample !== undefined && (
          <>
            <div className="index-controls border-b-2">
              {samples.map((item, index) => (
                <SampleKey
                  format={item.format}
                  index={index}
                  isSelected={sample === item}
                  key={item.format.kind}
                  onSelect={handleSelect}
                />
              ))}
              <button
                aria-label="Replay indexing animation"
                className="index-replay font-head motion-reduce:hidden"
                onClick={handleReplay}
                type="button"
              >
                <RotateCcwIcon className="size-4" />
                <span>Replay</span>
              </button>
            </div>
            <div aria-atomic="true" aria-live="polite" className="sr-only">
              {sample.code}, {sample.name}, {sample.format.label}
            </div>
            <div
              className="index-stage border-b-2"
              data-running={run > 0}
              key={run}
            >
              <IndexMachine sample={sample} />
              <IndexReceipt sample={sample} />
            </div>
          </>
        )}
        <ol className="grid gap-5 p-5 sm:grid-cols-3 sm:p-6">
          {INDEX_STEPS.map((step, index) => (
            <li key={step.title}>
              <h3 className="font-head flex items-center gap-2.5 text-base">
                <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded border-2 text-sm shadow-sm">
                  {index + 1}
                </span>
                {step.title}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="bg-muted/50 text-muted-foreground flex flex-wrap items-center justify-between gap-2 border-t-2 px-5 py-3 text-xs tabular-nums sm:px-6">
          <span className="flex items-center gap-2">
            <RefreshCwIcon aria-hidden="true" className="size-3.5" />
            Last sync {formatDateTime(stats.generatedAt)} UTC
          </span>
          <span>
            {stats.fileCount} files across {stats.sourceCount} Drive folders
          </span>
        </div>
      </div>
    </section>
  );
}
