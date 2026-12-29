#!/usr/bin/env python3
"""
distribution.py — Utility Intelligence Multi-Platform Canonical Syndication Builder

Reads canonical Markdown articles or research papers and generates ready-to-review
platform-specific drafts in distribution_drafts/<slug>/ for:
  - LinkedIn (concise executive post + canonical link)
  - Medium (long-form Markdown with canonical attribution notice)
  - Hashnode (technical Markdown with canonicalUrl frontmatter)
  - DEV Community (developer Markdown with canonical_url frontmatter)
  - Substack (newsletter digest summary)

Optional draft-creation via DEV API (DEVTO_API_KEY) when --push-devto-draft is passed.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
BASE_SITE_URL = os.environ.get("CANONICAL_SITE_URL", "https://abhinandan-pr.github.io/portfolio")


def parse_markdown_doc(path: Path) -> tuple[dict[str, str], list[str], str]:
    raw = path.read_text(encoding="utf-8")
    if not raw.startswith("---\n"):
        return {}, [], raw
    _, fm_block, body = raw.split("---\n", 2)

    meta: dict[str, str] = {}
    tags: list[str] = []
    in_tags = False
    for line in fm_block.splitlines():
        if line.strip().startswith("tags:") or line.strip().startswith("categories:"):
            in_tags = line.strip().startswith("tags:")
            continue
        if in_tags and line.strip().startswith("- "):
            tags.append(line.strip()[2:].strip().strip('"'))
            continue
        if not line.startswith(" "):
            in_tags = False
        m = re.match(r"^([a-zA-Z0-9_]+):\s*(.+)$", line)
        if m:
            key, val = m.group(1), m.group(2).strip().strip('"')
            if val not in (">-", "|"):
                meta[key] = val

    return meta, tags, body.strip()


def infer_canonical_url(path: Path) -> str:
    rel = path.resolve().relative_to(REPO_ROOT)
    parts = rel.parts
    if parts[0] == "_posts":
        m = re.match(r"^(\d{4})-(\d{2})-(\d{2})-(.+)\.md$", path.name)
        if m:
            y, mo, d, slug = m.groups()
            return f"{BASE_SITE_URL}/articles/{y}/{mo}/{d}/{slug}/"
    if parts[0] == "_research":
        sub = "/".join(parts[1:-1])
        slug = path.stem
        return f"{BASE_SITE_URL}/research/{sub}/{slug}/"
    if parts[0] == "_case_studies":
        return f"{BASE_SITE_URL}/case-studies/{path.stem}/"
    return BASE_SITE_URL


def extract_key_headings(body: str) -> list[str]:
    return [line[3:].strip() for line in body.splitlines() if line.startswith("## ")][:5]


def generate_platform_pack(src_path: Path, out_root: Path) -> Path:
    meta, tags, body = parse_markdown_doc(src_path)
    title = meta.get("title", src_path.stem.replace("-", " ").title())
    subtitle = meta.get("subtitle") or meta.get("abstract") or meta.get("summary") or ""
    canonical_url = infer_canonical_url(src_path)
    slug = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", src_path.stem)
    headings = extract_key_headings(body)

    out_dir = out_root / slug
    out_dir.mkdir(parents=True, exist_ok=True)

    # 1. LinkedIn Post
    bullets = "\n".join(f"• {h}" for h in headings) or "• Architecture & operational takeaways"
    hashtags = " ".join(f"#{re.sub(r'[^A-Za-z0-9]', '', t)}" for t in (tags or ["SmartMetering", "UtilityBilling", "EnergyTech"]))
    linkedin_text = f"""{title}

{subtitle}

Key areas covered in this analysis:
{bullets}

Read the full canonical paper & diagrams on Utility Intelligence:
{canonical_url}

{hashtags} #UtilityIntelligence #RMS #EnergyTransition
"""
    (out_dir / "linkedin_post.md").write_text(linkedin_text, encoding="utf-8")

    # 2. Medium Import-Ready Markdown
    medium_text = f"""# {title}

