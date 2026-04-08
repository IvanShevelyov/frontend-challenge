import { useEffect, useState } from "react";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleFavorite = (cat) => {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.id === cat.id);

      if (exists) {
        return prev.filter((item) => item.id !== cat.id);
      } else {
        return [...prev, cat];
      }
    });
  };

  const isFavorite = (id) => {
    return favorites.some((cat) => cat.id === id);
  };

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  return { favorites, toggleFavorite, isFavorite };
};
