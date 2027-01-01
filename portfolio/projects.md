---
layout: page
title: "Projects"
eyebrow: "Portfolio · Projects"
description: "Billing validation tooling and RMS rollout work supported by BRD/FRD specs and tariff calculation checks."
permalink: /portfolio/projects/
---

<div class="cards-grid-2">
  {% for proj in site.data.profile.projects %}
    <article class="exp-card">
      <div class="exp-head">
        <div>
          <h2 class="exp-role">{{ proj.name }}</h2>
          <p class="exp-company">{{ proj.role }}</p>
        </div>
        <div class="exp-period">{{ proj.status }}</div>
      </div>
      <p style="color: var(--ink-secondary); margin: 0 0 14px;">{{ proj.summary }}</p>
      <ul class="exp-bullets" style="margin-bottom: 16px;">
        {% for cap in proj.capabilities %}
          <li>{{ cap }}</li>
        {% endfor %}
      </ul>
      <div class="tag-list">
        {% for tech in proj.stack %}
          <span class="tag-chip">{{ tech }}</span>
        {% endfor %}
      </div>
    </article>
  {% endfor %}
</div>

<div class="hero-cta-row" style="margin-top: 32px;">
  <a href="{{ '/case-studies/daily-tod-vs-flat-rate-smart-billing/' | relative_url }}" class="btn btn-primary">VoltEngine Note: Daily ToD vs. Flat Rate →</a>
  <a href="{{ '/assets/docs/Smart_Billing_Daily_ToD_vs_Flat_Rate_VoltEngine.pdf' | relative_url }}" class="btn btn-secondary" download>Download Breakdown (PDF)</a>
  <a href="{{ '/case-studies/pre-billing-vee-gatekeeper/' | relative_url }}" class="btn btn-secondary">Pre-Billing VEE BRD/PRD &amp; Demo →</a>
</div>
