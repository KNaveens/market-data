import type { BriefData } from "../types";

export async function getBrief(): Promise<BriefData> {
  const res = await fetch("/api/brief");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return (await res.json()) as BriefData;
}
