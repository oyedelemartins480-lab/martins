"use client";
import { useEffect } from "react";

/** One small scroll engine: parallax on [data-drift], reading light on [data-lines], step light on [data-steps]. */
export function Motion() {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const drift = [...document.querySelectorAll<HTMLElement>("[data-drift]")];
    const lines = [...document.querySelectorAll<HTMLElement>("[data-lines]")];
    const steps = [...document.querySelectorAll<HTMLElement>("[data-steps]")];
    if (still) { lines.forEach((l) => l.style.setProperty("--p", "1")); return; }
    let raf = 0;
    const run = () => {
      const h = window.innerHeight;
      for (const el of drift) {
        const b = el.parentElement!.getBoundingClientRect(); if (b.bottom < -80 || b.top > h + 80) continue;
        const c = (b.top + b.height / 2 - h / 2) / h; el.style.translate = `0 ${(c * -Number(el.dataset.drift)).toFixed(1)}px`;
      }
      for (const el of lines) {
        const b = el.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -b.top / (b.height - h))); const n = el.querySelectorAll<HTMLElement>("[data-w]");
        const lit = p * 1.18 * n.length; n.forEach((w, i) => { w.style.opacity = String(Math.min(1, Math.max(0.2, lit - i + 0.2))); });
      }
      for (const el of steps) [...el.children].forEach((c) => { const b = c.getBoundingClientRect(); const m = b.top + b.height / 2; c.classList.toggle("on", m > h * 0.24 && m < h * 0.76); });
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(run); };
    run(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return null;
}
