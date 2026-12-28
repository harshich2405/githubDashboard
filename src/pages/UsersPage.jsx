import UserCard from "../components/UserCard";
import { useFavoritesContext } from "../context/FavoritesContext";
import "./UsersPage.css";

function UsersPage({ users, loading, error }) {
  const {
    addFavorite,
    isFavorite,
  } = useFavoritesContext();

  if (loading) {
    return <p>Loading GitHub users...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <section className="users-page">
      <h2>GitHub Users</h2>

      <div className="users-container">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            favoriteMode="add"
            isFavorite={isFavorite(user.id)}
            onAddFavorite={addFavorite}
          />
        ))}
      </div>
    </section>
  );
}

export default UsersPage;