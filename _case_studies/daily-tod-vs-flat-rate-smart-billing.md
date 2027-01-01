---
title: "Prepaid Smart Billing: Daily ToD vs. Daily Flat Rate"
sector: "Prepaid Billing · VoltEngine"
scale: "300 Units / 2kW Sample Profile"
pdf_url: "/assets/docs/Smart_Billing_Daily_ToD_vs_Flat_Rate_VoltEngine.pdf"
summary: >-
  Billing comparison between daily Time-of-Day (ToD) deduction and daily Flat Rate deduction
  with month-end ToD settlement—both reconciling to ₹1,913.30 at cycle close.
metrics:
  - value: "₹1,913.30"
    label: "Actual Monthly Bill"
  - value: "₹0.70 Credit"
    label: "Case 1 Month-End True-Up"
  - value: "₹87.30 Debit"
    label: "Case 2 Month-End True-Up"
---

## Background & Problem

When utilities roll out smart prepaid meters with **Time-of-Day (ToD)** tariffs, one practical design question comes up early in RMS requirements:

> Should the system apply ToD slot rates every night during daily prepaid deduction, or deduct a steady daily **Flat Rate** and settle the ToD difference at month-end?

Using **VoltEngine**, I worked through a 30-day sample consumer profile (**300 units/month**: **150 Peak**, **120 Normal**, **30 Off-Peak**, **2 kW sanctioned load**). Both options reconcile to the exact same monthly bill (**₹1,913.30**), but they affect wallet balance stability, batch run time, and month-end reconciliation differently.

---

## 30-Day Calculation Breakdown

### Case 1: Daily ToD Billing + Monthly Settlement

Each day, meter slots (`TOD1` Normal, `TOD2` Peak, `TOD3` Off-Peak) are rated directly at their respective slot rates. At month-end, a settlement job adjusts for daily rounding differences.

| Component (30 Days) | Calculation Basis | Amount |
| --- | --- | --- |
| Normal (`TOD1` Sum) | 120 units @ ₹6.00 | ₹720.00 |
| Peak (`TOD2` Sum) | 150 units @ ₹6.90 | ₹1,035.00 |
| Off-Peak (`TOD3` Sum) | 30 units @ ₹4.50 | ₹135.00 |
| Prepaid Rebate | Sum of daily rounded 3% | -₹56.10 |
| Fixed Charges | Prorated daily (2 kW) | ₹80.10 |
| **Total Daily Deductions** | **Sum of 30 daily runs** | **₹1,914.00** |
| **Actual Monthly Bill (30-Day)** | **Aggregate check** | **₹1,913.30** |
| **Month-End Adjustment** | `₹1,913.30 - ₹1,914.00` | **₹0.70 Credit** |

**What happens in practice:** Peak charges are collected right away, so cash collection is immediate. On the flip side, consumers see sharper wallet drops after heavy peak-hour usage, and calculating the 3% prepaid rebate daily introduces small paise rounding differences that still require a month-end credit (`₹0.70 Credit`) to keep ledger and subsidy figures exact.

---

### Case 2: Daily Flat Rate + Monthly ToD Settlement

Daily consumption is deducted at a single base rate (`₹6.00/kWh`) every night. At the end of the billing cycle, the engine reads the monthly ToD registers once and posts the net difference.

| Component (30 Days) | Calculation Basis | Amount |
| --- | --- | --- |
| Total Units (300) | Flat rate @ ₹6.00 | ₹1,800.00 |
| Peak Surcharge / Off-Peak Rebate | Settled at month-end | — |
| Prepaid Rebate | 3% on Flat Energy Charge | -₹54.00 |
| Fixed Charges | Prorated daily (2 kW) | ₹80.00 |
| **Total Daily Deductions** | **Sum of 30 daily runs** | **₹1,826.00** |
| **Actual Monthly Bill (30-Day)** | **Aggregate check** | **₹1,913.30** |
| **Month-End Adjustment** | `₹1,913.30 - ₹1,826.00` | **₹87.30 Debit** |

**What happens in practice:** Consumers see a predictable daily deduction instead of sudden drops on peak days. Daily billing batches stay simple because slot-level ToD calculations only run once a month, while base revenue still comes in daily and the remaining ToD variance is settled cleanly at cycle close (`₹87.30 Debit`).

---

## Side-by-Side Comparison

| Area | Case 1: Daily ToD | Case 2: Daily Flat Rate + Monthly Settlement |
| --- | --- | --- |
| **Consumer Experience** | Higher day-to-day wallet swings on peak usage days; minor rounding credit at month-end. | Predictable daily deduction; one clear ToD true-up debit or credit at month-end. |
| **Batch Load & Complexity** | Higher daily processing since slot registers and rebates are rated every night for every meter. | Simpler daily job; ToD slot calculation runs once per month at cycle close. |
| **Reconciliation & Audit** | Faster revenue collection, though daily rounding drift still needs a month-end true-up entry. | Steady daily cash flow; ToD charges and subsidy numbers are calculated cleanly on 30-day totals. |

---

## Takeaway

**Case 1** makes sense when a utility specifically wants consumers to feel daily price signals for peak-hour usage. **Case 2 (Daily Flat Rate + Monthly ToD Settlement)** is usually easier for consumers moving from postpaid to prepaid—it avoids sudden mid-month wallet shocks and keeps daily billing jobs lighter.

[Download the Calculation Breakdown (PDF)]({{ '/assets/docs/Smart_Billing_Daily_ToD_vs_Flat_Rate_VoltEngine.pdf' | relative_url }})
