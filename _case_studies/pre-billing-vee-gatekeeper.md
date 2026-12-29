---
title: "Pre-Billing VEE Gatekeeper & ML Anomaly Detection Engine (BRD, PRD & Live Demo)"
sector: "Smart Metering · RMS & ML"
scale: "10 Lakh Daily Reads Target"
summary: >-
  Combined Business Requirements Document (BRD), Product Requirements Document (PRD), and interactive
  AI/ML anomaly gatekeeper demo positioned between HES/MDM ingestion and the daily prepaid RMS billing engine.
metrics:
  - value: ">95%"
    label: "False RCDC Prevention Target"
  - value: ">85%"
    label: "Auto-Resolution Rate"
  - value: "<5%"
    label: "False Alarm Rate"
---

## Interactive AI/ML Gatekeeper Demo

Test the **4-Stage Pre-Billing VEE Gatekeeper & Anomaly Detection Engine** directly in your browser. Select a realistic utility fault scenario below or adjust meter telemetry parameters to inspect how **Layer 1 Deterministic Rules** (`VEE-01` to `VEE-05`), **Layer 2 ML Anomaly Classification** (comparing consumer spike magnitude against Distribution Transformer peer load ratio), and **Tiered Auto-Estimation** protect prepaid wallets from false Remote Disconnection (`RCDC`).

