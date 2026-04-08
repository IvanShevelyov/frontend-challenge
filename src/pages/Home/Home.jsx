import { useEffect, useState, useRef, useCallback } from "react";
import { fetchCats } from "../../api/catsApi.js";
import { CatCard } from "../../components/CatCard/CatCard.jsx";
import { Tabs } from "../../components/Tabs/Tabs.jsx";
import { useFavorites } from "../../hooks/useFavorites.js";
import styles from "./Home.module.css";

export const Home = () => {
  const [cats, setCats] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(false);

  const observerRef = useRef(null);

  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const loadCats = useCallback(async () => {
    if (loading) return;

    setLoading(true);
    const newCats = await fetchCats(10);

    setCats((prev) => {
      const ids = new Set(prev.map((c) => c.id));
      const filtered = newCats.filter((c) => !ids.has(c.id));
      return [...prev, ...filtered];
    });

    setLoading(false);
  }, [loading]);

  useEffect(() => {
    loadCats();
  }, [loadCats]);

  useEffect(() => {
    if (activeTab !== "all") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadCats();
        }
      },
      {
        rootMargin: "200px",
      },
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [activeTab, loadCats]);

  const displayedCats = activeTab === "all" ? cats : favorites;

  return (
    <div className={styles.container}>
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className={styles.grid}>
        {displayedCats.map((cat) => (
          <CatCard
            key={cat.id}
            cat={cat}
            onToggle={toggleFavorite}
            isFavorite={isFavorite(cat.id)}
          />
        ))}
      </div>

      <div ref={observerRef} style={{ height: "20px" }} />

      {loading && (
        <p className={styles.loader}>... загружаем еще котиков ...</p>
      )}
    </div>
  );
};
