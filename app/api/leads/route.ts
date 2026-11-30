import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { leadSchema, notifyLead, saveLead, scoreLead, type Lead } from "@/lib/leads";

export const runtime = "nodejs";

// Very small in-memory rate limiter (per server instance). Swap for Upstash/Redis in production.
const hits = new Map<string, { count: number; reset: number }>();
function limited(ip: string) {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || rec.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  rec.count += 1;
  return rec.count > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please try again in a minute." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  // Honeypot tripped: pretend success so bots learn nothing.
  if (parsed.data.company_fax) return NextResponse.json({ ok: true });

  const { company_fax: _hp, ...data } = parsed.data;
  const { score, tier } = await scoreLead(data);
  const lead: Lead = { ...data, id: randomUUID(), createdAt: new Date().toISOString(), score, tier };

  try {
    const storedIn = await saveLead(lead);
    await notifyLead(lead);
    return NextResponse.json({ ok: true, id: lead.id, tier, storedIn });
  } catch (err) {
    console.error("Lead save failed", err);
    return NextResponse.json({ ok: false, error: "We couldn't save your request. Please email us directly." }, { status: 500 });
  }
}
