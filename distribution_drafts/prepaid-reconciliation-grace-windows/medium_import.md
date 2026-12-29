# Smart Prepaid Metering Reconciliation: Disconnection Thresholds & Grace Windows

**

> **Canonical Attribution:** Originally published on [Utility Intelligence](https://abhinandan-pr.github.io/portfolio/research/smart-metering/prepaid-reconciliation-grace-windows/). Use Medium's Story Import tool with this canonical URL to preserve search attribution.

---

## 1. Executive Context

Smart prepaid metering transforms utility cash flow by shifting collection from a 45-to-60-day arrears cycle to daily automated settlement. However, poorly tuned disconnection rules create severe consumer backlash, high call-center volume, and regulatory intervention.

This paper defines a deterministic **Prepaid Balance & Relay Control State Machine** suited for high-scale DISCOM RMS platforms.

---

## 2. Core Policy Guardrails

A production-ready RMS prepaid engine must separate **financial balance calculation** from **physical relay actuation** using four configurable regulatory guardrails:

1. **Happy-Hour / Non-Disconnect Windows:** Suppress disconnection commands during nights (e.g., 18:00–09:00), Sundays, and gazetted public holidays so vulnerable households are never disconnected when recharge counters or support desks are unavailable.
2. **Minimum Arrear / Negative Threshold (`T_min`):** Trigger disconnect eligibility only after net wallet balance drops below a defined threshold rather than at `0.01` overage.
3. **Grace Period & Multi-Channel Alerts:** Enforce progressive notifications (Low Balance at 20% / ₹100 → Zero-Cross Grace Alert → Final Disconnect Notice) via SMS/WhatsApp/App before queuing the HES relay command.
4. **Priority Consumer Exemptions:** Maintain hard whitelist flags for essential services, life-support medical registrations, and government institutional connections.

---

## 3. Reconciliation & Reconnect SLA Loop

```text
Recharge Payment Received (UPI / Portal / Counter)
        │
        ▼
RMS Ledger Credited (Real-Time Webhook)
        │
        ├── Balance > Reconnect Threshold? ── YES ──▶ Queue HES Reconnect Command
        │                                                    │
        └── Balance <= Threshold? ── NO ──▶ Clear Arrear     ▼
                                                     Acknowledge Relay Closed (< 5 min SLA)
```

### Key UAT Validation Scenarios
- **Payment During In-Flight Disconnect:** If a consumer pays while a disconnect command is queued in HES, RMS must immediately cancel or issue a compensating reconnect command.
- **Estimated-to-Actual Ledger Correction:** If an estimated read pushed a consumer negative and triggered disconnection, arrival of a lower actual read must auto-credit the difference and re-evaluate connection state.

---

*Originally published at https://abhinandan-pr.github.io/portfolio/research/smart-metering/prepaid-reconciliation-grace-windows/.*
