import { useState, useEffect } from "react";

const STORAGE_KEY = "githubFavorites";

function useFavorites() {
  // Load saved favorites when state initializes
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem(STORAGE_KEY);

      if (!savedFavorites) {
        return [];
      }

      const parsedFavorites = JSON.parse(savedFavorites);

      return Array.isArray(parsedFavorites)
        ? parsedFavorites
        : [];
    } catch (error) {
      console.error("Failed to load favorites:", error);
      return [];
    }
  });

  // Save favorites whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch (error) {
      console.error("Failed to save favorites:", error);
    }
  }, [favorites]);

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