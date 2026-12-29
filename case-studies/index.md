---
layout: page
title: "Case Studies"
eyebrow: "Authored Work"
description: "Applied utility billing and smart metering architecture case studies, including mathematical tariff settlement analysis and an interactive Pre-Billing VEE + ML Anomaly Gatekeeper demo."
permalink: /case-studies/
---

<div class="cards-grid-2">
  {% for item in site.case_studies %}
    {% include article_card.html item=item %}
  {% endfor %}
</div>
