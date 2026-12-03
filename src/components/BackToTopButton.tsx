"use client";

import { useEffect, useState } from "react";

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let wasVisible = false;

    const updateVisibility = () => {
      const shouldBeVisible = window.scrollY > 240;
      if (shouldBeVisible !== wasVisible) {
        wasVisible = shouldBeVisible;
        setIsVisible(shouldBeVisible);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <a
      aria-hidden={!isVisible}
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 z-50 grid size-12 place-items-center rounded-full border border-cyan-200/30 bg-slate-950/85 text-xl text-cyan-100 shadow-[0_8px_30px_#00000066] backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-cyan-100 hover:bg-cyan-200 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 motion-reduce:transition-none ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
      href="#top"
      tabIndex={isVisible ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
    </a>
  );
}
