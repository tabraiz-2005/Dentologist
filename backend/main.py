"""
Dentologist Python service.

Endpoints
  GET  /health         -> liveness check
  POST /score          -> scores a lead 0-100 and returns a tier (hot / warm / nurture)
  POST /quick-audit    -> fetches a practice website and returns basic SEO findings

Run:
  cd backend
  python -m venv .venv && source .venv/bin/activate   (Windows: .venv\\Scripts\\activate)
  pip install -r requirements.txt
  uvicorn main:app --reload --port 8000
"""
from __future__ import annotations

import time
from typing import Literal

import httpx
from bs4 import BeautifulSoup
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Dentologist API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

HIGH_VALUE_GOALS = {"Implants", "Invisalign", "Cosmetic", "Full-arch"}


class LeadIn(BaseModel):
    name: str = ""
    email: str = ""
    practice: str = ""
    website: str | None = ""
    city: str | None = ""
    locations: Literal["1", "2-3", "4-10", "10+"] = "1"
    monthlyBudget: Literal["<2k", "2-5k", "5-10k", "10k+"] = "2-5k"
    goals: list[str] = Field(default_factory=list)


class ScoreOut(BaseModel):
    score: int
    tier: Literal["hot", "warm", "nurture"]


@app.get("/health")
def health() -> dict:
    return {"ok": True}


@app.post("/score", response_model=ScoreOut)
def score_lead(lead: LeadIn) -> ScoreOut:
    """Keep these rules in sync with localScore() in lib/leads.ts."""
    score = 20
    score += {"1": 5, "2-3": 15, "4-10": 25, "10+": 30}[lead.locations]
    score += {"<2k": 0, "2-5k": 10, "5-10k": 20, "10k+": 30}[lead.monthlyBudget]
    score += min(15, sum(5 for g in lead.goals if g in HIGH_VALUE_GOALS))
    if lead.website:
        score += 5
    score = min(100, score)
    tier = "hot" if score >= 70 else "warm" if score >= 45 else "nurture"
    return ScoreOut(score=score, tier=tier)


class AuditIn(BaseModel):
    url: str


@app.post("/quick-audit")
async def quick_audit(body: AuditIn) -> dict:
    """A lightweight first-pass website check to speed up preparing a growth audit."""
    url = body.url.strip()
    if not url.startswith(("http://", "https://")):
        url = "https://" + url

    started = time.perf_counter()
    try:
        async with httpx.AsyncClient(follow_redirects=True, timeout=15, headers={"User-Agent": "DentologistAuditBot/1.0"}) as client:
            res = await client.get(url)
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=400, detail=f"Could not fetch site: {exc}") from exc
    elapsed = round(time.perf_counter() - started, 2)

    soup = BeautifulSoup(res.text, "html.parser")
    title = (soup.title.string or "").strip() if soup.title else ""
    desc_tag = soup.find("meta", attrs={"name": "description"})
    description = (desc_tag.get("content") or "").strip() if desc_tag else ""
    h1s = [h.get_text(strip=True) for h in soup.find_all("h1")]
    has_viewport = bool(soup.find("meta", attrs={"name": "viewport"}))
    has_schema = any("Dentist" in (s.string or "") for s in soup.find_all("script", type="application/ld+json"))
    tel_links = [a for a in soup.find_all("a", href=True) if a["href"].startswith("tel:")]
    text = soup.get_text(" ", strip=True).lower()
    booking = any(k in text for k in ("book online", "schedule online", "request appointment", "book now", "book an appointment"))

    findings = []
    if not str(res.url).startswith("https://"):
        findings.append("Site is not served over HTTPS.")
    if not title:
        findings.append("Missing page title.")
    elif len(title) > 60:
        findings.append(f"Title is {len(title)} characters; aim for under 60.")
    if not description:
        findings.append("Missing meta description.")
    if len(h1s) != 1:
        findings.append(f"Found {len(h1s)} H1 headings; use exactly one.")
    if not has_viewport:
        findings.append("No mobile viewport tag — site may not be mobile-friendly.")
    if not has_schema:
        findings.append("No Dentist schema markup found.")
    if not tel_links:
        findings.append("No click-to-call phone link found.")
    if not booking:
        findings.append("No obvious online booking call-to-action.")
    if elapsed > 2.5:
        findings.append(f"Server responded in {elapsed}s; aim for under 1s.")

    return {
        "url": str(res.url),
        "status": res.status_code,
        "response_seconds": elapsed,
        "title": title,
        "meta_description": description,
        "h1": h1s[:3],
        "has_dentist_schema": has_schema,
        "has_click_to_call": bool(tel_links),
        "has_online_booking_cta": booking,
        "findings": findings,
        "score": max(0, 100 - 11 * len(findings)),
    }
