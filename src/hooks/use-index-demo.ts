import { useCallback, useState } from "react";
import type { IndexSample } from "@/lib/drive/index-samples";
export function useIndexDemo(samples: IndexSample[]) {
  const [{ index, run }, setDemo] = useState({ index: 0, run: 0 });
  const handleSelect = useCallback((next: number) => {
    setDemo((current) => ({ index: next, run: current.run + 1 }));
  }, []);
  const handleReplay = useCallback(
    () => handleSelect(index),
    [index, handleSelect]
  );
  return { sample: samples[index], handleSelect, handleReplay, run };
}
