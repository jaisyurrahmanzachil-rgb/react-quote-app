// src/components/QuoteCard.jsx
import { motion } from "framer-motion";

export default function QuoteCard({ quote }) {
  if (!quote) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.35 }}
      className="max-w-xl mx-auto p-6 rounded-2xl bg-white/10 backdrop-blur-md shadow-lg mt-6 text-white"
    >
      <p className="text-2xl mb-4 italic">“{quote.text}”</p>
      <p className="text-right text-lg">— {quote.author}</p>
    </motion.div>
  );
}
