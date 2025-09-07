import { useContext } from "react";
import { ThemeContext, type TThemeContext } from "./context/theme-context";

function App() {
  const { dark, setDark } = useContext(ThemeContext) as TThemeContext;
  console.log(dark);
  return (
    <div className={`h-screen ${dark ? "bg-black" : "bg-white"}`}>
      <button className="btn" onClick={() => setDark(!dark)}>
        toggle
      </button>
    </div>
  );
}

export default App;
