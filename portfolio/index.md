---
layout: page
title: "Resume & Portfolio"
eyebrow: "Abhinandan · Business Analyst"
description: "Business Analyst working on Revenue Management Systems (RMS), prepaid daily billing, smart metering (AMI/MDM), and project analytics since March 2024."
permalink: /portfolio/
---

<div class="hero-cta-row no-print" style="margin-bottom: 28px;">
  <a href="{{ site.data.profile.resume_pdf | relative_url }}" class="btn btn-primary" download>Download Resume (PDF)</a>
  <button type="button" class="btn btn-secondary" onclick="window.print()">Print Page</button>
  <a href="mailto:{{ site.data.profile.email }}" class="btn btn-secondary">Email Me</a>
</div>

<div class="exp-card" style="margin-bottom: 28px;">
  <div class="exp-head">
    <div>
      <h2 class="exp-role" style="margin:0;">{{ site.data.profile.name }}</h2>
      <p class="exp-company">{{ site.data.profile.title }}</p>
    </div>
    <div class="exp-period">
      <div>{{ site.data.profile.location }}</div>
      <div>{{ site.data.profile.email }} · {{ site.data.profile.phone }}</div>
    </div>
  </div>
  <p style="margin:0 0 10px; color: var(--ink-secondary);">{{ site.data.profile.summary }}</p>
  <p style="margin:0; font-family: var(--font-mono); font-size: 0.82rem; color: var(--accent-teal);">Total Full-Time Experience (since {{ site.data.profile.career_start_label }}): {% include exp_duration.html mode="full" %}</p>
</div>

<h2 style="font-family: var(--font-serif); margin: 32px 0 14px;">Skills &amp; Domain Areas</h2>
<div class="comp-grid" style="margin-bottom: 36px;">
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

<h2 style="font-family: var(--font-serif); margin: 32px 0 14px;">Work Experience</h2>
<div class="exp-stack" style="margin-bottom: 36px;">
  {% for job in site.data.profile.experience %}
    <article class="exp-card">
      <div class="exp-head">
        <div>
          <h3 class="exp-role">{{ job.role }}</h3>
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

<h2 style="font-family: var(--font-serif); margin: 32px 0 14px;">Projects</h2>
<div class="cards-grid-2" style="margin-bottom: 36px;">
  {% for proj in site.data.profile.projects %}
    <article class="exp-card">
      <div class="exp-head">
        <div>
          <h3 class="exp-role">{{ proj.name }}</h3>
          <p class="exp-company">{{ proj.role }}</p>
        </div>
        <div class="exp-period">{{ proj.status }}</div>
      </div>
      <p style="color: var(--ink-secondary); margin: 0 0 12px;">{{ proj.summary }}</p>
      <ul class="exp-bullets" style="margin-bottom: 14px;">
        {% for cap in proj.capabilities %}
          <li>{{ cap }}</li>
        {% endfor %}
      </ul>
      <div class="tag-list">
        {% for tech in proj.stack %}
          <span class="tag-chip">{{ tech }}</span>
        {% endfor %}
      </div>
    </article>
  {% endfor %}
</div>

<h2 style="font-family: var(--font-serif); margin: 32px 0 14px;">Case Studies</h2>
<div class="cards-grid-2" style="margin-bottom: 36px;">
  <article class="exp-card">
    <div class="exp-head">
      <div>
        <h3 class="exp-role">Prepaid Smart Billing: Daily ToD vs. Daily Flat Rate</h3>
        <p class="exp-company">VoltEngine · 300 Units / 2kW Sample Profile</p>
      </div>
      <div class="exp-period">
        <div>Monthly Bill: ₹1,913.30</div>
      </div>
    </div>
    <p style="color: var(--ink-secondary); margin: 0 0 14px;">
      Side-by-side calculation comparing daily Time-of-Day (ToD) billing (₹1,914.00 deducted,
      ₹0.70 credit adjustment) with daily Flat Rate deduction plus month-end ToD settlement
      (₹1,826.00 deducted, ₹87.30 debit adjustment).
    </p>
    <div class="hero-cta-row" style="margin-bottom: 0;">
      <a href="{{ '/case-studies/daily-tod-vs-flat-rate-smart-billing/' | relative_url }}" class="btn btn-primary btn-sm">Read Study →</a>
      <a href="{{ '/assets/docs/Smart_Billing_Daily_ToD_vs_Flat_Rate_VoltEngine.pdf' | relative_url }}" class="btn btn-secondary btn-sm" download>Download PDF</a>
    </div>
  </article>

  <article class="exp-card">
    <div class="exp-head">
      <div>
        <h3 class="exp-role">Pre-Billing VEE &amp; Anomaly Check</h3>
        <p class="exp-company">Smart Metering (HES/MDM) → Prepaid RMS · BRD, PRD &amp; Demo</p>
      </div>
      <div class="exp-period">
        <div>Target: &gt;95% False RCDC Blocked</div>
      </div>
    </div>
    <p style="color: var(--ink-secondary); margin: 0 0 14px;">
      BRD/PRD and browser prototype combining hard VEE checks (VEE-01 to VEE-05),
      distribution transformer peer comparison, provisional estimation, and exception grouping.
    </p>
    <div class="hero-cta-row" style="margin-bottom: 0;">
      <a href="{{ '/case-studies/pre-billing-vee-gatekeeper/' | relative_url }}" class="btn btn-primary btn-sm">Open BRD/PRD &amp; Demo →</a>
    </div>
  </article>
</div>

<h2 style="font-family: var(--font-serif); margin: 32px 0 14px;">Education &amp; Certifications</h2>
<div class="cards-grid-2">
  {% for edu in site.data.profile.education_certifications %}
    <div class="exp-card">
      <div class="card-meta" style="margin-bottom: 6px;">
        <span class="card-domain">{{ edu.type }}</span>
        <span>{{ edu.period }}</span>
      </div>
      <h3 style="margin: 0 0 4px; font-family: var(--font-serif); font-size: 1.15rem;">{{ edu.title }}</h3>
      <p style="margin: 0; color: var(--ink-secondary); font-size: 0.92rem;">{{ edu.issuer }}</p>
    </div>
  {% endfor %}
</div>
