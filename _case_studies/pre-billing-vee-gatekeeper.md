---
title: "Pre-Billing VEE & Anomaly Check (BRD, PRD & Interactive Demo)"
sector: "Smart Metering · RMS & VEE"
scale: "Daily Prepaid Billing"
summary: >-
  BRD, PRD, and interactive prototype for checking smart meter reads between HES/MDM ingestion
  and daily prepaid RMS billing—catching faulty spikes before they trigger false disconnections.
metrics:
  - value: ">95%"
    label: "False RCDC Prevention Target"
  - value: ">85%"
    label: "Auto-Validation Target"
  - value: "<5%"
    label: "False Flag Rate"
---

## Interactive VEE Check Demo

Try the **Pre-Billing VEE & Anomaly Check** prototype below. Pick a sample fault scenario or adjust the meter numbers to see how **Layer 1 hard rules** (`VEE-01` to `VEE-05`), **Layer 2 peer comparison** (checking a consumer's spike against other meters on the same Distribution Transformer), and **provisional estimation** work before daily wallet deduction.

<div id="vee-ml-demo" class="vee-demo-shell">
  <div class="vee-demo-header">
    <h3>VEE Check Prototype</h3>
    <span class="card-code">Browser Simulation (Rules + Peer Check)</span>
  </div>

  <div class="vee-presets" role="group" aria-label="Test scenarios">
    <button type="button" class="vee-preset-btn" data-preset="ml_fault">Layer 2: Isolated Spike</button>
    <button type="button" class="vee-preset-btn" data-preset="ml_genuine">Layer 2: Heatwave Surge</button>
    <button type="button" class="vee-preset-btn" data-preset="vee01">VEE-01: Load Cap Breach</button>
    <button type="button" class="vee-preset-btn" data-preset="vee02">VEE-02: Negative Read</button>
    <button type="button" class="vee-preset-btn" data-preset="vee03">VEE-03: Meter Swap</button>
    <button type="button" class="vee-preset-btn" data-preset="vee04">VEE-04: Stuck Meter</button>
    <button type="button" class="vee-preset-btn" data-preset="vee05">VEE-05: Comms Catch-Up</button>
    <button type="button" class="vee-preset-btn" data-preset="healthy">Normal Read</button>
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
        <label for="vee-solar">Solar Net-Meter Consumer (allows negative net delta)</label>
      </div>
    </div>

    <div class="vee-output-panel">
      <div class="vee-status-row">
        <strong style="font-size: 0.9rem;">Validation Result</strong>
        <span id="vee-status-badge" class="vee-status-badge status-held_estimated">HELD_ESTIMATED</span>
      </div>

      <div class="vee-kv-list">
        <div class="vee-kv"><strong>Rule / Layer</strong><span id="vee-out-layer">-</span></div>
        <div class="vee-kv"><strong>Reason Code</strong><span id="vee-out-reason">-</span></div>
        <div class="vee-kv"><strong>Anomaly Score</strong><span id="vee-out-score">-</span></div>
        <div class="vee-kv"><strong>Estimation Method</strong><span id="vee-out-method">-</span></div>
        <div class="vee-kv"><strong>Raw Delta / Charge</strong><span id="vee-out-raw-kwh">-</span></div>
        <div class="vee-kv"><strong>Final Billable / Charge</strong><span id="vee-out-final-kwh">-</span></div>
        <div class="vee-kv"><strong>Overcharge Blocked</strong><span id="vee-out-saved">-</span></div>
        <div class="vee-kv"><strong>False RCDC Check</strong><span id="vee-out-rcdc">-</span></div>
      </div>

      <div class="vee-explain-box" id="vee-out-explain"></div>

      <details class="vee-json-details">
        <summary>View Output JSON</summary>
        <pre><code id="vee-out-json"></code></pre>
      </details>
    </div>
  </div>

  <div class="vee-batch-section">
    <div class="vee-demo-header" style="margin-bottom: 8px;">
      <h4 style="margin:0; font-family: var(--font-serif); font-size: 1.15rem;">Grouped Exception Summary (10-Consumer Sample Batch)</h4>
      <button type="button" id="run-batch-triage-btn" class="btn btn-secondary btn-sm">Re-Run Sample Batch</button>
    </div>
    <div id="batch-kpis" class="vee-batch-kpis"></div>
    <table class="data-table">
      <thead>
        <tr>
          <th>Reason Code</th>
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

**Version:** 1.0 · **Scope:** Pre-Billing VEE Validation (HES/MDM → RMS Integration)

### Business Requirements

| BRD ID | Requirement | Why It Matters | Target KPI |
| --- | --- | --- | --- |
| **BR-01** | **Hold Faulty Reads Before Deduction** | Stop bad high-consumption reads (register jumps, MF issues, meter-swap mismatches) from draining prepaid wallets and triggering wrongful Remote Disconnection (`RCDC`). | >95% false disconnections prevented |
| **BR-02** | **Separate Real Spikes from Faults** | Use Distribution Transformer (DT) peer usage to tell genuine demand spikes (summer heatwaves, festivals) apart from isolated meter or data errors. | <5% false flags on real spikes |
| **BR-03** | **Provisional Estimation & True-Up** | Pass a safe estimated consumption (`ESTIMATED`) when a read is held so daily billing keeps running and settles cleanly on the next valid read. | >85% auto-pass / auto-estimate |
| **BR-04** | **Preserve Raw Reads & Clean Baselines** | Keep raw HES reads untouched for audits, and exclude `HELD` / `ANOMALY_FAULT` days from 7d/30d rolling averages. | 100% audit trail |
| **BR-05** | **Group Exceptions by Root Cause** | Group held reads by reason code and sort by rupee impact and disconnection risk (`HIGH / MEDIUM / LOW`) instead of dumping flat rows on billing teams. | Faster DISCOM-IT / AMISP triage |

### Stakeholders

- **DISCOM Billing & Revenue Assurance:** Set threshold rules, review high-risk exceptions, and verify subsidy/audit numbers.
- **AMISP / HES & MDM Operations:** Fix comms catch-up dumps, stuck meters, and frame drops flagged in the exception queue.
- **RMS Product, QA & Business Analysts:** Maintain threshold configs, run UAT on validation rules and estimation fallbacks, and track true-up accuracy.
- **Prepaid Electricity Consumers:** Avoid sudden wallet drain and unfair power disconnections.

### BRD-to-FRD-to-UAT Traceability Matrix

| BRD ID | Mapped FRD Section | UAT Test Condition |
| --- | --- | --- |
| `BR-01` | `FR-1` (`VEE-01`..`VEE-05`) | A read above `Sanctioned_Load_kW * 24 * 0.90` or within 3 days of a meter swap returns `HELD_ESTIMATED` and blocks RCDC. |
| `BR-02` | `FR-2` (Layer 2 Check) | A 3.4x spike when DT peers are at `2.85x` passes as `GENUINE_SPIKE`; a 4.0x spike when DT peers are at `1.03x` holds as `ANOMALY_FAULT`. |
| `BR-03` | `FR-3` (Provisional Estimation) | Held reads fall back through Tier 1 (Like-Day Avg) → Tier 2 (14d Median × DT ratio) → Tier 3 (Category Peer Avg) and mark `BILLING_BASIS = ESTIMATED`. |
| `BR-04` | `FR-4` (Raw Read & Baseline Rules) | `RAW_CURRENT_READ_KWH` stays unchanged in the table; `avg_30d_kwh` skips prior `HELD` dates. |
| `BR-05` | `FR-5` (Grouped Exception Queue) | Exceptions group by `REASON_CODE` with total `PREVENTED_OVERCHARGE_INR` and `HIGH/MEDIUM/LOW` risk tags. |

---

## Product Requirements Document (PRD)

**Feature:** Pre-Billing VEE & Anomaly Check  
**Domain:** Smart Metering (HES/MDM) & Daily Prepaid Billing (RMS)  
**Version:** 1.0 · **Status:** Proposal / Prototype

### 1. Overview

In daily prepaid billing, there isn't a 30-day monthly cycle buffer to spot a bad meter read before billing. If a corrupted reading reaches the Revenue Management System (RMS)—from a meter-change mismatch, Multiplication Factor (MF) error, HES packet issue, or delayed comms dump—the nightly job deducts the inflated amount, drops the wallet below zero, and fires a **Remote Disconnection (RCDC)** command.

This proposal adds a validation step between **HES/MDM ingestion** and the **RMS daily billing job**. It checks incoming reads, separates real demand spikes from isolated faults using transformer peer data, holds bad reads before wallet deduction, applies a provisional estimate, and groups exceptions for operations teams.

### 2. Problem & Pain Points

1. **False Disconnections:** One wrong cumulative register jump or unmapped meter swap can wipe out a consumer's balance overnight and cut power.
2. **Noisy Outsort Lists:** Simple static thresholds flag thousands of accounts at once during peak summer days without checking whether nearby meters also spiked.
3. **Polluted Baselines:** If a faulty spike isn't filtered out, it inflates the consumer's 30-day average and throws off future checks.
4. **Support & Reversal Overhead:** Wrong disconnections create helpdesk tickets, manual credit-note reversals, and back-and-forth between DISCOM-IT and AMISP teams.

#### Expected Benefit
- **Consumers:** Fewer wrongful disconnections and sudden balance drops.
- **Billing & QA Teams:** Master-data and HES sync issues caught *before* wallet deduction.
- **DISCOMs & AMISPs:** Fewer billing disputes and clearer ownership of field vs. system errors.

### 3. Target Metrics

| Metric | Target | How It Is Measured |
| --- | --- | --- |
| **False RCDC Prevention** | > 95% | % of invalid high-usage reads caught before RCDC fires |
| **Auto-Pass / Auto-Estimate Rate** | > 85% | % of daily reads handled without manual review |
| **False Flag Rate** | < 5% | % of genuine high-usage days wrongly held |
| **Batch Runtime** | 10 lakh reads in < 15 min | End-to-end daily batch run on standard CPU servers |
| **Audit Trail** | 100% | Raw read kept intact; every hold/estimate logged with reason code |

### 4. Scope

- **In Scope:** Daily cumulative/interval kWh validation before RMS deduction; Layer 1 rule checks; Layer 2 anomaly scoring with DT peer context; provisional estimation with true-up tracking; grouped exception output.
- **Out of Scope (Phase 1):** Changing meter firmware or HES polling schedules; executing RCDC commands directly (RMS keeps control); automatic field-crew ticket dispatch (Phase 2).

### 5. Validation Flow

<figure class="diagram-card">
  <img src="{{ '/assets/diagrams/vee-gatekeeper-pipeline.svg' | relative_url }}" alt="4-Stage Pre-Billing VEE Validation Flow" loading="lazy">
  <figcaption>4-stage validation flow checking incoming reads and applying provisional estimates before RMS wallet deduction.</figcaption>
</figure>

1. **Stage 1 — Data Prep:** Joins raw HES/MDM reads with RMS master data (`SANCTIONED_LOAD_KW`, `METER_NO`, `INSTALL_DATE`, `INITIAL_READ`, `TARIFF_CATEGORY`, `DT_ID`) and past validated usage.
2. **Stage 2 — Layer 1 Hard Rules:** Catches physically impossible reads and master-data conflicts right away.
3. **Stage 3 — Layer 2 Peer & Anomaly Check:** Checks grey-area spikes (>2.5x average) against the consumer's history, comms gaps, and Distribution Transformer (DT) peer usage.
4. **Stage 4 — Decision, Estimation & Triage:** Sends `VALIDATED` reads to RMS; holds `HELD_ESTIMATED` reads, passes a provisional estimate, and groups exceptions by root cause.

### 6. Functional Requirements

#### FR-1: Layer 1 Deterministic Rules

| Rule ID | Check Name | Condition / Logic | Action |
| --- | --- | --- | --- |
| **VEE-01** | **Physical Load Cap** | `Daily_kWh` exceeds `Sanctioned_Load_kW * 24 * 0.90` | Hold & Flag (`EXCEEDS_PHYSICAL_CAP`) |
| **VEE-02** | **Negative Consumption** | `Current_Read` < `Last_Validated_Read` (excluding Solar Net-Metering) | Hold & Flag (`NEGATIVE_CONSUMPTION`) |
| **VEE-03** | **Meter-Swap Window** | Active `METER_NO` changed within 3 days AND jump >2.5x baseline OR initial read mismatch | Hold & Flag (`METER_SWAP_MISMATCH`) |
| **VEE-04** | **Stuck / Frozen Meter** | `Daily_kWh == 0` for 3+ consecutive days while DT peers are active | Flag (`STUCK_METER_SUSPECT`) |
| **VEE-05** | **Comms Catch-Up Dump** | `Days_Since_Last_Valid_Read > 1` AND `Daily_kWh > 2x` normal daily average | Hold & Prorate (`COMMS_CATCHUP_SPIKE`) |

#### FR-2: Layer 2 Peer & Anomaly Check
Reads that pass Layer 1 but exceed soft limits (>2.5x 30-day average or z-score >3.0) are classified as `GENUINE_SPIKE` or `ANOMALY_FAULT` using rolling history (`avg_7d_kwh`, `avg_30d_kwh`, `std_30d_kwh`, `max_90d_kwh`, `sanctioned_load_utilization_pct`), transformer peer usage (`dt_peer_median_ratio`), comms gap flags (`hours_since_last_frame`, `missed_days_count`, `recent_meter_swap_flag`), and calendar flags (`day_of_week`, `is_weekend`, `is_holiday`), along with a plain-text reason.

#### FR-3: Provisional Estimation
Held reads skip wallet deduction for the raw amount and instead use a provisional estimate: (1) Tier 1 Like-Day Average, (2) Tier 2 14-day validated median scaled by DT peer ratio, or (3) Tier 3 Tariff-category & load peer average, tagged `BILLING_BASIS = ESTIMATED` for true-up when the next valid read arrives.

#### FR-4 & FR-5: Audit Trail & Exception Grouping
Raw HES readings stay unmodified; `HELD` / `ANOMALY_FAULT` dates are excluded from future 7d/30d baselines; exceptions are grouped by reason code with `PREVENTED_OVERCHARGE_INR` and `HIGH / MEDIUM / LOW` disconnection risk.

### 7. Data Fields

- **Inputs:** `CONSUMER_ID`, `METER_NO`, `DT_ID`, `FEEDER_ID`, `BILLING_DATE`, `TARIFF_CATEGORY`, `SANCTIONED_LOAD_KW`, `MF`, `IS_SOLAR_NET_METER`, `METER_INSTALL_DATE`, `INITIAL_READ_KWH`, `RAW_CURRENT_READ_KWH`, `LAST_VALIDATED_READ_KWH`, `LAST_VALIDATED_DATE`, `RAW_DELTA_KWH`, `CURRENT_WALLET_BALANCE_INR`, `AVG_DAILY_TARIFF_RATE_INR`.
- **Outputs:** `CONSUMER_ID`, `BILLING_DATE`, `RAW_DELTA_KWH`, `VEE_STATUS`, `TRIGGERED_LAYER`, `REASON_CODE`, `ANOMALY_SCORE`, `FINAL_BILLABLE_KWH`, `PREVENTED_OVERCHARGE_INR`, `DISCONNECTION_PREVENTED_FLAG`.

### 8. Non-Functional Notes
- **On-Premise Setup:** Designed to run locally with Python + SQL/Oracle/Parquet without external cloud calls.
- **Performance:** Lightweight tabular scoring (LightGBM / Isolation Forest + vectorized Pandas/Polars) on standard CPU boxes.
- **Configurability:** Rule thresholds stored in `vee_config.json` or a DB config table so BAs can tune limits without code changes.

### 9. Rollout Plan
- **Phase 1 (Offline Testing):** Test Layer 1 rules + Layer 2 scoring on historical/sample billing data to check false-positive and catch rates.
- **Phase 2 (Shadow Mode):** Run checks in parallel for 30 days alongside live billing without holding deductions, comparing flags against real helpdesk tickets.
- **Phase 3 (Live Hold & True-Up):** Turn on provisional estimation and grouped exception queues in daily prepaid billing.

<script src="{{ '/assets/js/vee-demo.js' | relative_url }}" defer></script>
