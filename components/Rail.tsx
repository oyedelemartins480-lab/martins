"use client";
import { Children, useRef, useState, type ReactNode } from "react";

/** Mobile: swipeable snap row with peeking next card and dots. Desktop (sm+): normal grid. */
export function Rail({ children, className = "sm:grid-cols-2", label }: { children: ReactNode; className?: string; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [i, setI] = useState(0);
  const items = Children.toArray(children);
  const onScroll = () => {
    const el = ref.current; if (!el) return;
    const first = el.children[0] as HTMLElement | undefined; if (!first) return;
    const step = first.offsetWidth + 12;
    setI(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
  };
  return (
    <div>
      <ul ref={ref} onScroll={onScroll} aria-label={label}
        className={`no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:gap-4 sm:overflow-visible sm:px-0 ${className}`}>
        {items.map((c, k) => (
          <li key={k} className="w-[84%] shrink-0 snap-start scroll-ml-5 sm:w-auto sm:shrink">{c}</li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-center gap-2 sm:hidden" aria-hidden>
        {items.map((_, k) => (
          <span key={k} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-white" : "w-1.5 bg-white/25"}`} />
        ))}
      </div>
    </div>
  );
}
