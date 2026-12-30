import "./UserCard.css";
function UserCard({
  user,
  isFavorite = false,
  onAddFavorite,
  onRemoveFavorite,
  favoriteMode = "add",
}) {
  return (
    <div className="user-card">
      <img
        src={user.avatar_url}
        alt={user.login}
        width="100"
      />

      <h3>{user.login}</h3>

      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        View GitHub Profile
      </a>

      {favoriteMode === "add" && (
        <button
          type="button"
          className="favorite-btn"
          disabled={isFavorite}
          onClick={() => onAddFavorite(user)}
        >
          {isFavorite ? "Added to Favorites" : "Add to Favorites"}
        </button>
      )}
      {favoriteMode === "remove" && (
        <button
          type="button"
          className="favorite-btn"
          onClick={() => onRemoveFavorite(user.id)}
        >
          Remove Favorite
        </button>
      )}
    </div>
  );
}

export default UserCard;