<div id="vee-ml-demo" class="vee-demo-shell">
  <div class="vee-demo-header">
    <h3>Live VEE + ML Decision Gate Simulator</h3>
    <span class="card-code">Client-Side Tabular Scoring Engine</span>
  </div>

  <div class="vee-presets" role="group" aria-label="Test scenarios">
    <button type="button" class="vee-preset-btn" data-preset="ml_fault">Layer 2 ML: Isolated Fault</button>
    <button type="button" class="vee-preset-btn" data-preset="ml_genuine">Layer 2 ML: Heatwave Surge</button>
    <button type="button" class="vee-preset-btn" data-preset="vee01">VEE-01: Load Cap Breach</button>
    <button type="button" class="vee-preset-btn" data-preset="vee02">VEE-02: Negative Read</button>
    <button type="button" class="vee-preset-btn" data-preset="vee03">VEE-03: Meter Swap</button>
    <button type="button" class="vee-preset-btn" data-preset="vee04">VEE-04: Stuck Meter</button>
    <button type="button" class="vee-preset-btn" data-preset="vee05">VEE-05: Comms Catch-Up</button>
    <button type="button" class="vee-preset-btn" data-preset="healthy">Healthy Baseline</button>
  </div>

  <div class="vee-demo-grid">
    <div class="vee-inputs-panel">
      <div class="vee-field">
        <label for="vee-consumer-id">Consumer ID</label>
        <input id="vee-consumer-id" class="vee-input" type="text" value="BR-PAT-884105">
      </div>
      <div class="vee-field">
        <label for="vee-load-kw">Sanctioned Load (kW)</label>
        <input id="vee-load-kw" class="vee-input" type="number" step="0.5" min="0.5" value="3">
      </div>
      <div class="vee-field">
        <label for="vee-last-read">Last Validated Read (kWh)</label>
        <input id="vee-last-read" class="vee-input" type="number" step="0.1" value="2910">
      </div>
      <div class="vee-field">
        <label for="vee-curr-read">Raw Current Read (kWh)</label>
        <input id="vee-curr-read" class="vee-input" type="number" step="0.1" value="2946">
      </div>
      <div class="vee-field">
        <label for="vee-avg-30d">30-Day Avg Daily (kWh)</label>
        <input id="vee-avg-30d" class="vee-input" type="number" step="0.5" min="0.5" value="9">
      </div>
      <div class="vee-field">
        <label for="vee-std-30d">30-Day Std Dev (kWh)</label>
        <input id="vee-std-30d" class="vee-input" type="number" step="0.1" min="0.1" value="1.9">
      </div>
      <div class="vee-field">
        <label for="vee-likeday">Like-Day Avg (Tier 1 Est.)</label>
        <input id="vee-likeday" class="vee-input" type="number" step="0.1" min="0" value="9.2">
      </div>
      <div class="vee-field">
        <label for="vee-dt-ratio">DT Peer Load Ratio (x)</label>
        <input id="vee-dt-ratio" class="vee-input" type="number" step="0.05" min="0.2" value="1.03">
      </div>
      <div class="vee-field">
        <label for="vee-missed-days">Days Since Last Read</label>
        <input id="vee-missed-days" class="vee-input" type="number" step="1" min="1" value="1">
      </div>
      <div class="vee-field">
        <label for="vee-swap-days">Days Since Meter Swap</label>
        <input id="vee-swap-days" class="vee-input" type="number" step="1" min="0" value="120">
      </div>
      <div class="vee-field">
        <label for="vee-zero-days">Consecutive Zero Days</label>
        <input id="vee-zero-days" class="vee-input" type="number" step="1" min="0" value="0">
      </div>
      <div class="vee-field">
        <label for="vee-wallet">Wallet Balance (INR ₹)</label>
        <input id="vee-wallet" class="vee-input" type="number" step="5" value="145">
      </div>
      <div class="vee-field">
        <label for="vee-tariff">Avg Tariff Rate (₹/kWh)</label>
        <input id="vee-tariff" class="vee-input" type="number" step="0.1" min="1" value="6.5">
      </div>
      <div class="vee-field vee-checkbox-field">
        <input id="vee-solar" class="vee-input" type="checkbox">
        <label for="vee-solar">Solar Net-Meter Consumer (exempts negative net delta)</label>
      </div>
    </div>

    <div class="vee-output-panel">
      <div class="vee-status-row">
        <strong style="font-size: 0.9rem;">Gatekeeper Output</strong>
        <span id="vee-status-badge" class="vee-status-badge status-held_estimated">HELD_ESTIMATED</span>
      </div>

      <div class="vee-kv-list">
        <div class="vee-kv"><strong>Triggered Layer</strong><span id="vee-out-layer">-</span></div>
        <div class="vee-kv"><strong>Reason Code</strong><span id="vee-out-reason">-</span></div>
        <div class="vee-kv"><strong>ML Anomaly Score</strong><span id="vee-out-score">-</span></div>
        <div class="vee-kv"><strong>Estimation Method</strong><span id="vee-out-method">-</span></div>
        <div class="vee-kv"><strong>Raw Delta / Charge</strong><span id="vee-out-raw-kwh">-</span></div>
        <div class="vee-kv"><strong>Final Billable / Charge</strong><span id="vee-out-final-kwh">-</span></div>
        <div class="vee-kv"><strong>Overcharge Blocked</strong><span id="vee-out-saved">-</span></div>
        <div class="vee-kv"><strong>False RCDC Gate</strong><span id="vee-out-rcdc">-</span></div>
      </div>

      <div class="vee-explain-box" id="vee-out-explain"></div>

      <details class="vee-json-details">
        <summary>Inspect Immutable VEE Output JSON Record</summary>
        <pre><code id="vee-out-json"></code></pre>
      </details>
    </div>
  </div>

  <div class="vee-batch-section">
    <div class="vee-demo-header" style="margin-bottom: 8px;">
      <h4 style="margin:0; font-family: var(--font-serif); font-size: 1.15rem;">Layer 4: Root-Cause Exception Triage Queue (10-Consumer Batch Simulation)</h4>
      <button type="button" id="run-batch-triage-btn" class="btn btn-secondary btn-sm">Re-Run Batch Triage</button>
    </div>
    <div id="batch-kpis" class="vee-batch-kpis"></div>
    <table class="data-table">
      <thead>
        <tr>
          <th>Root Cause Code</th>
          <th>Count</th>
          <th>Blocked Impact</th>
          <th>Disconnection Risk</th>
          <th>Affected Consumer IDs</th>
        </tr>
      </thead>
      <tbody id="batch-triage-body"></tbody>
    </table>
  </div>
</div>

---

## Business Requirements Document (BRD)

**Document Version:** 1.0 · **Target System:** Pre-Billing VEE Gatekeeper (HES/MDM → RMS Integration Layer)

### Business Objectives & Drivers

