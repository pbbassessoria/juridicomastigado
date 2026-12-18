"use client";

import { useEffect } from "react";

// Ativa a animação de entrada das seções. Sem JS, tudo aparece normalmente.
export default function Effects() {
  useEffect(() => {
    const root = document.querySelector(".lp-root");
    root?.classList.add("lp-js-on");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("lp-in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".lp-reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
