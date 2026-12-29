---
layout: page
title: "Experience & Utility Delivery"
eyebrow: "Portfolio · Career History"
description: "Detailed record of RMS product ownership, stakeholder liaison, UAT leadership, and agile project analytics across Fluentgrid Limited and Mitt Arv."
permalink: /portfolio/experience/
---

<div class="exp-stack">
  {% for job in site.data.profile.experience %}
    <article class="exp-card">
      <div class="exp-head">
        <div>
          <h2 class="exp-role">{{ job.role }}</h2>
          <p class="exp-company">{{ job.company }} · {{ job.location }} ({{ job.employment_type }})</p>
        </div>
        <div class="exp-period">
          <div>{{ job.period }}</div>
          <div>{{ job.impact_tag }}</div>
        </div>
      </div>
      <ul class="exp-bullets">
        {% for b in job.bullets %}
          <li>{{ b }}</li>
        {% endfor %}
      </ul>
    </article>
  {% endfor %}
</div>

<div class="hero-cta-row" style="margin-top: 32px;">
  <a href="{{ '/case-studies/pre-billing-vee-gatekeeper/' | relative_url }}" class="btn btn-primary">Explore Pre-Billing VEE Gatekeeper (BRD, PRD &amp; Demo) →</a>
  <a href="{{ '/case-studies/daily-tod-vs-flat-rate-smart-billing/' | relative_url }}" class="btn btn-secondary">Read Daily ToD vs. Flat Rate Study →</a>
</div>