| BRD ID | Business Requirement | Business Driver & Operational Rationale | Target KPI |
| --- | --- | --- | --- |
| **BR-01** | **Pre-Deduction Wallet Protection** | Prevent invalid high-consumption reads (register jumps, MF errors, swap mismatches) from draining prepaid balances and triggering wrongful Remote Disconnection (RCDC). | >95% false disconnection prevention |
| **BR-02** | **Context-Aware Spike Differentiation** | Distinguish genuine demand surges (heatwaves, festivals) from isolated meter/system faults using Distribution Transformer (DT) peer behavior. | <5% false alarm rate on genuine spikes |
| **BR-03** | **Automated Fail-Safe Estimation & True-Up** | Supply safe provisional consumption (`ESTIMATED`) when raw reads are quarantined so daily billing continuity is maintained and reconciled upon next verified read. | >85% auto-resolution pass-through |
| **BR-04** | **Immutable Audit & Baseline Hygiene** | Preserve raw HES reads unchanged for statutory audits while excluding `HELD` / `ANOMALY_FAULT` records from 7d/30d rolling baselines. | 100% audit traceability |
| **BR-05** | **Root-Cause Exception Triage** | Group held exceptions by root cause and sort by wallet impact (₹) and disconnection risk (`HIGH / MEDIUM / LOW`) to eliminate flat-row manual review bottlenecks. | Faster DISCOM-IT / AMISP SLA triage |

### Stakeholder Matrix

- **DISCOM Billing & Revenue Assurance Teams:** Define tariff thresholds, review high-risk exceptions, and track statutory subsidy audit cleanliness.
- **AMISP / HES & MDM Operations:** Investigate communication catch-up dumps, stuck meters, and RF/cellular frame drops surfaced by root-cause queues.
- **RMS Product, QA & Business Analysts:** Maintain `vee_config` thresholds, execute UAT sign-off on hard rules and estimation fallbacks, and monitor true-up reconciliation.
- **Prepaid Electricity Consumers:** Protected from overnight balance depletion and wrongful power disconnections.

### BRD-to-FRD-to-UAT Traceability Matrix

| BRD ID | Mapped PRD/FRD Section | Acceptance / UAT Verification Criterion |
| --- | --- | --- |
| `BR-01` | `FR-1` (`VEE-01`..`VEE-05`) | Injecting a read exceeding `Sanctioned_Load_kW * 24 * 0.90` or within a 3-day swap mismatch outputs `HELD_ESTIMATED` and suppresses RCDC. |
| `BR-02` | `FR-2` (Layer 2 ML) | A 3.4x spike when DT peer ratio is `2.85x` passes as `GENUINE_SPIKE`; a 4.0x spike when DT peer ratio is `1.03x` holds as `ANOMALY_FAULT`. |
| `BR-03` | `FR-3` (Tiered Estimation) | Held reads fall back through Tier 1 (Like-Day Avg) → Tier 2 (14d Median × DT ratio) → Tier 3 (Category Peer Avg) and tag `BILLING_BASIS = ESTIMATED`. |
| `BR-04` | `FR-4` (Immutable Store) | `RAW_CURRENT_READ_KWH` remains unmodified in DB; subsequent `avg_30d_kwh` calculation excludes prior `HELD` dates. |
| `BR-05` | `FR-5` (Triage Queue) | Exceptions aggregate by `REASON_CODE` with cumulative `PREVENTED_OVERCHARGE_INR` and `HIGH/MEDIUM/LOW` disconnection risk flags. |

---

## Product Requirements Document (PRD)

**Product Name:** Pre-Billing VEE Gatekeeper & Anomaly Detection Engine  
**Domain:** Smart Metering, AMI (HES/MDM), & Daily Prepaid/Postpaid Utility Billing (RMS)  
**Version:** 1.0 · **Status:** Draft for Engineering & ML Prototyping

### 1. Executive Summary

In daily prepaid smart meter billing, there is no 30-day billing buffer to catch corrupted meter readings. When a faulty reading enters the Revenue Management System (RMS)—due to a meter-change mismatch, Multiplication Factor (MF) error, HES packet corruption, or a delayed communication dump—the billing engine deducts an inflated amount overnight. The consumer's wallet immediately drops below zero, triggering an automated **Remote Disconnection (RCDC)** command.

The **Pre-Billing VEE Gatekeeper** is an automated validation and machine learning layer positioned between **HES/MDM data ingestion** and the **RMS Daily Billing Engine**. It inspects incoming daily meter reads in real time or batch, separates genuine high consumption from system/meter faults, holds erroneous reads before wallet deduction, applies safe provisional estimates, and routes verified exceptions to a root-cause triage queue.

### 2. Problem Statement & Business Impact

