import React, { useEffect, useState } from "react";

export default function AdminDashboard({ onLogout }) {
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("analytics")) || {};
    setAnalytics(stored);
  }, []);

  const categories = Object.keys(analytics);
  const totalSearches = categories.reduce(
    (sum, key) => sum + analytics[key],
    0
  );

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2>Admin Dashboard</h2>
        <button style={styles.logout} onClick={onLogout}>
          Logout
        </button>
      </div>

      <p style={styles.subtitle}>System usage & analytics overview</p>

      {categories.length === 0 ? (
        <div style={styles.card}>
          <h3>📊 Usage Analytics</h3>
          <p>No analytics yet.</p>
          <p style={{ color: "#666" }}>
            Perform searches as a citizen to generate insights.
          </p>
        </div>
      ) : (
        <div style={styles.card}>
          <h3>📊 Usage Analytics</h3>
          <p><strong>Total Searches:</strong> {totalSearches}</p>

          {categories.map((cat) => {
            const percent = (analytics[cat] / totalSearches) * 100;

            return (
              <div key={cat} style={{ marginBottom: 12 }}>
                <div style={styles.label}>
                  {cat.toUpperCase()} ({analytics[cat]})
                </div>

                <div style={styles.barBg}>
                  <div
                    style={{
                      ...styles.barFill,
                      width: `${percent}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  page: {
    maxWidth: 900,
    margin: "40px auto",
    padding: "0 20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  subtitle: {
    color: "#555",
    marginBottom: 30,
  },
  logout: {
    padding: "8px 14px",
    background: "#1f3c88",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
  },
  barBg: {
    height: 10,
    background: "#e5e7eb",
    borderRadius: 6,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    background: "#1f3c88",
    transition: "width 0.6s ease",
  },
};
