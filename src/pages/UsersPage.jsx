import UserCard from "../components/UserCard";

function UsersPage({
  users,
  favorites,
  onAddFavorite,
  onRemoveFavorite,
}) {
  return (
    <section>
      <h2>GitHub Users</h2>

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
    </section>
  );
}

export default UsersPage;