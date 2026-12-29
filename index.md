---
layout: default
title: "Business Analyst · Utility RMS, Smart Metering & Billing Systems"
description: "Professional portfolio, case studies, and industry research by Abhinandan — Business Analyst specializing in Revenue Management Systems (RMS), Smart Metering (AMI/MDM), and utility billing."
---

<section class="hero-section">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="section-eyebrow">Business Analyst · Utility RMS &amp; Smart Metering</p>
      <h1 class="hero-title">Translating utility regulations into resilient billing &amp; smart metering systems.</h1>
      <p class="hero-lead">
        Business Analyst specializing in <strong>Revenue Management Systems (RMS)</strong>,
        <strong>Smart Metering (AMI/MDM)</strong>, and end-to-end SDLC delivery—supporting
        <strong>1.35M+ electricity consumers</strong> at pilot go-live and leading development
        of the <strong>VoltEngine</strong> automated billing library.
      </p>
      <div class="hero-cta-row">
        <a href="{{ '/portfolio/' | relative_url }}" class="btn btn-primary">View Full Portfolio &amp; Resume</a>
        <a href="{{ '/case-studies/' | relative_url }}" class="btn btn-secondary">Explore Case Studies</a>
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
      <aside class="hero-dossier-card" aria-label="Executive profile summary">
        <div class="dossier-head">
          <span class="dossier-kicker">Executive Profile</span>
          <span class="dossier-status">Open to Utility BA &amp; Product Roles</span>
        </div>

        <dl class="dossier-list">
          <div class="dossier-row">
            <dt>Current Role</dt>
            <dd>Junior Business Analyst · Fluentgrid Limited</dd>
          </div>
          <div class="dossier-row">
            <dt>Core Domain</dt>
            <dd>Government Utility RMS, Prepaid/Postpaid Billing &amp; AMI</dd>
          </div>
          <div class="dossier-row">
            <dt>Flagship Scale</dt>
            <dd>1.35M+ Electricity Consumers Supported at Pilot Go-Live</dd>
          </div>
          <div class="dossier-row">
            <dt>Technical Lead</dt>
            <dd>VoltEngine Library (Tariff &amp; Billing Validation Engine)</dd>
          </div>
          <div class="dossier-row">
            <dt>Education</dt>
            <dd>MBA — Finance · Google Data Analytics · PMI CAPM (2026)</dd>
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

<section class="metrics-band" aria-label="Core impact highlights">
  <div class="container metrics-grid">
    {% for item in site.data.profile.highlights %}
      <div class="metric-item">
        <span class="metric-val">{{ item.value }}</span>
        <span class="metric-lbl">{{ item.label }}</span>
        <span class="metric-detail">{{ item.detail }}</span>
      </div>
    {% endfor %}
  </div>
</section>

<section class="home-section">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="section-eyebrow">Career Track Record</p>
        <h2 class="section-title">Professional Experience</h2>
        <p class="section-sub">End-to-end BRD/FRD ownership, UAT leadership, and agile project delivery across enterprise utility operations.</p>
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
        <p class="section-eyebrow">Applied Delivery</p>
        <h2 class="section-title">Case Studies &amp; Technical Systems</h2>
        <p class="section-sub">Real-world implementations spanning large-scale RMS rollout, prepaid validation, and solar net-metering reconciliation.</p>
      </div>
      <a href="{{ '/case-studies/' | relative_url }}" class="section-link">All case studies →</a>
    </div>

    <div class="cards-grid-3">
      {% for item in site.case_studies limit: 3 %}
        {% include article_card.html item=item %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="home-section">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="section-eyebrow">Utility Intelligence</p>
        <h2 class="section-title">Selected Articles &amp; Research Papers</h2>
        <p class="section-sub">Technical analyses and functional specifications on smart metering architecture, tariff engines, and regulatory billing.</p>
      </div>
      <a href="{{ '/articles/' | relative_url }}" class="section-link">All articles →</a>
    </div>

    <div class="cards-grid-2">
      {% for item in site.posts limit: 2 %}
        {% include article_card.html item=item %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="home-section">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="section-eyebrow">Capabilities</p>
        <h2 class="section-title">Core Competencies &amp; Toolkit</h2>
      </div>
      <a href="{{ '/portfolio/skills/' | relative_url }}" class="section-link">Full skills matrix →</a>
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
