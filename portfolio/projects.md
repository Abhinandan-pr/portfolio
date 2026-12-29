---
layout: page
title: "Technical Projects & Systems"
eyebrow: "Portfolio · Engineering & Automation"
description: "Production billing automation and open publishing systems built to eliminate manual processing overhead and maintain canonical research ownership."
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

<div style="margin-top: 32px;">
  <a href="{{ '/research/billing/regulatory-tariff-to-billing-engine/' | relative_url }}" class="btn btn-secondary">Read VoltEngine Tariff Architecture Paper →</a>
</div>
