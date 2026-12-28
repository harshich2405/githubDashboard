import { useState } from "react";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";

function DashboardPage({
  users,
  loading,
  error,
  onSearch,
  favorites,
  onAddFavorite,
  onRemoveFavorite,
}) {
  // Track whether the user has submitted a search
  const [hasSearched, setHasSearched] = useState(false);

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
                  onAddFavorite={onAddFavorite}
                  onRemoveFavorite={onRemoveFavorite}
                  isFavorite={favorites.some(
                    (fav) => fav.id === user.id
                  )}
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
