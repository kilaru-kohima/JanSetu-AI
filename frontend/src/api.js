const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const API_URL = `${BASE_URL}/api/schemes`;

const CHAT_URL = `${BASE_URL}/api/chat`;

export async function getAllSchemes() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch schemes");
  }

  return response.json();
}

export async function getSchemesByCategory(category) {
  const response = await fetch(
    `${API_URL}/category/${encodeURIComponent(category)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch category");
  }

  return response.json();
}

export async function askAI(question, language = "en") {
  const response = await fetch(CHAT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      question,
      language
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.answer || "AI request failed");
  }

  return data.answer;
}