import { Navbar } from "#components";
import { Dock, Welcome } from "./components";

const App = () => {
  return (
    <div>
      <main>
        <Navbar />
        <Welcome />
        <Dock />
      </main>
    </div>
  );
};
export default App;
