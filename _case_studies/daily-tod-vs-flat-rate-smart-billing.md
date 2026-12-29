---
title: "The Architecture of Smart Billing: Daily ToD vs. Daily Flat Rate"
sector: "Smart Prepaid Billing · VoltEngine"
scale: "300 Units / 2kW Profile"
pdf_url: "/assets/docs/Smart_Billing_Daily_ToD_vs_Flat_Rate_VoltEngine.pdf"
summary: >-
  Architectural impact study comparing daily Time-of-Day (ToD) execution against daily Flat Rate
  deduction with month-end ToD true-up—reconciling to an identical ₹1,913.30 audited liability.
metrics:
  - value: "₹1,913.30"
    label: "Audited Monthly Liability"
  - value: "₹0.70 Cr"
    label: "Case 1 Rounding True-Up"
  - value: "₹87.30 Dr"
    label: "Case 2 Monthly ToD True-Up"
---

## Architectural Decision at Scale

As power distribution utilities scale into millions of smart prepaid connections, a critical architectural decision must be made regarding **Time-of-Day (ToD)** tariffs:

> Do we execute multi-slot ToD tariff logic every single night for every meter, or do we deduct a predictable daily **Flat Rate** and settle the ToD variance at month-end?

Using **VoltEngine Smart Prepaid Billing Architecture**, this study models a consumer profile consuming **300 units monthly** (**150 Peak**, **120 Normal**, **30 Off-Peak**) with a **2 kW sanctioned load**. Both approaches arrive at the exact same audited monthly liability of **₹1,913.30**, yet behave very differently across consumer wallet stability, daily IT OpEx, and ledger reconciliation.

---

## Mathematical Breakdown (30-Day Profile)

### Case 1: Daily ToD Billing + Monthly Settlement

Meter slots (`TOD1` Normal, `TOD2` Peak, `TOD3` Off-Peak) are rated at their exact slot tariffs every day. Monthly settlement reconciles daily micro-rounding anomalies.

| Component (30 Days) | Calculation Basis | Amount |
| --- | --- | --- |
| Normal (`TOD1` Sum) | 120 units @ ₹6.00 | ₹720.00 |
| Peak (`TOD2` Sum) | 150 units @ ₹6.90 | ₹1,035.00 |
| Off-Peak (`TOD3` Sum) | 30 units @ ₹4.50 | ₹135.00 |
| Prepaid Rebate | Sum of daily rounded 3% | -₹56.10 |
| Fixed Charges | Prorated daily (2 kW) | ₹80.10 |
| **Total Accumulated Daily Deductions** | **Sum of 30 daily runs** | **₹1,914.00** |
| **Exact ToD Monthly Liability (Audited)** | **30-day aggregate** | **₹1,913.30** |
| **Month-End True-Up Adjustment** | `₹1,913.30 - ₹1,914.00` | **₹0.70 Credit** |

**Operational Result:** The utility captures peak revenue immediately. However, the consumer's wallet experiences sharp overnight drops after heavy peak days, and applying 3% prepaid rebates to daily micro-transactions introduces fractional paise rounding drift that still requires a month-end true-up (`₹0.70 Credit`) for government subsidy audit cleanliness.

---

### Case 2: Daily Flat Rate + Monthly ToD Settlement

Total daily units are deducted at a standard flat rate every day (`₹6.00/kWh`). At month-end, the billing engine evaluates actual ToD slot registers once to settle the variance.

| Component (30 Days) | Calculation Basis | Amount |
| --- | --- | --- |
| Total Units (300) | Flat rate @ ₹6.00 | ₹1,800.00 |
| Peak Surcharge / Off-Peak Rebate | Deferred to month-end | — |
| Prepaid Rebate | 3% on Flat Energy Charge | -₹54.00 |
| Fixed Charges | Prorated daily (2 kW) | ₹80.00 |
| **Total Accumulated Daily Deductions** | **Sum of 30 daily runs** | **₹1,826.00** |
| **Exact ToD Monthly Liability (Audited)** | **30-day aggregate** | **₹1,913.30** |
| **Month-End True-Up Adjustment** | `₹1,913.30 - ₹1,826.00` | **₹87.30 Debit** |

**Operational Result:** Consumers experience a smooth, predictable daily burn rate. Daily batch compute overhead drops sharply because ToD register mapping runs only once at cycle close, while base cash flow stays secured daily and peak margins are captured cleanly via a transparent month-end ToD true-up (`₹87.30 Debit`).

---

## Architectural Comparison & Business Impact

| Metric | Case 1: Daily ToD Architecture | Case 2: Daily Flat Rate Architecture |
| --- | --- | --- |
| **Consumer Experience** | High daily wallet volatility; peak usage causes sharp overnight drops; tiny fractional true-up. | Predictable daily burn rate; consumers manage one transparent month-end ToD true-up debit/credit. |
| **System Efficiency (OpEx)** | Heavy daily processing; engine maps multi-slot tariffs to registers every night for millions of meters. | Highly efficient; simple daily arithmetic with complex ToD logic executed once in month-end batches. |
| **Revenue Assurance** | Immediate cash capture, but prone to daily micro-rounding drift requiring ledger reconciliation. | Steady base cash flow; ToD margins secured accurately on 30-day aggregates, aligning cleanly with state subsidies. |

---

## Architectural Verdict

While **Case 1** provides immediate price-signal feedback for demand response, **Case 2 (Daily Flat Rate + Monthly ToD Settlement)** protects consumers from unexpected midnight wallet depletion and significantly lowers daily compute load for large-scale utilities transitioning from postpaid to prepaid smart metering.

[Download the Full Architectural Impact Study (PDF)]({{ '/assets/docs/Smart_Billing_Daily_ToD_vs_Flat_Rate_VoltEngine.pdf' | relative_url }})
