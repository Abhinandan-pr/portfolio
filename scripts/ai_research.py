#!/usr/bin/env python3
"""
ai_research.py — Utility Intelligence Research Brief Synthesizer

Generates a structured analytical research brief (JSON) for a given utility
sector topic. If GEMINI_API_KEY or OPENAI_API_KEY is set in the environment,
synthesizes domain-specific analysis via HTTPS API; otherwise produces a clean,
PR-ready structured template scaffold for human authoring or AI completion.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug[:72] or "utility-research-topic"


def build_prompt(topic: str, domain: str) -> str:
    return (
        "You are an expert Utility Systems Business Analyst & Energy Researcher writing "
        "for 'Utility Intelligence' (RMS, Smart Metering AMI/MDM, Prepaid/Postpaid Billing, Solar Net-Metering).\n"
        f"Topic: {topic}\nDomain: {domain}\n\n"
        "Return ONLY valid JSON with keys: "
        "title, subtitle, tags (array of max 5 short strings), "
        "problem_statement, existing_system, gap_analysis, proposed_solution, "
        "financial_implications, implementation_roadmap (array of 3-5 phases), "
        "uat_checklist (array of 4-5 verification scenarios), executive_summary."
    )


def call_gemini(prompt: str, api_key: str) -> dict | None:
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.5-flash:generateContent?key={api_key}"
    )
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json"},
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        text = data["candidates"][0]["content"]["parts"][0]["text"]
        return json.loads(text)
    except (urllib.error.URLError, KeyError, json.JSONDecodeError) as exc:
        print(f"[warn] Gemini API fallback triggered: {exc}", file=sys.stderr)
        return None


def call_openai(prompt: str, api_key: str) -> dict | None:
    url = "https://api.openai.com/v1/chat/completions"
    payload = {
        "model": os.environ.get("OPENAI_MODEL", "gpt-4o-mini"),
        "response_format": {"type": "json_object"},
        "messages": [{"role": "user", "content": prompt}],
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        text = data["choices"][0]["message"]["content"]
        return json.loads(text)
    except (urllib.error.URLError, KeyError, json.JSONDecodeError) as exc:
        print(f"[warn] OpenAI API fallback triggered: {exc}", file=sys.stderr)
        return None


def deterministic_scaffold(topic: str, domain: str) -> dict:
    return {
        "title": topic.strip(),
        "subtitle": f"Analytical blueprint and RMS/AMI implementation assessment for {topic.strip()}.",
        "tags": [domain, "RMS", "Smart Metering", "Utility Billing"],
        "problem_statement": (
            f"Electricity utilities implementing '{topic}' face operational friction between "
            "regulatory tariff orders, MDM telemetry cadence, and revenue assurance controls."
        ),
        "existing_system": (
            "Current legacy billing workflows rely on periodic batch reads and manual spreadsheet "
            "reconciliations, creating delays in exception resolution and consumer transparency."
        ),
        "gap_analysis": (
            "1. Missing automated validation between MDM bill determinants and RMS ledger postings.\n"
            "2. Lack of deterministic tariff rule versioning and audit snapshots.\n"
            "3. Incomplete UAT coverage for field-data anomalies and communication outages."
        ),
        "proposed_solution": (
            "Introduce a decoupled, audit-logged billing determinant contract between MDM and RMS "
            "paired with declarative tariff rules and automated daily reconciliation alerts."
        ),
        "financial_implications": (
            "Reduces unbilled energy leakage, lowers dispute-handling overhead at subdivision offices, "
            "and improves working capital predictability through accurate daily settlement."
        ),
        "implementation_roadmap": [
            "Phase 1: BRD/FRD sign-off and regulatory edge-case mapping",
            "Phase 2: MDM-to-RMS determinant schema & tariff rule configuration",
            "Phase 3: Field-data UAT cycle & exception dashboard validation",
            "Phase 4: Controlled pilot rollout and automated reconciliation monitoring",
        ],
        "uat_checklist": [
            "Verify actual vs. estimated read true-up accuracy across billing cycle boundaries.",
            "Confirm idempotent handling of duplicate midnight meter snapshots.",
            "Validate tariff slab proration and fixed-charge rules against regulatory order.",
            "Test exception queue routing for missing or negative consumption deltas.",
        ],
        "executive_summary": (
            f"A structured Utility Intelligence brief examining {topic} across regulatory compliance, "
            "MDM data quality, RMS ledger design, and UAT validation."
        ),
    }


def synthesize_brief(topic: str, domain: str) -> dict:
    prompt = build_prompt(topic, domain)
    result = None

    if gemini_key := os.environ.get("GEMINI_API_KEY"):
        result = call_gemini(prompt, gemini_key)
    elif openai_key := os.environ.get("OPENAI_API_KEY"):
        result = call_openai(prompt, openai_key)

    if not result:
        result = deterministic_scaffold(topic, domain)

    result.setdefault("topic", topic)
    result.setdefault("domain", domain)
    result["generated_at"] = dt.datetime.now(dt.timezone.utc).isoformat()
    result["slug"] = slugify(result.get("title", topic))
    return result


def main() -> int:
    parser = argparse.ArgumentParser(description="Synthesize a Utility Intelligence research brief.")
    parser.add_argument("--topic", required=True, help="Research topic or article title")
    parser.add_argument("--domain", default="Smart Metering", help="Research domain")
    parser.add_argument("--out", help="Output JSON path (defaults to drafts/briefs/<slug>.json)")
    args = parser.parse_args()

    brief = synthesize_brief(args.topic, args.domain)
    out_path = Path(args.out) if args.out else Path("drafts/briefs") / f"{brief['slug']}.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(brief, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote research brief: {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
