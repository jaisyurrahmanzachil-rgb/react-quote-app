// src/components/MoodSelector.jsx
const moods = [
  { id: "happy", emoji: "😊", label: "Bahagia" },
  { id: "sad", emoji: "😢", label: "Sedih" },
  { id: "calm", emoji: "😌", label: "Tenang" },
  { id: "angry", emoji: "😡", label: "Marah" },
  { id: "inspired", emoji: "✨", label: "Terinspirasi" },
  { id: "neutral", emoji: "😐", label: "Biasa" },
];

export default function MoodSelector({ selectedMood, setSelectedMood }) {
  return (
    <div className="flex gap-4 flex-wrap justify-center">
      {moods.map((m) => (
        <button
          aria-pressed={selectedMood === m.id}
          key={m.id}
          onClick={() => setSelectedMood(m.id)}
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all
            ${selectedMood === m.id ? "scale-105 bg-black/30 ring-2 ring-white/20" : "bg-white/20 hover:scale-105"}
            text-2xl`}
        >
          <span className="text-4xl">{m.emoji}</span>
          <span className="text-xs mt-1">{m.label}</span>
        </button>
      ))}
    </div>
  );
}
