import { Brief } from "./Brief";
import type { BriefState } from "../types";

export function BriefView({ state }: { state: BriefState }) {
  switch (state.status) {
    case "loading":
      return <p>Loading...</p>;
    case "error":
      return <p role="alert">Couldn't load the brief.</p>;
    case "success":
      return <Brief quote={state.data} />;
  }
}
