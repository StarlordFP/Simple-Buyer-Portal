import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { useAuth } from "../components/AuthContext";
import PropertyCard from "../components/PropertyCard";

const styles = {
  page: { minHeight: "100vh", background: "var(--cream)" },
  nav: {
    background: "var(--white)",
    borderBottom: "1px solid var(--border)",
    padding: "0 2.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "64px",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 1px 12px rgba(26,23,20,0.04)",
  },
  logo: {
    fontFamily: "var(--serif)",
    fontSize: "1.4rem",
    color: "var(--ink)",
    letterSpacing: "0.1em",
    fontWeight: 400,
  },
  logoSpan: { color: "var(--gold)" },
  navRight: { display: "flex", alignItems: "center", gap: "2rem" },
  greeting: { fontSize: "0.8rem", color: "var(--ink-muted)", fontWeight: 300 },
  greetingName: { color: "var(--ink)", fontWeight: 500 },
  rolePill: {
    background: "var(--parchment)",
    color: "var(--gold)",
    fontSize: "0.65rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    padding: "0.25rem 0.65rem",
    borderRadius: "999px",
    fontWeight: 500,
  },
  logoutBtn: {
    fontSize: "0.75rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--ink-muted)",
    background: "none",
    border: "1px solid var(--border)",
    padding: "0.4rem 0.9rem",
    cursor: "pointer",
    transition: "all 0.2s",
    fontFamily: "var(--sans)",
    borderRadius: "var(--radius)",
  },
  hero: {
    background: "var(--ink)",
    padding: "3rem 2.5rem",
    position: "relative",
    overflow: "hidden",
  },
  heroBg: {
    position: "absolute",
    inset: 0,
    backgroundImage: "url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=60)",
    backgroundSize: "cover",
    backgroundPosition: "center 40%",
    opacity: 0.15,
  },
  heroContent: { position: "relative", zIndex: 1 },
  heroEyebrow: {
    color: "var(--gold-light)",
    fontSize: "0.7rem",
    letterSpacing: "0.25em",
    textTransform: "uppercase",
    marginBottom: "0.75rem",
    fontWeight: 400,
  },
  heroTitle: {
    fontFamily: "var(--serif)",
    fontSize: "2.8rem",
    color: "var(--cream)",
    fontWeight: 300,
    lineHeight: 1.1,
    marginBottom: "1rem",
  },
  heroStats: { display: "flex", gap: "2.5rem", marginTop: "1.5rem" },
  heroStat: { textAlign: "left" },
  heroStatNum: {
    fontFamily: "var(--serif)",
    fontSize: "2rem",
    color: "var(--gold-light)",
    fontWeight: 400,
    lineHeight: 1,
  },
  heroStatLabel: {
    fontSize: "0.7rem",
    color: "rgba(247,244,239,0.5)",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    marginTop: "0.25rem",
  },
  main: { padding: "2.5rem" },
  tabs: {
    display: "flex",
    gap: "0",
    borderBottom: "1px solid var(--border)",
    marginBottom: "2rem",
  },
  tab: (active) => ({
    padding: "0.85rem 1.5rem",
    fontSize: "0.75rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    fontWeight: active ? 500 : 300,
    color: active ? "var(--ink)" : "var(--ink-muted)",
    borderBottom: active ? "2px solid var(--gold)" : "2px solid transparent",
    marginBottom: "-1px",
    cursor: "pointer",
    background: "none",
    border: "none",
    transition: "all 0.2s",
    fontFamily: "var(--sans)",
  }),
  sectionHeader: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: "1.5rem",
  },
  sectionTitle: {
    fontFamily: "var(--serif)",
    fontSize: "1.8rem",
    color: "var(--ink)",
    fontWeight: 400,
  },
  sectionCount: {
    fontSize: "0.75rem",
    color: "var(--ink-muted)",
    letterSpacing: "0.1em",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "1.5rem",
  },
  empty: {
    textAlign: "center",
    padding: "5rem 2rem",
    color: "var(--ink-muted)",
  },
  emptyIcon: { fontSize: "3rem", marginBottom: "1rem", opacity: 0.4 },
  emptyTitle: {
    fontFamily: "var(--serif)",
    fontSize: "1.5rem",
    color: "var(--ink)",
    marginBottom: "0.5rem",
    fontWeight: 400,
  },
  emptyText: { fontSize: "0.85rem", fontWeight: 300, lineHeight: 1.7 },
  loading: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "6rem",
    color: "var(--ink-muted)",
    fontSize: "0.85rem",
    letterSpacing: "0.1em",
  },
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("all");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProperties()
      .then(({ properties }) => setProperties(properties))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  function handleLogout() {
    logout();
    navigate("/");
  }

  async function handleToggle(propertyId, isFav) {
    try {
      if (isFav) {
        await api.removeFavourite(propertyId);
        setProperties((prev) =>
          prev.map((p) => (p.id === propertyId ? { ...p, is_favourite: false } : p))
        );
        return "Removed from favourites";
      } else {
        await api.addFavourite(propertyId);
        setProperties((prev) =>
          prev.map((p) => (p.id === propertyId ? { ...p, is_favourite: true } : p))
        );
        return "Added to favourites ♥";
      }
    } catch (err) {
      throw err;
    }
  }

  const displayed = tab === "all" ? properties : properties.filter((p) => p.is_favourite);
  const favCount = properties.filter((p) => p.is_favourite).length;

  return (
    <div style={styles.page}>
      {/* Nav */}
      <nav style={styles.nav}>
        <div style={styles.logo}>
          ESTA<span style={styles.logoSpan}>TO</span>
        </div>
        <div style={styles.navRight}>
          <div style={styles.greeting}>
            Welcome, <span style={styles.greetingName}>{user?.name}</span>
          </div>
          <span style={styles.rolePill}>{user?.role}</span>
          <button
            style={styles.logoutBtn}
            onClick={handleLogout}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--ink)"; e.currentTarget.style.color = "var(--ink)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--ink-muted)"; }}
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroContent} className="animate-fadeUp">
          <div style={styles.heroEyebrow}>Buyer Dashboard</div>
          <div style={styles.heroTitle}>
            Your Property<br />Collection
          </div>
          <div style={styles.heroStats}>
            <div style={styles.heroStat}>
              <div style={styles.heroStatNum}>{properties.length}</div>
              <div style={styles.heroStatLabel}>Listings</div>
            </div>
            <div style={styles.heroStat}>
              <div style={styles.heroStatNum}>{favCount}</div>
              <div style={styles.heroStatLabel}>Favourites</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main style={styles.main}>
        <div style={styles.tabs}>
          <button style={styles.tab(tab === "all")} onClick={() => setTab("all")}>All Properties</button>
          <button style={styles.tab(tab === "favs")} onClick={() => setTab("favs")}>
            My Favourites {favCount > 0 && `(${favCount})`}
          </button>
        </div>

        {loading ? (
          <div style={styles.loading}>Loading properties…</div>
        ) : (
          <>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>
                {tab === "all" ? "All Listings" : "Saved Properties"}
              </h2>
              <span style={styles.sectionCount}>{displayed.length} properties</span>
            </div>

            {displayed.length === 0 ? (
              <div style={styles.empty}>
                <div style={styles.emptyIcon}>♡</div>
                <div style={styles.emptyTitle}>No favourites yet</div>
                <div style={styles.emptyText}>
                  Browse all properties and tap the heart icon<br />
                  to save the ones you love.
                </div>
              </div>
            ) : (
              <div style={styles.grid}>
                {displayed.map((p, i) => (
                  <div
                    key={p.id}
                    className="animate-fadeUp"
                    style={{ animationDelay: `${i * 0.06}s` }}
                  >
                    <PropertyCard property={p} onToggleFavourite={handleToggle} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
