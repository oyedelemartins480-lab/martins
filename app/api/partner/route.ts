import { NextResponse } from "next/server";

export const runtime = "nodejs";

const hits = new Map<string, number[]>(); // best-effort per-instance rate limit
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many messages from this connection. Please try again in a few minutes." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (clip(body.website, 200)) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const m = {
    role: clip(body.role, 40) || "Something else",
    name: clip(body.name, 200),
    email: clip(body.email, 200),
    building: clip(body.building, 4000),
    link: clip(body.link, 500) || null,
    how: clip(body.how, 2000) || null,
  };
  if (m.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email) || m.building.length < 10)
    return NextResponse.json({ error: "Please check your name, email and message." }, { status: 400 });
  if (m.link && !/^https?:\/\//i.test(m.link)) return NextResponse.json({ error: "The link should start with http:// or https://." }, { status: 400 });

  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, NOTIFY_TO, NOTIFY_FROM } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY)
    return NextResponse.json({ error: "The form isn't connected yet." }, { status: 503 });

  const db = await fetch(`${SUPABASE_URL}/rest/v1/partner_messages`, {
    method: "POST",
    headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(m),
  });
  if (!db.ok) return NextResponse.json({ error: "Couldn't save your message." }, { status: 502 });

  // Email alert is best-effort: the message is already saved.
  if (RESEND_API_KEY && NOTIFY_TO && NOTIFY_FROM) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: NOTIFY_FROM, to: NOTIFY_TO, reply_to: m.email,
        subject: `New message from ${m.name} (${m.role})`,
        html: `<p><b>${esc(m.name)}</b> (${esc(m.role)}) · ${esc(m.email)}</p><p>${esc(m.building).replace(/\n/g, "<br>")}</p>${m.link ? `<p>Link: ${esc(m.link)}</p>` : ""}${m.how ? `<p>How: ${esc(m.how).replace(/\n/g, "<br>")}</p>` : ""}`,
      }),
    }).catch(() => {});
  }
  return NextResponse.json({ ok: true });
}
