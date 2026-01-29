import schemes from "../data/schemes.json";

export default function ChatBox({ query, category }) {
  // Always keep query safe
  const safeQuery = typeof query === "string" ? query.toLowerCase().trim() : "";

  const filteredSchemes = Array.isArray(schemes)
    ? schemes.filter((scheme) => {
        if (!scheme) return false;

        const title = scheme.title ? scheme.title.toLowerCase() : "";
        const description = scheme.description
          ? scheme.description.toLowerCase()
          : "";
        const schemeCategory = scheme.category
          ? scheme.category.toLowerCase()
          : "";

        // Category filter
        if (category && category !== "all" && schemeCategory !== category) {
          return false;
        }

        // Search filter
        if (!safeQuery) return true;

        return (
          title.includes(safeQuery) ||
          description.includes(safeQuery) ||
          schemeCategory.includes(safeQuery)
        );
      })
    : [];

  return (
    <div style={{ marginTop: 30 }}>
      {filteredSchemes.length === 0 ? (
        <p>No schemes found.</p>
      ) : (
        filteredSchemes.map((scheme) => (
          <div
            key={scheme.id}
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 12,
              marginBottom: 15,
              boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
            }}
          >
            <h3>{scheme.title || "Untitled Scheme"}</h3>
            <p>{scheme.description || "No description available."}</p>

            <p>
              <strong>Eligibility:</strong>{" "}
              {scheme.eligibility || "Not specified"}
            </p>

            <p>
              <strong>Documents:</strong>{" "}
              {Array.isArray(scheme.documents)
                ? scheme.documents.join(", ")
                : "Not specified"}
            </p>

            {scheme.link && (
              <a href={scheme.link} target="_blank">
                Apply Now →
              </a>
            )}
          </div>
        ))
      )}
    </div>
  );
}
