import { Draggable } from "gsap/all";
import gsap from "gsap";

import { Navbar } from "#components";
import { Dock, Welcome } from "./components";
import Terminal from "./Windows/Terminal";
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
    </div>
  );
};
export default App;
