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
  return (
    <section>
      <h2>Search GitHub Users</h2>

      <SearchBar onSearch={onSearch} />

      {loading && (
        <div className="loading-container" role="status">
          <div className="spinner" aria-hidden="true"></div>
          <p>Loading GitHub users...</p>
        </div>
      )}

      {error && (
        <div className="error-message" role="alert">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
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
    </section>
  );
}

export default DashboardPage;
