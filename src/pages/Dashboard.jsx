import { useEffect, useState } from "react";
import schemesData from "../data/schemesData";
import { runAI } from "../ai/aiService";

export default function Dashboard() {
  const [allSchemes] = useState(schemesData);
  const [schemes, setSchemes] = useState([]);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");

  // ✅ LOAD ALL SCHEMES ON START
  useEffect(() => {
    setSchemes(allSchemes);

    if (!localStorage.getItem("userProfile")) {
      localStorage.setItem(
        "userProfile",
        JSON.stringify({
          gender: "female",
          education: "student",
          income: "low",
        })
      );
    }
  }, [allSchemes]);

  // 🔍 SEARCH HANDLER (SEARCH WINS)
  const handleSearch = () => {
    const text = query.toLowerCase().trim();

    // reset filter
    setActiveFilter("ALL");

    if (!text) {
      setSchemes(allSchemes);
      return;
    }

    // 1️⃣ AI attempt
    const aiResult = runAI(text);
    if (aiResult.schemes.length > 0) {
      setSchemes(aiResult.schemes);
      return;
    }

    // 2️⃣ TAG SEARCH
    const tagMatch = allSchemes.filter((s) =>
      s.tags.some((tag) => tag.includes(text) || text.includes(tag))
    );
    if (tagMatch.length > 0) {
      setSchemes(tagMatch);
      return;
    }

    // 3️⃣ NAME SEARCH
    const nameMatch = allSchemes.filter((s) =>
      s.name.toLowerCase().includes(text)
    );
    setSchemes(nameMatch);
  };

  // 🏷️ FILTER HANDLER (FILTER WINS)
  const handleFilter = (filter) => {
    setActiveFilter(filter);
    setQuery("");

    if (filter === "ALL") {
      setSchemes(allSchemes);
      return;
    }

    const filtered = allSchemes.filter((s) =>
      s.tags.includes(filter.toLowerCase())
    );

    setSchemes(filtered);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Access Government Schemes Easily</h1>
      <p>Search or speak to find welfare schemes meant for you</p>

      {/* SEARCH */}
      <div style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search schemes (education, women, student)"
          style={{ flex: 1, padding: "12px" }}
        />
        <button onClick={handleSearch} style={styles.searchBtn}>
          🔍 Search
        </button>
      </div>

      {/* FILTERS */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {["ALL", "WOMEN", "EDUCATION", "FARMER", "HEALTH", "EMPLOYMENT", "SENIOR"].map(
          (f) => (
            <button
              key={f}
              onClick={() => handleFilter(f)}
              style={{
                ...styles.filterBtn,
                background: activeFilter === f ? "#1f3c88" : "#fff",
                color: activeFilter === f ? "#fff" : "#000",
              }}
            >
              {f}
            </button>
          )
        )}
      </div>

      {/* RESULTS */}
      {schemes.length === 0 && (
        <p style={{ color: "#999", marginTop: "20px" }}>
          No schemes found.
        </p>
      )}

      <div style={{ display: "grid", gap: "12px", marginTop: "20px" }}>
        {schemes.map((scheme) => (
          <div key={scheme.id} style={styles.card}>
            <h4>{scheme.name}</h4>
            <p>For: {scheme.for}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  searchBtn: {
    padding: "12px 20px",
    background: "#1f3c88",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  filterBtn: {
    padding: "8px 16px",
    borderRadius: "20px",
    border: "1px solid #1f3c88",
    cursor: "pointer",
  },
  card: {
    padding: "15px",
    borderRadius: "8px",
    background: "#f5f7fb",
  },
};
