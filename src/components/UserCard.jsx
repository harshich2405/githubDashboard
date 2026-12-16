function UserCard({ user, onAddFavorite, onRemoveFavorite, isFavorite }) {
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

      <button
        type="button"
        className="favorite-btn"
        onClick={() => {
          if (isFavorite) {
            onRemoveFavorite(user.id);
          } else {
            onAddFavorite(user);
          }
        }}
      >
        {isFavorite ? "Remove Favorite" : "Add to Favorites"}
      </button> 
    </div>
  );
}

export default UserCard;