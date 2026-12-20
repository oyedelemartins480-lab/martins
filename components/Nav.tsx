import { SITE } from "@/lib/site";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#0a0a0b]/70 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-6xl sm:h-16 items-center justify-between px-5">
        <a href="#top" className="flex min-h-12 items-center gap-2.5 font-display text-base font-extrabold tracking-tight" aria-label="Martins Oyedele, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mars-m.svg" alt="" width={25} height={30} className="h-[30px] w-auto" />
          Martins Oyedele
        </a>
        <div className="flex items-center gap-1 text-sm">
          <a href="#work" className="hidden min-h-12 items-center px-3 text-[var(--color-muted)] hover:text-white sm:inline-flex">Work</a>
          <a href="#build" className="hidden min-h-12 items-center px-3 text-[var(--color-muted)] hover:text-white sm:inline-flex">How I build</a>
          <a href={SITE.portfolio} className="hidden min-h-12 items-center px-3 text-[var(--color-muted)] hover:text-white sm:inline-flex">Portfolio</a>
          <a href={SITE.portfolio} className="inline-flex min-h-12 items-center px-3 text-[var(--color-muted)] hover:text-white sm:hidden">Portfolio</a>
          <a href="#partner" className="btn-primary !hidden !min-h-10 !px-4 !text-sm sm:!inline-flex">Partner with me</a>
        </div>
      </nav>
    </header>
  );
}
