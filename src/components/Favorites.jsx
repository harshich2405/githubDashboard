import UserCard from "./UserCard";

function Favorites({ favorites, onRemoveFavorite }) {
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
              isFavorite={true}
              onRemoveFavorite={onRemoveFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;