---
layout: page
title: "Articles & Technical Briefings"
eyebrow: "Utility Intelligence Blog"
description: "Long-form sector analyses, billing system architectures, and engineering notes published canonically on GitHub Pages."
permalink: /articles/
---

<div class="filter-bar" data-filter-group="#articles-grid .article-filter-item">
  <button type="button" class="filter-btn is-active" data-filter="all">All Topics</button>
  <button type="button" class="filter-btn" data-filter="Solar">Solar &amp; Net Metering</button>
  <button type="button" class="filter-btn" data-filter="Architecture">AMI &amp; RMS Architecture</button>
</div>

<div id="articles-grid" class="cards-grid-2">
  {% for post in site.posts %}
    <div class="article-filter-item" data-domain="{{ post.categories | join: ' ' }} {{ post.tags | join: ' ' }}">
      {% include article_card.html item=post %}
    </div>
  {% endfor %}
</div>
