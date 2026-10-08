"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const frame = document.querySelector<HTMLElement>("[data-hero-frame]");
    const hero = document.querySelector<HTMLElement>("#inicio");
    let inView = true;
    let animation = 0;
    let pointerX = 0;
    let pointerY = 0;
    const update = () => {
      animation = 0;
      if (!frame || !hero) return;
      if (preference.matches || !pointer.matches) {
        frame.style.removeProperty("--hero-scale");
        frame.style.removeProperty("--hero-shift");
        frame.style.removeProperty("--pointer-x");
        frame.style.removeProperty("--pointer-y");
        return;
      }
      if (!inView) return;
      const progress = Math.min(
        1,
        Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight),
      );
      frame.style.setProperty("--hero-scale", String(1 - progress * 0.035));
      frame.style.setProperty("--hero-shift", `${progress * -24}px`);
      frame.style.setProperty("--pointer-x", `${pointerX}px`);
      frame.style.setProperty("--pointer-y", `${pointerY}px`);
    };
    const schedule = () => {
      if (!animation) animation = requestAnimationFrame(update);
    };
    const move = (event: PointerEvent) => {
      if (preference.matches || !pointer.matches || !frame) return;
      const bounds = frame.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 6;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 6;
      schedule();
    };
    const reset = () => {
      pointerX = 0;
      pointerY = 0;
      schedule();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) {
            inView = entry.isIntersecting;
            if (inView) schedule();
          }
        }
      },
      { threshold: 0.12 },
    );
    if (hero) observer.observe(hero);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    preference.addEventListener("change", schedule);
    pointer.addEventListener("change", schedule);
    frame?.addEventListener("pointermove", move, { passive: true });
    frame?.addEventListener("pointerleave", reset);
    schedule();
    return () => {
      cancelAnimationFrame(animation);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", schedule);
      pointer.removeEventListener("change", schedule);
      frame?.removeEventListener("pointermove", move);
      frame?.removeEventListener("pointerleave", reset);
    };
  }, []);
  return null;
}
