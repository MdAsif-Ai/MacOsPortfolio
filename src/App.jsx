import { Navbar } from "#components";
import { Welcome } from "./components";

const App = () => {
  return (
    <div>
      <main>
        <Navbar />
        <h1 className="text-center text-justify">welcome to portfolio</h1>
        <Welcome />
      </main>
    </div>
  );
};
export default App;
