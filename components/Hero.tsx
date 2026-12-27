import { Photo } from "./Photo";
import { WordReveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="absolute inset-0 overflow-hidden"><div data-drift="-90" className="absolute -inset-y-16 inset-x-0"><Photo k="sunset" eager pos="62% 60%" className="hero-sky" /></div></div>
      <div aria-hidden className="hero-shade" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/martins.webp" alt="Martins Oyedele in a plaid jacket, shirt and tie" width={827} height={999} fetchPriority="high" className="hero-me" />
      <div aria-hidden className="hero-floor" />
      <div className="hero-copy">
        <WordReveal text="Every problem in Africa is a growth opportunity waiting for a builder."
          className="font-display text-[clamp(2.3rem,10.4vw,3.3rem)] font-black leading-[0.98] lg:text-[clamp(3.4rem,5.5vw,6rem)]" />
        <p className="hero-in mt-5 max-w-xl text-[1.02rem] leading-relaxed text-white/85 sm:text-xl lg:mt-8">
          I&apos;m Oyedele Martins Samuel, a computer science student in Lagos building technology for Africa&apos;s biggest pain points.
        </p>
        <div className="hero-in mt-6 flex gap-3 lg:mt-10">
          <a href="#work" className="btn-primary max-sm:flex-1 max-sm:!px-3">See my work</a>
          <a href="#partner" className="btn-ghost max-sm:flex-1 max-sm:!px-3">Partner with me</a>
        </div>
      </div>
    </section>
  );
}
