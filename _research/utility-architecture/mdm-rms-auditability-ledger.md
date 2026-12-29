---
title: "Designing Immutable Audit Ledgers Between MDM and Government Utility RMS"
domain: "Utility Architecture"
paper_id: "UI-UA-2026-04"
status: "Published"
date: 2026-11-28
abstract: >-
  Architectural blueprint for append-only billing ledgers, reversal-adjustment journal entries,
  and statutory audit readiness in large-scale public utility Revenue Management Systems.
---

## 1. Why In-Place Updates Break Utility Audits

In government utility operations, every consumer bill adjustment, subsidy credit, meter-replacement proration, and estimated-read reversal is subject to statutory and CAG audit review. Updating bill rows in place destroys the historical evidence of *why* a consumer's payable amount changed.

---

## 2. Append-Only Double-Entry Billing Ledger

A resilient RMS billing core adopts three financial accounting invariants:

- **Immutable Bill Snapshots:** Once a bill or daily prepaid charge is posted, its record is never overwritten; corrections post explicit debit/credit adjustment entries referencing `parent_ledger_id`.
- **Snapshot Input Provenance:** Store the exact opening read, closing read, multiplying factor (`MF`), tariff version ID, and quality flag (`ACTUAL` vs `ESTIMATED`) alongside every posted charge.
- **Reconcilable Sub-Ledgers:** Separate principal energy charges, fixed charges, taxes/duties, late payment surcharges (LPS), and government subsidies into discrete account heads for clean financial reporting.
