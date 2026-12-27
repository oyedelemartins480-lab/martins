import { Reveal, WordReveal } from "./Reveal";
import { Photo } from "./Photo";
import { SITE } from "@/lib/site";
import type { PhotoKey } from "@/lib/photos";

const BELIEF = ["Africa is the future.", "We, its own people, must invest in it and help shape what it becomes.", "The next generation of the world's problem solvers and innovators will come from here.", "Our job is to build the environment that breeds them."];

/** The page holds still while the words light up one by one over Lagos in the rain. */
export function Belief() {
  return (
    <section id="belief" data-lines className="relative h-[260vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0"><Photo k="danfo" pos="28% 50%" className="brightness-[.34] saturate-[1.15]" /></div>
        <h2 className="relative mx-auto w-full max-w-6xl px-5">
          {BELIEF.map((l, i) => (
            <span key={l} className={`font-display block ${i === 0 ? "text-[clamp(2.9rem,9.5vw,7.5rem)] font-black leading-[0.95]" : "mt-5 max-w-4xl text-[clamp(1.35rem,3.1vw,2.5rem)] font-extrabold leading-[1.16] sm:mt-7"}`}>
              {l.split(" ").map((w, k) => <span key={k} data-w>{w} </span>)}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}

type Link = { label: string; href: string };
const ARVEST: Link = { label: "Exploring: Arvest", href: "https://arvest-ten.vercel.app" };
const PROBLEMS: { title: string; body: string; pic: PhotoKey; pos?: string; links: Link[] }[] = [
  { title: "Food and farmland", body: "Africa has some of the world's most farmable land, yet food scarcity persists.", pic: "planting", pos: "50% 60%", links: [ARVEST] },
  { title: "Value lost after harvest", body: "We grow exceptional produce but lack the processing, storage and conversion infrastructure to turn it into value.", pic: "produce", links: [ARVEST] },
  { title: "Money and trust", body: "Unreliable data and safety systems cost people money, records and trust.", pic: "market", links: [{ label: "Checkam", href: "https://checkam.wmars.live" }, { label: "Billam", href: "https://billam-six.vercel.app" }] },
  { title: "Access to opportunity", body: "Talent is everywhere. Deadlines, information and access are not.", pic: "code", pos: "40% 50%", links: [{ label: "Runway", href: "https://runway-tau-bay.vercel.app" }] },
];

export function Problems() {
  return (
    <section id="problems" className="pt-20 sm:pt-36">
      <div className="mx-auto max-w-6xl px-5">
        <WordReveal as="h2" text="Pain points worth solving." className="font-display max-w-3xl text-[clamp(2.4rem,6.4vw,5rem)] font-black leading-[1]" />
      </div>
      <div className="mt-8 sm:mt-14">
        {PROBLEMS.map((p, i) => (
          <article key={p.title} className={`frame ${i % 2 ? "flip" : ""}`}>
            <div className="frame-pic"><div data-drift="60" className="absolute -inset-y-10 inset-x-0"><Photo k={p.pic} pos={p.pos} sizes="(min-width: 900px) 66vw, 100vw" /></div></div>
            <div className="frame-text">
              <h3 className="font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-black leading-[1.02]">{p.title}</h3>
              <p className="mt-4 text-lg text-[var(--color-muted)]">{p.body}</p>
              <div className="mt-6 flex flex-wrap gap-2">{p.links.map((x) => <a key={x.label} href={x.href} target="_blank" rel="noopener" className="pill">{x.label}</a>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Method() {
  const steps = [
    ["Name the pain.", "Who does it affect? Start there, always."],
    ["Find the cheapest, safest fix.", "Affordable, safe and built for real conditions."],
    ["Ship.", "Real users beat perfect plans."],
    ["Build in public.", "Every win and every miss, where people can see it."],
  ];
  return (
    <section id="build" className="mx-auto max-w-6xl scroll-mt-10 px-5 py-20 sm:py-36">
      <h2 className="text-lg font-semibold text-[var(--color-muted)]">How I build</h2>
      <ol data-steps className="mt-4 sm:mt-6">
        {steps.map(([t, d], i) => (
          <li key={t} className="step"><span className="font-display step-n">{i + 1}</span><h3 className="font-display text-[clamp(2rem,6.6vw,5.4rem)] font-black leading-[0.98]">{t}</h3><p>{d}</p></li>
        ))}
      </ol>
    </section>
  );
}

const WORK = [
  { name: "Checkam", status: "Live MVP", href: "https://checkam.wmars.live", repo: "checkam", bg: "#1f3bdb", body: "Paste a link or a text message and find out if it's a scam and why, in English or Nigerian Pidgin." },
  { name: "Billam", status: "Early-stage", href: "https://billam-six.vercel.app", repo: "billam", bg: "#4a3fd6", body: "Invoicing for Nigerian small businesses. Send an invoice in about 60 seconds, and customers pay through the same link." },
  { name: "Runway", status: "Live", href: "https://runway-tau-bay.vercel.app", repo: "runway", bg: "#0b6b5c", body: "A countdown board for scholarships, grants, fellowships and hackathons, so no deadline gets missed." },
  { name: "ProblemRadar", status: "Live tracker", href: "https://github.com/oyedelemartins480-lab/problemradar", repo: "problemradar", bg: "#b8500f", body: "Aggregates sector and company blogs to surface real problems worth solving." },
];

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-10 px-5 pb-20 sm:pb-36">
      <WordReveal as="h2" text="Things I've shipped." className="font-display text-[clamp(2.4rem,6.4vw,5rem)] font-black leading-[1]" />
      <div className="work-grid">
        {WORK.map((w) => (
          <article key={w.name} className="work group">
            <a href={w.href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden className="work-stage" style={{ background: w.bg }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/shots/${w.repo}.webp`} alt="" width={1280} height={800} loading="lazy" className="work-wide" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/shots/${w.repo}-phone.webp`} alt="" width={640} height={1385} loading="lazy" className="work-phone" />
            </a>
            <div className="mt-5 flex items-baseline justify-between gap-4"><h3 className="font-display text-3xl font-black">{w.name}</h3><span className="text-sm text-[var(--color-muted)]">{w.status}</span></div>
            <p className="mt-2 text-[var(--color-muted)]">{w.body}</p>
            <div className="mt-4 flex gap-2"><a href={w.href} target="_blank" rel="noopener" className="pill">Open {w.name}</a><a href={`${SITE.socials.github}/${w.repo}`} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-[var(--color-muted)] hover:text-white">See the code</a></div>
          </article>
        ))}
      </div>
      <p className="mt-12 text-[var(--color-muted)]">
        More on <a className="underline underline-offset-4 hover:text-white" href={SITE.socials.github} target="_blank" rel="noopener">GitHub</a> and in my{" "}
        <a className="underline underline-offset-4 hover:text-white" href={SITE.portfolio}>portfolio</a>.
      </p>
    </section>
  );
}

export function Future() {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden">
      <div data-drift="90" className="absolute -inset-y-16 inset-x-0"><Photo k="skyline" pos="50% 70%" className="brightness-[.8]" /></div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#0a0a0b_6%,rgba(10,10,11,.55)_45%,transparent)]" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-52 sm:pb-20">
        <WordReveal as="h2" text="Bigger than one person." className="font-display max-w-4xl text-[clamp(2.7rem,8.6vw,7rem)] font-black leading-[0.95]" />
        <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-lg text-white/85">wmars is what I&apos;m building to take this beyond one person: many hands, building for Africa in the open.</p>
          <a href={SITE.company} className="btn-primary max-sm:w-full">Visit wmars</a>
        </div>
      </div>
    </section>
  );
}

export function Writing() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:pb-28">
      <Reveal>
        <a href={SITE.writing} className="group flex items-center justify-between gap-6 border-y border-[var(--color-line)] py-8 sm:py-12">
          <span><span className="font-display block text-[clamp(1.8rem,4.6vw,3.4rem)] font-black leading-none">Notes from the build.</span><span className="mt-3 block text-[var(--color-muted)]">What I&apos;m learning, shipping and getting wrong.</span></span>
          <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#ececef] text-[#0a0a0b] transition-transform duration-300 group-hover:translate-x-2"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
        </a>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const s = SITE.socials;
  const links: [string, string][] = [["GitHub", s.github], ["LinkedIn", s.linkedin], ["Instagram", s.instagram], ["X", s.x], ["YouTube", s.youtube], ["All my links", s.links]];
  return (
    <footer className="border-t border-[var(--color-line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:flex-row md:items-start md:justify-between">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mars-logo.svg" alt="MARS" width={140} height={53} className="h-10 w-auto" />
          <p className="font-display mt-3 text-lg font-extrabold">Martins Oyedele</p>
          <p className="mt-1 text-sm text-[var(--color-subtle)]">Oyedele Martins Samuel · Lagos, Nigeria</p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm sm:flex sm:flex-wrap sm:gap-x-2 sm:gap-y-1">
          {links.map(([n, h]) => (
            <li key={n}><a href={h} target="_blank" rel="me noopener" className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[var(--color-line)] px-3 text-[var(--color-muted)] hover:text-white sm:w-auto sm:border-0 sm:justify-start">{n}</a></li>
          ))}
          <li><a href={SITE.portfolio} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[var(--color-line)] px-3 text-[var(--color-muted)] hover:text-white sm:w-auto sm:border-0">Portfolio</a></li>
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-28 text-xs sm:pb-10 text-[var(--color-subtle)]">© {new Date().getFullYear()} Martins Oyedele. Building for Africa. Photos from Unsplash.</p>
    </footer>
  );
}
