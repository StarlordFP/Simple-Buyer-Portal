import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { useAuth } from "../components/AuthContext";

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
  },
  left: {
    background: "var(--ink)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "3rem",
    position: "relative",
    overflow: "hidden",
  },
  leftBg: {
    position: "absolute",
    inset: 0,
    backgroundImage: "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    opacity: 0.25,
  },
  leftContent: { position: "relative", zIndex: 1 },
  logo: {
    fontFamily: "var(--serif)",
    fontSize: "1.75rem",
    color: "var(--gold-light)",
    letterSpacing: "0.12em",
    fontWeight: 400,
  },
  tagline: {
    color: "rgba(247,244,239,0.6)",
    fontSize: "0.8rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    marginTop: "0.25rem",
    fontFamily: "var(--sans)",
    fontWeight: 300,
  },
  leftBottom: { position: "relative", zIndex: 1 },
  quote: {
    fontFamily: "var(--serif)",
    fontSize: "2.2rem",
    color: "var(--cream)",
    lineHeight: 1.3,
    fontStyle: "italic",
    fontWeight: 300,
  },
  quoteAttr: {
    color: "var(--gold-light)",
    fontSize: "0.75rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    marginTop: "1rem",
  },
  right: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "3rem",
    background: "var(--cream)",
  },
  form: { width: "100%", maxWidth: "380px" },
  formTitle: {
    fontFamily: "var(--serif)",
    fontSize: "2.4rem",
    color: "var(--ink)",
    marginBottom: "0.25rem",
    fontWeight: 400,
  },
  formSubtitle: {
    color: "var(--ink-muted)",
    fontSize: "0.85rem",
    marginBottom: "2.5rem",
    fontWeight: 300,
  },
  tabs: {
    display: "flex",
    borderBottom: "1px solid var(--border)",
    marginBottom: "2rem",
    gap: "0",
  },
  tab: (active) => ({
    flex: 1,
    padding: "0.75rem 0",
    fontSize: "0.78rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: active ? "var(--ink)" : "var(--ink-muted)",
    fontWeight: active ? 500 : 300,
    marginBottom: "-1px",
    transition: "all 0.2s",
    cursor: "pointer",
    background: "none",
    border: "none",
    borderBottom: active ? "2px solid var(--gold)" : "2px solid transparent",
  }),
  fieldGroup: { marginBottom: "1.25rem" },
  label: {
    display: "block",
    fontSize: "0.7rem",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "var(--ink-muted)",
    marginBottom: "0.5rem",
    fontWeight: 400,
  },
  input: {
    width: "100%",
    padding: "0.8rem 0",
    fontSize: "0.95rem",
    color: "var(--ink)",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--border)",
    transition: "border-color 0.2s",
    fontFamily: "var(--sans)",
    fontWeight: 300,
  },
  btn: {
    width: "100%",
    padding: "1rem",
    background: "var(--ink)",
    color: "var(--cream)",
    fontSize: "0.78rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    fontWeight: 400,
    marginTop: "2rem",
    cursor: "pointer",
    border: "none",
    transition: "background 0.2s, transform 0.1s",
    fontFamily: "var(--sans)",
  },
  error: {
    background: "rgba(192,57,43,0.08)",
    border: "1px solid rgba(192,57,43,0.2)",
    color: "var(--red)",
    padding: "0.75rem 1rem",
    fontSize: "0.85rem",
    borderRadius: "var(--radius)",
    marginTop: "1rem",
  },
  switchLink: {
    textAlign: "center",
    marginTop: "1.5rem",
    fontSize: "0.8rem",
    color: "var(--ink-muted)",
  },
};

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data =
        mode === "login"
          ? await api.login({ email: form.email, password: form.password })
          : await api.register({ name: form.name, email: form.email, password: form.password });
      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      {/* Left Panel */}
      <div style={styles.left}>
        <div style={styles.leftBg} />
        <div style={styles.leftContent}>
          <div>
            <div style={styles.logo}>ESTATO</div>
            <div style={styles.tagline}>Buyer Portal</div>
          </div>
        </div>
        <div style={styles.leftBottom}>
          <div style={styles.quote}>"The best investment<br />on earth is earth."</div>
          <div style={styles.quoteAttr}>— Louis Glickman</div>
        </div>
      </div>

      {/* Right Panel */}
      <div style={styles.right}>
        <form style={styles.form} onSubmit={handleSubmit} className="animate-fadeUp">
          <h1 style={styles.formTitle}>{mode === "login" ? "Welcome back." : "Create account."}</h1>
          <p style={styles.formSubtitle}>
            {mode === "login" ? "Sign in to access your buyer dashboard." : "Start exploring your dream property."}
          </p>

          <div style={styles.tabs}>
            <button type="button" style={styles.tab(mode === "login")} onClick={() => { setMode("login"); setError(""); }}>Sign In</button>
            <button type="button" style={styles.tab(mode === "register")} onClick={() => { setMode("register"); setError(""); }}>Register</button>
          </div>

          {mode === "register" && (
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Full Name</label>
              <input style={styles.input} name="name" value={form.name} onChange={handleChange} placeholder="Jane Smith" required />
            </div>
          )}

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label>
            <input style={styles.input} name="email" type="email" value={form.email} onChange={handleChange} placeholder="jane@example.com" required />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <input style={styles.input} name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <button
            type="submit"
            style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