*{subtitle}*

> **Canonical Attribution:** Originally published on [Utility Intelligence]({canonical_url}). Use Medium's Story Import tool with this canonical URL to preserve search attribution.

---

{body}

---

*Originally published at {canonical_url}.*
"""
    (out_dir / "medium_import.md").write_text(medium_text, encoding="utf-8")

    # 3. Hashnode Draft
    hashnode_tags = ", ".join(t.lower().replace(" ", "-") for t in (tags[:4] or ["utility-tech", "architecture"]))
    hashnode_text = f"""---
title: "{title}"
subtitle: "{subtitle}"
canonicalUrl: "{canonical_url}"
tags: {hashnode_tags}
---

{body}
"""
    (out_dir / "hashnode_draft.md").write_text(hashnode_text, encoding="utf-8")

    # 4. DEV Community Draft
    dev_tags = ", ".join(re.sub(r"[^a-z0-9]", "", t.lower()) for t in (tags[:4] or ["architecture", "python", "energy"]))
    dev_text = f"""---
title: "{title}"
published: false
description: "{subtitle}"
tags: {dev_tags}
canonical_url: "{canonical_url}"
---

{body}
"""
    (out_dir / "devto_draft.md").write_text(dev_text, encoding="utf-8")

    # 5. Substack Newsletter Snippet
    substack_text = f"""### {title}

{subtitle}

[Read the full analysis & architecture diagrams →]({canonical_url})
"""
    (out_dir / "substack_digest_blurb.md").write_text(substack_text, encoding="utf-8")

    return out_dir


def push_devto_draft(title: str, body: str, canonical_url: str, tags: list[str], api_key: str) -> None:
    clean_tags = [re.sub(r"[^a-z0-9]", "", t.lower()) for t in tags[:4] if t]
    payload = {
        "article": {
            "title": title,
            "published": False,
            "body_markdown": body,
            "canonical_url": canonical_url,
            "tags": clean_tags or ["architecture", "python"],
        }
    }
    req = urllib.request.Request(
        "https://dev.to/api/articles",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "api-key": api_key,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        print(f"[DEV] Created unpublished draft: {data.get('url')}")
    except urllib.error.URLError as exc:
        print(f"[warn] DEV draft upload skipped/failed: {exc}", file=sys.stderr)


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate multi-platform canonical distribution drafts.")
    parser.add_argument("--source", help="Specific Markdown file in _posts/, _research/, or _case_studies/")
    parser.add_argument("--all", action="store_true", help="Generate drafts for all posts and research papers")
    parser.add_argument("--out", default="distribution_drafts", help="Output folder")
    parser.add_argument("--push-devto-draft", action="store_true", help="Push unpublished draft to DEV if DEVTO_API_KEY is set")
    args = parser.parse_args()

    out_root = REPO_ROOT / args.out
    targets: list[Path] = []
    if args.source:
        targets.append((REPO_ROOT / args.source).resolve())
    elif args.all:
        targets.extend(sorted((REPO_ROOT / "_posts").glob("*.md")))
        targets.extend(sorted((REPO_ROOT / "_research").rglob("*.md")))
    else:
        parser.error("Provide --source <path> or --all")
        return 2

    for target in targets:
        if not target.exists():
            print(f"[err] Not found: {target}", file=sys.stderr)
            return 1
        pack_dir = generate_platform_pack(target, out_root)
        print(f"Generated distribution pack: {pack_dir.relative_to(REPO_ROOT)}")

        if args.push_devto_draft:
            api_key = os.environ.get("DEVTO_API_KEY")
            if not api_key:
                print("[warn] DEVTO_API_KEY not set; skipping DEV API draft upload.", file=sys.stderr)
            else:
                meta, tags, body = parse_markdown_doc(target)
                push_devto_draft(
                    meta.get("title", target.stem),
                    body,
                    infer_canonical_url(target),
                    tags,
                    api_key,
                )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
