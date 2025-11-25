// src/App.jsx
import { useState } from "react";
import MoodSelector from "./components/MoodSelector";
import QuoteCard from "./components/QuoteCard";
import Particles from "./components/Particles";
import { useQuote } from "./hooks/useQuote";
import { getMoodBackground } from "./utils/moodColors";

export default function App() {
  const [selectedMood, setSelectedMood] = useState("");
  const { quote, loading, error, fetchQuote } = useQuote();

  const moodEmoji = {
    happy: "😊",
    sad: "💧",
    calm: "🍃",
    angry: "🔥",
    inspired: "✨",
    neutral: "🌙",
  };

  const handleGenerate = async () => {
    // gunakan API (ZenQuotes returns random, mood cannot be passed)
    // still: we call fetchQuote() to get a quote from API
    await fetchQuote();
  };

  return (
    <div
      className={`relative min-h-screen flex flex-col items-center justify-center px-6 py-10 bg-gradient-to-br transition-all duration-700 ease-in-out ${getMoodBackground(
        selectedMood
      )}`}
    >
      {/* Particle low-distraction */}
      <Particles emoji={moodEmoji[selectedMood]} />

      <h1 className="text-4xl font-bold mb-6 text-white drop-shadow-lg">Mood Quotes</h1>

      <p className="mb-4 text-sm text-white/90">Pilih mood (emoji) lalu tekan Generate</p>

      <MoodSelector selectedMood={selectedMood} setSelectedMood={setSelectedMood} />

      <div className="mt-6 flex gap-4">
        <button
          onClick={handleGenerate}
          className="px-6 py-2 rounded-lg bg-black text-white shadow"
          aria-disabled={loading}
        >
          {loading ? "Loading..." : "Generate"}
        </button>

        <button
          onClick={() => { setSelectedMood(""); }}
          className="px-6 py-2 rounded-lg bg-white/30 text-white"
        >
          Reset Mood
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-red-200">{error}</p>}

      {quote && <QuoteCard quote={quote} />}
    </div>
  );
}
