import { useState, useEffect, useRef } from "react";
import { askAI, getAllSchemes } from "./api";

function Chatbot({ language = "en" }) {
  const isTelugu = language === "te";

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");

  const chatRef = useRef(null);
  const busyRef = useRef(false);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop =
        chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  async function sendMessage(e) {
    e?.preventDefault();

    const question = input.trim();

    if (!question || busyRef.current) return;

    busyRef.current = true;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: question }
    ]);

    setInput("");
    setLoading(true);

    try {
      const answer = await askAI(question, language);

      const cleanAnswer = answer.replace(/\*\*/g, "");

      let links = [];

      try {
        const schemes = await getAllSchemes();

        links = schemes.filter(
          (scheme) =>
            scheme.officialLink &&
            scheme.officialLink.startsWith("https://") &&
            cleanAnswer.includes(scheme.officialLink)
        );
      } catch {
        links = [];
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: cleanAnswer,
          language,
          links
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: isTelugu
            ? "AI సేవ ప్రస్తుతం అందుబాటులో లేదు. దయచేసి మళ్ళీ ప్రయత్నించండి."
            : "AI service is temporarily unavailable. Please try again.",
          language
        }
      ]);
    } finally {
      busyRef.current = false;
      setLoading(false);
    }
  }

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceStatus(
        "Voice recognition is not supported in this browser."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = isTelugu ? "te-IN" : "en-IN";
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
      setVoiceStatus(
        isTelugu ? "వింటున్నాను..." : "Listening..."
      );
    };

    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
      setVoiceStatus("");
    };

    recognition.onerror = () => {
      setListening(false);
      setVoiceStatus("Unable to recognize voice.");
    };

    recognition.onend = () => {
      setListening(false);
    };

    try {
      recognition.start();
    } catch {
      setListening(false);
      setVoiceStatus("Unable to start microphone.");
    }
  }

  function speak(text, messageLanguage) {
    if (!("speechSynthesis" in window)) {
      setVoiceStatus("Voice output is unavailable.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang =
      messageLanguage === "te" ? "te-IN" : "en-IN";

    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
  }

  return (
    <section className="chatbot-section" id="chatbot">
      <h2>
        🤖 {isTelugu
          ? "జనసేతు AI సహాయకుడు"
          : "JanSetu AI Assistant"}
      </h2>

      <div
        className="chat-box"
        ref={chatRef}
        aria-live="polite"
      >
        <div className="message bot">
          {isTelugu
            ? "నమస్తే! నేను మీకు ఎలా సహాయపడగలను?"
            : "Namaste! How can I help you today?"}
        </div>

        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.role}`}
          >
            <div style={{ whiteSpace: "pre-wrap" }}>
              {message.text}
            </div>

            {message.links?.map((scheme) => (
              <a
                key={scheme.id}
                href={scheme.officialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {scheme.name} ↗
              </a>
            ))}

            {message.role === "bot" && (
              <button
                className="speaker-btn"
                onClick={() =>
                  speak(message.text, message.language)
                }
              >
                🔊 {isTelugu ? "వినండి" : "Listen"}
              </button>
            )}
          </div>
        ))}

        {loading && (
          <div className="message bot">
            {isTelugu
              ? "ఆలోచిస్తున్నాను..."
              : "Thinking..."}
          </div>
        )}
      </div>

      <form className="chat-input" onSubmit={sendMessage}>
        <input
          type="text"
          value={input}
          maxLength={1000}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            isTelugu
              ? "ప్రభుత్వ పథకాల గురించి అడగండి..."
              : "Ask about government schemes..."
          }
        />

        <button
          type="button"
          onClick={startListening}
          disabled={listening || loading}
          aria-label="Start microphone"
        >
          🎙️
        </button>

        <button
          type="submit"
          disabled={loading || !input.trim()}
        >
          {isTelugu ? "పంపండి" : "Send"}
        </button>
      </form>

      {voiceStatus && (
        <p className="voice-status">{voiceStatus}</p>
      )}

      <small>
        {isTelugu
          ? "Gemini AI ఆధారిత సహాయకుడు. అధికారిక వెబ్‌సైట్లలో వివరాలను ధృవీకరించండి. వ్యక్తిగత వివరాలను పంచుకోవద్దు."
          : "Powered by Gemini AI. Verify details on official government websites. Do not share sensitive personal information."}
      </small>
    </section>
  );
}

export default Chatbot;