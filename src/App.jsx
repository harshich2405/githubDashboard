import { useState } from "react";
import { Routes, Route } from "react-router";

import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import FavoritesPage from "./pages/FavoritesPage";
import useGitHubUsers from "./hooks/useGitHubUsers";
import "./App.css";

function App() {
  // calling custom hook. It returns an object containing the states and functions.
  const {
    users, searchResults, usersLoading, searchLoading, usersError, searchError, searchUsers,
  } = useGitHubUsers();

  // Shared favorites state
  const [favorites, setFavorites] = useState([]);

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

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Home / Dashboard */}
        <Route
          index
          element={
            <DashboardPage
              users={searchResults}
              loading={searchLoading}
              error={searchError}
              onSearch={searchUsers}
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
              loading={usersLoading}
              error={usersError}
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