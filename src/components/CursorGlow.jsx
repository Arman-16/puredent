import { useEffect } from "react";

export default function CursorGlow() {
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");

    window.addEventListener("mousemove", (e) => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
  }, []);

  return (
    <div
      id="cursor-glow"
      className="
        pointer-events-none fixed top-0 left-0
        w-40 h-40 rounded-full
        bg-teal-400/20 blur-3xl
        -translate-x-1/2 -translate-y-1/2
        transition-transform duration-75
        z-50
      "
    />
  );
}
