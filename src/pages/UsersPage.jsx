import UserCard from "../components/UserCard";

function UsersPage({
  users,
  loading,
  error,
  favorites,
  onAddFavorite,
  onRemoveFavorite,
}) {
  if (loading) {
    return <p>Loading GitHub users...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }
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