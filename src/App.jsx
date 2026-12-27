import { useState, useEffect, useRef } from "react";
import { Routes, Route } from "react-router";

import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import FavoritesPage from "./pages/FavoritesPage";

import "./App.css";

function App() {
  // Default GitHub users
  const [users, setUsers] = useState([]);

  // Search results
  const [searchResults, setSearchResults] = useState([]);

  // API request states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Shared favorites state
  const [favorites, setFavorites] = useState([]);

  // Tracks the current API request
  const controllerRef = useRef(null);

  // Add a user to favorites without duplicates
  function addFavorite(user) {
    setFavorites((prevFavorites) => {
      const alreadyExists = prevFavorites.some(
        (fav) => fav.id === user.id
      );

      if (alreadyExists) {
        return prevFavorites;
      }

      return [...prevFavorites, user];
    });
  }

  // Remove a user from favorites
  function removeFavorite(userId) {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((fav) => fav.id !== userId)
    );
  }

  // Fetch default users or search results
  async function fetchUsers(query = "") {
    // Cancel the previous request
    controllerRef.current?.abort();

    // Create a new controller
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError("");

    try {
      let url;

      if (query) {
        url = `https://api.github.com/search/users?q=${encodeURIComponent(query)}`;
      } else {
        url = "https://api.github.com/users";
      }

      const response = await fetch(url, {
        signal: controller.signal,
      });

      // Handle HTTP errors
      if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
          throw new Error(
            "GitHub API request limit reached or access denied. Please try again later."
          );
        }

        if (response.status >= 500) {
          throw new Error(
            "GitHub server is temporarily unavailable. Please try again later."
          );
        }

        throw new Error(
          `GitHub request failed (${response.status}).`
        );
      }

      const data = await response.json();

      // Ignore cancelled or outdated requests
      if (
        controller.signal.aborted ||
        controllerRef.current !== controller
      ) {
        return;
      }

      // Store data in the appropriate state
      if (query) {
        setSearchResults(data.items);
      } else {
        setUsers(data);
      }
    } catch (error) {
      // Ignore intentionally cancelled or outdated requests
      if (
        error.name === "AbortError" ||
        controllerRef.current !== controller
      ) {
        return;
      }

      console.error("Error fetching GitHub users:", error);

      if (error instanceof TypeError) {
        setError(
          "Unable to connect to GitHub. Please check your internet connection."
        );
      } else {
        setError(error.message);
      }

      // Clear only the affected results
      if (query) {
        setSearchResults([]);
      } else {
        setUsers([]);
      }
    } finally {
      // Only the latest request controls the loading state
      if (controllerRef.current === controller) {
        controllerRef.current = null;
        setLoading(false);
      }
    }
  }

  // Fetch default users when the application mounts
  useEffect(() => {
    fetchUsers();

    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Home / Dashboard */}
        <Route
          index
          element={
            <DashboardPage
              users={searchResults}
              loading={loading}
              error={error}
              onSearch={fetchUsers}
              favorites={favorites}
              onAddFavorite={addFavorite}
              onRemoveFavorite={removeFavorite}
            />
          }
        />

        {/* Default GitHub Users */}
        <Route
          path="users"
          element={
            <UsersPage
              users={users}
              favorites={favorites}
              onAddFavorite={addFavorite}
              onRemoveFavorite={removeFavorite}
            />
          }
        />

        {/* Favorites */}
        <Route
          path="favorites"
          element={
            <FavoritesPage
              favorites={favorites}
              onRemoveFavorite={removeFavorite}
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;