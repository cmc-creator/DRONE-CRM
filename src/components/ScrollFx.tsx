"use client";
import { useEffect } from "react";

export default function ScrollFx() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("lux-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("lux-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    const fill = document.querySelector(".lux-progress-fill") as HTMLElement | null;
    let onScroll: (() => void) | null = null;
    if (fill) {
      onScroll = () => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        fill.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    // Safety net: nothing stays invisible if the observer is interrupted.
    const fallback = setTimeout(() => {
      els.forEach((el) => el.classList.add("lux-in"));
    }, 1800);
    return () => {
      io.disconnect();
      clearTimeout(fallback);
      if (onScroll) window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
