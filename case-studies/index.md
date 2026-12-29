---
layout: page
title: "Utility Systems Case Studies"
eyebrow: "Applied Field Analysis"
description: "Operational case studies examining RMS go-live readiness, prepaid ledger edge cases, and solar net-metering billing reconciliation."
permalink: /case-studies/
---

<div class="cards-grid-3">
  {% for item in site.case_studies %}
    {% include article_card.html item=item %}
  {% endfor %}
</div>
