import { Draggable } from "gsap/all";
import gsap from "gsap";

import { Navbar } from "#components";
import { Dock, Welcome } from "./components";
import Terminal from "./Windows/Terminal";
import { ResumeWindow, Safari } from "./Windows";
gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <div>
      <main>
        <Navbar />
        <Welcome />
        <Dock />
      </main>
      <Terminal />
      <Safari />
      <ResumeWindow />
    </div>
  );
};
export default App;
