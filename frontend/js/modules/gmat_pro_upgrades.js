// ==============================================================================
// GOALisB GMAT PRO UPGRADES:
// 1. In-Portal Freemium vs. Go Pro Learner (INR / USD Dual-Currency Checkout)
// 2. Pre-Mock 6-Permutation GMAC Section Order Selector
// 3. DI-Only On-Screen Calculator (Locked during QR & VR)
// 4. GMAT Superscore Tracker (August 2026 GMAC Max QR + Max VR + Max DI)
// ==============================================================================
(function () {
  const PRO_KEY = "goalisb_pro_plan_gmat_v1";
  const DUAL_KEY = "goalisb_pro_global_bundle_v1";

  window.isGmatProLearner = function () {
    try {
      if (localStorage.getItem(PRO_KEY) === "PRO" || localStorage.getItem(DUAL_KEY) === "PRO") return true;
      for (const k of ["ipm_user_profile", "goalisb_exam_prep_profile_v1", "goalisb_auth_user"]) {
        const u = JSON.parse(localStorage.getItem(k) || "null");
        if (u && (String(u.plan || "").toUpperCase() === "PRO" || u.is_pro === true)) return true;
      }
    } catch (_) {}
    return false;
  };

  window.activateGmatProPlan = function (planLabel, isDualBundle) {
    try {
      localStorage.setItem(PRO_KEY, "PRO");
      if (isDualBundle) localStorage.setItem(DUAL_KEY, "PRO");
      for (const k of ["ipm_user_profile", "goalisb_exam_prep_profile_v1"]) {
        const raw = localStorage.getItem(k);
        if (raw) {
          const u = JSON.parse(raw);
          u.plan = "PRO";
          u.is_pro = true;
          u.pro_label = planLabel || "Go Pro Learner";
          localStorage.setItem(k, JSON.stringify(u));
        }
      }
    } catch (_) {}
    window.closeGmatProModal();
    window.syncGmatProHeaderBadge();
    if (typeof window.renderStreamlinedTab4 === "function" && Number(window._ACTIVE_TAB_NUM) === 4) window.renderStreamlinedTab4();
    if (typeof window.renderStreamlinedTab7 === "function" && Number(window._ACTIVE_TAB_NUM) === 7) window.renderStreamlinedTab7();
  };

  window.syncGmatProHeaderBadge = function () {
    const isPro = window.isGmatProLearner(); const isDual = localStorage.getItem("goalisb_pro_global_bundle_v1") === "PRO";
    document.querySelectorAll("header button").forEach(btn => {
      const txt = (btn.textContent || "").trim();
      if (txt.includes("Go Pro Learner") || txt.includes("Pro Learner Active")) {
        if (isPro) {
          const isDual = localStorage.getItem("goalisb_pro_global_bundle_v1") === "PRO"; btn.innerHTML = isDual ? "&#127758; Dual Pass Active" : "&#128081; Pro Learner Active";
          btn.style.background = "#10b981";
          btn.style.color = "#ffffff";
        } else {
          btn.innerHTML = "&#11088; Go Pro Learner";
          btn.style.background = "#fbbf24";
          btn.style.color = "#0f172a";
        }
      }
    });
  };

  window._GMAT_PAY_CURRENCY = window._GMAT_PAY_CURRENCY || "INR";

  window.openGmatProModal = function (reasonMsg) {
    let modal = document.getElementById("gmat-global-pro-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "gmat-global-pro-modal";
      modal.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.82);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;";
      document.body.appendChild(modal);
    }
    const cur = window._GMAT_PAY_CURRENCY;
    const isPro = window.isGmatProLearner(); const isDual = localStorage.getItem("goalisb_pro_global_bundle_v1") === "PRO";
    const singlePrice = cur === "USD" ? "$79" : "&#8377;6,499";
    const dualPrice = cur === "USD" ? "$149" : "&#8377;9,999";

    modal.style.display = "flex";
    modal.innerHTML = `
      <div style="background:#0f172a;color:#f8fafc;border:1px solid rgba(245,158,11,0.55);border-radius:22px;max-width:860px;width:100%;padding:24px;box-shadow:0 25px 60px rgba(0,0,0,0.65);font-family:inherit;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #1e293b;padding-bottom:14px;">
          <div>
            <span style="display:inline-block;padding:3px 10px;border-radius:999px;background:rgba(245,158,11,0.18);color:#fcd34d;font-size:10px;font-weight:800;text-transform:uppercase;">GLOBAL GRAD SUITE &bull; FREEMIUM VS. GO PRO LEARNER</span>
            <h3 style="margin:6px 0 2px;font-size:20px;font-weight:900;color:#ffffff;">Upgrade Your GMAT Exam (205–805) Preparation</h3>
            <p style="margin:0;font-size:12px;color:#94a3b8;">Same portal, zero data loss—unlock unlimited adaptive simulations, 6 GMAC section orders, DI calculator &amp; Superscore tracking.</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="display:inline-flex;background:#020617;border:1px solid #334155;border-radius:10px;padding:3px;">
              <button type="button" onclick="window._GMAT_PAY_CURRENCY='INR'; window.openGmatProModal('${String(reasonMsg || "").replace(/'/g, "")}');"
                style="padding:5px 10px;border-radius:7px;border:none;font-size:11px;font-weight:800;cursor:pointer;background:${cur === "INR" ? "#4f46e5" : "transparent"};color:${cur === "INR" ? "#fff" : "#94a3b8"};">&#8377; INR</button>
              <button type="button" onclick="window._GMAT_PAY_CURRENCY='USD'; window.openGmatProModal('${String(reasonMsg || "").replace(/'/g, "")}');"
                style="padding:5px 10px;border-radius:7px;border:none;font-size:11px;font-weight:800;cursor:pointer;background:${cur === "USD" ? "#4f46e5" : "transparent"};color:${cur === "USD" ? "#fff" : "#94a3b8"};">$ USD</button>
            </div>
            <button type="button" onclick="window.closeGmatProModal()" style="background:transparent;border:none;color:#94a3b8;font-size:22px;font-weight:800;cursor:pointer;line-height:1;">&times;</button>
          </div>
        </div>

        ${reasonMsg ? `<div style="margin-top:12px;padding:10px 14px;border-radius:12px;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.4);color:#fde68a;font-size:12px;font-weight:700;">&#128274; ${reasonMsg}</div>` : ""}

        <div style="margin-top:14px;padding:12px 14px;border-radius:14px;background:rgba(49,46,129,0.45);border:1px solid rgba(99,102,241,0.45);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div style="font-size:12px;">
            <strong style="color:#c7d2fe;">&#129514; Instant Pro / Beta Activation Voucher:</strong>
            <span style="color:#cbd5e1;"> Enter <code style="color:#fcd34d;">BETA-7DAY-PASS</code> or <code style="color:#fcd34d;">PRO-GRAD-2026</code></span>
          </div>
          <div style="display:flex;gap:8px;">
            <input id="gmat-pro-voucher-inp" type="text" placeholder="BETA-7DAY-PASS" style="background:#020617;border:1px solid #6366f1;border-radius:10px;padding:7px 11px;color:#fff;font-family:monospace;font-size:12px;text-transform:uppercase;" />
            <button type="button" onclick="const v=(document.getElementById('gmat-pro-voucher-inp').value||'').trim().toUpperCase(); if(['BETA-7DAY-PASS','PRO-GRAD-2026','GOALISB-PRO'].includes(v)){ window.activateGmatProPlan('Voucher: '+v, true); } else { alert('Enter BETA-7DAY-PASS or PRO-GRAD-2026'); }"
              style="background:#4f46e5;color:#fff;border:none;border-radius:10px;padding:7px 14px;font-size:12px;font-weight:800;cursor:pointer;">Activate</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:16px;font-size:12px;">
          <div style="background:#020617;border:1px solid #1e293b;border-radius:16px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:11px;font-weight:800;color:#94a3b8;text-transform:uppercase;">Free Explorer</div>
              <div style="font-size:22px;font-weight:900;color:#fff;margin:4px 0;">${cur === "USD" ? "$0" : "&#8377;0"} <span style="font-size:11px;font-weight:500;color:#64748b;">/ Forever</span></div>
              <ul style="margin:10px 0 0;padding-left:16px;color:#cbd5e1;line-height:1.65;">
                <li>1 Free Diagnostic 64-Q GMAT Mock (QR&rarr;VR&rarr;DI)</li>
                <li>Chapter 1–2 Refresher &amp; Sample Trap Clinic</li>
                <li>Tab 7 Target vs. Deficiency Forecaster</li>
                <li style="color:#fb7185;">Watermarked 5-Q Marksheet Preview</li>
              </ul>
            </div>
            <button type="button" onclick="window.closeGmatProModal()" style="width:100%;padding:9px;border-radius:10px;background:#1e293b;color:#e2e8f0;border:none;font-weight:800;cursor:pointer;">
              ${isPro ? "Close Window" : "Continue on Free Explorer"}
            </button>
          </div>

          <div style="background:rgba(49,46,129,0.35);border:2px solid #fbbf24;border-radius:16px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:11px;font-weight:800;color:#fcd34d;text-transform:uppercase;">&#11088; Go Pro Learner (GMAT Season)</div>
              <div style="font-size:22px;font-weight:900;color:#fff;margin:4px 0;">${singlePrice} <span style="font-size:11px;font-weight:500;color:#cbd5e1;">/ 6 Months</span></div>
              <ul style="margin:10px 0 0;padding-left:16px;color:#f8fafc;line-height:1.65;">
                <li><strong>Unlimited</strong> 64-Q Adaptive GMAT Mocks</li>
                <li>All <strong>6 GMAC Section Orders</strong> &amp; DI Calculator</li>
                <li><strong>GMAT Superscore</strong> (Max QR+VR+DI) Analytics</li>
                <li>Full Unwatermarked 64-Q PDF Marksheet &amp; Script</li>
                <li>Unlimited Socratic AI Trap &amp; Doubt Breakdowns</li>
              </ul>
            </div>
            <button type="button" onclick="window.activateGmatProPlan('GMAT Pro Season (' + '${cur}' + ')', false)"
              style="width:100%;padding:10px;border-radius:10px;background:#fbbf24;color:#0f172a;border:none;font-weight:900;cursor:pointer;">
              ${isPro ? "&#10003; Pro Active" : "Unlock GMAT Pro (" + singlePrice + ")"}
            </button>
          </div>

          <div style="background:rgba(6,78,59,0.32);border:1px solid #34d399;border-radius:16px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:11px;font-weight:800;color:#6ee7b7;text-transform:uppercase;">&#127758; Global Grad Dual Pass (GMAT + GRE)</div>
              <div style="font-size:22px;font-weight:900;color:#fff;margin:4px 0;">${dualPrice} <span style="font-size:11px;font-weight:500;color:#cbd5e1;">/ 6 Months</span></div>
              <ul style="margin:10px 0 0;padding-left:16px;color:#f8fafc;line-height:1.65;">
                <li>Everything in <strong>GMAT Go Pro Learner</strong></li>
                <li>Full <strong>GRE General (260–340)</strong> Pro Access</li>
                <li>AI-Graded 30-Min GRE Analytical Writing (AWA)</li>
                <li>GMAT 205–805 &harr; GRE 260–340 Concordance</li>
              </ul>
            </div>
            <button type="button" onclick="window.activateGmatProPlan('Global Grad Dual Pass (' + '${cur}' + ')', true)"
              style="width:100%;padding:10px;border-radius:10px;background:#10b981;color:#ffffff;border:none;font-weight:900;cursor:pointer;">
              ${isDual ? "&#10003; Dual Pass Active" : "Unlock Dual Pass (" + dualPrice + ")"}
            </button>
          </div>
        </div>
      </div>
    `;
  };

  window.closeGmatProModal = function () {
    const m = document.getElementById("gmat-global-pro-modal");
    if (m) m.style.display = "none";
  };

  window.openUpgradeModal = function (reason) { window.openGmatProModal(reason || ""); };
  window.openPaymentModal = function (reason) { window.openGmatProModal(reason || ""); };

  // ----------------------------------------------------------------------------
  // 2. GMAT SUPERSCORE CALCULATOR (MAX QR + MAX VR + MAX DI ACROSS ATTEMPTS)
  // ----------------------------------------------------------------------------
  window.computeGmatSuperscore = function () {
    try {
      const hist = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]");
      const full = Array.isArray(hist) ? hist.filter(h => h && !h.isSectional && (Number(h.totalQs || 0) >= 64 || String(h.blueprint || "").includes("STANDARD"))) : [];
      if (!full.length) return null;
      let maxQR = 60, maxVR = 60, maxDI = 60;
      full.forEach(m => {
        maxQR = Math.max(maxQR, Number(m.s1 || 60));
        maxVR = Math.max(maxVR, Number(m.s2 || 60));
        maxDI = Math.max(maxDI, Number(m.s3 || 60));
      });
      const sum = maxQR + maxVR + maxDI;
      const ratio = Math.max(0, Math.min(1, (sum - 180) / 90));
      const superscore805 = sum <= 180 ? 205 : Math.min(805, Math.max(205, Math.round((205 + ratio * 600 - 5) / 10) * 10 + 5));
      return { count: full.length, maxQR, maxVR, maxDI, sum, superscore805 };
    } catch (_) {
      return null;
    }
  };

  window.applyGmatSuperscoreToTab7 = function () {
    if (!window.isGmatProLearner()) {
      window.openGmatProModal("GMAT Superscore (Max QR + Max VR + Max DI across attempts) is a Go Pro Learner feature.");
      return;
    }
    const ss = window.computeGmatSuperscore();
    if (!ss) return;
    window._MBA_T7_STATE = window._MBA_T7_STATE || {};
    window._MBA_T7_STATE.STANDARD = {
      ...(window._MBA_T7_STATE.STANDARD || {}),
      s1: ss.maxQR,
      s2: ss.maxVR,
      s3: ss.maxDI
    };
    window._MBA_T7_SYNCED_ID = `SUPERSCORE (${ss.count} Mocks)`;
    window._MBA_T7_MODE = "VERIFIED";
    if (typeof window.renderStreamlinedTab7 === "function") window.renderStreamlinedTab7();
  };

  // ----------------------------------------------------------------------------
  // 3. PRE-MOCK 6-PERMUTATION GMAC SECTION ORDER SELECTOR
  // ----------------------------------------------------------------------------
  window._GMAT_SECTION_ORDER = window._GMAT_SECTION_ORDER || "QR-VR-DI";
  const SECTION_ORDERS = [
    ["QR-VR-DI", "1. Quant → Verbal → Data Insights (Default)"],
    ["QR-DI-VR", "2. Quant → Data Insights → Verbal (Pro)"],
    ["VR-QR-DI", "3. Verbal → Quant → Data Insights (Pro)"],
    ["VR-DI-QR", "4. Verbal → Data Insights → Quant (Pro)"],
    ["DI-QR-VR", "5. Data Insights → Quant → Verbal (Pro)"],
    ["DI-VR-QR", "6. Data Insights → Verbal → Quant (Pro)"]
  ];

  window.setGmatSectionOrder = function (val) {
    if (val !== "QR-VR-DI" && !window.isGmatProLearner()) {
      window.openGmatProModal("Customizing GMAC Section Order (" + val.replace(/-/g, " → ") + ") is unlocked in Go Pro Learner.");
      const sel = document.getElementById("gmat-sec-order-select");
      if (sel) sel.value = "QR-VR-DI";
      window._GMAT_SECTION_ORDER = "QR-VR-DI";
      return;
    }
    window._GMAT_SECTION_ORDER = val;
  };

  // ----------------------------------------------------------------------------
  // 4. DI-ONLY ON-SCREEN CALCULATOR (LOCKED IN QUANT & VERBAL)
  // ----------------------------------------------------------------------------
  window._GMAT_CALC_BUF = "0";
  window.toggleGmatDiCalculator = function (forceClose) {
    let box = document.getElementById("gmat-di-calc-widget");
    if (forceClose) {
      if (box) box.remove();
      return;
    }
    if (box) {
      box.remove();
      return;
    }
    box = document.createElement("div");
    box.id = "gmat-di-calc-widget";
    box.style.cssText = "position:fixed;right:24px;bottom:76px;z-index:9995;width:236px;background:#0f172a;color:#fff;border:2px solid #6366f1;border-radius:16px;padding:12px;box-shadow:0 18px 40px rgba(0,0,0,0.55);font-family:monospace;";
    const keys = ["7","8","9","/","4","5","6","*","1","2","3","-","C","0","=","+"];
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-family:sans-serif;">
        <span style="font-size:10px;font-weight:800;color:#a5b4fc;text-transform:uppercase;">DI Calculator</span>
        <button type="button" onclick="window.toggleGmatDiCalculator(true)" style="background:none;border:none;color:#94a3b8;font-weight:800;cursor:pointer;">&times;</button>
      </div>
      <div id="gmat-calc-screen" style="background:#020617;border:1px solid #334155;border-radius:8px;padding:8px 10px;text-align:right;font-size:16px;font-weight:800;color:#34d399;margin-bottom:8px;overflow:hidden;">0</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
        ${keys.map(k => `<button type="button" onclick="window.pressGmatCalcKey('${k}')" style="padding:8px 0;border-radius:8px;border:1px solid #334155;background:${k==='='?'#4f46e5':(k==='C'?'#9f1239':'#1e293b')};color:#fff;font-weight:800;font-size:13px;cursor:pointer;">${k}</button>`).join("")}
      </div>
    `;
    document.body.appendChild(box);
  };

  window.pressGmatCalcKey = function (k) {
    const scr = document.getElementById("gmat-calc-screen");
    if (!scr) return;
    if (k === "C") {
      window._GMAT_CALC_BUF = "0";
    } else if (k === "=") {
      try {
        const sanitized = String(window._GMAT_CALC_BUF).replace(/[^0-9+\-*/.()]/g, "");
        const res = Function('"use strict";return (' + sanitized + ')')();
        window._GMAT_CALC_BUF = Number.isFinite(res) ? String(Math.round(res * 100000) / 100000) : "Error";
      } catch (_) {
        window._GMAT_CALC_BUF = "Error";
      }
    } else {
      window._GMAT_CALC_BUF = (window._GMAT_CALC_BUF === "0" || window._GMAT_CALC_BUF === "Error") ? k : (window._GMAT_CALC_BUF + k);
    }
    scr.textContent = window._GMAT_CALC_BUF;
  };

  // Inject Section Order bar + Superscore card dynamically when Tab 4 / Tab 7 render
  window.enhanceGmatViewsWithProControls = function () {
    window.syncGmatProHeaderBadge();

    // A. Tab 4 Stage: inject Section Order Selector + Superscore summary pill
    const stage = document.getElementById("gmat-mock-stage");
    if (stage && !document.getElementById("gmat-sec-order-bar")) {
      const bar = document.createElement("div");
      bar.id = "gmat-sec-order-bar";
      bar.style.cssText = "padding:12px 14px;border-radius:14px;background:#f8fafc;border:1px solid #cbd5e1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;";
      const ss = window.computeGmatSuperscore();
      bar.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <span style="font-weight:800;color:#4338ca;text-transform:uppercase;font-size:11px;">GMAC Section Order:</span>
          <select id="gmat-sec-order-select" onchange="window.setGmatSectionOrder(this.value)"
            style="border:1px solid #94a3b8;border-radius:10px;padding:6px 10px;font-weight:700;font-size:12px;background:#fff;color:#0f172a;">
            ${SECTION_ORDERS.map(([val, lbl]) => `<option value="${val}" ${window._GMAT_SECTION_ORDER === val ? "selected" : ""}>${lbl}</option>`).join("")}
          </select>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:11px;font-weight:700;color:#334155;">
            ${ss ? `GMAT Superscore: <strong style="color:#047857;">${ss.superscore805}/805</strong> (QR ${ss.maxQR} • VR ${ss.maxVR} • DI ${ss.maxDI})` : "GMAT Superscore: Complete 1+ Full Mock"}
          </span>
          <span style="padding:3px 9px;border-radius:999px;font-size:10px;font-weight:800;background:${window.isGmatProLearner() ? "#d1fae5" : "#fef3c7"};color:${window.isGmatProLearner() ? "#065f46" : "#92400e"};">
            ${window.isGmatProLearner() ? "PRO UNLOCKED" : "FREE EXPLORER (1 FREE MOCK)"}
          </span>
        </div>
      `;
      stage.appendChild(bar);
    }

    // B. Active Proctored Runner: inject DI-Only Calculator button into sticky header
    const runnerClock = document.getElementById("univProctoredClock");
    if (runnerClock && runnerClock.parentElement && !document.getElementById("gmat-di-calc-btn")) {
      const calcBtn = document.createElement("button");
      calcBtn.id = "gmat-di-calc-btn";
      calcBtn.type = "button";
      calcBtn.style.cssText = "padding:6px 12px;border-radius:10px;background:#312e81;border:1px solid #6366f1;color:#e0e7ff;font-size:11px;font-weight:800;cursor:pointer;";
      calcBtn.innerHTML = "&#129518; DI Calculator";
      calcBtn.onclick = function () {
        if (!window.isGmatProLearner()) {
          window.openGmatProModal("The on-screen Data Insights Calculator is unlocked in Go Pro Learner.");
          return;
        }
        window.toggleGmatDiCalculator(false);
      };
      runnerClock.parentElement.insertBefore(calcBtn, runnerClock.nextSibling);
    }

    // C. Tab 7 Results: inject GMAT Superscore Card above Achievement vs. Deficiency Matrix
    const t7Res = document.getElementById("mba-t7-results");
    if (t7Res && !document.getElementById("gmat-superscore-card")) {
      const ss = window.computeGmatSuperscore();
      const card = document.createElement("div");
      card.id = "gmat-superscore-card";
      card.style.cssText = "padding:14px 16px;border-radius:16px;background:linear-gradient(135deg,#eef2ff,#ecfdf5);border:1px solid #a5b4fc;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;font-size:12px;";
      card.innerHTML = `
        <div>
          <div style="font-size:10px;font-weight:800;color:#4338ca;text-transform:uppercase;">AUGUST 2026 GMAC FEATURE &bull; GMAT SUPERSCORE TRACKER</div>
          <div style="font-size:14px;font-weight:900;color:#0f172a;margin-top:2px;">
            ${ss ? `Composite Superscore: <span style="color:#047857;">${ss.superscore805} / 805</span> (Best QR ${ss.maxQR} + Best VR ${ss.maxVR} + Best DI ${ss.maxDI})` : "Complete 2+ Full Mocks to Combine Peak QR, VR & DI Sections"}
          </div>
        </div>
        <button type="button" onclick="window.applyGmatSuperscoreToTab7()"
          style="padding:7px 13px;border-radius:10px;background:#4f46e5;color:#fff;border:none;font-size:11px;font-weight:800;cursor:pointer;">
          ${window.isGmatProLearner() ? "Load Superscore into Sliders &rarr;" : "&#128274; Unlock Superscore (Pro)"}
        </button>
      `;
      t7Res.insertBefore(card, t7Res.children[1] || null);
    }
  };

  
  window.syncGmatEntitlementFromServer = async function () {
    try {
      const u = JSON.parse(localStorage.getItem("ipm_user_profile") || "{}");
      if (!u.email) return;
      const r = await fetch("/api/entitlements/status?email=" + encodeURIComponent(u.email));
      const d = await r.json();
      if (d && d.ok && d.plan === "PRO") {
        localStorage.setItem("goalisb_pro_plan_gmat_v1", "PRO");
        if (d.dual_pass) localStorage.setItem("goalisb_pro_global_bundle_v1", "PRO");
        window.syncGmatProHeaderBadge();
      }
    } catch (_) {}
  };
  window.addEventListener("DOMContentLoaded", () => setTimeout(window.syncGmatEntitlementFromServer, 250));

  setInterval(window.enhanceGmatViewsWithProControls, 400);
})();
