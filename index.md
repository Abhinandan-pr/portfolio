---
layout: default
title: "Utility Systems Portfolio & Independent Energy Research"
description: "Portfolio of Abhinandan (Business Analyst — RMS, Smart Metering & Billing Systems) and Utility Intelligence, an independent GitHub-first energy research publication."
---

<section class="hero-section">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="section-eyebrow">Abhinandan · Utility Intelligence</p>
      <h1 class="hero-title">Translating utility regulations into resilient billing &amp; smart metering systems.</h1>
      <p class="hero-lead">
        Business Analyst specializing in Revenue Management Systems (RMS), Advanced Metering Infrastructure (AMI),
        and end-to-end product delivery—having supported <strong>1.35M+ electricity consumers</strong> at pilot go-live
        and architected the <strong>VoltEngine</strong> billing library.
      </p>
      <div class="hero-cta-row">
        <a href="{{ '/portfolio/' | relative_url }}" class="btn btn-primary">Explore Portfolio &amp; Resume</a>
        <a href="{{ '/research/' | relative_url }}" class="btn btn-secondary">Read Utility Intelligence</a>
        <a href="{{ site.data.profile.resume_pdf | relative_url }}" class="btn btn-secondary" download>Download PDF Resume</a>
      </div>
      <div class="hero-meta-bar">
        <span>Patna, Bihar, India</span>
        <span>·</span>
        <span>Fluentgrid Limited (RMS)</span>
        <span>·</span>
        <span>Canonical GitHub-First Archive</span>
      </div>
    </div>

    <div class="hero-visual">
      <figure class="hero-visual-frame">
        <img src="{{ '/assets/images/utility-grid-editorial.jpg' | relative_url }}" alt="Editorial architectural illustration of power transmission grid and smart meter telemetry" loading="eager">
        <figcaption class="hero-visual-caption">
          <span>Grid Telemetry → MDM → RMS</span>
          <span>Utility Intelligence</span>
        </figcaption>
      </figure>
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
        <p class="section-eyebrow">Latest Publications</p>
        <h2 class="section-title">Featured Articles &amp; Field Analysis</h2>
        <p class="section-sub">Canonical research and technical analysis published first on GitHub Pages and selectively distributed across industry channels.</p>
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
        <p class="section-eyebrow">Utility Intelligence Journal</p>
        <h2 class="section-title">Research Papers &amp; Case Studies</h2>
        <p class="section-sub">Structured technical papers and real-world RMS/AMI case studies bridging tariff policy, data engineering, and utility operations.</p>
      </div>
      <a href="{{ '/research/' | relative_url }}" class="section-link">Browse research →</a>
    </div>

    <div class="cards-grid-3">
      {% for item in site.research limit: 2 %}
        {% include article_card.html item=item %}
      {% endfor %}
      {% for item in site.case_studies limit: 1 %}
        {% include article_card.html item=item %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="home-section">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="section-eyebrow">Professional Track Record</p>
        <h2 class="section-title">Experience &amp; Technical Systems</h2>
        <p class="section-sub">Full-time delivery across large-scale government utility RMS deployments, agile analytics, and automated billing software.</p>
      </div>
      <a href="{{ '/portfolio/experience/' | relative_url }}" class="section-link">Full career timeline →</a>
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
        <p class="section-eyebrow">Publishing Architecture</p>
        <h2 class="section-title">GitHub-First, Multi-Platform Ecosystem</h2>
        <p class="section-sub">Every paper and article lives in version-controlled Markdown here first, reviewed via Pull Request, deployed via GitHub Actions, and syndicated with canonical attribution.</p>
      </div>
      <a href="{{ '/ecosystem/' | relative_url }}" class="section-link">Inspect pipeline →</a>
    </div>

    <figure class="diagram-card">
      <img src="{{ '/assets/diagrams/ecosystem-architecture.svg' | relative_url }}" alt="Utility Intelligence GitHub-first multi-platform publishing ecosystem diagram" loading="lazy">
      <figcaption>Single source of truth in GitHub → PR review gate → Automated GitHub Pages build → Canonical distribution to LinkedIn, Medium, Hashnode, DEV, and Substack.</figcaption>
    </figure>
  </div>
</section>
