import Favorites from "../components/Favorites";

function FavoritesPage({ favorites, onRemoveFavorite }) {
  return (
    <section>
      <Favorites
        favorites={favorites}
        onRemoveFavorite={onRemoveFavorite}
      />
    </section>
  );
}

export default FavoritesPage;