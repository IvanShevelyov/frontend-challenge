import { useState } from "react";
import styles from "./CatCard.module.css";
import heart from "/src/assets/icons/favorite_border.svg";
import heartHover from "/src/assets/icons/favorite_hover.svg";
import heartActive from "/src/assets/icons/favorite.svg";

export const CatCard = ({ cat, onToggle, isFavorite }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className={styles.card}>
      <img className={styles.image} src={cat.url} alt="cat" />

      <button
        onClick={() => onToggle(cat)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={styles.favButton}
      >
        <img
          src={isFavorite ? heartActive : hovered ? heartHover : heart}
          alt="favorite"
        />
      </button>
    </div>
  );
};
