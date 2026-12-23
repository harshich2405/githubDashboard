import { createContext, useState } from "react";
// creates a context object that can be used to share data
export const ThemeContext = createContext();
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  // function to toggle between light and dark themes. It updates the theme state based on the previous value, switching between "light" and "dark".
  function toggleTheme() {
    setTheme((previousTheme) => (previousTheme === "light" ? "dark" : "light"));
  }
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}