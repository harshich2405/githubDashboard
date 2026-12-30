import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import { useFavoritesContext } from "../context/FavoritesContext";
import "./DashboardPage.css";
import Favorites from "../components/Favorites";

function DashboardPage({
  users,
  loading,
  error,
  query,
  setQuery,
  hasSearched,
  onSearch,
}) {
  const {
    addFavorite,
    isFavorite,
  } = useFavoritesContext();

  return (
    <section className="dashboard-page">
      <h2>Search GitHub Users</h2>

      <SearchBar
        query={query}
        setQuery={setQuery}
        onSearch={onSearch}
      />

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
      <Favorites preview={true} />
    </section>
  );
}

export default DashboardPage;