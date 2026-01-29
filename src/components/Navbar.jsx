import { useNavigate } from "react-router-dom";

export default function Navbar({ language, setLanguage, onLogout }) {
  const navigate = useNavigate();

  return (
    <div style={styles.nav}>
      <h2 style={styles.logo}>JanConnect AI 🇮🇳</h2>

      <div style={styles.actions}>
        <button
          onClick={() => setLanguage(language === "en" ? "hi" : "en")}
          style={styles.btn}
        >
          {language === "en" ? "Hindi" : "English"}
        </button>

        <button
          onClick={() => {
            onLogout();
            navigate("/login");
          }}
          style={styles.logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    background: "#1f3c88",
    color: "#fff",
    padding: "14px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    margin: 0,
  },
  actions: {
    display: "flex",
    gap: 12,
  },
  btn: {
    padding: "6px 12px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
  },
  logout: {
    padding: "6px 12px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    background: "#fff",
    color: "#1f3c88",
    fontWeight: "bold",
  },
};
