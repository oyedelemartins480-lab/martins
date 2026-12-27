"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

const ROLES = ["Co-builder", "Domain expert", "Funder", "Mentor", "Something else"] as const;
type Status = "idle" | "sending" | "success" | "error";

export function PartnerForm() {
  const [role, setRole] = useState<(typeof ROLES)[number]>("Co-builder");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [more, setMore] = useState(false);

  const validate = (name: string, value: string) => {
    let e = "";
    if (name === "name" && value.trim().length < 2) e = "Tell me your name so I know who to reply to.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) e = "Enter an email I can reply to, like name@example.com.";
    if (name === "building" && value.trim().length < 10) e = "Add a sentence or two about what you're building.";
    setErrors((p) => ({ ...p, [name]: e }));
    return !e;
  };

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(ev.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const ok = ["name", "email", "building"].map((k) => validate(k, data[k] ?? "")).every(Boolean);
    if (!ok) { (ev.currentTarget.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus(); return; }
    setStatus("sending"); setMsg("");
    try {
      const res = await fetch("/api/partner", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, role }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Something went wrong.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="card p-10 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-ok)]/40 text-2xl text-[var(--color-ok)]">✓</div>
        <p className="font-display text-2xl font-bold">Message received.</p>
        <p className="mt-2 text-[var(--color-muted)]">I read every one.</p>
      </div>
    );
  }

  const wa = `${SITE.whatsapp}`;
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <p className="font-display text-[clamp(1.9rem,4.5vw,3.2rem)] font-black leading-[1.05]">Building something for Africa? Let&apos;s talk.</p>
        <p className="mt-5 max-w-md text-lg text-[var(--color-muted)]">
          I&apos;m looking for co-builders, domain experts (agriculture, logistics, finance, health), funders and mentors.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <a href={wa} target="_blank" rel="noopener" className="btn-ghost">Message on WhatsApp</a>
          <a href={`mailto:${SITE.email}`} className="btn-ghost">Email me</a>
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="card min-w-0 space-y-5 p-6 sm:p-8" aria-label="Partner with me">
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">I&apos;m reaching out as a</legend>
          <div className="no-scrollbar relative -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {ROLES.map((r) => (
              <label key={r} className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors ${role === r ? "border-white bg-white text-black" : "border-[var(--color-line)] text-[var(--color-muted)] hover:border-[#6a6a75]"}`}>
                <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} className="sr-only" />
                {r}
              </label>
            ))}
          </div>
        </fieldset>

        {[
          { id: "name", label: "Your name", type: "text", ac: "name", ph: "Ada Obi" },
          { id: "email", label: "Email", type: "email", ac: "email", ph: "you@example.com" },
        ].map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="mb-2 block text-sm font-medium">{f.label}</label>
            <input id={f.id} name={f.id} type={f.type} autoComplete={f.ac} placeholder={f.ph} className="field"
              aria-invalid={!!errors[f.id]} aria-describedby={errors[f.id] ? `${f.id}-err` : undefined}
              onBlur={(e) => validate(f.id, e.target.value)} onChange={(e) => errors[f.id] && validate(f.id, e.target.value)} />
            {errors[f.id] && <p id={`${f.id}-err`} className="mt-2 text-sm text-[#ff9a9a]">{errors[f.id]}</p>}
          </div>
        ))}

        <div>
          <label htmlFor="building" className="mb-2 block text-sm font-medium">What are you building?</label>
          <textarea id="building" name="building" rows={4} className="field resize-y" placeholder="The problem, who it affects, and where you are with it."
            aria-invalid={!!errors.building} aria-describedby={errors.building ? "building-err" : undefined}
            onBlur={(e) => validate("building", e.target.value)} onChange={(e) => errors.building && validate("building", e.target.value)} />
          {errors.building && <p id="building-err" className="mt-2 text-sm text-[#ff9a9a]">{errors.building}</p>}
        </div>

        <button type="button" onClick={() => setMore((v) => !v)} aria-expanded={more} className="inline-flex min-h-12 w-full items-center justify-between rounded-xl border border-dashed border-[var(--color-line)] px-4 text-sm text-[var(--color-muted)] sm:hidden">
          {more ? "Hide extra details" : "Add a link or how we could work together"} <span aria-hidden>{more ? "−" : "+"}</span>
        </button>
        <div className={`${more ? "block" : "hidden"} space-y-5 sm:block`}>
        <div>
          <label htmlFor="link" className="mb-2 block text-sm font-medium">A link <span className="font-normal text-[var(--color-subtle)]">(optional)</span></label>
          <input id="link" name="link" type="url" inputMode="url" placeholder="https://" className="field" />
        </div>

        <div>
          <label htmlFor="how" className="mb-2 block text-sm font-medium">How could we work together? <span className="font-normal text-[var(--color-subtle)]">(optional)</span></label>
          <textarea id="how" name="how" rows={3} className="field resize-y" />
        </div>
        </div>

        {/* honeypot: real people never see or fill this */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        {status === "error" && (
          <p role="alert" className="rounded-xl border border-[#ff7a7a]/40 bg-[#ff7a7a]/5 p-3 text-sm text-[#ffb3b3]">
            {msg} Your message is still here. Try again, or reach me on <a className="underline" href={wa}>WhatsApp</a>.
          </p>
        )}
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full">
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </form>
    </div>
  );
}
