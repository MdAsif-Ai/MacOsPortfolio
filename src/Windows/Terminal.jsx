import WindowControls from "../components/WindowControls";
import { techStack } from "../constants";
import WindowWrapper from "../HOC/WindowWrapper";
import { Check, Flag } from "lucide-react";

function Terminal() {
  return (
    <>
      <div id="window-header">
        <WindowControls target="terminal" />
        <h2>Tech Stack</h2>
      </div>

      <div className="techstack">
        <span className="font-bold"> Md-Asif/portfolio/Terminal : $ </span>
        Show Teck Stack
        <div className="label">
          <p className="w-32">Category</p>
          <h2>Technologies</h2>
        </div>
        <div className="content">
          {techStack.map(({ category, items }) => (
            <li key={category} className="flex items-start gap-2">
              <Check className="check" size={20} />
              <h3>{category}</h3>
              <ul>
                {items.map((item, i) => (
                  <li key={i}>
                    {item} {i < items.length - 1 ? "," : ""}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </div>
        <div className="footnote">
          <p>
            <Check size={20} /> 5 of 5 Stack Loaded Successfully (100%)
          </p>
          <p className="text-black">
            <Flag size={15} fill="black" /> Render Time : 7ms
          </p>
        </div>
      </div>
    </>
  );
}

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;
