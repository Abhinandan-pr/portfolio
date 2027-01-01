---
layout: page
title: "Skills & Tools"
eyebrow: "Portfolio · Skills"
description: "Skills across utility RMS operations, prepaid/postpaid billing, requirements and UAT, and SQL/Jira reporting."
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