#### Current Pain Points
1. **Instant False Disconnections:** A single corrupted cumulative register jump or meter-swap misconfiguration drains a prepaid consumer’s balance in one billing cycle, causing immediate power disconnection.
2. **Manual Outsort Bottlenecks:** Existing static threshold checks flag thousands of bills without distinguishing between a genuine summer AC spike and a meter fault, forcing billing teams to review ungrouped rows manually.
3. **Baseline Poisoning:** When an erroneous spike is not isolated, it corrupts the consumer’s rolling historical average, causing future anomalies to slip past validation checks.
4. **Operational & Reputational Cost:** False disconnections trigger helpdesk spikes, consumer disputes, manual bill reversals/credit notes, and avoidable escalations between DISCOM-IT and AMISP teams.

#### Target Value
- **For Consumers:** Protection from wrongful disconnections and sudden balance drain.
- **For RMS / Billing Operations:** Early detection of master-data and HES sync defects *before* they impact live billing.
- **For DISCOMs & AMISPs:** Reduced billing disputes, cleaner SLA tracking, and accurate revenue assurance.

### 3. Goals & Success Metrics (KPIs)

| Metric | Target | Measurement Method |
| --- | --- | --- |
| **False Disconnection Prevention Rate** | Greater than 95% | % of invalid high-consumption reads intercepted before RCDC trigger |
| **Auto-Resolution / Pass-Through Rate** | Greater than 85% | % of daily reads validated or auto-estimated without human intervention |
| **False Alarm Rate (Precision on Genuine Spikes)** | Less than 5% | % of legitimate high-usage days mistakenly held for manual review |
| **Batch Processing Throughput** | Up to 10 lakh reads in under 15 minutes | End-to-end validation runtime on standard CPU infrastructure |
| **Audit Traceability** | 100% | Every held, estimated, or edited read logged with reason code and raw read preserved |

### 4. Scope

- **In-Scope:** Daily cumulative and interval kWh ingestion prior to RMS deduction; Layer 1 deterministic rules; Layer 2 ML anomaly classification; Layer 3 fail-safe hold & provisional estimation with true-up tracking; Layer 4 root-cause triage output.
- **Out-of-Scope (Phase 1):** Direct modification of physical meter firmware or HES polling schedules; automated execution of RCDC commands (RMS retains execution control); automated field-crew dispatch integration (Phase 2).

### 5. System Architecture & Processing Flow

<figure class="diagram-card">
  <img src="{{ '/assets/diagrams/vee-gatekeeper-pipeline.svg' | relative_url }}" alt="4-Stage Pre-Billing VEE Gatekeeper and ML Anomaly Detection Architecture" loading="lazy">
  <figcaption>Sequential 4-stage pipeline isolating corrupted reads and applying safe provisional estimates prior to RMS daily wallet deduction.</figcaption>
</figure>

1. **Stage 1 — Ingestion & Context Enrichment:** Combines raw daily meter reads from HES/MDM with RMS Master Data (`SANCTIONED_LOAD_KW`, `METER_NO`, `INSTALL_DATE`, `INITIAL_READ`, `TARIFF_CATEGORY`, `DT_ID`) and historical validated consumption.
2. **Stage 2 — Layer 1 Deterministic Rule Engine (Hard Checks):** Immediately intercepts physically impossible or master-data-conflicting reads (Zero ML overhead).
3. **Stage 3 — Layer 2 ML Anomaly Classifier (Grey-Area Checks):** Evaluates reads that pass hard checks but deviate sharply from baseline against consumer history, communication gaps, and Distribution Transformer (DT) peer behavior.
4. **Stage 4 — Decision Gate, Auto-Estimation & Triage Routing:** Forwards `VALIDATED` reads to RMS; quarantines `HELD_ESTIMATED` reads, supplies safe provisional estimates, and routes exceptions to the root-cause triage queue.

### 6. Functional Requirements

#### FR-1: Deterministic Hard-Rule Validation (Layer 1)

