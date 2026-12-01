export type Quote = {
  symbol: string;
  open: number;
  high: number;
  low: number;
  price: number;
  volume: number;
  date: string;
  previousClose: number;
  change: number;
  changePercent: number;
};

export type BriefState =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "success"; data: Quote };
