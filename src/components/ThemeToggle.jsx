import {useContext} from "react";
import { ThemeContext } from "../context/ThemeContext.jsx"; 

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button type="button" onClick={toggleTheme}>
        {theme === "light" ? "dark mode " : "light mode"}
    </button>
  );
}

export default ThemeToggle;