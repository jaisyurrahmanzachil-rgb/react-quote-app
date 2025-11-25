// src/components/Particles.jsx
import { useEffect, useRef } from "react";

/**
 * Minimal particles: sedikit emoji (8-12) dengan ukuran kecil,
 * opacity rendah, slow float. pointer-events-none agar tidak ganggu UI.
 */
export default function Particles({ emoji }) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    container.innerHTML = "";

    if (!emoji) return;

    const count = 10; // minimal
    const elems = [];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "particle";
      el.textContent = emoji;
      // random small size and position
      const size = 12 + Math.floor(Math.random() * 18);
      el.style.fontSize = `${size}px`;
      el.style.left = `${10 + Math.random() * 80}%`;
      el.style.top = `${10 + Math.random() * 80}%`;
      el.style.opacity = `${0.15 + Math.random() * 0.35}`;
      el.style.transform = `translateY(0)`;
      container.appendChild(el);
      elems.push(el);
    }

    // cleanup on unmount/change
    return () => {
      container.innerHTML = "";
    };
  }, [emoji]);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 -z-10"
    />
  );
}
