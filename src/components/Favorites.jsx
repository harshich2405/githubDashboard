import { Link } from "react-router";
import UserCard from "./UserCard";
import { useFavoritesContext } from "../context/FavoritesContext";
import "./Favorites.css";

function Favorites({ preview = false }) {
  const { favorites, removeFavorite } = useFavoritesContext();
  const displayedFavorites = preview ? favorites.slice(0, 3) : favorites;
  if (preview && favorites.length === 0) {
    return null;
  }

  return (
    <section className="favorites-section">
      <h2>
        {preview
          ? `Favorite Users (${favorites.length})`
          : `My Favorites (${favorites.length})`}
      </h2>
      {favorites.length === 0 ? (
        <p>No favorite users added yet.</p>
      ) : (
        <>
          <div className="users-container">
            {displayedFavorites.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                favoriteMode={preview ? "preview" : "remove"}
                onRemoveFavorite={removeFavorite}
              />
            ))}
          </div>
          {preview && (
            <Link to="/favorites" className="view-all-favorites">
              View All Favorites
            </Link>
          )}
        </>
      )}
    </section>
  );
}

export default Favorites;