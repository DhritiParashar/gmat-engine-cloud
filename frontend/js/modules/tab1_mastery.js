// ==============================================================================
// GMAC OFFICIAL GMAT FOCUS / OG / EA — TAB 1: QUANTITATIVE REASONING (ZERO GEOMETRY)
// ==============================================================================
(function () {
  const QR_PILLARS = [
    {
      id: "gmac_qr_alg",
      title: "Algebraic Modeling, Linear/Quadratic Systems & Inequalities",
      focusMeta: "High Yield • 5–6 Qs per Section • Zero Geometry • No Calculator in QR",
      ogMeta: "OG 2025–26 Quant Bank • Easy / Medium / Hard Discriminators",
      eaMeta: "EA Quant (14 Qs • 30m) • Core Algebraic Sufficiency & Systems",
      overview: [
        "GMAT Focus Quantitative Reasoning (21 questions in 45 minutes, 60–90 sectional scale, zero on-screen calculator) eliminates pure Geometry entirely and moves Data Sufficiency into Data Insights. Algebraic Modeling tests multi-variable systems, quadratic roots, and absolute-value inequalities.",
        "Concept Bridge: Because GMAT Focus is question-adaptive and allows up to 3 answer edits per section, an early careless sign error caps your difficulty trajectory. Back-solve from Choice (C) when options are clean integers, and test boundary/negative cases on inequalities."
      ],
      examples: [
        {
          q: "If |2x - 5| <= 9 and x is an integer, how many distinct values of x satisfy the inequality?",
          steps: [
            "Rewrite |2x - 5| <= 9 as a compound inequality: -9 <= 2x - 5 <= 9.",
            "Add 5 across all parts: -4 <= 2x <= 14 => -2 <= x <= 7.",
            "Count integers from -2 to 7 inclusive: 7 - (-2) + 1 = 10 distinct integers."
          ]
        },
        {
          q: "If x^2 - 7x + 10 = 0 and y = 2x - 3, what is the positive difference between the two possible values of y?",
          steps: [
            "Factor (x - 5)(x - 2) = 0 => x = 5 or x = 2.",
            "Corresponding y values: y1 = 2(5) - 3 = 7 and y2 = 2(2) - 3 = 1.",
            "Positive difference = |7 - 1| = 6."
          ]
        }
      ],
      drills: [
        {
          stem: "If 3^(2x - 1) = 27^(x - 2), what is the value of x?",
          opts: ["3", "4", "5", "6", "7"],
          ans: 2,
          exp: "27^(x - 2) = (3^3)^(x - 2) = 3^(3x - 6). Equating exponents: 2x - 1 = 3x - 6 => x = 5."
        },
        {
          stem: "For which range of x is (x - 4)/(x + 2) < 0?",
          opts: ["x < -2", "-2 < x < 4", "x > 4", "x < -2 or x > 4", "-4 < x < 2"],
          ans: 1,
          exp: "A fraction is negative when numerator and denominator have opposite signs: critical points -2 and 4 yield -2 < x < 4."
        }
      ]
    },
    {
      id: "gmac_qr_rates",
      title: "Rates, Work, Mixtures, Ratios & Weighted Averages",
      focusMeta: "High Yield • 5–6 Qs per Section • 205–805 Core",
      ogMeta: "OG Problem Solving • Mixture Alligation & Relative Speed",
      eaMeta: "EA Quant • Fast Mental Estimation Without Calculator",
      overview: [
        "Rates, ratios, and weighted averages form the highest-frequency arithmetic cluster on the GMAT Focus Edition. Every problem is engineered to resolve cleanly through prime cancellation and alligation without a calculator.",
        "Concept Bridge: Never compute total weighted sums when the answer choices allow an alligation teeter-totter ratio: distance from the group mean is inversely proportional to group weight."
      ],
      examples: [
        {
          q: "Machine A completes a batch in 6 hours and Machine B in 4 hours. Working together for 1.5 hours, what fraction of the batch remains?",
          steps: [
            "Combined rate = 1/6 + 1/4 = 5/12 batch/hour.",
            "Work done in 1.5 (3/2) hours = (5/12) * (3/2) = 15/24 = 5/8.",
            "Remaining fraction = 1 - 5/8 = 3/8."
          ]
        }
      ],
      drills: [
        {
          stem: "A 40-liter solution is 25% saline. How many liters of pure water must be added to dilute it to a 20% saline solution?",
          opts: ["5 L", "8 L", "10 L", "12 L", "15 L"],
          ans: 2,
          exp: "Pure saline = 25% of 40 = 10 L. For 10 L to be 20% of final volume V: V = 10 / 0.20 = 50 L => Add 50 - 40 = 10 L."
        }
      ]
    },
    {
      id: "gmac_qr_num",
      title: "Number Properties, Prime Factorization, Remainders & Parity",
      focusMeta: "705–805 Core • 4–5 Qs per Section • Divisibility & Units Digits",
      ogMeta: "OG Hard Quant • Trailing Zeros, LCM/GCD & Modular Cycles",
      eaMeta: "EA Quant • Integer Constraints & Prime Structure",
      overview: [
        "GMAC's favorite 705–805 discriminator questions hide behind prime factorization, trailing zeros, remainder cycles, and even/odd parity traps.",
        "Concept Bridge: Always break composite divisors into prime powers (e.g., 72 = 2^3 * 3^2) and test zero, negative, and prime edge cases (especially 2, the only even prime)."
      ],
      examples: [
        {
          q: "What is the greatest integer k such that 12^k divides 20! evenly?",
          steps: [
            "Factor 12 = 2^2 * 3. Count factors of 3 in 20!: floor(20/3) + floor(20/9) = 6 + 2 = 8.",
            "Count factors of 2 in 20!: 10 + 5 + 2 + 1 = 18 => pairs of 2^2 = floor(18/2) = 9.",
            "Limiting prime is 3^8 => k = 8."
          ]
        }
      ],
      drills: [
        {
          stem: "When positive integer n is divided by 12, the remainder is 7. What is the remainder when 3n + 4 is divided by 12?",
          opts: ["1", "3", "5", "7", "9"],
          ans: 0,
          exp: "Let n = 12q + 7. Then 3n + 4 = 36q + 25 = 12(3q + 2) + 1 => Remainder is 1."
        }
      ]
    },
    {
      id: "gmac_qr_comb",
      title: "Combinatorics, Probability & Overlapping Sets",
      focusMeta: "705–805 Differentiator • 3–4 Qs per Section • Venn & 2x2 Grids",
      ogMeta: "OG Counting & Probability • Complementary Events (1 - P)",
      eaMeta: "EA Quant • Two-Set Matrix & Conditional Counting",
      overview: [
        "Overlapping sets and probability appear reliably in the upper half of every GMAT Focus Quant section. Use a 2x2 double-set matrix for mutually exclusive binary attributes and a 3-circle Venn formula for three-group overlaps.",
        "Concept Bridge: Whenever a probability prompt asks for 'at least one', compute 1 minus the probability of 'none' to cut calculation time by 70%."
      ],
      examples: [
        {
          q: "A committee of 3 is chosen from 4 Finance and 3 Marketing analysts. What is the probability at least 1 Marketing analyst is selected?",
          steps: [
            "Total committees = 7C3 = 35.",
            "Zero Marketing (all Finance) = 4C3 = 4.",
            "P(at least 1 Marketing) = 1 - 4/35 = 31/35."
          ]
        }
      ],
      drills: [
        {
          stem: "In a class of 60 students, 38 take Econ, 32 take Stats, and 10 take neither. How many take BOTH Econ and Stats?",
          opts: ["16", "18", "20", "22", "24"],
          ans: 2,
          exp: "Total = Econ + Stats - Both + Neither => 60 = 38 + 32 - Both + 10 => Both = 80 - 60 = 20."
        }
      ]
    },
    {
      id: "gmac_qr_func",
      title: "Functions, Sequences, Exponents & Financial Word Problems",
      focusMeta: "Core Quant • 3–4 Qs per Section • Compound Growth & Custom Operators",
      ogMeta: "OG Algebra & Word Problems • Recursive Sequences & Profit/Margin",
      eaMeta: "EA Quant • Business Growth & Symbol Functions",
      overview: [
        "Custom symbol functions, recursive sequences, and compound percentage growth round out the 5 GMAC Quantitative Reasoning pillars.",
        "Concept Bridge: For recursive sequences asking for the 50th or 100th term, compute the first 4 to 5 terms to spot the repeating cycle or constant difference."
      ],
      examples: [
        {
          q: "A sequence is defined by a_1 = 3 and a_n = 2*a_(n-1) - 1 for n > 1. Find a_5.",
          steps: [
            "a_1 = 3, a_2 = 5, a_3 = 9, a_4 = 17, a_5 = 33 (pattern: 2^n + 1)."
          ]
        }
      ],
      drills: [
        {
          stem: "A stock rises 25% in Year 1 and falls 20% in Year 2. What is the net percentage change over the two years?",
          opts: ["-5%", "-2%", "0% (No change)", "+2%", "+5%"],
          ans: 2,
          exp: "100 * 1.25 * 0.80 = 100 => 0% net change."
        }
      ]
    }
  ];

  if (window.GMAC_CHAPTER_BANKS) {
    QR_PILLARS.forEach(p => {
      const b = window.GMAC_CHAPTER_BANKS[p.id];
      if (b) { p.examples = b.examples; p.drills = b.drills; }
    });
  }

  window._GMAC_QR_IDX = 0;
  window._GMAC_QR_MODE = "theory";
  window._GMAC_QR_ANS = {};

  window.renderTab1 = function (el) {
    const host = el || document.getElementById("main-workspace") || document.querySelector("main");
    if (!host) return;
    const mIdx = Number(window._ACTIVE_MODE_IDX ?? 0);
    const mod = QR_PILLARS[window._GMAC_QR_IDX] || QR_PILLARS[0];
    const isTheory = window._GMAC_QR_MODE === "theory";

    const sideHeader = mIdx === 1
      ? "GMAC® OFFICIAL GUIDE (OG) QUANT TAXONOMY (5 PILLARS)"
      : (mIdx === 2 ? "GMAC® EXECUTIVE ASSESSMENT (EA) QUANT (14 Qs • 30m)" : "GMAT™ FOCUS QUANTITATIVE (5 PILLARS • ZERO GEO)");
    const pillarPrefix = mIdx === 1
      ? `GMAC® OG QUANT • PILLAR ${window._GMAC_QR_IDX + 1} OF 5`
      : (mIdx === 2 ? `GMAC® EA QUANT • PILLAR ${window._GMAC_QR_IDX + 1} OF 5` : `GMAT™ FOCUS QR • PILLAR ${window._GMAC_QR_IDX + 1} OF 5`);
    const scaleChip = mIdx === 1 ? "OG 2025–26 Rubric" : (mIdx === 2 ? "EA 100–200 Scale" : "GMAT Focus 205–805");
    host.style.scrollMarginTop = "220px";

    host.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div class="lg:col-span-4 space-y-2.5">
          <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-300 px-1">${sideHeader}</div>
          ${QR_PILLARS.map((m, idx) => {
            const act = idx === window._GMAC_QR_IDX;
            const metaTxt = mIdx === 1 ? m.ogMeta : (mIdx === 2 ? m.eaMeta : m.focusMeta);
            return `<button type="button" onclick="window._GMAC_QR_IDX=${idx}; window.renderTab1(); window.scrollTo({top:0,behavior:'smooth'});"
              class="w-full text-left p-4 rounded-2xl border transition cursor-pointer ${act ? 'bg-indigo-50/90 dark:bg-indigo-950/60 border-indigo-500 shadow-sm' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-400'}">
              <div class="font-extrabold text-sm text-slate-900 dark:text-white">${m.title}</div>
              <div class="text-[11px] text-slate-600 dark:text-slate-400 mt-1">${metaTxt}</div>
            </button>`;
          }).join("")}
        </div>

        <div class="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
          <div>
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">${pillarPrefix}</div>
            <h2 class="text-xl font-black text-slate-900 dark:text-white mt-0.5">${mod.title}</h2>
          </div>

          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="window._GMAC_QR_MODE='theory'; window.renderTab1();"
              class="px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer ${isTheory ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'}">
              Chapter Refresher &amp; Theory
            </button>
            <button type="button" onclick="window._GMAC_QR_MODE='drills'; window.renderTab1();"
              class="px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer ${!isTheory ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'}">
              Worked Walkthroughs &amp; QR Practice Drills (${mod.examples.length + mod.drills.length})
            </button>
          </div>

          ${isTheory ? `
            <div class="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold uppercase text-indigo-600 dark:text-indigo-300">COMPREHENSIVE CHAPTER OVERVIEW &amp; CONCEPT BRIDGE</span>
                <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold">${scaleChip}</span>
              </div>
              ${mod.overview.map(p => `<p class="text-xs md:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">${p}</p>`).join("")}
            </div>
          ` : `
            <div class="space-y-4">
              <div class="text-xs font-extrabold uppercase text-emerald-700 dark:text-emerald-300">Worked Quantitative Walkthroughs</div>
              ${mod.examples.map((ex, i) => `
                <div class="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-700/40 space-y-2 text-xs">
                  <div class="font-bold text-slate-900 dark:text-white">Example ${i + 1}: ${ex.q}</div>
                  <ol class="list-decimal list-inside space-y-1 text-slate-700 dark:text-emerald-100">
                    ${ex.steps.map(s => `<li>${s}</li>`).join("")}
                  </ol>
                </div>
              `).join("")}

              <div class="text-xs font-extrabold uppercase text-indigo-700 dark:text-indigo-300 pt-2">Interactive 5-Choice QR Drills (Zero Calculator)</div>
              ${mod.drills.map((d, di) => {
                const key = mod.id + "_" + di;
                const chosen = window._GMAC_QR_ANS[key];
                return `
                  <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs">
                    <div class="font-bold text-slate-900 dark:text-white">${di + 1}. ${d.stem}</div>
                    <div class="space-y-1.5">
                      ${d.opts.map((o, oi) => {
                        const picked = chosen === oi;
                        const isRight = oi === d.ans;
                        let cls = "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200";
                        if (chosen !== undefined) {
                          if (isRight) cls = "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold";
                          else if (picked) cls = "bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-800 dark:text-rose-200";
                        }
                        return `<button type="button" onclick="window._GMAC_QR_ANS['${key}']=${oi}; window.renderTab1();"
                          class="w-full text-left p-2.5 rounded-lg border cursor-pointer ${cls}">
                          <strong>(${String.fromCharCode(65 + oi)})</strong> ${o}
                        </button>`;
                      }).join("")}
                    </div>
                    ${chosen !== undefined ? `<div class="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200"><strong>Explanation:</strong> ${d.exp}</div>` : ""}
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
