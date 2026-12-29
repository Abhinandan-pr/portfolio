(function () {
  var root = document.getElementById('vee-ml-demo');
  if (!root) return;

  var PRESETS = {
    healthy: {
      label: 'Healthy Baseline Read',
      consumerId: 'BR-PAT-104829',
      sanctionedLoadKw: 2.0,
      lastValidatedRead: 1420.5,
      rawCurrentRead: 1428.7,
      avg30dKwh: 8.0,
      std30dKwh: 1.8,
      likeDayAvgKwh: 8.1,
      dtPeerRatio: 1.04,
      daysSinceValid: 1,
      meterSwapDaysAgo: 180,
      consecutiveZeroDays: 0,
      walletBalanceInr: 320.0,
      tariffRateInr: 6.5,
      isSolar: false
    },
    vee01: {
      label: 'VEE-01 Physical Load Cap Breach',
      consumerId: 'BR-PAT-209341',
      sanctionedLoadKw: 2.0,
      lastValidatedRead: 2150.0,
      rawCurrentRead: 2268.0,
      avg30dKwh: 7.5,
      std30dKwh: 1.5,
      likeDayAvgKwh: 7.8,
      dtPeerRatio: 1.02,
      daysSinceValid: 1,
      meterSwapDaysAgo: 240,
      consecutiveZeroDays: 0,
      walletBalanceInr: 185.0,
      tariffRateInr: 6.5,
      isSolar: false
    },
    vee02: {
      label: 'VEE-02 Negative Consumption Delta',
      consumerId: 'BR-PAT-331084',
      sanctionedLoadKw: 3.0,
      lastValidatedRead: 4820.4,
      rawCurrentRead: 4795.0,
      avg30dKwh: 11.0,
      std30dKwh: 2.2,
      likeDayAvgKwh: 11.2,
      dtPeerRatio: 0.98,
      daysSinceValid: 1,
      meterSwapDaysAgo: 90,
      consecutiveZeroDays: 0,
      walletBalanceInr: 140.0,
      tariffRateInr: 6.8,
      isSolar: false
    },
    vee03: {
      label: 'VEE-03 Meter-Swap Window Mismatch',
      consumerId: 'BR-PAT-448912',
      sanctionedLoadKw: 2.0,
      lastValidatedRead: 12.0,
      rawCurrentRead: 44.0,
      avg30dKwh: 6.8,
      std30dKwh: 1.4,
      likeDayAvgKwh: 7.0,
      dtPeerRatio: 1.01,
      daysSinceValid: 1,
      meterSwapDaysAgo: 2,
      consecutiveZeroDays: 0,
      walletBalanceInr: 150.0,
      tariffRateInr: 6.5,
      isSolar: false
    },
    vee04: {
      label: 'VEE-04 Stuck / Frozen Meter',
      consumerId: 'BR-PAT-550192',
      sanctionedLoadKw: 2.0,
      lastValidatedRead: 980.0,
      rawCurrentRead: 980.0,
      avg30dKwh: 6.5,
      std30dKwh: 1.2,
      likeDayAvgKwh: 6.4,
      dtPeerRatio: 1.12,
      daysSinceValid: 1,
      meterSwapDaysAgo: 300,
      consecutiveZeroDays: 4,
      walletBalanceInr: 245.0,
      tariffRateInr: 6.2,
      isSolar: false
    },
    vee05: {
      label: 'VEE-05 Comms Catch-Up Dump',
      consumerId: 'BR-PAT-662018',
      sanctionedLoadKw: 3.0,
      lastValidatedRead: 3100.0,
      rawCurrentRead: 3132.0,
      avg30dKwh: 9.5,
      std30dKwh: 2.0,
      likeDayAvgKwh: 9.6,
      dtPeerRatio: 1.05,
      daysSinceValid: 3,
      meterSwapDaysAgo: 150,
      consecutiveZeroDays: 0,
      walletBalanceInr: 190.0,
      tariffRateInr: 6.5,
      isSolar: false
    },
    ml_genuine: {
      label: 'Layer 2 ML: Genuine Heatwave Surge',
      consumerId: 'BR-PAT-778231',
      sanctionedLoadKw: 4.0,
      lastValidatedRead: 5400.0,
      rawCurrentRead: 5427.5,
      avg30dKwh: 9.0,
      std30dKwh: 2.1,
      likeDayAvgKwh: 9.4,
      dtPeerRatio: 2.85,
      daysSinceValid: 1,
      meterSwapDaysAgo: 400,
      consecutiveZeroDays: 0,
      walletBalanceInr: 450.0,
      tariffRateInr: 6.8,
      isSolar: false
    },
    ml_fault: {
      label: 'Layer 2 ML: Isolated System/Meter Fault',
      consumerId: 'BR-PAT-884105',
      sanctionedLoadKw: 3.0,
      lastValidatedRead: 2910.0,
      rawCurrentRead: 2946.0,
      avg30dKwh: 9.0,
      std30dKwh: 1.9,
      likeDayAvgKwh: 9.2,
      dtPeerRatio: 1.03,
      daysSinceValid: 1,
      meterSwapDaysAgo: 120,
      consecutiveZeroDays: 0,
      walletBalanceInr: 145.0,
      tariffRateInr: 6.5,
      isSolar: false
    }
  };

  function sigmoid(z) {
    return 1 / (1 + Math.exp(-z));
  }

  function evaluateRead(inp) {
    var rawDelta = Number((inp.rawCurrentRead - inp.lastValidatedRead).toFixed(2));
    var physicalCap = Number((inp.sanctionedLoadKw * 24 * 0.9).toFixed(2));
    var baselineRatio = inp.avg30dKwh > 0 ? rawDelta / inp.avg30dKwh : 1;
    var zScore = inp.std30dKwh > 0 ? (rawDelta - inp.avg30dKwh) / inp.std30dKwh : 0;
    var loadUtilPct = physicalCap > 0 ? (Math.max(0, rawDelta) / physicalCap) * 100 : 0;

    var status = 'VALIDATED';
    var layer = 'NONE';
    var reasonCode = 'PASS_ALL_CHECKS';
    var explanation = 'Consumption is aligned with consumer baseline and DT peers.';
    var mlScore = 0.04;
    var mlClass = 'GENUINE_NORMAL';
    var estMethod = 'ACTUAL_VALIDATED';
    var finalBillable = rawDelta;

    // Stage 2: Layer 1 Deterministic Rules
    if (rawDelta < 0 && !inp.isSolar) {
      status = 'HELD_ESTIMATED';
      layer = 'LAYER_1_RULE';
      reasonCode = 'NEGATIVE_CONSUMPTION';
      explanation = 'VEE-02 triggered: Current read (' + inp.rawCurrentRead + ') is below last validated read (' + inp.lastValidatedRead + ').';
      mlScore = 1.0;
      mlClass = 'DETERMINISTIC_FAULT';
    } else if (rawDelta > physicalCap) {
      status = 'HELD_ESTIMATED';
      layer = 'LAYER_1_RULE';
      reasonCode = 'EXCEEDS_PHYSICAL_CAP';
      explanation = 'VEE-01 triggered: Raw delta ' + rawDelta + ' kWh exceeds physical 24h cap (' + physicalCap + ' kWh at 90% load factor).';
      mlScore = 1.0;
      mlClass = 'DETERMINISTIC_FAULT';
    } else if (inp.meterSwapDaysAgo <= 3 && baselineRatio > 2.5) {
      status = 'HELD_ESTIMATED';
      layer = 'LAYER_1_RULE';
      reasonCode = 'METER_SWAP_MISMATCH';
      explanation = 'VEE-03 triggered: Meter changed ' + inp.meterSwapDaysAgo + ' day(s) ago with ' + baselineRatio.toFixed(1) + 'x jump over baseline.';
      mlScore = 0.98;
      mlClass = 'DETERMINISTIC_FAULT';
    } else if (inp.daysSinceValid > 1 && rawDelta > inp.avg30dKwh * 2.0) {
      status = 'HELD_ESTIMATED';
      layer = 'LAYER_1_RULE';
      reasonCode = 'COMMS_CATCHUP_SPIKE';
      explanation = 'VEE-05 triggered: ' + inp.daysSinceValid + ' missed comms days followed by ' + rawDelta + ' kWh catch-up dump; routed for proration.';
      mlScore = 0.95;
      mlClass = 'DETERMINISTIC_FAULT';
    } else if (rawDelta === 0 && inp.consecutiveZeroDays >= 3 && inp.dtPeerRatio >= 0.85) {
      status = 'FLAGGED_REVIEW';
      layer = 'LAYER_1_RULE';
      reasonCode = 'STUCK_METER_SUSPECT';
      explanation = 'VEE-04 triggered: 0 kWh for ' + inp.consecutiveZeroDays + ' consecutive days while DT peers remain active (' + inp.dtPeerRatio.toFixed(2) + 'x).';
      mlScore = 0.90;
      mlClass = 'DETERMINISTIC_FAULT';
    } else if (baselineRatio > 2.5 || zScore > 3.0) {
      // Stage 3: Layer 2 ML Anomaly Classifier (Grey-Area Evaluation)
      // Features: consumer spike magnitude, isolated divergence vs DT peer ratio, load utilization
      var peerDivergence = baselineRatio / Math.max(0.5, inp.dtPeerRatio);
      var logit = -3.1 + 1.35 * (peerDivergence - 1.5) + 0.35 * Math.max(0, zScore - 3.0) + 0.025 * loadUtilPct - 1.45 * Math.max(0, inp.dtPeerRatio - 1.35);
      mlScore = Number(sigmoid(logit).toFixed(2));

      if (mlScore >= 0.65) {
        status = 'HELD_ESTIMATED';
        layer = 'LAYER_2_ML';
        reasonCode = 'ML_ISOLATED_SPIKE';
        mlClass = 'ANOMALY_FAULT';
        explanation = 'Usage ' + baselineRatio.toFixed(1) + 'x consumer baseline (z=' + zScore.toFixed(1) + ') while DT peers are at ' + inp.dtPeerRatio.toFixed(2) + 'x normal.';
      } else {
        status = 'VALIDATED';
        layer = 'LAYER_2_ML';
        reasonCode = 'ML_GENUINE_DEMAND_SURGE';
        mlClass = 'GENUINE_SPIKE';
        explanation = 'Usage ' + baselineRatio.toFixed(1) + 'x baseline is corroborated by DT peer surge (' + inp.dtPeerRatio.toFixed(2) + 'x normal); cleared as genuine demand.';
      }
    } else {
      mlScore = Number(Math.max(0.02, Math.min(0.25, baselineRatio * 0.08)).toFixed(2));
    }

    // Stage 4: Tiered Provisional Auto-Estimation (FR-3)
    if (status === 'HELD_ESTIMATED') {
      if (reasonCode === 'COMMS_CATCHUP_SPIKE' && inp.daysSinceValid > 1) {
        finalBillable = Number((rawDelta / inp.daysSinceValid).toFixed(2));
        estMethod = 'PRORATED_CATCHUP_DAILY';
      } else if (inp.likeDayAvgKwh > 0) {
        finalBillable = Number(inp.likeDayAvgKwh.toFixed(2));
        estMethod = 'TIER_1_LIKE_DAY_AVG';
      } else {
        finalBillable = Number((inp.avg30dKwh * inp.dtPeerRatio).toFixed(2));
        estMethod = 'TIER_2_DT_SCALED_MEDIAN';
      }
    } else if (status === 'FLAGGED_REVIEW') {
      finalBillable = Number((inp.likeDayAvgKwh > 0 ? inp.likeDayAvgKwh : inp.avg30dKwh).toFixed(2));
      estMethod = 'TIER_1_LIKE_DAY_PROVISIONAL';
    }

    var rawChargeInr = Math.max(0, rawDelta) * inp.tariffRateInr;
    var finalChargeInr = Math.max(0, finalBillable) * inp.tariffRateInr;
    var preventedOvercharge = Number(Math.max(0, rawChargeInr - finalChargeInr).toFixed(2));
    var rawWouldDisconnect = (inp.walletBalanceInr - rawChargeInr) <= 0;
    var finalDisconnects = (inp.walletBalanceInr - finalChargeInr) <= 0;
    var rcdcPrevented = (status === 'HELD_ESTIMATED') && rawWouldDisconnect && !finalDisconnects;

    var risk = rawWouldDisconnect ? 'HIGH' : (preventedOvercharge > 50 ? 'MEDIUM' : 'LOW');

    return {
      input: inp,
      metrics: {
        rawDelta: rawDelta,
        physicalCap: physicalCap,
        baselineRatio: Number(baselineRatio.toFixed(2)),
        zScore: Number(zScore.toFixed(2)),
        loadUtilPct: Number(loadUtilPct.toFixed(1)),
        rawChargeInr: Number(rawChargeInr.toFixed(2)),
        finalChargeInr: Number(finalChargeInr.toFixed(2))
      },
      decision: {
        CONSUMER_ID: inp.consumerId,
        BILLING_DATE: '2026-12-29',
        RAW_DELTA_KWH: rawDelta,
        VEE_STATUS: status,
        TRIGGERED_LAYER: layer,
        REASON_CODE: reasonCode,
        ML_CLASSIFICATION: mlClass,
        ANOMALY_SCORE: mlScore,
        ESTIMATION_METHOD: estMethod,
        FINAL_BILLABLE_KWH: finalBillable,
        PREVENTED_OVERCHARGE_INR: preventedOvercharge,
        DISCONNECTION_PREVENTED_FLAG: rcdcPrevented,
        DISCONNECTION_RISK: risk,
        EXPLANATION: explanation
      }
    };
  }

  function getEl(id) { return document.getElementById(id); }

  function readFormInputs() {
    return {
      consumerId: getEl('vee-consumer-id').value.trim() || 'BR-PAT-100001',
      sanctionedLoadKw: parseFloat(getEl('vee-load-kw').value) || 2.0,
      lastValidatedRead: parseFloat(getEl('vee-last-read').value) || 0,
      rawCurrentRead: parseFloat(getEl('vee-curr-read').value) || 0,
      avg30dKwh: parseFloat(getEl('vee-avg-30d').value) || 8.0,
      std30dKwh: parseFloat(getEl('vee-std-30d').value) || 1.8,
      likeDayAvgKwh: parseFloat(getEl('vee-likeday').value) || 8.0,
      dtPeerRatio: parseFloat(getEl('vee-dt-ratio').value) || 1.0,
      daysSinceValid: parseInt(getEl('vee-missed-days').value, 10) || 1,
      meterSwapDaysAgo: parseInt(getEl('vee-swap-days').value, 10) || 180,
      consecutiveZeroDays: parseInt(getEl('vee-zero-days').value, 10) || 0,
      walletBalanceInr: parseFloat(getEl('vee-wallet').value) || 0,
      tariffRateInr: parseFloat(getEl('vee-tariff').value) || 6.5,
      isSolar: getEl('vee-solar').checked
    };
  }

  function applyPreset(key) {
    var p = PRESETS[key];
    if (!p) return;
    getEl('vee-consumer-id').value = p.consumerId;
    getEl('vee-load-kw').value = p.sanctionedLoadKw;
    getEl('vee-last-read').value = p.lastValidatedRead;
    getEl('vee-curr-read').value = p.rawCurrentRead;
    getEl('vee-avg-30d').value = p.avg30dKwh;
    getEl('vee-std-30d').value = p.std30dKwh;
    getEl('vee-likeday').value = p.likeDayAvgKwh;
    getEl('vee-dt-ratio').value = p.dtPeerRatio;
    getEl('vee-missed-days').value = p.daysSinceValid;
    getEl('vee-swap-days').value = p.meterSwapDaysAgo;
    getEl('vee-zero-days').value = p.consecutiveZeroDays;
    getEl('vee-wallet').value = p.walletBalanceInr;
    getEl('vee-tariff').value = p.tariffRateInr;
    getEl('vee-solar').checked = p.isSolar;

    root.querySelectorAll('.vee-preset-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-preset') === key);
    });
    renderSingleEvaluation();
  }

  function renderSingleEvaluation() {
    var res = evaluateRead(readFormInputs());
    var d = res.decision;
    var m = res.metrics;

    var badge = getEl('vee-status-badge');
    badge.textContent = d.VEE_STATUS;
    badge.className = 'vee-status-badge status-' + d.VEE_STATUS.toLowerCase();

    getEl('vee-out-layer').textContent = d.TRIGGERED_LAYER;
    getEl('vee-out-reason').textContent = d.REASON_CODE;
    getEl('vee-out-score').textContent = d.ANOMALY_SCORE.toFixed(2) + ' (' + d.ML_CLASSIFICATION + ')';
    getEl('vee-out-raw-kwh').textContent = m.rawDelta.toFixed(2) + ' kWh (₹' + m.rawChargeInr.toFixed(2) + ')';
    getEl('vee-out-final-kwh').textContent = d.FINAL_BILLABLE_KWH.toFixed(2) + ' kWh (₹' + m.finalChargeInr.toFixed(2) + ')';
    getEl('vee-out-method').textContent = d.ESTIMATION_METHOD;
    getEl('vee-out-saved').textContent = '₹' + d.PREVENTED_OVERCHARGE_INR.toFixed(2);
    getEl('vee-out-rcdc').textContent = d.DISCONNECTION_PREVENTED_FLAG ? 'PREVENTED (Wallet Protected)' : (d.VEE_STATUS === 'VALIDATED' ? 'Normal Flow' : 'Not at Zero Threshold');
    getEl('vee-out-explain').textContent = d.EXPLANATION;
    getEl('vee-out-json').textContent = JSON.stringify(d, null, 2);
  }

  function runBatchTriage() {
    var sampleBatch = [
      PRESETS.healthy,
      PRESETS.vee01,
      PRESETS.vee02,
      PRESETS.vee03,
      PRESETS.vee04,
      PRESETS.vee05,
      PRESETS.ml_genuine,
      PRESETS.ml_fault,
      Object.assign({}, PRESETS.vee03, { consumerId: 'BR-PAT-902114', walletBalanceInr: 110.0 }),
      Object.assign({}, PRESETS.ml_fault, { consumerId: 'BR-PAT-915772', rawCurrentRead: 2955.0, walletBalanceInr: 175.0 })
    ];

    var results = sampleBatch.map(evaluateRead);
    var validatedCount = 0;
    var heldCount = 0;
    var rcdcPreventedCount = 0;
    var totalProtectedInr = 0;
    var groups = {};

    results.forEach(function (r) {
      var d = r.decision;
      if (d.VEE_STATUS === 'VALIDATED') {
        validatedCount++;
      } else {
        heldCount++;
        totalProtectedInr += d.PREVENTED_OVERCHARGE_INR;
        if (d.DISCONNECTION_PREVENTED_FLAG) rcdcPreventedCount++;
        if (!groups[d.REASON_CODE]) {
          groups[d.REASON_CODE] = { count: 0, impact: 0, highestRisk: 'LOW', consumers: [] };
        }
        groups[d.REASON_CODE].count++;
        groups[d.REASON_CODE].impact += d.PREVENTED_OVERCHARGE_INR;
        groups[d.REASON_CODE].consumers.push(d.CONSUMER_ID);
        if (d.DISCONNECTION_RISK === 'HIGH') groups[d.REASON_CODE].highestRisk = 'HIGH';
        else if (d.DISCONNECTION_RISK === 'MEDIUM' && groups[d.REASON_CODE].highestRisk !== 'HIGH') groups[d.REASON_CODE].highestRisk = 'MEDIUM';
      }
    });

    getEl('batch-kpis').innerHTML =
      '<div class="vee-kpi"><strong>' + results.length + '</strong><span>Reads Evaluated</span></div>' +
      '<div class="vee-kpi"><strong>' + validatedCount + '</strong><span>Auto-Validated</span></div>' +
      '<div class="vee-kpi"><strong>' + heldCount + '</strong><span>Held / Flagged</span></div>' +
      '<div class="vee-kpi"><strong>' + rcdcPreventedCount + '</strong><span>False RCDCs Prevented</span></div>' +
      '<div class="vee-kpi"><strong>₹' + totalProtectedInr.toFixed(2) + '</strong><span>Overcharge Blocked</span></div>';

    var tbody = getEl('batch-triage-body');
    tbody.innerHTML = Object.keys(groups).map(function (code) {
      var g = groups[code];
      return '<tr>' +
        '<td><code>' + code + '</code></td>' +
        '<td>' + g.count + '</td>' +
        '<td>₹' + g.impact.toFixed(2) + '</td>' +
        '<td><span class="risk-pill risk-' + g.highestRisk.toLowerCase() + '">' + g.highestRisk + '</span></td>' +
        '<td><code>' + g.consumers.join(', ') + '</code></td>' +
        '</tr>';
    }).join('');
  }

  root.querySelectorAll('.vee-preset-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyPreset(btn.getAttribute('data-preset'));
    });
  });

  root.querySelectorAll('.vee-input').forEach(function (el) {
    el.addEventListener('input', renderSingleEvaluation);
    el.addEventListener('change', renderSingleEvaluation);
  });

  var batchBtn = getEl('run-batch-triage-btn');
  if (batchBtn) batchBtn.addEventListener('click', runBatchTriage);

  applyPreset('ml_fault');
  runBatchTriage();
})();
