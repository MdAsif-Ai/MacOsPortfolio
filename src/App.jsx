import gsap from "gsap";
import { Draggable } from "gsap/all";

import { Navbar } from "#components";
import { Dock, Home, Welcome } from "./components";
import {
  ContactWindow,
  FinderWindow,
  ImageWindow,
  PhotosWindow,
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
        <Home />
      </main>
      <TerminalWindow />
      <SafariWindow />
      <ResumeWindow />
      <FinderWindow />
      <TextWindow />
      <ImageWindow />
      <ContactWindow />
      <PhotosWindow />
    </div>
  );
};
export default App;
