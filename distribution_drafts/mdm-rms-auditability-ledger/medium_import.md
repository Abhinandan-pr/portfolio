# Designing Immutable Audit Ledgers Between MDM and Government Utility RMS

**

> **Canonical Attribution:** Originally published on [Utility Intelligence](https://abhinandan-pr.github.io/portfolio/research/utility-architecture/mdm-rms-auditability-ledger/). Use Medium's Story Import tool with this canonical URL to preserve search attribution.

---

## 1. Why In-Place Updates Break Utility Audits

In government utility operations, every consumer bill adjustment, subsidy credit, meter-replacement proration, and estimated-read reversal is subject to statutory and CAG audit review. Updating bill rows in place destroys the historical evidence of *why* a consumer's payable amount changed.

---

## 2. Append-Only Double-Entry Billing Ledger

A resilient RMS billing core adopts three financial accounting invariants:

- **Immutable Bill Snapshots:** Once a bill or daily prepaid charge is posted, its record is never overwritten; corrections post explicit debit/credit adjustment entries referencing `parent_ledger_id`.
- **Snapshot Input Provenance:** Store the exact opening read, closing read, multiplying factor (`MF`), tariff version ID, and quality flag (`ACTUAL` vs `ESTIMATED`) alongside every posted charge.
- **Reconcilable Sub-Ledgers:** Separate principal energy charges, fixed charges, taxes/duties, late payment surcharges (LPS), and government subsidies into discrete account heads for clean financial reporting.

---

*Originally published at https://abhinandan-pr.github.io/portfolio/research/utility-architecture/mdm-rms-auditability-ledger/.*
