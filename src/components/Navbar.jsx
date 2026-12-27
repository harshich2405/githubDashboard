import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "active" : ""
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/users"
        className={({ isActive }) =>
          isActive ? "active" : ""
        }
      >
        GitHub Users
      </NavLink>

      <NavLink
        to="/favorites"
        className={({ isActive }) =>
          isActive ? "active" : ""
        }
      >
        Favorites
      </NavLink>
    </nav>
  );
}

export default Navbar;