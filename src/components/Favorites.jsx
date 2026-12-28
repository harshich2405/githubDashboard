import UserCard from "./UserCard";
import { useFavoritesContext } from "../context/FavoritesContext";
import "./Favorites.css";

function Favorites() {
  const {
    favorites,
    removeFavorite,
  } = useFavoritesContext();

  return (
    <section className="favorites-section">
      <h2>My Favorites ({favorites.length})</h2>

      {favorites.length === 0 ? (
        <p>No favorite users added yet.</p>
      ) : (
        <div className="users-container">
          {favorites.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              favoriteMode="remove"
              onRemoveFavorite={removeFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;