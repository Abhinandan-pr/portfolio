---
layout: page
title: "Education & Certifications"
eyebrow: "Portfolio · Credentials"
description: "Academic foundation in Finance and Chemistry paired with PMI project management and Google Data Analytics credentials."
permalink: /portfolio/certifications/
---

<div class="cards-grid-2">
  {% for edu in site.data.profile.education_certifications %}
    <article class="exp-card">
      <div class="card-meta" style="margin-bottom: 8px;">
        <span class="card-domain">{{ edu.type }}</span>
        <span>{{ edu.period }}</span>
      </div>
      <h2 class="exp-role" style="font-size: 1.2rem;">{{ edu.title }}</h2>
      <p style="margin: 4px 0 0; color: var(--ink-secondary);">{{ edu.issuer }}</p>
    </article>
  {% endfor %}
</div>
