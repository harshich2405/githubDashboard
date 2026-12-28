import { useContext } from "react";
import { Outlet } from "react-router";

import Navbar from "./Navbar";
import ThemeToggle from "./ThemeToggle";
import { ThemeContext } from "../context/ThemeContext";

import "./Layout.css";

function Layout() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="app" data-theme={theme}>
      <header className="dashboard-header">
        <h1>GitHub User Dashboard</h1>

        <div className="theme-control">
          <ThemeToggle />
        </div>

        <Navbar />
      </header>

      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;