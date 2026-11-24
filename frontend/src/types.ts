export type BriefData = {
  date: string;
  summary: string;
};

export type BriefState =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "success"; data: BriefData };
