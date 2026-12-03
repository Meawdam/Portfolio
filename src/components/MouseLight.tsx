"use client";

import { useEffect, useRef } from "react";

export default function MouseLight() {
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) {
      return;
    }

    let frame = 0;
    let x = 0;
    let y = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }

      x = event.clientX;
      y = event.clientY;

      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        if (lightRef.current) {
          lightRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          lightRef.current.style.opacity = "1";
        }

        frame = 0;
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(1px_1px_at_34px_32px,#dce7ff88_99%,transparent_100%),radial-gradient(1px_1px_at_112px_86px,#91dfff66_99%,transparent_100%)] bg-[length:190px_170px,250px_210px] opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_5%,#251d4e66,transparent_32rem),radial-gradient(ellipse_at_8%_38%,#102c4a55,transparent_38rem)]" />
      <div
        className="absolute left-0 top-0 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,#67e8f944_0%,#8b5cf633_35%,transparent_72%)] opacity-0 blur-[80px] mix-blend-screen transition-opacity duration-700 ease-out"
        ref={lightRef}
      />
    </div>
  );
}
