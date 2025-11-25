// src/utils/moodColors.js
export const getMoodBackground = (mood) => {
  const map = {
    happy: "from-yellow-300 to-orange-400",
    sad: "from-blue-700 to-indigo-800",
    calm: "from-teal-400 to-cyan-600",
    angry: "from-red-600 to-rose-800",
    inspired: "from-purple-500 to-pink-600",
    neutral: "from-gray-200 to-gray-300",
  };
  return map[mood] || "from-white to-white";
};
