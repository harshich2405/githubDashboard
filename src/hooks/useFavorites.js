import { useState } from "react";

function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  // Add a user without duplicates
  function addFavorite(user) {
    setFavorites((previousFavorites) => {
      const alreadyExists = previousFavorites.some(
        (favorite) => favorite.id === user.id
      );

      if (alreadyExists) {
        return previousFavorites;
      }

      return [...previousFavorites, user];
    });
  }

  // Remove a user by ID
  function removeFavorite(userId) {
    setFavorites((previousFavorites) =>
      previousFavorites.filter(
        (favorite) => favorite.id !== userId
      )
    );
  }

  // Check whether a user is already saved
  function isFavorite(userId) {
    return favorites.some(
      (favorite) => favorite.id === userId
    );
  }

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
}

export default useFavorites;