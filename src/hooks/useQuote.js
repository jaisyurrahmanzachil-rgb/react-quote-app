// src/hooks/useQuote.js
import { useState } from "react";

/**
 * fetch dari ZenQuotes (random). ZenQuotes mengembalikan array.
 * Kita ambil entry pertama dan map ke { text, author }.
 */
export function useQuote() {
  const [quote, setQuote] = useState(null); // { text, author }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("https://zenquotes.io/api/random");
      // jika gagal akan throw di network
      const data = await res.json();
      // ZenQuotes biasanya mengembalikan array seperti [{ q: "...", a: "Author", h: "<blockquote>..." }]
      const item = Array.isArray(data) ? data[0] : data;
      const mapped = {
        text: item.q || item.quote || "No quote found",
        author: item.a || item.author || "Unknown",
      };
      setQuote(mapped);
    } catch (err) {
      console.error("fetchQuote error:", err);
      setError("Gagal mengambil quote dari API.");
      // fallback lokal minimal
      setQuote({
        text: "Everything will be okay — take a breath.",
        author: "Anonim",
      });
    } finally {
      setLoading(false);
    }
  };

  return { quote, loading, error, fetchQuote, setQuote };
}