| Rule ID | Check Name | Condition / Logic | Action |
| --- | --- | --- | --- |
| **VEE-01** | **Physical Load Cap** | `Daily_kWh` exceeds `Sanctioned_Load_kW * 24 * 0.90` | Hold & Flag (`EXCEEDS_PHYSICAL_CAP`) |
| **VEE-02** | **Negative Consumption** | `Current_Read` is less than `Last_Validated_Read` (excluding Net-Metering/Solar consumers) | Hold & Flag (`NEGATIVE_CONSUMPTION`) |
| **VEE-03** | **Meter-Swap Window** | Active `METER_NO` changed within the last 3 days AND consumption jumps >2.5x baseline OR initial read mismatches | Hold & Flag (`METER_SWAP_MISMATCH`) |
| **VEE-04** | **Stuck / Frozen Meter** | `Daily_kWh == 0` for 3 or more consecutive days while DT peer meters are active | Flag (`STUCK_METER_SUSPECT`) |
| **VEE-05** | **Catch-Up Dump Detection** | `Days_Since_Last_Valid_Read > 1` AND `Daily_kWh > 2x` normal daily average | Hold & Route for Proration (`COMMS_CATCHUP_SPIKE`) |

#### FR-2: ML Anomaly Classification (Layer 2)
For reads passing Layer 1 but exceeding soft thresholds (>2.5x 30-day rolling mean or z-score >3.0), classify as `GENUINE_SPIKE` or `ANOMALY_FAULT` using consumer rolling features (`avg_7d_kwh`, `avg_30d_kwh`, `std_30d_kwh`, `max_90d_kwh`, `sanctioned_load_utilization_pct`), spatial peer context (`dt_peer_median_ratio`), communication context (`hours_since_last_frame`, `missed_days_count`, `recent_meter_swap_flag`), and calendar features (`day_of_week`, `is_weekend`, `is_holiday`), outputting human-readable explanations.

#### FR-3: Fail-Safe Hold & Provisional Auto-Estimation (Layer 3)
Quarantined (`HELD`) reads bypass wallet deduction and compute a provisional estimate via: (1) Tier 1 Like-Day Historical Average, (2) Tier 2 Consumer 14-day validated median scaled by DT peer ratio, or (3) Tier 3 Tariff-category & sanctioned-load peer average, tagged `BILLING_BASIS = ESTIMATED` for automated true-up upon next verified read.

#### FR-4 & FR-5: Audit Trail Hygiene & Exception Triage
Raw HES readings remain immutable; `HELD` / `ANOMALY_FAULT` records are excluded from future 7d/30d baselines; exceptions aggregate by root cause with `PREVENTED_OVERCHARGE_INR` and `HIGH / MEDIUM / LOW` disconnection risk.

### 7. Core Data Schema

- **Input Schema:** `CONSUMER_ID`, `METER_NO`, `DT_ID`, `FEEDER_ID`, `BILLING_DATE`, `TARIFF_CATEGORY`, `SANCTIONED_LOAD_KW`, `MF`, `IS_SOLAR_NET_METER`, `METER_INSTALL_DATE`, `INITIAL_READ_KWH`, `RAW_CURRENT_READ_KWH`, `LAST_VALIDATED_READ_KWH`, `LAST_VALIDATED_DATE`, `RAW_DELTA_KWH`, `CURRENT_WALLET_BALANCE_INR`, `AVG_DAILY_TARIFF_RATE_INR`.
- **Output Schema:** `CONSUMER_ID`, `BILLING_DATE`, `RAW_DELTA_KWH`, `VEE_STATUS`, `TRIGGERED_LAYER`, `REASON_CODE`, `ANOMALY_SCORE`, `FINAL_BILLABLE_KWH`, `PREVENTED_OVERCHARGE_INR`, `DISCONNECTION_PREVENTED_FLAG`.

### 8. Non-Functional Requirements (NFR)
- **Privacy & On-Prem Compatibility:** 100% local/on-premise execution (Python + SQL/Oracle/Parquet) with zero reliance on external cloud APIs.
- **Performance:** Lightweight tabular models (LightGBM / Isolation Forest + vectorized Pandas/Polars rules) running on standard CPU servers.
- **Configurability:** Externalized rule thresholds (`vee_config.json` / database table) tunable by business analysts without code deployments.

### 9. Phased Rollout Plan
- **Phase 1 (Shadow Mode & Case Study Prototype):** Build synthetic/anonymized daily billing dataset, implement Layer 1 rules + Layer 2 ML classifier, and measure precision, recall, and prevented false disconnections offline.
- **Phase 2 (RMS Pre-Billing Integration):** Run VEE in shadow alert mode for 30 days alongside live daily billing to validate against real helpdesk complaints.
- **Phase 3 (Active Gatekeeping & True-Up):** Enable automated provisional estimation and root-cause triage workflows for production prepaid billing.

<script src="{{ '/assets/js/vee-demo.js' | relative_url }}" defer></script>
