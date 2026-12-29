---
layout: page
title: "Publishing Ecosystem & Automation"
eyebrow: "GitHub-First Architecture"
description: "How Utility Intelligence uses GitHub, Jekyll, Python AI scripts, and PR-gated GitHub Actions to draft, validate, deploy, and syndicate research."
permalink: /ecosystem/
---

<figure class="diagram-card" style="margin-bottom: 32px;">
  <img src="{{ '/assets/diagrams/ecosystem-architecture.svg' | relative_url }}" alt="Utility Intelligence Publishing Ecosystem Architecture" loading="eager">
  <figcaption>End-to-end flow: Python AI drafting → Pull Request human review → Jekyll build → GitHub Pages canonical host → Multi-platform distribution.</figcaption>
</figure>

<h2 style="font-family: var(--font-serif); margin: 32px 0 14px;">Multi-Platform Distribution Matrix</h2>
<p style="color: var(--ink-secondary); max-width: 72ch; margin-bottom: 18px;">
  GitHub Pages serves as the single canonical source of truth. Every external post points its canonical URL or primary citation back here so search authority and intellectual ownership stay unified.
</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Platform</th>
      <th>Priority</th>
      <th>Primary Role</th>
      <th>Target Audience</th>
      <th>Distribution Strategy</th>
    </tr>
  </thead>
  <tbody>
    {% for p in site.data.platforms %}
      <tr>
        <td><strong>{{ p.name }}</strong></td>
        <td><code>{{ p.priority }}</code></td>
        <td>{{ p.role }}</td>
        <td>{{ p.audience }}</td>
        <td>{{ p.strategy }}</td>
      </tr>
    {% endfor %}
  </tbody>
</table>

<h2 style="font-family: var(--font-serif); margin: 36px 0 14px;">PR-Gated AI Workflow</h2>
<div class="cards-grid-3" style="margin-bottom: 32px;">
  <div class="comp-card">
    <h3>1. Research &amp; Brief Synthesis</h3>
    <p style="color: var(--ink-secondary); font-size: 0.92rem; margin: 0;">
      <code>scripts/ai_research.py</code> structures a topic into problem statement, existing system baseline, gap analysis, proposed architecture, financial implications, and roadmap.
    </p>
  </div>
  <div class="comp-card">
    <h3>2. Jekyll Draft &amp; PR Review</h3>
    <p style="color: var(--ink-secondary); font-size: 0.92rem; margin: 0;">
      <code>scripts/generate_article.py</code> creates compliant Markdown + frontmatter and opens a GitHub PR via <code>.github/workflows/ai-draft-pr.yml</code> for human technical validation.
    </p>
  </div>
  <div class="comp-card">
    <h3>3. Build &amp; Syndication Packs</h3>
    <p style="color: var(--ink-secondary); font-size: 0.92rem; margin: 0;">
      On merge, <code>deploy.yml</code> publishes to GitHub Pages, while <code>scripts/distribution.py</code> prepares canonical-attributed drafts for LinkedIn, Medium, Hashnode, and DEV.
    </p>
  </div>
</div>

<h2 style="font-family: var(--font-serif); margin: 32px 0 14px;">Publication Readiness Tracker</h2>
<table class="data-table">
  <thead>
    <tr>
      <th>Publication</th>
      <th>Type</th>
      <th>LinkedIn</th>
      <th>Medium</th>
      <th>Hashnode</th>
      <th>DEV</th>
    </tr>
  </thead>
  <tbody>
    {% for pub in site.data.publications %}
      <tr>
        <td><a href="{{ pub.url | relative_url }}">{{ pub.title }}</a></td>
        <td>{{ pub.type }}</td>
        <td><code>{{ pub.distribution.linkedin }}</code></td>
        <td><code>{{ pub.distribution.medium }}</code></td>
        <td><code>{{ pub.distribution.hashnode }}</code></td>
        <td><code>{{ pub.distribution.dev }}</code></td>
      </tr>
    {% endfor %}
  </tbody>
</table>
