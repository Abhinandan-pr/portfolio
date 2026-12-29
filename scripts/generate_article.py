#!/usr/bin/env python3
"""
generate_article.py — Utility Intelligence Jekyll Draft Generator & Validator

Converts a research brief JSON (from ai_research.py) or direct topic into a
Jekyll-compliant Markdown file in _posts/, _research/, or _case_studies/.
Also supports --validate to check all published Markdown frontmatter & hygiene.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
from pathlib import Path

from ai_research import slugify, synthesize_brief

REPO_ROOT = Path(__file__).resolve().parent.parent

DOMAIN_DIR_MAP = {
    "smart metering": "smart-metering",
    "billing": "billing",
    "billing & tariffs": "billing",
    "renewable energy": "renewable-energy",
    "solar & net metering": "renewable-energy",
    "utility architecture": "utility-architecture",
}


def yaml_escape(val: str) -> str:
    return val.replace('"', '\\"')


def render_markdown(brief: dict, kind: str, date_str: str) -> str:
    title = yaml_escape(brief["title"])
    subtitle = yaml_escape(brief.get("subtitle", brief.get("executive_summary", "")))
    domain = brief.get("domain", "Utility Systems")
    tags = brief.get("tags", [domain])

    tags_yaml = "\n".join(f'  - "{yaml_escape(str(t))}"' for t in tags[:6])
    roadmap_md = "\n".join(f"- {step}" for step in brief.get("implementation_roadmap", []))
    uat_md = "\n".join(f"1. {item}" for item in brief.get("uat_checklist", []))

    if kind == "post":
        frontmatter = f"""---
title: "{title}"
subtitle: "{subtitle}"
date: {date_str} 09:00:00 +0530
categories:
  - "{yaml_escape(domain)}"
tags:
{tags_yaml}
distribution:
  linkedin: "Draft Ready"
  medium: "Draft Ready"
  hashnode: "Draft Ready"
  dev: "Draft Ready"
---"""
    elif kind == "research":
        paper_id = f"UI-{date_str[:4]}-{abs(hash(brief['slug'])) % 900 + 100}"
        frontmatter = f"""---
title: "{title}"
domain: "{yaml_escape(domain)}"
paper_id: "{paper_id}"
status: "Draft (PR Review)"
date: {date_str}
abstract: >-
  {brief.get('executive_summary', subtitle)}
distribution:
  linkedin: "Draft Ready"
  medium: "Planned"
  hashnode: "Draft Ready"
  dev: "Planned"
---"""
    else:
        frontmatter = f"""---
title: "{title}"
sector: "{yaml_escape(domain)}"
scale: "Utility RMS Deployment"
summary: >-
  {brief.get('executive_summary', subtitle)}
---"""

    body = f"""
## Problem Statement

{brief.get("problem_statement", "")}

---

## Existing System & Operational Baseline

{brief.get("existing_system", "")}

---

## Gap Analysis

{brief.get("gap_analysis", "")}

---

## Proposed Architecture & Solution

{brief.get("proposed_solution", "")}

---

## Financial & Operational Implications

{brief.get("financial_implications", "")}

---

## Implementation Roadmap

{roadmap_md}

---

## UAT & Release Verification Checklist

{uat_md}
"""
    return frontmatter.strip() + "\n\n" + body.lstrip()


def target_path_for(kind: str, domain: str, slug: str, date_str: str) -> Path:
    if kind == "post":
        return REPO_ROOT / "_posts" / f"{date_str}-{slug}.md"
    if kind == "research":
        subdir = DOMAIN_DIR_MAP.get(domain.lower(), "utility-architecture")
        return REPO_ROOT / "_research" / subdir / f"{slug}.md"
    return REPO_ROOT / "_case_studies" / f"{slug}.md"


def validate_repository_content() -> int:
    """Validate YAML frontmatter & security hygiene across Markdown collections."""
    errors: list[str] = []
    secret_patterns = [
        re.compile(r"sk-[A-Za-z0-9]{20,}"),
        re.compile(r"AIza[0-9A-Za-z\-_]{30,}"),
        re.compile(r"ghp_[A-Za-z0-9]{30,}"),
    ]

    collections = [
        ("_posts", ["title", "date"]),
        ("_research", ["title", "domain", "abstract"]),
        ("_case_studies", ["title", "sector", "summary"]),
    ]

    checked = 0
    for folder, required_keys in collections:
        dir_path = REPO_ROOT / folder
        if not dir_path.exists():
            continue
        for md in sorted(dir_path.rglob("*.md")):
            checked += 1
            text = md.read_text(encoding="utf-8")
            if not text.startswith("---\n"):
                errors.append(f"{md.relative_to(REPO_ROOT)}: Missing opening YAML frontmatter '---'")
                continue
            parts = text.split("---\n", 2)
            if len(parts) < 3:
                errors.append(f"{md.relative_to(REPO_ROOT)}: Unclosed YAML frontmatter")
                continue
            fm = parts[1]
            for key in required_keys:
                if not re.search(rf"^{key}\s*:", fm, re.MULTILINE):
                    errors.append(f"{md.relative_to(REPO_ROOT)}: Missing frontmatter key '{key}'")
            for pat in secret_patterns:
                if pat.search(text):
                    errors.append(f"{md.relative_to(REPO_ROOT)}: Potential secret token pattern detected!")

    if errors:
        for err in errors:
            print(f"[FAIL] {err}", file=sys.stderr)
        return 1

    print(f"[OK] Validated {checked} Markdown publications across _posts, _research, and _case_studies.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate or validate Utility Intelligence Jekyll Markdown.")
    parser.add_argument("--brief", help="Path to JSON brief from ai_research.py")
    parser.add_argument("--topic", help="Direct topic string (synthesizes brief automatically)")
    parser.add_argument("--domain", default="Smart Metering", help="Content domain")
    parser.add_argument("--kind", choices=["post", "research", "case_study"], default="post")
    parser.add_argument("--date", default=dt.date.today().isoformat(), help="Publication date YYYY-MM-DD")
    parser.add_argument("--validate", action="store_true", help="Validate all repository Markdown content")
    args = parser.parse_args()

    if args.validate:
        return validate_repository_content()

    if args.brief:
        brief = json.loads(Path(args.brief).read_text(encoding="utf-8"))
    elif args.topic:
        brief = synthesize_brief(args.topic, args.domain)
    else:
        parser.error("Provide either --brief, --topic, or --validate")
        return 2

    slug = brief.get("slug") or slugify(brief["title"])
    out_file = target_path_for(args.kind, brief.get("domain", args.domain), slug, args.date)
    out_file.parent.mkdir(parents=True, exist_ok=True)
    out_file.write_text(render_markdown(brief, args.kind, args.date), encoding="utf-8")
    print(f"Generated Jekyll {args.kind}: {out_file.relative_to(REPO_ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
