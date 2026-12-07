
import { useState, useEffect } from "react";
import { getAllSchemes } from "./api";
import Eligibility from "./Eligibility";
import Chatbot from "./Chatbot";
import "./App.css";

const categories = [
  { value: "all", en: "All Categories", te: "అన్ని వర్గాలు", icon: "📋" },
  { value: "farmer", en: "Farmers", te: "రైతులు", icon: "🌾" },
  { value: "student", en: "Students", te: "విద్యార్థులు", icon: "🎓" },
  { value: "women", en: "Women", te: "మహిళలు", icon: "👩" },
  { value: "housing", en: "Housing", te: "గృహ నిర్మాణం", icon: "🏠" },
  { value: "senior", en: "Senior Citizens", te: "వృద్ధులు", icon: "👴" },
  { value: "employment", en: "Employment", te: "ఉపాధి", icon: "💼" },
  { value: "disability", en: "Disability", te: "దివ్యాంగులు", icon: "♿" },
  { value: "finance", en: "Finance", te: "ఆర్థిక సహాయం", icon: "💰" }
];

function App() {
  const [language, setLanguage] = useState("en");
  const [schemes, setSchemes] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const isTelugu = language === "te";

  useEffect(() => {
    getAllSchemes()
      .then((data) => {
        setSchemes(data);
        setError(false);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const filteredSchemes = schemes.filter((scheme) => {
    const query = search.trim().toLowerCase();

    const searchableText = [
      scheme.name,
      scheme.nameTelugu,
      scheme.description,
      scheme.descriptionTelugu,
      scheme.category,
      scheme.eligibility
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(query);

    const matchesCategory =
      category === "all" ||
      scheme.category?.toLowerCase() === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          🌐 JanSetu AI
        </div>

        <nav>
          <a href="#home">
            {isTelugu ? "హోమ్" : "Home"}
          </a>

          <a href="#schemes">
            {isTelugu ? "పథకాలు" : "Schemes"}
          </a>

          <a href="#eligibility">
            {isTelugu ? "అర్హత" : "Eligibility"}
          </a>

          <a href="#assistant">
            {isTelugu ? "సహాయకుడు" : "AI Assistant"}
          </a>
        </nav>

        <div className="language-switch">
          <button
            type="button"
            className={language === "en" ? "active" : ""}
            onClick={() => setLanguage("en")}
          >
            English
          </button>

          <button
            type="button"
            className={language === "te" ? "active" : ""}
            onClick={() => setLanguage("te")}
          >
            తెలుగు
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <h1>
          {isTelugu
            ? "పౌరులకు ప్రభుత్వ పథకాలను చేరువ చేయడం"
            : "Connecting Citizens to Government Benefits"}
        </h1>

        <p>
          {isTelugu
            ? "మీ భాషలో ప్రభుత్వ పథకాలు మరియు ప్రయోజనాలను తెలుసుకోండి."
            : "Discover government schemes and essential benefits in your own language."}
        </p>

        <button
          onClick={() =>
            document
              .getElementById("schemes")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          {isTelugu ? "పథకాలను చూడండి" : "Explore Schemes"}
        </button>
      </section>

      <section className="schemes-section" id="schemes">
        <h2>
          {isTelugu
            ? "ప్రభుత్వ పథకాలు"
            : "Explore Government Schemes"}
        </h2>

        <div className="scheme-filters">
          <input
            type="search"
            className="scheme-search"
            placeholder={
              isTelugu
                ? "ప్రభుత్వ పథకాలను వెతకండి..."
                : "Search government schemes..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.icon} {isTelugu ? item.te : item.en}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setSearch("");
              setCategory("all");
            }}
          >
            {isTelugu ? "రీసెట్" : "Reset"}
          </button>
        </div>

        {!loading && !error && (
          <p className="scheme-count">
            {filteredSchemes.length} / {schemes.length}{" "}
            {isTelugu ? "పథకాలు" : "schemes found"}
          </p>
        )}

        {loading && (
          <p>{isTelugu ? "లోడ్ అవుతోంది..." : "Loading schemes..."}</p>
        )}

        {error && (
          <p style={{ color: "red" }} role="alert">
            {isTelugu
              ? "సర్వర్‌కు కనెక్ట్ కాలేదు."
              : "Unable to load schemes. Check the backend server."}
          </p>
        )}

        {!loading && !error && filteredSchemes.length === 0 && (
          <div className="no-schemes">
            🔍 {isTelugu
              ? "పథకాలు కనుగొనబడలేదు."
              : "No matching schemes found."}
          </div>
        )}

        <div className="schemes-grid">
          {filteredSchemes.map((scheme) => {
            const categoryInfo = categories.find(
              (item) => item.value === scheme.category
            );

            return (
              <div className="scheme-card" key={scheme.id}>
                <div className="scheme-icon">
                  {categoryInfo?.icon || "📋"}
                </div>

                <span className="scheme-category-badge">
                  {isTelugu
                    ? categoryInfo?.te || scheme.category
                    : categoryInfo?.en || scheme.category}
                </span>

                <h3>
                  {isTelugu
                    ? scheme.nameTelugu || scheme.name
                    : scheme.name}
                </h3>

                <p>
                  {isTelugu
                    ? scheme.descriptionTelugu || scheme.description
                    : scheme.description}
                </p>

                <p>
                  <strong>
                    {isTelugu ? "అర్హత: " : "Eligibility: "}
                  </strong>
                  {scheme.eligibility}
                </p>

                <a
                  href={scheme.officialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {isTelugu
                    ? "అధికారిక వెబ్‌సైట్"
                    : "Official Website"} ↗
                </a>
              </div>
            );
          })}
        </div>
      </section>

      <Eligibility language={language} />

      <div id="assistant">
        <Chatbot language={language} />
      </div>

      <footer className="footer">
        <p>
          JanSetu AI | Independent Social Impact Hackathon Project
        </p>
        <p>
          {isTelugu
            ? "తుది అర్హతను అధికారిక ప్రభుత్వ వెబ్‌సైట్లలో తనిఖీ చేయండి."
            : "Verify final eligibility on official government websites."}
        </p>
      </footer>
    </div>
  );
}

export default App;
