"use client";
import { useEffect, useState } from "react";

/** Thumb-zone action bar on phones. Appears after the hero, hides while the contact form is on screen. */
export function MobileBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atForm, setAtForm] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top"), form = document.getElementById("partner");
    const a = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0.15 });
    const b = new IntersectionObserver(([e]) => setAtForm(e.isIntersecting), { threshold: 0.12 });
    hero && a.observe(hero); form && b.observe(form);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  const show = pastHero && !atForm;
  return (
    <div aria-hidden={!show} className={`fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-all duration-300 sm:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"}`}
      style={{ background: "linear-gradient(to top, #0a0a0b 55%, transparent)" }}>
      <div className="flex gap-2">
        <a href="#work" tabIndex={show ? 0 : -1} className="btn-ghost !min-h-12 flex-1 bg-[#0a0a0b]">See my work</a>
        <a href="#partner" tabIndex={show ? 0 : -1} className="btn-primary !min-h-12 flex-[1.3]">Partner with me</a>
      </div>
    </div>
  );
}
