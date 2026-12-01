import type { Quote } from "../types";

export async function getBrief(): Promise<Quote> {
  const res = await fetch("/api/brief");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return (await res.json()) as Quote;
}
