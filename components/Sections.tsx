import { Reveal, WordReveal } from "./Reveal";
import { SITE } from "@/lib/site";
import { Rail } from "./Rail";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-subtle)]">{children}</p>;
}

export function Belief() {
  const lines = [
    "Africa is the future.",
    "We, its own people, must invest in it and help shape what it becomes.",
    "The next generation of the world's problem solvers and innovators will come from here.",
    "Our job is to build the environment that breeds them.",
  ];
  return (
    <section id="belief" className="relative mx-auto max-w-6xl px-5 py-16 sm:py-40">
      <Reveal><Eyebrow>What I believe</Eyebrow></Reveal>
      <div className="space-y-4 sm:space-y-6">
        {lines.map((l, i) => (
          <Reveal key={l} delay={i * 0.08}>
            <p className={`font-display font-bold leading-[1.12] ${i === 0 ? "text-[clamp(2rem,5.5vw,4rem)] text-white" : "max-w-4xl text-[clamp(1.25rem,2.6vw,2rem)] text-[var(--color-muted)]"}`}>{l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

type Problem = { title: string; body: string; proof?: { label: string; href: string }[]; note?: { label: string; href: string } };
const PROBLEMS: Problem[] = [
  {
    title: "Food and farmland",
    body: "Africa has some of the world's most farmable land, yet food scarcity persists.",
    note: { label: "Exploring: Arvest", href: "https://arvest-ten.vercel.app" },
  },
  {
    title: "Value lost after harvest",
    body: "We grow exceptional produce but lack the processing, storage and conversion infrastructure to turn it into value.",
    note: { label: "Exploring: Arvest", href: "https://arvest-ten.vercel.app" },
  },
  {
    title: "Money and trust",
    body: "Unreliable data and safety systems cost people money, records and trust.",
    proof: [
      { label: "Checkam", href: "https://checkam.wmars.live" },
      { label: "Billam", href: "https://billam-six.vercel.app" },
    ],
  },
  {
    title: "Access to opportunity",
    body: "Talent is everywhere. Deadlines, information and access are not.",
    proof: [{ label: "Runway", href: "https://runway-tau-bay.vercel.app" }],
  },
];

export function Problems() {
  return (
    <section id="problems" className="mx-auto max-w-6xl px-5 pb-16 sm:pb-40">
      <Reveal><Eyebrow>The problems I&apos;m going after</Eyebrow></Reveal>
      <WordReveal as="h2" text="Pain points worth solving." className="font-display mb-8 sm:mb-12 max-w-3xl text-[clamp(1.9rem,4.5vw,3.2rem)] font-extrabold leading-[1.05]" />
      <Reveal><Rail label="Problems">
        {PROBLEMS.map((p, i) => (
          <article key={p.title} className="card flex h-full min-h-[17rem] flex-col p-6 sm:p-7">
              <span className="font-display text-sm text-[var(--color-subtle)]">0{i + 1}</span>
              <h3 className="font-display mt-6 text-2xl font-bold">{p.title}</h3>
              <p className="mt-3 flex-1 text-[var(--color-muted)]">{p.body}</p>
              {p.proof && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.proof.map((x) => (
                    <a key={x.label} href={x.href} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center rounded-full border border-[var(--color-line)] px-4 text-sm font-medium hover:border-[#6a6a75]">
                      {x.label} <span aria-hidden className="ml-1.5">↗</span>
                    </a>
                  ))}
                </div>
              )}
              {p.note && (
                <a href={p.note.href} target="_blank" rel="noopener" className="mt-6 inline-flex min-h-10 items-center text-sm text-[var(--color-subtle)] underline-offset-4 hover:text-white hover:underline">
                  {p.note.label} <span aria-hidden className="ml-1">↗</span>
                </a>
              )}
            </article>
        ))}
      </Rail></Reveal>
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
    <section id="build" className="border-y border-[var(--color-line)] bg-[var(--color-surface)]/50">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-36">
        <Reveal><Eyebrow>How I build</Eyebrow></Reveal>
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="bg-[var(--color-bg)] p-5 sm:p-7">
              <Reveal delay={i * 0.07} className="flex items-start gap-4 sm:block">
                <span className="font-display w-8 shrink-0 text-3xl font-extrabold text-white/25 sm:w-auto sm:text-4xl">{i + 1}</span>
                <div><h3 className="font-display text-lg font-bold sm:mt-6 sm:text-xl">{t}</h3>
                <p className="mt-1 text-[var(--color-muted)]">{d}</p></div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const WORK = [
  { name: "Checkam", status: "Live MVP", live: true, href: "https://checkam.wmars.live", repo: "checkam", body: "Paste a link or a text message and find out if it's a scam and why, in English or Nigerian Pidgin." },
  { name: "Billam", status: "Early-stage", live: true, href: "https://billam-six.vercel.app", repo: "billam", body: "Invoicing for Nigerian small businesses. Send an invoice in about 60 seconds, and customers pay through the same link." },
  { name: "Runway", status: "Live", live: true, href: "https://runway-tau-bay.vercel.app", repo: "runway", body: "A countdown board for scholarships, grants, fellowships and hackathons, so no deadline gets missed." },
  { name: "ProblemRadar", status: "Live tracker", live: true, href: "https://github.com/oyedelemartins480-lab/problemradar", repo: "problemradar", body: "Aggregates sector and company blogs to surface real problems worth solving." },
];

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-16 sm:py-40">
      <Reveal><Eyebrow>Proof</Eyebrow></Reveal>
      <WordReveal as="h2" text="Things I've shipped." className="font-display mb-8 sm:mb-12 text-[clamp(1.9rem,4.5vw,3.2rem)] font-extrabold leading-[1.05]" />
      <Reveal><Rail label="Projects">
        {WORK.map((w) => (
          <article key={w.name} className="card group flex h-full min-h-[16rem] flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold">{w.name}</h3>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-3 py-1 text-xs text-[var(--color-muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-ok)]" />{w.status}
                </span>
              </div>
              <p className="mt-4 flex-1 text-[var(--color-muted)]">{w.body}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={w.href} target="_blank" rel="noopener" className="btn-ghost !min-h-11 !px-4 !text-sm">Open {w.name} <span aria-hidden>↗</span></a>
                <a href={`${SITE.socials.github}/${w.repo}`} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center px-3 text-sm text-[var(--color-subtle)] hover:text-white">Code</a>
              </div>
            </article>
        ))}
      </Rail></Reveal>
      <Reveal>
        <p className="mt-8 text-[var(--color-muted)]">
          More on <a className="underline underline-offset-4 hover:text-white" href={SITE.socials.github} target="_blank" rel="noopener">GitHub</a> and in my{" "}
          <a className="underline underline-offset-4 hover:text-white" href={SITE.portfolio}>portfolio</a>.
        </p>
      </Reveal>
    </section>
  );
}

export function Future() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--color-line)]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_80%_at_80%_50%,rgba(255,255,255,0.06),transparent_70%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-24 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Reveal><Eyebrow>Where this is going</Eyebrow></Reveal>
          <WordReveal as="h2" text="Bigger than one person." className="font-display text-[clamp(1.9rem,4.5vw,3.2rem)] font-extrabold leading-[1.05]" />
          <Reveal delay={0.2}><p className="mt-5 max-w-xl text-lg text-[var(--color-muted)]">Wmars is the company I&apos;m building to take this beyond one person. Coming soon.</p></Reveal>
        </div>
        <Reveal delay={0.3} className="md:justify-self-end">
          <a href={SITE.company} className="btn-ghost">Follow Wmars <span aria-hidden>→</span></a>
        </Reveal>
      </div>
    </section>
  );
}

export function Writing() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div>
            <Eyebrow>Writing</Eyebrow>
            <p className="font-display text-2xl font-bold">Notes from the build.</p>
            <p className="mt-2 text-[var(--color-muted)]">What I&apos;m learning, shipping and getting wrong, on my portfolio.</p>
          </div>
          <a href={SITE.writing} className="btn-ghost shrink-0">Read my writing <span aria-hidden>→</span></a>
        </div>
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
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-subtle)]">Martins Oyedele is a computer science student at the University of Lagos (UNILAG), Nigeria, building fintech and agritech tools such as Checkam, Billam and Runway for African problems.</p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm sm:flex sm:flex-wrap sm:gap-x-2 sm:gap-y-1">
          {links.map(([n, h]) => (
            <li key={n}><a href={h} target="_blank" rel="me noopener" className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[var(--color-line)] px-3 text-[var(--color-muted)] hover:text-white sm:w-auto sm:border-0 sm:justify-start">{n}</a></li>
          ))}
          <li><a href={SITE.portfolio} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[var(--color-line)] px-3 text-[var(--color-muted)] hover:text-white sm:w-auto sm:border-0">Portfolio</a></li>
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-28 text-xs sm:pb-10 text-[var(--color-subtle)]">© {new Date().getFullYear()} Martins Oyedele. Building for Africa.</p>
    </footer>
  );
}
