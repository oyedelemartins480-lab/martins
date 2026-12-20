import { Particles } from "./Particles";
import { WordReveal, Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden sm:items-center">
      <Particles />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_40%,rgba(255,255,255,0.07),transparent_70%),linear-gradient(to_bottom,transparent_60%,#0a0a0b)]" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-8 pt-28 sm:pb-16">
        <Reveal delay={0.1}>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-3 py-1.5 text-xs text-[var(--color-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ok)]" /> Lagos, Nigeria · Building in public
          </p>
        </Reveal>
        <WordReveal
          text="Every problem in Africa is a growth opportunity waiting for a builder."
          className="font-display max-w-5xl text-[clamp(2.55rem,7.4vw,5.6rem)] font-extrabold leading-[1.02]"
        />
        <Reveal delay={0.5}>
          <p className="mt-6 max-w-2xl text-base sm:mt-8 sm:text-xl text-[var(--color-muted)] sm:text-xl">
            I&apos;m Oyedele Martins Samuel, a computer science student in Lagos, Nigeria, building technology for
            Africa&apos;s biggest pain points, from fintech to agritech and beyond.
          </p>
        </Reveal>
        <Reveal delay={0.65}>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <a href="#work" className="btn-primary">See my work</a>
            <a href="#partner" className="btn-ghost">Partner with me</a>
          </div>
        </Reveal>
      </div>
      <a href="#belief" aria-label="Scroll to next section" className="absolute bottom-6 left-1/2 hidden h-12 w-12 -translate-x-1/2 items-center justify-center text-[var(--color-subtle)] sm:flex">
        <span className="block h-8 w-px animate-pulse bg-gradient-to-b from-transparent to-white/60" />
      </a>
    </section>
  );
}
