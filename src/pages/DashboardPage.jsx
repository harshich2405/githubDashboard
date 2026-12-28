import { useState } from "react";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import { useFavoritesContext } from "../context/FavoritesContext";

function DashboardPage({
  users,
  loading,
  error,
  onSearch,
}) {
  // Track whether the user has submitted a search
  const [hasSearched, setHasSearched] = useState(false);
  const {addFavorite, isFavorite, } = useFavoritesContext();

  // Handle search submission
  function handleSearch(query) {
    setHasSearched(Boolean(query.trim()));
    onSearch(query);
  }

  return (
    <section>
      <h2>Search GitHub Users</h2>

      {/* Search input */}
      <SearchBar onSearch={handleSearch} />

      {/* Loading state */}
      {loading && (
        <div className="loading-container" role="status">
          <div className="spinner" aria-hidden="true"></div>
          <p>Loading GitHub users...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="error-message" role="alert">
          <p>{error}</p>
        </div>
      )}

      {/* Search results */}
      {!loading && !error && (
        <>
          {!hasSearched ? (
            <p>Search for a GitHub user to get started.</p>
          ) : users.length === 0 ? (
            <p>No users found.</p>
          ) : (
            <div className="users-container">
              {users.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  favoriteMode="add"
                  onAddFavorite={addFavorite}
                  isFavorite={isFavorite(user.id)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default DashboardPage;
