---
layout: page
title: "Case Studies"
eyebrow: "Work Samples"
description: "Two utility billing and smart metering write-ups: a prepaid ToD vs. flat-rate tariff comparison and a pre-billing VEE validation BRD/PRD with an interactive demo."
permalink: /case-studies/
---

<div class="cards-grid-2">
  {% for item in site.case_studies %}
    {% include article_card.html item=item %}
  {% endfor %}
</div>
