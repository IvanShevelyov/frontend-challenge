import styles from "./Tabs.module.css";

export const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className={styles.tabs}>
      <div className={styles.buttonContainer}>
        <button
          onClick={() => setActiveTab("all")}
          className={`${styles.tabsButton} ${
            activeTab === "all" ? styles.active : ""
          }`}
        >
          Все котики
        </button>

        <button
          onClick={() => setActiveTab("favorites")}
          className={`${styles.tabsButton} ${
            activeTab === "favorites" ? styles.active : ""
          }  ${styles.favorites}`}
        >
          Любимые котики
        </button>
      </div>
    </div>
  );
};
