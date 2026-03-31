import { useState } from "react";

const styles = {
  card: {
    background: "var(--white)",
    borderRadius: "var(--radius)",
    overflow: "hidden",
    boxShadow: "var(--shadow)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    cursor: "default",
    display: "flex",
    flexDirection: "column",
  },
  imgWrap: { position: "relative", paddingTop: "62%", overflow: "hidden" },
  img: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.4s ease",
  },
  badge: {
    position: "absolute",
    top: "0.75rem",
    left: "0.75rem",
    background: "var(--ink)",
    color: "var(--gold-light)",
    fontSize: "0.65rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    padding: "0.3rem 0.65rem",
    fontFamily: "var(--sans)",
    fontWeight: 400,
  },
  heartBtn: (active) => ({
    position: "absolute",
    top: "0.65rem",
    right: "0.65rem",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    background: active ? "var(--gold)" : "rgba(255,255,255,0.9)",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "background 0.2s, transform 0.15s",
    fontSize: "1rem",
    boxShadow: "0 1px 8px rgba(0,0,0,0.15)",
  }),
  body: { padding: "1.2rem 1.25rem 1.4rem" },
  price: {
    fontFamily: "var(--serif)",
    fontSize: "1.5rem",
    color: "var(--ink)",
    fontWeight: 500,
    marginBottom: "0.3rem",
  },
  title: {
    fontSize: "0.9rem",
    color: "var(--ink)",
    fontWeight: 400,
    marginBottom: "0.2rem",
  },
  location: {
    fontSize: "0.75rem",
    color: "var(--ink-muted)",
    marginBottom: "1rem",
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
  },
  divider: { height: "1px", background: "var(--border)", margin: "0 0 1rem" },
  specs: {
    display: "flex",
    gap: "1rem",
  },
  spec: {
    fontSize: "0.75rem",
    color: "var(--ink-muted)",
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
  },
  specVal: { color: "var(--ink)", fontWeight: 500 },
  toast: (show) => ({
    position: "absolute",
    bottom: "0.75rem",
    left: "50%",
    transform: `translateX(-50%) translateY(${show ? 0 : "8px"})`,
    background: "var(--ink)",
    color: "var(--cream)",
    fontSize: "0.72rem",
    letterSpacing: "0.1em",
    padding: "0.4rem 0.9rem",
    borderRadius: "999px",
    whiteSpace: "nowrap",
    opacity: show ? 1 : 0,
    transition: "all 0.25s",
    pointerEvents: "none",
  }),
};

function formatPrice(p) {
  if (p >= 1_000_000) return `$${(p / 1_000_000).toFixed(1)}M`;
  if (p >= 1_000) return `$${(p / 1_000).toFixed(0)}K`;
  return `$${p}`;
}

export default function PropertyCard({ property, onToggleFavourite }) {
  const [popping, setPopping] = useState(false);
  const [toast, setToast] = useState({ show: false, msg: "" });
  const [loading, setLoading] = useState(false);

  async function handleHeart() {
    if (loading) return;
    setPopping(true);
    setTimeout(() => setPopping(false), 400);
    setLoading(true);
    try {
      const msg = await onToggleFavourite(property.id, property.is_favourite);
      setToast({ show: true, msg });
      setTimeout(() => setToast({ show: false, msg: "" }), 2000);
    } catch (e) {
      setToast({ show: true, msg: e.message });
      setTimeout(() => setToast({ show: false, msg: "" }), 2000);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={styles.card}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
        e.currentTarget.querySelector("img").style.transform = "scale(1.04)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "var(--shadow)";
        e.currentTarget.querySelector("img").style.transform = "scale(1)";
      }}
    >
      <div style={styles.imgWrap}>
        <img
          src={property.image_url}
          alt={property.title}
          style={styles.img}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80"; }}
        />
        <div style={styles.badge}>{property.type}</div>
        <button
          style={{
            ...styles.heartBtn(property.is_favourite),
            animation: popping ? "heartPop 0.4s ease" : "none",
          }}
          onClick={handleHeart}
          title={property.is_favourite ? "Remove from favourites" : "Add to favourites"}
        >
          {property.is_favourite ? "♥" : "♡"}
        </button>
        <div style={styles.toast(toast.show)}>{toast.msg}</div>
      </div>
      <div style={styles.body}>
        <div style={styles.price}>{formatPrice(property.price)}</div>
        <div style={styles.title}>{property.title}</div>
        <div style={styles.location}>
          <span>📍</span>
          <span>{property.location}</span>
        </div>
        <div style={styles.divider} />
        <div style={styles.specs}>
          <div style={styles.spec}><span style={styles.specVal}>{property.bedrooms}</span> bd</div>
          <div style={styles.spec}><span style={styles.specVal}>{property.bathrooms}</span> ba</div>
          <div style={styles.spec}><span style={styles.specVal}>{property.sqft.toLocaleString()}</span> ft²</div>
        </div>
      </div>
    </div>
  );
}
