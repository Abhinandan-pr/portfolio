# Comparative Settlement Models for Rooftop Solar Prosumers: Net, Gross & Virtual Metering

**

> **Canonical Attribution:** Originally published on [Utility Intelligence](https://abhinandan-pr.github.io/portfolio/research/renewable-energy/solar-prosumer-settlement-models/). Use Medium's Story Import tool with this canonical URL to preserve search attribution.

---

## 1. Overview of Prosumer Settlement Regimes

State regulators deploy different solar compensation frameworks depending on feeder hosting capacity and utility revenue impact:

| Model | Energy Offset Rule | Export Valuation | RMS Complexity |
| --- | --- | --- | --- |
| **Net Metering** | 1:1 kWh offset within cycle | Retail slab parity; APPC at FY close | Moderate (Banking ledger) |
| **Net Billing** | Separate import & export valuation | Notified Feed-in / APPC rate (₹/kWh) | High (Monetary credit wallet) |
| **Virtual Net Metering** | Shared generation across multiple consumer IDs | Percentage allocation share (`%`) | Very High (Parent-child meter graph) |

---

## 2. RMS Data Model Implications

Supporting all three regimes in one configurable RMS module requires separating:

1. **Physical Register Ingestion:** Store `kWh_import`, `kWh_export`, `kVAh_import`, and `kVAh_export` independently at the meter level.
2. **Allocation / Banking Rule:** Map a solar generation source to either a single consumer account (`1:1`) or an apportionment table (`1:N` for Virtual/Group Net Metering).
3. **Settlement Basis:** Parameterize whether banking carries forward in **energy units (`kWh`)** or **monetary currency (`INR`)**, ensuring exact alignment with state regulatory orders.

---

*Originally published at https://abhinandan-pr.github.io/portfolio/research/renewable-energy/solar-prosumer-settlement-models/.*
