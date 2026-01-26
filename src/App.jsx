import gsap from "gsap";
import { Draggable } from "gsap/all";

import { Navbar } from "#components";
import { Dock, Welcome } from "./components";
import {
  ContactWindow,
  FinderWindow,
  ImageWindow,
  ResumeWindow,
  SafariWindow,
  TerminalWindow,
  TextWindow,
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
      <TextWindow />
      <ImageWindow />
      <ContactWindow />
    </div>
  );
};
export default App;
