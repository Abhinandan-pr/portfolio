---
layout: page
title: "Utility Intelligence Research"
eyebrow: "Research Journal"
description: "Structured technical papers across Smart Metering (AMI/MDM), Utility Billing & Tariff Systems, Renewable Net-Metering, and Digital Utility Architecture."
permalink: /research/
---

<div class="filter-bar" data-filter-group="#research-grid .content-card">
  <button type="button" class="filter-btn is-active" data-filter="all">All Domains</button>
  <button type="button" class="filter-btn" data-filter="Smart Metering">Smart Metering</button>
  <button type="button" class="filter-btn" data-filter="Billing">Billing &amp; Tariffs</button>
  <button type="button" class="filter-btn" data-filter="Renewable">Renewable Energy</button>
  <button type="button" class="filter-btn" data-filter="Architecture">Utility Architecture</button>
</div>

<div id="research-grid" class="cards-grid-2">
  {% assign papers = site.research | sort: 'date' | reverse %}
  {% for item in papers %}
    <div data-domain="{{ item.domain }}" class="content-card">
      <div class="card-meta">
        <span class="card-domain">{{ item.domain }}</span>
        {% if item.paper_id %}<code>{{ item.paper_id }}</code>{% endif %}
      </div>
      <h2 class="card-title">
        <a href="{{ item.url | relative_url }}">{{ item.title }}</a>
      </h2>
      <p class="card-excerpt">{{ item.abstract | truncate: 190 }}</p>
      <div class="card-footer">
        <a href="{{ item.url | relative_url }}" class="read-more-link">
          Read paper
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
        <span class="card-code">{{ item.status | default: "Published" }}</span>
      </div>
    </div>
  {% endfor %}
</div>
