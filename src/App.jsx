import gsap from "gsap";
import { Draggable } from "gsap/all";

import { Navbar } from "#components";
import { Dock, Welcome } from "./components";
import {
  FinderWindow,
  ResumeWindow,
  SafariWindow,
  TerminalWindow,
} from "./Windows";
gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <div>
      <main>
        <Navbar />
        <Welcome />
        <Dock />
      </main>
      <TerminalWindow />
      <SafariWindow />
      <ResumeWindow />
      <FinderWindow />
    </div>
  );
};
export default App;
