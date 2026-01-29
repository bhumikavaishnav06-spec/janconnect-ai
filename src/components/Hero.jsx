import VoiceInput from "./VoiceInput";

export default function Hero({ query, setQuery, language }) {
  return (
    <section className="hero">
      <h1>
        {language === "en"
          ? "Access Government Schemes Easily"
          : "सरकारी योजनाओं की जानकारी आसानी से पाएं"}
      </h1>

      <div className="hero-search">
        <input
          type="text"
          placeholder={
            language === "en"
              ? "Search schemes (e.g. women, student, farmer)"
              : "योजना खोजें (जैसे महिला, छात्र, किसान)"
          }
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          className="search-btn"
          onClick={() => setQuery(query)}
        >
          🔍 Search
        </button>

        <VoiceInput setQuery={setQuery} language={language} />
      </div>
    </section>
  );
}
