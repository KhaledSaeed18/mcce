import { ArrowUpRightIcon } from "lucide-react";
import { LogoMark } from "@/components/logo-mark";
import { formatBytes, formatDate } from "@/lib/drive/format";
import type { IndexSample } from "@/lib/drive/index-samples";

interface IndexReceiptProps {
  sample: IndexSample;
}
export function IndexReceipt({ sample }: IndexReceiptProps) {
  return (
    <div className="index-printer">
      <div aria-hidden="true" className="index-slot" />
      <div className="index-paper-wrap">
        <div className="index-paper">
          <div className="flex items-center gap-2 border-b-2 border-dashed border-black/40 pb-2">
            <LogoMark className="size-6 [--border:black]" />
            <span className="font-head text-sm">MCCE</span>
            <span className="ml-auto font-mono text-xs font-bold">
              INDEX ENTRY
            </span>
          </div>
          <p className="font-head my-3 min-h-[2lh] text-base leading-tight text-balance wrap-anywhere">
            {sample.name}
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-xs sm:text-sm">
            <dt>Course</dt>
            <dd className="text-right font-bold">{sample.code}</dd>
            <dt>Type</dt>
            <dd
              className="justify-self-end rounded-sm px-1 font-bold"
              style={{ backgroundColor: sample.format.color }}
            >
              {sample.format.label}
            </dd>
            <dt>Size</dt>
            <dd className="text-right font-bold">{formatBytes(sample.size)}</dd>
            <dt>Modified</dt>
            <dd className="text-right font-bold">
              {formatDate(sample.modified)}
            </dd>
          </dl>
          <a
            className="font-head bg-primary hover:bg-primary-hover mt-4 flex items-center justify-center gap-2 rounded border-2 border-black px-2 py-2.5 text-sm text-black shadow-[3px_3px_0_black] active:translate-y-0.5"
            href={sample.url}
            rel="noopener"
            target="_blank"
          >
            Open original
            <ArrowUpRightIcon className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
