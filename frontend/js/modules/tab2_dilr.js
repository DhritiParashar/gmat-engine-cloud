// ==============================================================================
// GMAC OFFICIAL GMAT FOCUS EDITION — TAB 2: DATA INSIGHTS STUDIO (DS, MSR, TPA, GI, TA)
// ==============================================================================
(function () {
  const DI_PILLARS = [
    {
      id: "gmac_di_ds",
      title: "Data Sufficiency (DS): Value & Yes/No Statement Logic",
      meta: "6–8 Qs per Test • AD / BCE Elimination Grid • Pure Algebraic & Logical Sufficiency",
      badge: "GMAC DATA INSIGHTS • PILLAR 1 OF 5",
      overview: [
        "Data Sufficiency (DS) on the GMAT Focus Edition sits exclusively inside the 20-question Data Insights section (45 minutes, on-screen basic calculator permitted). Unlike Quantitative Reasoning, DS never asks you to compute a final numeric answer unless doing so is required to verify uniqueness.",
        "Every DS problem presents a question stem followed by Statements (1) and (2). Master the AD / BCE decision grid: test Statement (1) alone first. If (1) is sufficient, eliminate B, C, and E immediately (leaving only A or D). If (1) is insufficient, eliminate A and D immediately (leaving only B, C, or E)."
      ],
      principles: [
        "Value vs. Yes/No Sufficiency: For a Value question ('What is x?'), a statement is sufficient ONLY if it yields a single unique numerical value. For a Yes/No question ('Is x > 0?'), a definite 'Always Yes' OR a definite 'Always No' are BOTH sufficient.",
        "The 'C-Trap' (False Combination): Never combine Statements (1) and (2) before testing Statement (2) completely alone. GMAC frequently embeds the answer inside Statement (2) while baiting test-takers into assuming both equations are needed.",
        "Zero Geometry on GMAT Focus: GMAT Focus eliminated pure Euclidean Geometry. DS questions focus on algebra, inequalities, integer properties, rates, ratios, sets, and business word problems."
      ],
      examples: [
        {
          q: "Value DS: If x and y are positive integers, what is the value of x + y? (1) 3x + 5y = 26   (2) x > y",
          steps: [
            "Test Statement (1) alone: Since x, y are positive integers, test y = 1 => 3x = 21 => x = 7 (valid). Test y = 2 => 3x = 16 (no). Test y = 3 => 3x = 11 (no). Test y = 4 => 3x = 6 => x = 2 (valid).",
            "Statement (1) yields two pairs: (7, 1) giving x + y = 8, and (2, 4) giving x + y = 6. Not unique -> Insufficient (Eliminate A, D).",
            "Test Statement (2) alone: x > y gives infinitely many pairs -> Insufficient (Eliminate B).",
            "Combine (1) & (2): Only (x, y) = (7, 1) satisfies x > y, uniquely fixing x + y = 8 -> Sufficient. Correct Answer: C."
          ]
        },
        {
          q: "Yes/No DS: Is integer n divisible by 6? (1) n is divisible by 3   (2) n^2 is divisible by 12",
          steps: [
            "Test Statement (1) alone: n = 3 gives No; n = 6 gives Yes -> Insufficient (Eliminate A, D).",
            "Test Statement (2) alone: 12 = 2^2 * 3. Since n^2 is divisible by 2^2 * 3, prime factorization of integer n must contain at least one 2 and one 3 => n is divisible by 6 (Always Yes) -> Sufficient. Correct Answer: B."
          ]
        }
      ],
      drills: [
        {
          stem: "If x is a real number, is x^2 > x? (1) x < 0   (2) |x| > 1",
          opts: [
            "Statement (1) ALONE is sufficient, but Statement (2) alone is not.",
            "Statement (2) ALONE is sufficient, but Statement (1) alone is not.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient.",
            "Statements (1) and (2) TOGETHER are NOT sufficient."
          ],
          ans: 3,
          exp: "Statement (1): If x < 0, x^2 > 0 > x (Always Yes -> Sufficient). Statement (2): If |x| > 1, either x > 1 (x^2 > x) or x < -1 (x^2 > 0 > x) (Always Yes -> Sufficient). Answer: D."
        },
        {
          stem: "A portfolio holds only Tech and Bond funds. What percent of the portfolio is in Tech? (1) The ratio of Tech value to Bond value is 3 : 5. (2) Total portfolio value is $240,000.",
          opts: [
            "Statement (1) ALONE is sufficient, but Statement (2) alone is not.",
            "Statement (2) ALONE is sufficient, but Statement (1) alone is not.",
            "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
            "EACH statement ALONE is sufficient.",
            "Statements (1) and (2) TOGETHER are NOT sufficient."
          ],
          ans: 0,
          exp: "Statement (1) directly gives Tech share = 3 / (3 + 5) = 37.5% without needing dollar totals. Statement (2) gives no split. Answer: A."
        }
      ]
    },
    {
      id: "gmac_di_msr",
      title: "Multi-Source Reasoning (MSR): Tabbed Text, Tables & Charts",
      meta: "1–2 Caselets (3–6 Qs) • Cross-Tab Synthesis • Qualitative + Quantitative",
      badge: "GMAC DATA INSIGHTS • PILLAR 2 OF 5",
      overview: [
        "Multi-Source Reasoning (MSR) presents 2 to 3 clickable tabs (e.g., Email Memo, Financial Table, Operational Policy) alongside 3 dependent questions, including Dichotomous Yes/No or True/False triplets where all 3 rows must be correct to earn credit.",
        "High-scoring test-takers spend 45 seconds mapping which tab holds which variable before reading any question, preventing frantic tab-switching under the 2.25 min/question DI clock."
      ],
      principles: [
        "All-or-Nothing Dichotomous Scoring: GMAT Focus awards zero partial credit on 3-row Yes/No MSR grids. Verify every row against exact threshold wording ('at least', 'strictly greater than', 'net of tax').",
        "Cross-Tab Constraint Linking: When Tab 1 sets a policy exception ('orders above $50,000 receive a 4% rebate') and Tab 2 lists quarterly orders, filter Tab 2 rows first before using the on-screen calculator."
      ],
      examples: [
        {
          q: "MSR Synthesis: Tab 1 states Vendor A charges $120/unit with free shipping above 500 units, else $1,800 flat freight. Tab 2 shows Q3 demand = 480 units. Should the buyer order 480 or 500 units?",
          steps: [
            "Cost for 480 units = 480 * $120 + $1,800 = $57,600 + $1,800 = $59,400.",
            "Cost for 500 units = 500 * $120 + $0 = $60,000.",
            "Ordering 480 units saves $600 despite paying freight—a classic GMAC threshold cliff trap."
          ]
        }
      ],
      drills: [
        {
          stem: "Tab 1: Express air freight costs $4.50/kg and takes 2 days; sea freight costs $1.20/kg and takes 18 days, plus $90/day inventory holding cost. For a 400 kg shipment, how much cheaper is sea freight net of holding cost?",
          opts: ["$120 cheaper", "$240 cheaper", "$360 cheaper", "Express air is $120 cheaper", "Exact tie ($0 difference)"],
          ans: 3,
          exp: "Air total = 400*4.50 + 2*90 = $1,800 + $180 = $1,980. Sea total = 400*1.20 + 18*90 = $480 + $1,620 = $2,100. Express air is actually $120 cheaper!"
        }
      ]
    },
    {
      id: "gmac_di_tpa",
      title: "Two-Part Analysis (TPA): Coupled Algebraic & Trade-Off Grids",
      meta: "4–5 Qs per Test • 2-Column Radio Matrix • Simultaneous Constraints",
      badge: "GMAC DATA INSIGHTS • PILLAR 3 OF 5",
      overview: [
        "Two-Part Analysis (TPA) presents a short quantitative or logical scenario followed by a 2-column selection table (e.g., Column 1 = Rate A, Column 2 = Rate B; or Column 1 = Strengthens, Column 2 = Weakens). Both columns must be answered correctly to score.",
        "In quantitative TPA, the two columns are almost always linked by a single equation (such as weighted average, mixture concentration, or joint work rate), allowing rapid back-solving from the 5–6 listed candidate values."
      ],
      principles: [
        "Pivot on the Tighter Constraint: When a problem gives two equations in X and Y, test the listed options in the equation with integer or boundary restrictions first.",
        "Logical TPA Symmetry: In verbal-logic TPA ('Select one statement that must be true if Policy X passes, and one that must be false'), treat each column as an independent Critical Reasoning inference check."
      ],
      examples: [
        {
          q: "TPA Mixture: Solution X (20% acid) and Solution Y (50% acid) are mixed to form 30 liters of 32% acid. Select liters of X (Col 1) and liters of Y (Col 2) from {10, 12, 15, 18, 20}.",
          steps: [
            "Alligation ratio X : Y = (50 - 32) : (32 - 20) = 18 : 12 = 3 : 2.",
            "Total = 30 L => X = (3/5)*30 = 18 L (Column 1) and Y = (2/5)*30 = 12 L (Column 2)."
          ]
        }
      ],
      drills: [
        {
          stem: "A firm blends Senior Analysts ($90/hr) and Junior Analysts ($50/hr) to bill 20 total hours at an average rate of $66/hr. Identify [Senior Hours, Junior Hours]:",
          opts: ["[6 hrs, 14 hrs]", "[8 hrs, 12 hrs]", "[10 hrs, 10 hrs]", "[12 hrs, 8 hrs]", "[14 hrs, 6 hrs]"],
          ans: 1,
          exp: "Ratio Senior : Junior = (66 - 50) : (90 - 66) = 16 : 24 = 2 : 3. Out of 20 hours: Senior = 8 hrs, Junior = 12 hrs."
        }
      ]
    },
    {
      id: "gmac_di_gi",
      title: "Graphics Interpretation (GI): Scatter, Bubble & Trend Prompts",
      meta: "3–4 Qs per Test • Embedded Drop-Down Sentences • Visual Slope & Median Reads",
      badge: "GMAC DATA INSIGHTS • PILLAR 4 OF 5",
      overview: [
        "Graphics Interpretation (GI) displays a scatter plot, bubble chart, stacked bar, or box-and-whisker diagram paired with 2 fill-in-the-blank drop-down statements.",
        "Use visual estimation first: check the diagonal y = x reference line on scatter plots to count points above/below parity in seconds without reading individual coordinates."
      ],
      principles: [
        "Check Axis Origins & Scales: GMAC routinely starts the Y-axis at a non-zero baseline (e.g., 40 instead of 0) or uses logarithmic intervals to distort apparent bar heights.",
        "Bubble Size = Third Variable: In bubble charts, X and Y represent two metrics while bubble area encodes the third—always inspect the legend before comparing magnitudes."
      ],
      examples: [
        {
          q: "GI Scatter Plot: 12 cities plot 2024 vs 2025 EV adoption (%). If 9 cities lie above the 45-degree y = x line, what fraction experienced year-over-year growth?",
          steps: [
            "Any point above y = x has y (2025) > x (2024).",
            "9 / 12 = 3 / 4 = 75% of cities."
          ]
        }
      ],
      drills: [
        {
          stem: "On a scatter plot of Revenue (X-axis, $M) vs. Profit (Y-axis, $M), a dotted ray from the origin has slope 0.15. Points lying ABOVE this ray represent firms whose profit margin is:",
          opts: ["Strictly less than 15%", "Equal to 15%", "Strictly greater than 15%", "Negative", "Independent of revenue"],
          ans: 2,
          exp: "Slope Y/X = Profit/Revenue = Profit Margin. Points above the 0.15 ray satisfy Y/X > 0.15 (> 15% margin)."
        }
      ]
    },
    {
      id: "gmac_di_ta",
      title: "Table Analysis (TA): Sortable Spreadsheet True/False Inference",
      meta: "3–4 Qs per Test • Interactive Column Sort • Median, Range & Conditional Filtering",
      badge: "GMAC DATA INSIGHTS • PILLAR 5 OF 5",
      overview: [
        "Table Analysis (TA) gives a sortable multi-column dataset (15–25 rows) and 3 True/False statements. Sorting by the target column immediately reveals the minimum, maximum, and median (middle row) without manual scanning.",
        "For an odd number of rows N, the median after sorting is row (N + 1) / 2; for even N, it is the average of rows N/2 and N/2 + 1."
      ],
      principles: [
        "Sort Before Computing Medians: Never eyeball a median from an unsorted table—one click on the column header orders all rows in under a second.",
        "Conditional Sub-Group Checks: When asked 'Among firms in Europe, is the median ROI above 12%?', sort by Region first to group all Europe rows contiguously, then inspect only that slice."
      ],
      examples: [
        {
          q: "TA Median Rule: A sorted table has 17 countries. Country #9 has GDP growth of 3.4%. If 4 countries below #9 revise growth upward to 3.1%, does the median change?",
          steps: [
            "Since 3.1% < 3.4%, all 4 countries remain below the 9th position.",
            "Country #9 remains the exact median (3.4%) -> Statement 'Median increases' is FALSE."
          ]
        }
      ],
      drills: [
        {
          stem: "A table of 15 tech firms is sorted ascending by R&D Spend. Row 8 shows $42M. If Row 15 ($190M) is corrected to $290M, what happens to the Mean and Median R&D Spend?",
          opts: [
            "Both Mean and Median increase",
            "Mean increases by $6.67M; Median stays unchanged at $42M",
            "Mean stays unchanged; Median increases",
            "Both Mean and Median stay unchanged",
            "Mean increases by $100M; Median increases by $100M"
          ],
          ans: 1,
          exp: "Outlier change of +$100M raises the 15-firm Mean by 100/15 = $6.67M, while the middle value (Row 8 = $42M) is completely unaffected."
        }
      ]
    }
  ];

  if (window.GMAC_CHAPTER_BANKS) {
    DI_PILLARS.forEach(p => {
      const b = window.GMAC_CHAPTER_BANKS[p.id];
      if (b) { p.examples = b.examples; p.drills = b.drills; }
    });
  }

  window._GMAC_DI_IDX = 0;
  window._GMAC_DI_MODE = "theory";
  window._GMAC_DI_ANS = {};

      function getActiveGmacModeIdx() {
    let idx = Number(window._ACTIVE_MODE_IDX ?? 0);
    document.querySelectorAll("header button").forEach(btn => {
      const t = (btn.textContent || "").trim();
      const isOn = btn.className.includes("bg-indigo-600") || btn.className.includes("text-white");
      if (!isOn) return;
      if (t.includes("GMAT™ Focus Format") || t.includes("GMAT Focus Format")) idx = 0;
      else if (t.includes("Core Syllabus (OG-Aligned)")) idx = 1;
      else if (t.includes("Executive Assessment (EA)")) idx = 2;
    });
    window._ACTIVE_MODE_IDX = idx;
    return idx;
  }

  window.renderTab2 = function (el) {
    const host = el || document.getElementById("main-workspace") || document.querySelector("main");
    if (!host) return;
    const mIdx = getActiveGmacModeIdx();
    const mod = DI_PILLARS[window._GMAC_DI_IDX] || DI_PILLARS[0];
    const isTheory = window._GMAC_DI_MODE === "theory";

    const modeCfg = [
      {
        sideHdr: "GMAT™ FOCUS DATA INSIGHTS STUDIO (5 PILLARS • 20 Qs • 45m)",
        badge: `GMAT™ FOCUS DATA INSIGHTS • PILLAR ${window._GMAC_DI_IDX + 1} OF 5`,
        chip: "GMAT™ Focus • 205–805 Scale",
        note: "Official GMAT™ Focus Edition: 20 Questions in 45 Minutes • 60–90 Sectional Scale • On-Screen Calculator Permitted."
      },
      {
        sideHdr: "Core Syllabus & Topic Mastery (OG) DATA INSIGHTS BANK (5 PILLARS)",
        badge: `GMAC® OG DATA INSIGHTS • PILLAR ${window._GMAC_DI_IDX + 1} OF 5`,
        chip: "GMAC® OG 2025–26 Rubric",
        note: "Core Syllabus & Topic Mastery Lab: Calibrated across Easy, Medium & Hard OG difficulty bands with official distractor audits."
      },
      {
        sideHdr: "GMAC® EXECUTIVE ASSESSMENT (EA) INTEGRATED REASONING (12 Qs • 30m)",
        badge: `GMAC® EA INTEGRATED REASONING • PILLAR ${window._GMAC_DI_IDX + 1} OF 5`,
        chip: "GMAC® EA • 100–200 Scale",
        note: "Executive Assessment (EA) Prep Track: Integrated Reasoning (12 Questions in 30 Minutes • Multi-Source, Table, Graphics & Two-Part Analysis; DS sits in EA Quant)."
      }
    ][mIdx] || {
      sideHdr: "GMAT™ FOCUS DATA INSIGHTS STUDIO (5 PILLARS • 20 Qs • 45m)",
      badge: `GMAT™ FOCUS DATA INSIGHTS • PILLAR ${window._GMAC_DI_IDX + 1} OF 5`,
      chip: "GMAT™ Focus • 205–805 Scale",
      note: ""
    };

    host.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div class="lg:col-span-4 space-y-2.5">
          <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-600 px-1">${modeCfg.sideHdr}</div>
          ${DI_PILLARS.map((m, idx) => {
            const act = idx === window._GMAC_DI_IDX;
            const eaTag = (mIdx === 2 && idx === 0) ? " (Tested inside EA Quant Section)" : "";
            return `<button type="button" onclick="window._GMAC_DI_IDX=${idx}; window.renderTab2(); window.scrollTo({top:0,behavior:'smooth'});"
              class="w-full text-left p-4 rounded-2xl border transition cursor-pointer ${act ? 'bg-indigo-50/90 border-indigo-500 shadow-sm' : 'bg-white border-slate-200 hover:border-indigo-400'}">
              <div class="font-extrabold text-sm text-slate-900">${m.title}${eaTag}</div>
              <div class="text-[11px] text-slate-500 mt-1">${m.meta}</div>
            </button>`;
          }).join("")}
        </div>

        <div class="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">${modeCfg.badge}</div>
              <h2 class="text-xl font-black text-slate-900 mt-0.5">${mod.title}</h2>
            </div>
            <button type="button" onclick="if(typeof window.toggleGmatDiCalculator==='function') window.toggleGmatDiCalculator();"
              style="background-color:#f8fafc;color:#1e293b;border:1px solid #cbd5e1;"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:border-indigo-500 hover:text-indigo-700 text-xs font-bold shadow-2xs transition cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-indigo-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
              <span>DI Calculator</span>
            </button>
          </div>

          <div class="px-3.5 py-2 rounded-xl bg-indigo-50/80 border border-indigo-200 text-xs font-semibold text-indigo-900">
            ${modeCfg.note}
          </div>

          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="window._GMAC_DI_MODE='theory'; window.renderTab2();"
              class="px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer ${isTheory ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 text-slate-700'}">
              Chapter Refresher &amp; Official Strategy
            </button>
            <button type="button" onclick="window._GMAC_DI_MODE='drills'; window.renderTab2();"
              class="px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer ${!isTheory ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 text-slate-700'}">
              Worked Examples &amp; DI Practice Drills (${mod.examples.length + mod.drills.length})
            </button>
          </div>

          ${isTheory ? `
            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold uppercase text-indigo-600">COMPREHENSIVE CHAPTER OVERVIEW &amp; STRATEGY</span>
                <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold">${modeCfg.chip}</span>
              </div>
              ${mod.overview.map(p => `<p class="text-xs md:text-sm text-slate-700 leading-relaxed">${p}</p>`).join("")}
            </div>

            <div class="space-y-2.5">
              <div class="text-xs font-extrabold uppercase text-slate-800">Core Execution Rules</div>
              ${mod.principles.map((pr, i) => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                  <strong class="text-indigo-700">Rule ${i + 1}:</strong> ${pr}
                </div>
              `).join("")}
            </div>
          ` : `
            <div class="space-y-4">
              <div class="text-xs font-extrabold uppercase text-emerald-700">Step-by-Step Worked Walkthroughs</div>
              ${mod.examples.map((ex, i) => `
                <div class="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2 text-xs">
                  <div class="font-bold text-slate-900">Example ${i + 1}: ${ex.q}</div>
                  <ol class="list-decimal list-inside space-y-1 text-slate-700">
                    ${ex.steps.map(s => `<li>${s}</li>`).join("")}
                  </ol>
                </div>
              `).join("")}

              <div class="text-xs font-extrabold uppercase text-indigo-700 pt-2">Interactive 5-Choice Official Drills</div>
              ${mod.drills.map((d, di) => {
                const key = mod.id + "_" + di;
                const chosen = window._GMAC_DI_ANS[key];
                return `
                  <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                    <div class="font-bold text-slate-900">${di + 1}. ${d.stem}</div>
                    <div class="space-y-1.5">
                      ${d.opts.map((o, oi) => {
                        const picked = chosen === oi;
                        const isRight = oi === d.ans;
                        let cls = "bg-white border-slate-300 text-slate-800";
                        if (chosen !== undefined) {
                          if (isRight) cls = "bg-emerald-50 border-emerald-500 text-emerald-800 font-bold";
                          else if (picked) cls = "bg-rose-50 border-rose-500 text-rose-800";
                        }
                        return `<button type="button" onclick="window._GMAC_DI_ANS['${key}']=${oi}; window.renderTab2();"
                          class="w-full text-left p-2.5 rounded-lg border cursor-pointer ${cls}">
                          <strong>(${String.fromCharCode(65 + oi)})</strong> ${o}
                        </button>`;
                      }).join("")}
                    </div>
                    ${chosen !== undefined ? `<div class="p-2.5 rounded-lg bg-indigo-50 text-indigo-900"><strong>Explanation:</strong> ${d.exp}</div>` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          `}
        </div>
      </div>
    `;
  };
})();