// GOALisB GMAT Master (8006) — Light Theme Lock + GRE (8007) Tab 4 & PostgreSQL Architecture
(function () {
  if (window.__gmatGreParityV6) return;
  window.__gmatGreParityV6 = true;

  // 1. Force crisp Light Mode (matches GRE 8007) and clear any persisted dark-mode key
  function enforceLightTheme() {
    document.documentElement.classList.remove("dark");
    document.body.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";
    document.body.style.backgroundColor = "#f1f5f9";
    document.body.style.color = "#0f172a";
    try {
      ["theme", "color-theme", "darkMode", "gmat_theme"].forEach(k => {
        if (localStorage.getItem(k) === "dark" || localStorage.getItem(k) === "true") {
          localStorage.setItem(k, "light");
        }
      });
    } catch (_) {}
  }
  enforceLightTheme();

  const STORE_KEY = "gmat_mode_analytics_v1";
  const HIST_KEY = "ipm_mock_history_v1";
  window._GMAT_PG = { QR: [], DI: [], VR: [], all: [], ok: false };
  window._GMAT_SEED = 0;
  window._GMAT_DI_BATCH = 1;
  window._GMAT_ANS = {};
  window._GMAT_INSPECT = {};
  window._GMAT_EXAM_ACTIVE = false;

  const txt = el => (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim();
  const esc = s => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const fmtMS = s => `${String(Math.floor(Math.max(0,s)/60)).padStart(2,"0")}m ${String(Math.max(0,s)%60).padStart(2,"0")}s`;
  const fmtClk = s => `${String(Math.floor(Math.max(0,s)/60)).padStart(2,"0")}:${String(Math.max(0,s)%60).padStart(2,"0")}`;

  function getStore() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {}; } catch (_) { return {}; }
  }
  function saveStore(st) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(st));
      const flat = [];
      Object.entries(st).forEach(([k, v]) => (v.attempts || []).forEach(a => flat.push(Object.assign({ mode: k }, a))));
      localStorage.setItem(HIST_KEY, JSON.stringify(flat));
    } catch (_) {}
  }

  function getMode() {
    let key = "FOCUS", label = "GOALisB 805 Exam Simulator (64 QS)", qs = 64, mins = 135, minS = 205, maxS = 805;
    document.querySelectorAll("button").forEach(b => {
      if ((b.className || "").split(/\s+/).includes("bg-indigo-600")) {
        const t = txt(b);
        if (/Core Syllabus/i.test(t)) { key = "OG"; label = "Core Syllabus & Topic Mastery LAB (45 QS)"; qs = 45; mins = 90; }
        else if (/Executive Assessment/i.test(t)) { key = "EA"; label = "GMAC® EXECUTIVE ASSESSMENT (40 QS)"; qs = 40; mins = 90; minS = 100; maxS = 200; }
      }
    });
    return { key, label, qs, mins, minS, maxS };
  }

  function getTab() {
    let tab = "QR";
    document.querySelectorAll("button").forEach(b => {
      if ((b.className || "").split(/\s+/).includes("bg-indigo-600")) {
        const t = txt(b);
        if (t.startsWith("1.")) tab = "QR";
        else if (t.startsWith("2.")) tab = "DI";
        else if (t.startsWith("3.")) tab = "VR";
        else if (t.startsWith("4.")) tab = "TAB4";
        else if (/^[5-7]\./.test(t)) tab = "OTHER";
      }
    });
    return tab;
  }

  async function hydratePg(force) {
    if (window._GMAT_PG.ok && !force && window._GMAT_PG.all.length) return window._GMAT_PG;
    window._GMAT_PG.ok = true;
    try {
      const r = await fetch("/api/questions?limit=500&t=" + Date.now());
      if (r.ok) {
        const d = await r.json();
        const rows = Array.isArray(d) ? d : (d.questions || []);
        const seen = new Set(), QR = [], DI = [], VR = [], all = [];
        rows.forEach((q, i) => {
          let opts = q.options ?? q.options_json ?? [];
          if (typeof opts === "string") { try { opts = JSON.parse(opts); } catch (_) { opts = []; } }
          if (!Array.isArray(opts) || opts.length < 2) return;
          const stem = String(q.prompt || q.question || "").trim();
          const k = stem.slice(0, 75).toLowerCase();
          if (!stem || seen.has(k)) return;
          seen.add(k);
          const rawS = `${q.section||""} ${q.topic||""} ${stem}`.toLowerCase();
          const sec = /data sufficiency|sufficient|multi-source|two-part|table analysis|graphics|dilr|data insights/i.test(rawS) ? "DI"
            : (/varc|verbal|reading|critical reasoning|assumption|weaken|strengthen|inference|passage/i.test(rawS) ? "VR" : "QR");
          const ra = String(q.answer ?? "0").trim().toUpperCase();
          const ans = ["A","B","C","D","E"].includes(ra) ? ra.charCodeAt(0) - 65 : (parseInt(ra, 10) || 0);
          const fOpts = opts.map((o, oi) => /^[A-E][\.\)]\s/.test(String(o)) ? String(o) : `${String.fromCharCode(65+oi)}. ${o}`);
          const item = { id: String(q.id || `PG-${i}`), sec, topic: String(q.topic || "GOALisB 805"), prompt: stem, opts: fOpts, ans: Math.max(0, Math.min(fOpts.length-1, ans)), exp: String(q.explanation || "Verified GOALisB 805 solution.") };
          all.push(item);
          if (sec === "DI") DI.push(item); else if (sec === "VR") VR.push(item); else QR.push(item);
        });
        window._GMAT_PG = { QR: QR.length ? QR : all, DI: DI.length ? DI : all, VR: VR.length ? VR : all, all, ok: true };
      }
    } catch (_) {}
    return window._GMAT_PG;
  }

  // ---------------------------------------------------------------------------
  // TABS 1, 2 & 3: POSTGRESQL WORKED + DRILLS + DYNAMIC DI LAB
  // ---------------------------------------------------------------------------
  window.shuffleGmatPgSet = async () => { window._GMAT_SEED++; await hydratePg(true); document.getElementById("gmat-pg-studio")?.remove(); renderTabs123(); };
  window.explodeGmatDi = () => { window._GMAT_DI_BATCH++; document.getElementById("gmat-pg-studio")?.remove(); renderTabs123(); };
  window.ansGmatDrill = (id, p, c) => {
    window._GMAT_ANS[id] = p;
    const card = document.getElementById("gmat-c-" + id);
    if (!card) return;
    card.querySelectorAll("button[data-o]").forEach(b => {
      const o = Number(b.dataset.o);
      b.style.borderColor = o === c ? "#10b981" : (o === p ? "#f43f5e" : "#cbd5e1");
      b.style.background = o === c ? "#ecfdf5" : (o === p ? "#fff1f2" : "#fff");
    });
    const exp = document.getElementById("gmat-e-" + id);
    if (exp) exp.style.display = "block";
  };

  async function renderTabs123() {
    if (window._GMAT_EXAM_ACTIVE) return;
    const tab = getTab();
    if (!["QR","DI","VR"].includes(tab)) { document.getElementById("gmat-pg-studio")?.remove(); return; }
    const drillBtn = Array.from(document.querySelectorAll("button")).find(b => /Practice Drills|Worked Walkthroughs &|Worked Examples &/i.test(txt(b)));
    let host = drillBtn ? drillBtn.parentElement : null;
    while (host && host !== document.body && !host.querySelector("h2")) host = host.parentElement;
    if (!host || host === document.body) return;
    const refBtn = Array.from(host.querySelectorAll("button")).find(b => /Chapter Refresher/i.test(txt(b)) && (b.className||"").split(/\s+/).includes("bg-indigo-600"));
    if (refBtn) { document.getElementById("gmat-pg-studio")?.remove(); return; }

    const pg = await hydratePg(false);
    const pool = pg[tab] || pg.all || [];
    if (!pool.length) return;
    const h2 = txt(host.querySelector("h2"));
    const sig = `${tab}|${h2}|${window._GMAT_SEED}|${window._GMAT_DI_BATCH}|${pool.length}`;
    const cur = document.getElementById("gmat-pg-studio");
    if (cur && cur.dataset.sig === sig && host.contains(cur)) return;
    cur?.remove();

    let h = window._GMAT_SEED * 17;
    for (let i = 0; i < h2.length; i++) h = (h + h2.charCodeAt(i) * 11) % pool.length;
    const rot = pool.slice(h).concat(pool.slice(0, h));
    const worked = rot.slice(0, 4), drills = rot.slice(4, 24);
    if (drillBtn && !txt(drillBtn).includes("PostgreSQL")) {
      drillBtn.textContent = txt(drillBtn).replace(/\(\d+\)/, `(${8 + drills.length} • PostgreSQL)`);
    }

    const b = window._GMAT_DI_BATCH, vA = 40 + b * 6, vB = Math.round(vA * 1.25);
    const diHtml = tab === "DI" ? `
      <div style="background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:15px;margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:14px;color:#0f172a;">Dynamic DI Multi-Chart Caselet (Batch #${b})</strong>
          <button type="button" onclick="window.explodeGmatDi()" style="padding:6px 12px;border-radius:999px;border:1.5px solid #4f46e5;background:#eef2ff;color:#3730a3;font-size:11.5px;font-weight:800;cursor:pointer;">&#8635; Explode Fresh DI Numbers</button>
        </div>
        <div style="font-size:12.5px;color:#334155;">Division Alpha grows from <strong>$${vA}M</strong> to <strong>$${vB}M</strong> (+25.0%) while Division Beta grows from <strong>$${vA+10}M</strong> to <strong>$${vA+28}M</strong> (+${((1800)/(vA+10)).toFixed(1)}%).</div>
      </div>` : "";

    const box = document.createElement("div");
    box.id = "gmat-pg-studio"; box.dataset.sig = sig; box.style.cssText = "margin-top:18px;";
    box.innerHTML = `${diHtml}
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="font-size:12px;color:#047857;text-transform:uppercase;">LIVE POSTGRESQL WORKED (${worked.length}) &amp; DRILLS (${drills.length} OF ${pool.length})</strong>
        <button type="button" onclick="window.shuffleGmatPgSet()" style="padding:6px 12px;border-radius:8px;border:none;background:#4f46e5;color:#fff;font-size:11.5px;font-weight:800;cursor:pointer;">&#8635; Shuffle PostgreSQL Set</button>
      </div>
      ${worked.map((w, i) => `<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:11px;padding:11px 13px;margin-bottom:8px;font-size:12px;"><strong>Worked #${i+1}: ${esc(w.prompt)}</strong><br/>Answer: <strong>${esc(w.opts[w.ans])}</strong> — ${esc(w.exp)}</div>`).join("")}
      ${drills.map((q, i) => {
        const picked = window._GMAT_ANS[q.id];
        return `<div id="gmat-c-${q.id}" style="background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:13px;margin-bottom:10px;">
          <div style="font-size:11px;font-weight:800;color:#4f46e5;margin-bottom:4px;">PostgreSQL Drill #${i+1} &bull; ${esc(q.topic)}</div>
          <div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:8px;">${esc(q.prompt)}</div>
          ${q.opts.map((o, oi) => `<button type="button" data-o="${oi}" onclick="window.ansGmatDrill('${q.id}',${oi},${q.ans})" style="display:block;width:100%;text-align:left;padding:7px 11px;margin-bottom:5px;border-radius:8px;border:1.5px solid ${picked!==undefined?(oi===q.ans?"#10b981":(oi===picked?"#f43f5e":"#cbd5e1")):"#cbd5e1"};background:${picked!==undefined?(oi===q.ans?"#ecfdf5":(oi===picked?"#fff1f2":"#fff")):"#fff"};font-size:12px;font-weight:600;cursor:pointer;">${esc(o)}</button>`).join("")}
          <div id="gmat-e-${q.id}" style="display:${picked!==undefined?"block":"none"};margin-top:6px;padding:8px 10px;border-radius:8px;background:#ecfdf5;font-size:11.5px;color:#064e3b;"><strong>Solution:</strong> ${esc(q.exp)}</div>
        </div>`;
      }).join("")}`;
    host.appendChild(box);
  }

  // ---------------------------------------------------------------------------
  // TAB 4: EXACT GRE (8007) LOBBY + INLINE RUNNER + POST-MOCK AUDIT + PDF
  // Anchors directly to whichever container holds GMAT's Tab 4 view!
  // ---------------------------------------------------------------------------
  function findTab4Container() {
    const startBtn = Array.from(document.querySelectorAll("button")).find(b => /Start Proctored Mock/i.test(txt(b)));
    if (startBtn) {
      let p = startBtn.parentElement;
      while (p && p.parentElement && p.parentElement !== document.body) {
        // Walk up to the top-level tab content wrapper right under the main layout container
        if (p.parentElement.querySelector("button") && txt(p.parentElement).includes("1. Quantitative Reasoning")) break;
        p = p.parentElement;
      }
      return p;
    }
    return document.getElementById("gmat-gre-tab4-root")?.parentElement || document.getElementById("main-workspace") || document.querySelector("main");
  }

  window.selectGmatAudit = (mk, val) => {
    if (val === "" || val === null) delete window._GMAT_INSPECT[mk];
    else window._GMAT_INSPECT[mk] = Number(val);
    renderTab4ExactGre(true);
  };

  window.downloadGmatPdf = (mk, idx) => {
    const att = (getStore()[mk]?.attempts || [])[idx];
    if (!att) return;
    const rows = (att.review || []).map((r, i) => `<tr><td>${i+1}</td><td>${esc(r.section)}</td><td>${esc(r.prompt)}</td><td>${esc(r.pickedText)}</td><td>${esc(r.correctText)}</td><td>${fmtMS(r.latencySec)}</td><td>${r.isRight?"Correct":"Incorrect"}</td></tr>`).join("");
    const w = window.open("", "_blank", "width=1000,height=760");
    if (!w) return;
    w.document.write(`<!doctype html><html><head><title>${esc(att.label)} Scorecard</title><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}table{width:100%;border-collapse:collapse;font-size:11px}th,td{border:1px solid #cbd5e1;padding:6px}</style></head><body><h2>GOALisB GMAT™ Master — ${esc(att.label)} (${att.score}/${att.scaleMax})</h2><table><thead><tr><th>#</th><th>Section</th><th>Prompt</th><th>Your Answer</th><th>Correct</th><th>Latency</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table><scr\x69pt>window.onload=()=>window.print()</scr\x69pt></body></html>`);
    w.document.close();
  };

  let examTimer = null;
  window.startGmatUnifiedMock = async (isSprint) => {
    if (window._GMAT_EXAM_ACTIVE) return;
    const cfg = getMode();
    const totalQs = isSprint ? 20 : cfg.qs;
    const totalMins = isSprint ? 45 : cfg.mins;
    const pg = await hydratePg(false);
    if (!pg.all.length) return;

    window._GMAT_EXAM_ACTIVE = true;
    const quotas = totalQs === 64 ? [["QR",21],["VR",23],["DI",20]] : (totalQs === 40 ? [["QR",14],["VR",14],["DI",12]] : [["QR",7],["VR",7],["DI",6]]);
    const qs = [];
    quotas.forEach(([sec, n]) =>
<script>
 {
      const src = pg[sec].length ? pg[sec] : pg.all;
      const off = Math.floor(Math.random() * src.length);
      const rot = src.slice(off).concat(src.slice(0, off));
      for (let i = 0; i < n; i++) qs.push(Object.assign({}, rot[i % rot.length], { examSec: sec }));
    });

    const st = { idx: 0, ans: new Array(qs.length).fill(null), questionTimes: new Array(qs.length).fill(0), left: totalMins * 60, elapsed: 0, qSec: 0 };
    const secName = c => c === "QR" ? "Quantitative Reasoning (Zero Geo)" : (c === "VR" ? "Verbal Reasoning (CR & RC)" : "Data Insights (DS, MSR & TPA)");
    const container = findTab4Container();

    function finish(save) {
      if (examTimer) clearInterval(examTimer);
      window._GMAT_EXAM_ACTIVE = false;
      if (save) {
        let right = 0;
        const review = qs.map((q, i) => {
          const p = st.ans[i], ok = p !== null && p === q.ans;
          if (ok) right++;
          return { section: `${secName(q.examSec)} • ${q.topic}`, prompt: `[${secName(q.examSec)}] ${q.prompt}`, pickedText: p !== null ? q.opts[p] : "Unanswered", correctText: q.opts[q.ans], latencySec: st.questionTimes[i] || 0, isRight: ok };
        });
        const pct = Math.round((right / qs.length) * 100);
        const scaled = Math.max(cfg.minS, Math.min(cfg.maxS, Math.round((cfg.minS + (right / qs.length) * (cfg.maxS - cfg.minS)) / 5) * 5));
        const store = getStore();
        store[cfg.key] = store[cfg.key] || { target: cfg.key === "EA" ? 155 : 685, attempts: [] };
        const newIdx = store[cfg.key].attempts.length;
        store[cfg.key].attempts.push({ id: "att_" + Date.now(), label: `Mock #${newIdx + 1}`, score: scaled, scaleMax: cfg.maxS, correctCount: right, totalQs: qs.length, accPct: pct, elapsedSec: st.elapsed, date: new Date().toLocaleDateString(), review });
        saveStore(store);
        window._GMAT_INSPECT[cfg.key] = newIdx;
      }
      renderTab4ExactGre(true);
    }

    function drawRunner() {
      if (!container) return;
      const q = qs[st.idx], sFull = secName(q.examSec), done = st.ans.filter(x => x !== null).length;
      container.innerHTML = `
        <div id="gmat-gre-tab4-root" data-sig="RUNNER" style="max-width:960px;margin:24px auto;background:#ffffff;border:1px solid #cbd5e1;border-radius:18px;padding:26px 30px;box-shadow:0 10px 30px rgba(15,23,42,.06);">
          <div style="font-size:11px;font-weight:800;color:#4f46e5;text-transform:uppercase;margin-bottom:4px;">${esc(cfg.label)} &bull; PROCTORED GMAT EXAM ACTIVE</div>
          <div style="font-size:14px;color:#334155;margin-bottom:14px;"><strong>Question ${st.idx+1} of ${qs.length}</strong> (${esc(sFull)}) &bull; ${done}/${qs.length} Answered</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px;">
            <span style="padding:6px 12px;border-radius:8px;background:#eef2ff;border:1px solid #c7d2fe;color:#3730a3;font-size:12px;font-weight:800;">Q Latency: <span id="gmat-ql">${fmtClk(st.qSec)}</span></span>
            <span style="padding:6px 12px;border-radius:8px;background:#fef3c7;border:1px solid #fcd34d;color:#92400e;font-size:12px;font-weight:800;">Total Left: <span id="gmat-tl">${fmtClk(st.left)}</span></span>
            <button type="button" id="gmat-b-prev" ${st.idx===0?"disabled":""} style="padding:6px 13px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12px;font-weight:800;cursor:pointer;">&larr; Prev</button>
            <button type="button" id="gmat-b-next" style="padding:6px 15px;border-radius:8px;border:none;background:#4f46e5;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">Next &rarr;</button>
            <button type="button" id="gmat-b-exit" style="padding:6px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;">Exit Without Submission</button>
            <button type="button" id="gmat-b-sub" style="padding:6px 15px;border-radius:8px;border:none;background:#059669;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">Submit Mock</button>
          </div>
          <div style="font-size:14.5px;font-weight:800;color:#0f172a;line-height:1.55;margin-bottom:16px;">[${esc(sFull)}] ${esc(q.prompt)}</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${q.opts.map((o, oi) => {
              const sel = st.ans[st.idx] === oi;
              return `<button type="button" data-oi="${oi}" style="display:flex;gap:12px;text-align:left;padding:12px 16px;border-radius:11px;border:1.5px solid ${sel?"#4f46e5":"#cbd5e1"};background:${sel?"#eef2ff":"#fff"};color:#0f172a;font-size:13.5px;font-weight:${sel?"800":"500"};cursor:pointer;"><strong>${String.fromCharCode(65+oi)}.</strong><span>${esc(o.replace(/^[A-E][\.\)]\s*/,""))}</span></button>`;
            }).join("")}
          </div>
        </div>`;
      container.querySelectorAll("button[data-oi]").forEach(b => b.onclick = () => { st.ans[st.idx] = Number(b.dataset.oi); drawRunner(); });
      document.getElementById("gmat-b-prev").onclick = () => { if (st.idx > 0) { st.idx--; st.qSec = st.questionTimes[st.idx] || 0; drawRunner(); } };
      document.getElementById("gmat-b-next").onclick = () => { if (st.idx < qs.length - 1) { st.idx++; st.qSec = st.questionTimes[st.idx] || 0; drawRunner(); } else finish(true); };
      document.getElementById("gmat-b-exit").onclick = () => finish(false);
      document.getElementById("gmat-b-sub").onclick = () => finish(true);
    }

    drawRunner();
    if (examTimer) clearInterval(examTimer);
    examTimer = setInterval(() => {
      st.left--; st.elapsed++; st.qSec++; st.questionTimes[st.idx] = (st.questionTimes[st.idx] || 0) + 1;
      const ql = document.getElementById("gmat-ql"), tl = document.getElementById("gmat-tl");
      if (ql) ql.textContent = fmtClk(st.qSec);
      if (tl) tl.textContent = fmtClk(st.left);
      if (st.left <= 0) finish(true);
    }, 1000);
  };

  function renderTab4ExactGre(force) {
    if (window._GMAT_EXAM_ACTIVE || getTab() !== "TAB4") return;
    const container = findTab4Container();
    if (!container) return;

    const cfg = getMode();
    const store = getStore();
    const attempts = store[cfg.key]?.attempts || [];
    const selIdx = window._GMAT_INSPECT[cfg.key];
    const hasInspect = selIdx !== undefined && attempts[selIdx];
    const sig = `${cfg.key}|${attempts.length}|${hasInspect ? selIdx : "none"}`;

    if (attempts.length > 0) {
      const lat = attempts[attempts.length - 1];
      document.querySelectorAll("span, div").forEach(el => {
        if (el.children.length === 0 && /^Mocks:\s*\d+\s*•\s*Latest Scaled:/i.test(txt(el))) {
          el.textContent = `Mocks: ${attempts.length} • Latest Scaled: ${lat.score}/${cfg.maxS}`;
        }
      });
    }

    const existing = document.getElementById("gmat-gre-tab4-root");
    if (!force && existing && existing.dataset.sig === sig && container.contains(existing)) return;

    const latest = attempts.length ? attempts[attempts.length - 1] : null;
    let auditHtml = "";
    if (hasInspect) {
      const att = attempts[selIdx];
      const rows = (att.review || []).map((r, i) => `
        <tr style="border-bottom:1px solid #f1f5f9;">
          <td style="padding:10px;font-weight:800;color:#0f172a;">${i+1}</td>
          <td style="padding:10px;color:#334155;">${esc(r.section)}</td>
          <td style="padding:10px;color:#0f172a;">${esc(r.prompt)}</td>
          <td style="padding:10px;color:#334155;">${esc(r.pickedText)}</td>
          <td style="padding:10px;font-weight:600;color:#0f172a;">${esc(r.correctText)}</td>
          <td style="padding:10px;font-weight:800;color:#312e81;white-space:nowrap;">${fmtMS(r.latencySec)}</td>
          <td style="padding:10px;font-weight:800;color:${r.isRight?"#059669":"#e11d48"};">${r.isRight?"Correct":(r.pickedText==="Unanswered"?"Unanswered":"Incorrect")}</td>
        </tr>`).join("");

      auditHtml = `
        <div style="margin-top:16px;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:16px;padding:18px 20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:12px;border-bottom:1px solid #e2e8f0;">
            <strong style="font-size:13px;color:#1e1b4b;">Inspecting ${esc(att.label)} &bull; ${att.score} / ${att.scaleMax} pts (${att.correctCount}/${att.totalQs} Correct (${att.accPct}%) &bull; Time: ${fmtMS(att.elapsedSec)})</strong>
            <div style="display:flex;gap:8px;">
              <button type="button" onclick="window.downloadGmatPdf('${cfg.key}',${selIdx})" style="padding:7px 14px;border-radius:9px;border:none;background:#0f172a;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">Download ${esc(att.label)} PDF</button>
              <button type="button" onclick="window.selectGmatAudit('${cfg.key}','')" style="padding:7px 12px;border-radius:9px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:12px;font-weight:800;cursor:pointer;">Hide Audit &times;</button>
            </div>
          </div>
          <div style="font-size:11.5px;font-weight:800;color:#334155;text-transform:uppercase;margin:14px 0 10px;">QUESTION-BY-QUESTION LATENCY &amp; RESPONSE AUDIT (${(att.review||[]).length} QUESTIONS)</div>
          <div style="overflow-x:auto;border:1px solid #e2e8f0;border-radius:12px;">
            <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:left;">
              <thead><tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;color:#0f172a;">
                <th style="padding:10px;width:36px;">#</th><th style="padding:10px;width:200px;">Section / Topic</th><th style="padding:10px;">Question Prompt</th><th style="padding:10px;width:150px;">Your Answer</th><th style="padding:10px;width:150px;">Correct Answer</th><th style="padding:10px;width:90px;">Q Latency</th><th style="padding:10px;width:90px;">Status</th>
              </tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>`;
    }

    container.innerHTML = `
      <div id="gmat-gre-tab4-root" data-sig="${sig}" style="max-width:1280px;margin:18px auto;display:flex;flex-direction:column;gap:16px;">
        <div style="background:#ffffff;border:1px solid #cbd5e1;border-radius:18px;padding:24px 28px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;flex-wrap:wrap;">
            <span style="padding:4px 12px;border-radius:999px;background:#eef2ff;color:#4338ca;font-size:11px;font-weight:800;">${esc(cfg.label)} &bull; MODE-CORRELATED PROCTORED SIMULATION</span>
            <span style="font-size:11.5px;font-weight:700;color:#475569;">Next Serial ID: GMAT-${cfg.key}-20261201-#0${attempts.length+1}</span>
          </div>
          <h2 style="font-size:24px;font-weight:900;color:#0f172a;margin:0 0 6px;">Full ${esc(cfg.label)} (${cfg.qs} Qs &bull; ${cfg.mins} Mins)</h2>
          <p style="font-size:13px;color:#475569;margin:0 0 18px;">QR (21 Qs &bull; 45m) + VR (23 Qs &bull; 45m) + DI (20 Qs &bull; 45m) on the ${cfg.minS}–${cfg.maxS} scale with live per-question latency tracking and official PDF score report.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;">
            <button type="button" onclick="Array.from(document.querySelectorAll('button')).find(b=>(b.textContent||'').trim().startsWith('5.'))?.click()" style="padding:10px 18px;border-radius:12px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font-size:13px;font-weight:800;cursor:pointer;">Sectional &amp; Sprint Mocks (Tab 5) &rarr;</button>
            <button type="button" onclick="window.startGmatUnifiedMock(false)" style="padding:10px 22px;border-radius:12px;border:none;background:#4f46e5;color:#ffffff;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 4px 14px rgba(79,70,229,.3);">&#9654; Start Proctored Mock (${cfg.qs} Qs &bull; ${cfg.mins} Mins)</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;">
            <div style="border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:800;color:#64748b;">QUESTION COUNT</div><div style="font-size:20px;font-weight:900;color:#0f172a;margin-top:4px;">${cfg.qs} Questions</div></div>
            <div style="border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:800;color:#64748b;">PROCTORED CLOCK</div><div style="font-size:20px;font-weight:900;color:#d97706;margin-top:4px;">${cfg.mins}:00 Minutes (Paused)</div></div>
            <div style="border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:800;color:#64748b;">ACTIVE MODE TRACK</div><div style="font-size:18px;font-weight:900;color:#059669;margin-top:4px;">${esc(cfg.label)}</div></div>
            <div style="border:1px solid #e2e8f0;border-radius:12px;padding:14px;"><div style="font-size:11px;font-weight:800;color:#64748b;">LOGGED MOCKS (${cfg.key})</div><div style="font-size:20px;font-weight:900;color:#4f46e5;margin-top:4px;">${attempts.length} Mock(s)</div></div>
          </div>
        </div>

        <div id="gmat-tab4-attempt-log-card" style="background:#ffffff;border:1px solid #cbd5e1;border-radius:16px;padding:16px 20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <div style="font-size:11.5px;font-weight:800;color:#0f172a;text-transform:uppercase;">${esc(cfg.label)} &bull; ${attempts.length} ATTEMPT(S) LOGGED</div>
              <div style="font-size:12.5px;color:#334155;margin-top:2px;">
                ${latest ? `Latest Attempt: <strong>${esc(latest.label)}</strong> &mdash; <strong>${latest.score} / ${latest.scaleMax} pts</strong> (${latest.correctCount}/${latest.totalQs} Correct (${latest.accPct}%) &bull; Time: ${fmtMS(latest.elapsedSec)})` : "Complete a proctored simulation above to populate your attempt log & latency audit table."}
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              ${attempts.length ? `<select onchange="window.selectGmatAudit('${cfg.key}',this.value)" style="padding:8px 12px;border-radius:10px;border:1.5px solid #94a3b8;background:#fff;color:#0f172a;font-size:12px;font-weight:700;cursor:pointer;">
                <option value="">Select Mock from Log (${attempts.length})...</option>
                ${attempts.map((a, i) => `<option value="${i}" ${hasInspect && Number(selIdx)===i?"selected":""}>${esc(a.label)} — ${a.score}/${a.scaleMax}</option>`).join("")}
              </select>` : ""}
              <button type="button" onclick="Array.from(document.querySelectorAll('button')).find(b=>(b.textContent||'').trim().startsWith('7.'))?.click()" style="padding:8px 15px;border-radius:10px;border:none;background:#4f46e5;color:#fff;font-size:12px;font-weight:800;cursor:pointer;">Open Full Attempt Log &amp; Scorecards in Tab 7 &rarr;</button>
            </div>
          </div>
          ${auditHtml}
        </div>
      </div>`;
  }

  // Capture-phase intercept so any Start Proctored Mock button launches our GRE-parity runner
  document.addEventListener("click", function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    const t = txt(btn);
    if (/^Start Proctored Mock|Launch.*Mock|^Start.*Sectional|^Start.*Sprint/i.test(t)) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      window.startGmatUnifiedMock(/Sprint|Sectional/i.test(t));
    }
  }, true);

  function tick() {
    enforceLightTheme();
    renderTabs123();
    renderTab4ExactGre(false);
  }

  new MutationObserver(tick).observe(document.body, { childList: true, subtree: true });
  setInterval(tick, 300);
  tick();
})();
