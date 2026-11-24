import { BriefView } from "./components/BriefView";
import { useBrief } from "./hooks/useBrief";

function App() {
  const state = useBrief();

  return (
    <main>
      <BriefView state={state} />
    </main>
  );
}

export default App;
