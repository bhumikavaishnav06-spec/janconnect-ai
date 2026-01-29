import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Filters from "./components/Filters";
import ChatBox from "./components/ChatBox";
import AnalyticsDashboard from "./components/AnalyticsDashboard";

export default function MainApp() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("en");
  const [category, setCategory] = useState("all");

  return (
    <>
      <Navbar language={language} setLanguage={setLanguage} />

      <Hero
        query={query}
        setQuery={setQuery}
        language={language}
      />

      <Filters
        category={category}
        setCategory={setCategory}
      />

      <main className="content">
        <ChatBox
          query={query}
          language={language}
          category={category}
        />
        
      </main>
    </>
  );
}
