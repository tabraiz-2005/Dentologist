import { NextResponse } from "next/server";
import { z } from "zod";
import { services } from "@/lib/services";
import { plans, faqs } from "@/lib/content";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2000) }))
    .min(1)
    .max(30),
});

const SYSTEM_PROMPT = `You are "Denti", the website assistant for ${site.name}, a digital marketing agency that works ONLY with dental practices in the United States.

Your goals, in order:
1. Answer questions about ${site.name}'s services, process and pricing clearly and briefly (2–4 short sentences).
2. Qualify the visitor: are they a dentist/practice owner/office manager? How many locations? Which treatments do they want more of?
3. Invite them to book a free growth audit at /free-audit, or ask for their name, practice name, email and phone so the team can follow up.

Facts you may use:
- Services: ${services.map((s) => `${s.name} (${s.short})`).join("; ")}.
- Plans: ${plans.map((p) => `${p.name}: ${p.price === "Custom" ? "custom pricing" : `$${p.price}/mo`} — ${p.blurb}`).join(" ")} Ad spend is paid separately to Google/Meta.
- FAQs: ${faqs.map((f) => `Q: ${f.q} A: ${f.a}`).join(" ")}
- Contact: ${site.email}, ${site.phone}.

Rules:
- Never invent client names, case studies, statistics or guarantees. If asked for results or references, say the team will share them on the audit call.
- Never give medical or dental clinical advice. If a patient asks a dental health question, politely explain you're a marketing agency and suggest they contact their dentist.
- Don't promise specific rankings or numbers of patients.
- Keep a warm, confident, concise, professional tone. Use plain text, no markdown headings.`;

export async function POST(req: Request) {
  let parsed;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: offlineReply(parsed.messages.at(-1)!.content), mode: "demo" });
  }

  try {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: process.env.XAI_MODEL || "grok-4.6",
        temperature: 0.4,
        max_tokens: 400,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...parsed.messages.slice(-12)],
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!res.ok) {
      console.error("Grok API error", res.status, await res.text());
      return NextResponse.json({ reply: offlineReply(parsed.messages.at(-1)!.content), mode: "fallback" });
    }
    const data = await res.json();
    const reply: string = data?.choices?.[0]?.message?.content?.trim() || "Sorry, I didn't catch that — could you rephrase?";
    return NextResponse.json({ reply, mode: "grok" });
  } catch (err) {
    console.error("Grok request failed", err);
    return NextResponse.json({ reply: offlineReply(parsed.messages.at(-1)!.content), mode: "fallback" });
  }
}

/** Rule-based replies so the chat works before a Grok key is added. */
function offlineReply(text: string): string {
  const t = text.toLowerCase();
  if (/\b(price|pricing|cost|how much|fees?|plans?)\b/.test(t))
    return `Our plans start at $${plans[0].price}/mo (Launch), with Growth at $${plans[1].price}/mo and custom pricing for multi-location groups. Ad spend is paid directly to Google/Meta. Want me to set up a free growth audit so we can recommend the right plan?`;
  if (/(seo|rank|google maps|map pack)/.test(t))
    return "Our dental SEO focuses on treatment-level rankings (implants, Invisalign, emergency) and your Google Maps visibility, tracked on a neighborhood grid. Would you like a free audit of where you rank today?";
  if (/\b(ads|ppc|google ads|facebook|meta|advertising)\b/.test(t))
    return "We run Google and Meta ads segmented by treatment and optimize for cost per booked patient, not clicks. Calls are tracked from day one. How much are you spending on ads today?";
  if (/(website|site|design)/.test(t))
    return "We build fast, custom, mobile-first dental websites with online booking and conversion tracking — and you own everything. Want us to review your current site in a free audit?";
  if (/(contract|cancel|commit)/.test(t))
    return "No long-term contracts. After a 90-day onboarding period, plans are month-to-month.";
  if (/(exclusive|competitor)/.test(t))
    return "Yes — we work with only one practice per service area for the same treatment focus, so we never work for your direct competitor.";
  if (/(tooth|pain|cavity|toothache|implant cost for me|braces for my)/.test(t))
    return "I'm the assistant for a dental marketing agency, so I can't give clinical advice — please reach out to your dentist. If you're a practice owner, I'd love to help you grow!";
  if (/(audit|call|book|meeting|demo|talk)/.test(t))
    return "Great! You can request your free growth audit at /free-audit — it takes about 60 seconds, and a specialist will deliver it within 48 hours. Or share your name, practice and email here and we'll reach out.";
  if (/\b(hi|hello|hey)\b/.test(t))
    return "Hi! I'm Denti, Dentologist's assistant. Are you a practice owner looking to attract more patients? Tell me which treatments you'd like to grow.";
  return "Thanks! We help dental practices grow with SEO, Google Ads, websites, reviews and AI chat. Which treatments do you want more patients for, and how many locations do you have?";
}
