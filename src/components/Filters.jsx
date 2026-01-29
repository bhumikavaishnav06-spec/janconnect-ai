export default function Filters({ category, setCategory }) {
  const categories = [
    "all",
    "women",
    "education",
    "farmer",
    "health",
    "employment",
    "senior"
  ];

  return (
    <div className="filters-bar">
      {categories.map((cat) => (
        <button
          key={cat}
          className={category === cat ? "filter active" : "filter"}
          onClick={() => setCategory(cat)}
        >
          {cat.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
