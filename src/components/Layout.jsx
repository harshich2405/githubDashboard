import { useContext } from "react";
import { Outlet } from "react-router";
import Navbar from "./Navbar";
import ThemeToggle from "./ThemeToggle";
import { ThemeContext } from "../context/ThemeContext";

function Layout() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="app" data-theme={theme}>
      <h1>GitHub User Dashboard</h1>

      <ThemeToggle />

      <Navbar />

      <Outlet />
    </div>
  );
}

export default Layout;