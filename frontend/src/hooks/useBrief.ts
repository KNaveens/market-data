import { useEffect, useState } from "react";
import { getBrief } from "../service/briefService";
import type { Quote, BriefState } from "../types";

export function useBrief(
  load: () => Promise<Quote> = getBrief,
): BriefState {
  const [state, setState] = useState<BriefState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    load()
      .then((data) => {
        if (!cancelled) setState({ status: "success", data });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const error = err instanceof Error ? err : new Error(String(err));
        setState({ status: "error", error });
      });

    return () => {
      cancelled = true;
    };
  }, [load]);

  return state;
}
