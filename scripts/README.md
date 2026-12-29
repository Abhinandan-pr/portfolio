# Utility Intelligence — AI Research & Distribution Pipeline

These Python 3 scripts implement the PR-gated research and multi-platform distribution workflow using only the Python standard library (zero external pip installs required).

## 1. Synthesize a Research Brief

```bash
python3 scripts/ai_research.py \
  --topic "Time-of-Use Tariff Migration for Commercial Smart Meters" \
  --domain "Billing & Tariffs"
```

- Set `GEMINI_API_KEY` or `OPENAI_API_KEY` to generate live AI synthesis.
- Without an API key, it outputs a structured analytical scaffold JSON under `drafts/briefs/`.

## 2. Generate a Jekyll Article / Research Paper / Case Study

```bash
python3 scripts/generate_article.py \
  --brief drafts/briefs/time-of-use-tariff-migration-for-commercial-smart-meters.json \
  --kind post
```

- Supports `--kind post` (`_posts/`), `--kind research` (`_research/<domain>/`), and `--kind case_study` (`_case_studies/`).
- Validate all Markdown frontmatter & secret hygiene:

```bash
python3 scripts/generate_article.py --validate
```

## 3. Generate Multi-Platform Canonical Distribution Packs

```bash
python3 scripts/distribution.py --all
```

Outputs canonical-URL-attributed drafts inside `distribution_drafts/<slug>/`:
- `linkedin_post.md`
- `medium_import.md`
- `hashnode_draft.md`
- `devto_draft.md`
- `substack_digest_blurb.md`

Optional: pass `--push-devto-draft` with `DEVTO_API_KEY` set to upload an **unpublished** draft directly to DEV Community.
