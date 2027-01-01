---
layout: default
title: "Business Analyst · Utility Billing & Smart Metering"
description: "Portfolio, work experience, and case studies by Abhinandan — Business Analyst working on Revenue Management Systems (RMS), prepaid daily billing, smart metering, and project analytics."
---

<section class="hero-section">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="section-eyebrow">Abhinandan · Utility RMS &amp; Prepaid Billing</p>
      <h1 class="hero-title">Business Analyst for Utility Billing &amp; Smart Metering</h1>
      <p class="hero-lead">
        Working across utility billing systems and project analytics since March 2024
        ({% include exp_duration.html mode="full" %}). At <strong>Fluentgrid Limited</strong>,
        my work spans Bihar's <strong>~2 Cr consumer base</strong> across postpaid, prepaid, and SD
        consumers—with <strong>full supervision of RC/DC</strong> (10+ lakh / ~13–14L scope)
        and active contribution to <strong>daily prepaid billing</strong> (~13–20 lakh consumers daily).
      </p>
      <div class="hero-cta-row">
        <a href="{{ '/portfolio/' | relative_url }}" class="btn btn-primary">View Resume &amp; Portfolio</a>
        <a href="{{ '/case-studies/' | relative_url }}" class="btn btn-secondary">Read Case Studies</a>
        <a href="{{ site.data.profile.resume_pdf | relative_url }}" class="btn btn-secondary" download>Download Resume (PDF)</a>
      </div>
      <div class="hero-meta-bar">
        <span>Patna, Bihar, India</span>
        <span>·</span>
        <span>Fluentgrid Limited (RMS)</span>
        <span>·</span>
        <span>MBA (Finance) · PMI CAPM Candidate</span>
      </div>
    </div>

    <div class="hero-visual">
      <aside class="hero-dossier-card" aria-label="Quick profile summary">
        <div class="dossier-head">
          <span class="dossier-kicker">Quick Summary</span>
          <span class="dossier-status">{% include exp_duration.html mode="duration" %} Experience</span>
        </div>

        <dl class="dossier-list">
          <div class="dossier-row">
            <dt>Current Role</dt>
            <dd>Junior Business Analyst · Fluentgrid Limited</dd>
          </div>
          <div class="dossier-row">
            <dt>Previous Role</dt>
            <dd>Project Analyst · Mitt Arv (2024 – 2025)</dd>
          </div>
          <div class="dossier-row">
            <dt>Full Supervision</dt>
            <dd>RC/DC Operations · 10+ Lakh (~13–14L) Consumers</dd>
          </div>
          <div class="dossier-row">
            <dt>Platform &amp; Daily Billing</dt>
            <dd>~2 Cr Bihar Base (Postpaid, Prepaid &amp; SD) · ~13–20L Daily Prepaid</dd>
          </div>
          <div class="dossier-row">
            <dt>Billing Project</dt>
            <dd>VoltEngine (Python/SQL Tariff &amp; Validation Tool)</dd>
          </div>
          <div class="dossier-row">
            <dt>Education</dt>
            <dd>MBA — Finance · Google Data Analytics · CAPM (In Progress)</dd>
          </div>
        </dl>

        <div class="dossier-actions">
          <a href="mailto:{{ site.data.profile.email }}" class="dossier-link">{{ site.data.profile.email }}</a>
          <a href="{{ '/portfolio/experience/' | relative_url }}" class="dossier-link">Experience →</a>
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="metrics-band" aria-label="Experience overview">
  <div class="container metrics-grid">
    {% for item in site.data.profile.highlights %}
      {% if item.is_dynamic_experience %}
        {% include exp_duration.html mode="metric" label=item.label %}
      {% else %}
        <div class="metric-item">
          <span class="metric-val">{{ item.value }}</span>
          <span class="metric-lbl">{{ item.label }}</span>
          <span class="metric-detail">{{ item.detail }}</span>
        </div>
      {% endif %}
    {% endfor %}
  </div>
</section>

<section class="home-section">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="section-eyebrow">Case Studies</p>
        <h2 class="section-title">Billing &amp; Smart Metering Notes</h2>
        <p class="section-sub">Practical write-ups based on utility billing and RC/DC edge cases—including a prepaid ToD rate comparison and a pre-billing VEE validation BRD/PRD with an interactive demo.</p>
      </div>
      <a href="{{ '/case-studies/' | relative_url }}" class="section-link">All case studies →</a>
    </div>

    <div class="cards-grid-2">
      {% for item in site.case_studies %}
        {% include article_card.html item=item %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="home-section">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="section-eyebrow">Work History</p>
        <h2 class="section-title">Experience</h2>
        <p class="section-sub">Full-time experience since March 2024 ({% include exp_duration.html mode="full" %}) across project analytics at Mitt Arv and utility RMS delivery at Fluentgrid Limited.</p>
      </div>
      <a href="{{ '/portfolio/experience/' | relative_url }}" class="section-link">Full experience →</a>
    </div>

    <div class="exp-stack">
      {% for job in site.data.profile.experience %}
        <article class="exp-card">
          <div class="exp-head">
            <div>
              <h3 class="exp-role">{{ job.role }}</h3>
              <p class="exp-company">{{ job.company }} · {{ job.location }}</p>
            </div>
            <div class="exp-period">
              <div>{{ job.period }}</div>
              <div>{{ job.impact_tag }}</div>
            </div>
          </div>
          <ul class="exp-bullets">
            {% for b in job.bullets limit: 3 %}
              <li>{{ b }}</li>
            {% endfor %}
          </ul>
        </article>
      {% endfor %}
    </div>
  </div>
</section>

<section class="home-section">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="section-eyebrow">Skills</p>
        <h2 class="section-title">Skills &amp; Tools</h2>
      </div>
      <a href="{{ '/portfolio/skills/' | relative_url }}" class="section-link">View all skills →</a>
    </div>

    <div class="comp-grid">
      {% for group in site.data.profile.competencies %}
        <div class="comp-card">
          <h3>{{ group.group }}</h3>
          <div class="tag-list">
            {% for item in group.items %}
              <span class="tag-chip">{{ item }}</span>
            {% endfor %}
          </div>
        </div>
      {% endfor %}
    </div>
  </div>
</section>
