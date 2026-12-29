---
title: "Solar Net-Metering Settlement & Export Carry-Forward Reconciliation"
sector: "Renewable Energy & Billing"
scale: "Bidirectional Smart Meters"
summary: >-
  Designing and validating RMS settlement rules for rooftop solar prosumers transitioning
  from traditional monthly billing to bidirectional smart meter telemetry.
metrics:
  - value: "Dual-Ledger"
    label: "MTD + Banking Architecture"
  - value: "Zero"
    label: "Premature Deductions"
  - value: "100%"
    label: "Audit Traceability"
---

## Problem Overview

Prosumer accounts with rooftop solar generation introduce bidirectional energy registers (`Import` and `Export`) plus statutory energy banking rules. Legacy single-register billing workflows cannot distinguish grid consumption offset by prior solar exports.

---

## Solution Blueprint

- **Synchronized Bidirectional Framing:** Paired midnight DLMS import/export register snapshots from MDM with cumulative month-to-date tracking in RMS.
- **Automated Banked-Credit Carry-Forward:** Maintained opening and closing kWh banking balances per billing cycle with automated financial year-end APPC settlement hooks.
- **Prosumer Bill Clarity:** Surfaced opening credit, current export, current import, net billed units, and closing banked credits clearly on consumer statements.
