
import { useState } from "react";
import { getSchemesByCategory } from "./api";

function Eligibility({ language = "en" }) {
  const [age, setAge] = useState("");
  const [category, setCategory] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isTelugu = language === "te";

  const categories = [
    { value: "farmer", en: "Farmer", te: "రైతు" },
    { value: "student", en: "Student", te: "విద్యార్థి" },
    { value: "women", en: "Woman", te: "మహిళ" },
    { value: "housing", en: "Housing", te: "గృహ నిర్మాణం" },
    { value: "senior", en: "Senior Citizen", te: "వృద్ధులు" },
    { value: "employment", en: "Employment", te: "ఉపాధి" },
    { value: "disability", en: "Person with Disability", te: "దివ్యాంగులు" },
    { value: "finance", en: "Finance", te: "ఆర్థిక సహాయం" }
  ];

  const checkEligibility = async (e) => {
    e.preventDefault();

    setError("");
    setResults([]);
    setSearched(false);

    const userAge = Number(age);

    if (!age || !Number.isInteger(userAge) ||
        userAge < 1 || userAge > 120 || !category) {
      setError(
        isTelugu
          ? "సరైన వయస్సు మరియు వర్గాన్ని ఎంచుకోండి."
          : "Please enter a valid age and select a category."
      );
      return;
    }

    setLoading(true);

    try {
      const schemes = await getSchemesByCategory(category);

      const filteredSchemes = schemes.filter((scheme) => {
        const name = scheme.name.toLowerCase();

        if (name.includes("ayushman bharat for senior")) {
          return userAge >= 70;
        }

        if (name.includes("vridhavastha")) {
          return userAge >= 60;
        }

        if (
          name.includes("ujjwala") ||
          name.includes("vishwakarma")
        ) {
          return userAge >= 18;
        }

        return true;
      });

      setResults(filteredSchemes);
      setSearched(true);
    } catch {
      setError(
        isTelugu
          ? "పథకాలను పొందలేకపోయాము. మళ్ళీ ప్రయత్నించండి."
          : "Unable to fetch schemes. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetResults = () => {
    setResults([]);
    setSearched(false);
    setError("");
  };

  return (
    <section
      className="eligibility-section"
      id="eligibility"
    >
      <h2>
        {isTelugu
          ? "మీ అర్హతను తనిఖీ చేయండి"
          : "Check Your Eligibility"}
      </h2>

      <form
        className="eligibility-form"
        onSubmit={checkEligibility}
      >
        <label htmlFor="eligibility-age">
          {isTelugu ? "వయస్సు" : "Age"}
        </label>

        <input
          id="eligibility-age"
          type="number"
          placeholder={
            isTelugu
              ? "మీ వయస్సును నమోదు చేయండి"
              : "Enter your age"
          }
          value={age}
          min="1"
          max="120"
          onChange={(e) => {
            setAge(e.target.value);
            resetResults();
          }}
          disabled={loading}
          required
        />

        <label htmlFor="eligibility-category">
          {isTelugu ? "వర్గం" : "Category"}
        </label>

        <select
          id="eligibility-category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            resetResults();
          }}
          disabled={loading}
          required
        >
          <option value="">
            {isTelugu
              ? "వర్గాన్ని ఎంచుకోండి"
              : "Select category"}
          </option>

          {categories.map((item) => (
            <option
              key={item.value}
              value={item.value}
            >
              {isTelugu ? item.te : item.en}
            </option>
          ))}
        </select>

        <button type="submit" disabled={loading}>
          {loading
            ? isTelugu
              ? "వెతుకుతున్నాము..."
              : "Searching..."
            : isTelugu
              ? "నా పథకాలను కనుగొనండి"
              : "Find My Schemes"}
        </button>
      </form>

      {error && (
        <p role="alert" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {searched && (
        <div className="eligibility-result">
          <h3>
            {isTelugu
              ? "సరిపోలే ప్రభుత్వ పథకాలు"
              : "Potential Scheme Matches"}
          </h3>

          {results.length > 0 ? (
            <>
              <p>
                {results.length}{" "}
                {isTelugu
                  ? "పథకాలు కనుగొనబడ్డాయి"
                  : "scheme(s) found"}
              </p>

              {results.map((scheme) => (
                <div
                  className="scheme-card"
                  key={scheme.id}
                  style={{ marginTop: "15px" }}
                >
                  <h3>
                    {isTelugu
                      ? scheme.nameTelugu || scheme.name
                      : scheme.name}
                  </h3>

                  <p>
                    {isTelugu
                      ? scheme.descriptionTelugu ||
                        scheme.description
                      : scheme.description}
                  </p>

                  <p>
                    <strong>
                      {isTelugu
                        ? "అర్హత: "
                        : "Eligibility: "}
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
              ))}
            </>
          ) : (
            <p>
              {isTelugu
                ? "సరిపోలే పథకాలు కనుగొనబడలేదు."
                : "No matching schemes found in the current database."}
            </p>
          )}

          <small>
            {isTelugu
              ? "ఇవి ప్రాథమిక సూచనలు మాత్రమే. తుది అర్హతను అధికారిక వెబ్‌సైట్‌లో తనిఖీ చేయండి."
              : "These are preliminary recommendations. Verify final eligibility on official government websites."}
          </small>
        </div>
      )}
    </section>
  );
}

export default Eligibility;
