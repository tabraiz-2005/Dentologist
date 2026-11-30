import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  phone: z.string().trim().min(7, "Please enter a valid phone").max(40),
  practice: z.string().trim().min(2, "Please enter your practice name").max(160),
  website: z.string().trim().max(200).optional().or(z.literal("")),
  city: z.string().trim().max(120).optional().or(z.literal("")),
  locations: z.enum(["1", "2-3", "4-10", "10+"]).default("1"),
  monthlyBudget: z.enum(["<2k", "2-5k", "5-10k", "10k+"]).default("2-5k"),
  goals: z.array(z.string().max(60)).max(10).default([]),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  source: z.string().max(60).default("website"),
  // Honeypot: real users never fill this hidden field.
  company_fax: z.string().max(0).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;
export type Lead = LeadInput & { id: string; createdAt: string; score: number; tier: string };

/** Score a lead. Prefers the Python service; falls back to the same rules in TypeScript. */
export async function scoreLead(lead: LeadInput): Promise<{ score: number; tier: string }> {
  const url = process.env.PYTHON_API_URL;
  if (url) {
    try {
      const res = await fetch(`${url}/score`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(2500),
      });
      if (res.ok) return (await res.json()) as { score: number; tier: string };
    } catch {
      /* Python service offline — use local fallback */
    }
  }
  return localScore(lead);
}

export function localScore(lead: LeadInput) {
  let score = 20;
  score += { "1": 5, "2-3": 15, "4-10": 25, "10+": 30 }[lead.locations];
  score += { "<2k": 0, "2-5k": 10, "5-10k": 20, "10k+": 30 }[lead.monthlyBudget];
  const highValue = ["Implants", "Invisalign", "Cosmetic", "Full-arch"];
  score += Math.min(15, lead.goals.filter((g) => highValue.includes(g)).length * 5);
  if (lead.website) score += 5;
  score = Math.min(100, score);
  const tier = score >= 70 ? "hot" : score >= 45 ? "warm" : "nurture";
  return { score, tier };
}

/** Persist a lead. Uses Supabase when configured, otherwise a local JSON file (dev only). */
export async function saveLead(lead: Lead) {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_LEADS_TABLE } = process.env;
  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    const table = SUPABASE_LEADS_TABLE || "leads";
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        id: lead.id,
        created_at: lead.createdAt,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        practice: lead.practice,
        website: lead.website || null,
        city: lead.city || null,
        locations: lead.locations,
        monthly_budget: lead.monthlyBudget,
        goals: lead.goals,
        message: lead.message || null,
        source: lead.source,
        score: lead.score,
        tier: lead.tier,
      }),
    });
    if (!res.ok) throw new Error(`Supabase insert failed: ${res.status} ${await res.text()}`);
    return "supabase";
  }

  // Local fallback so you can test the full flow before connecting a database.
  const file = path.join(process.cwd(), "data", "leads.json");
  let existing: Lead[] = [];
  try {
    existing = JSON.parse(await fs.readFile(file, "utf8"));
  } catch {
    /* first lead */
  }
  existing.push(lead);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(existing, null, 2));
  return "local-file";
}

export async function notifyLead(lead: Lead) {
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (!hook) return;
  try {
    await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: `🦷 New ${lead.tier.toUpperCase()} lead (${lead.score}/100): ${lead.practice} — ${lead.name}, ${lead.email}, ${lead.phone}`,
        lead,
      }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    /* never block the user on a notification failure */
  }
}
