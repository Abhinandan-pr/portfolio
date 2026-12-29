---
layout: page
title: "Skills & Domain Matrix"
eyebrow: "Portfolio · Capabilities"
description: "Core competencies spanning government utility RMS operations, prepaid/postpaid billing, SDLC delivery, and SQL/Jira analytics."
permalink: /portfolio/skills/
---

<div class="comp-grid">
  {% for group in site.data.profile.competencies %}
    <div class="comp-card">
      <h2>{{ group.group }}</h2>
      <div class="tag-list">
        {% for item in group.items %}
          <span class="tag-chip">{{ item }}</span>
        {% endfor %}
      </div>
    </div>
  {% endfor %}
</div>
