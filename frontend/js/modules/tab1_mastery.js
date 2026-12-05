// ==============================================================================
// GMAC OFFICIAL 805 EDITION / OG / EA — TAB 1: QUANTITATIVE REASONING (ZERO GEOMETRY)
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
        "GOALisB 805 Quantitative Reasoning (21 questions in 45 minutes, 60–90 sectional scale, zero on-screen calculator) eliminates pure Geometry entirely and moves Data Sufficiency into Data Insights. Algebraic Modeling tests multi-variable systems, quadratic roots, and absolute-value inequalities.",
        "Concept Bridge: Because GOALisB 805 is question-adaptive and allows up to 3 answer edits per section, an early careless sign error caps your difficulty trajectory. Back-solve from Choice (C) when options are clean integers, and test boundary/negative cases on inequalities."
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
        "Rates, ratios, and weighted averages form the highest-frequency arithmetic cluster on the GOALisB 805 Edition. Every problem is engineered to resolve cleanly through prime cancellation and alligation without a calculator.",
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
        "Overlapping sets and probability appear reliably in the upper half of every GOALisB 805 Quant section. Use a 2x2 double-set matrix for mutually exclusive binary attributes and a 3-circle Venn formula for three-group overlaps.",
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

  const _gmatQrSixPillars = (mod) => {
    const extra = {
      "gmac_qr_alg": {
        taxonomy: "[Cluster A: Coupled Linear & Cost-Tier Systems] Scaling coefficients to eliminate variables in 1 step and solving multi-tier enterprise pricing averages. [Cluster B: Quadratic Roots, Discriminants & Vieta] Controlling root counts via b^2 - 4ac and evaluating r1^2 + r2^2 = (r1 + r2)^2 - 2r1r2 without radicals. [Cluster C: Compound & Rational Inequalities] Mapping critical points on sign lines without multiplying by unknown-sign variables. [Cluster D: Absolute Value Intervals] Translating |x - c| <= r into symmetric distance intervals [c - r, c + r].",
        theorems: "(i) Vieta's Root Sum & Product: For ax^2 + bx + c = 0, r1 + r2 = -b/a and r1*r2 = c/a [Domain: a != 0]. (ii) Principal Square Root Law: sqrt(x^2) = |x| >= 0, whereas x^2 = k (k > 0) has two solutions x = ±sqrt(k). (iii) Extreme-Value Interval Pairing: Max(y - x) = Max(y) - Min(x) over independent intervals.",
        traps: "Trap 1 — Dividing Both Sides by Variable Expression (x - k): Canceling (x - 3) discards the valid root x = 3. Guardrail: Always factor (x - 3)(...) = 0 instead. | Trap 2 — Multiplying Inequalities by Negative or Unknown-Sign Denominators: Guardrail: Multiply by (x + 2)^2 > 0 or use sign intervals.",
        triage: "Target Pace: 1.9–2.1 mins/Q (21 Qs in 45 mins, zero calculator). Back-solve from Choice (C) whenever options are ascending numbers, and bookmark max 2 time-sink items for end-of-section Review Edits (up to 3 edits allowed)."
      },
      "gmac_qr_rates": {
        taxonomy: "[Cluster A: Multi-Machine Additive Rates] Combining fractional hourly rates (1/T1 + 1/T2 = 1/T_total) and solving 2x2 scaled-rate systems. [Cluster B: Constant-Mass Mixture Dilution] Equating the unchanged solute or solvent mass before and after pure addition/evaporation. [Cluster C: Alligation Teeter-Totter Ratios] Finding subgroup mixing ratios inversely proportional to concentration distance from the mean. [Cluster D: Harmonic Mean Round-Trip Speed] Computing 2*v1*v2 / (v1 + v2) on equal-distance legs.",
        theorems: "(i) Harmonic Average Speed: v_avg = 2*v1*v2 / (v1 + v2) [Domain: equal outward and return distances]. (ii) Alligation Balance Law: w1 / w2 = (C2 - C_avg) / (C_avg - C1) [Domain: C1 <= C_avg <= C2]. (iii) Weighted Deviation Zero-Sum: sum w_i * (x_i - mean) = 0.",
        traps: "Trap 1 — Taking the Arithmetic Mean of Outbound & Return Speeds: Averaging 40 mph and 60 mph gives 48 mph, never 50 mph. Guardrail: Use Harmonic Mean or pick LCM distance 120 miles. | Trap 2 — Tracking Changing Solute Instead of Constant Solvent During Pure Addition.",
        triage: "Target Pace: 1.8–2.0 mins/Q. Pick smart LCM work units (e.g., LCM of 6 and 4 = 12 units) to eliminate fraction arithmetic without a calculator."
      },
      "gmac_qr_num": {
        taxonomy: "[Cluster A: Unique Prime Factorization & Divisor Parity] Counting positive factors (a+1)(b+1) and recognizing that only perfect squares have an odd number of divisors. [Cluster B: Legendre's Factorial Prime Powers] Extracting highest power of prime p in n! via sum floor(n / p^k) and composite bases like 12^k = 2^(2k)*3^k. [Cluster C: Modular Remainder & Cyclic Units Digits] Replacing large bases mod d and tracking length-4 exponent cycles. [Cluster D: Consecutive Integer Divisibility & Parity] Exploiting n(n+1)(n+2) divisibility by 6 and testing p = 2 first.",
        theorems: "(i) Legendre's Prime Exponent Law: Highest power of prime p dividing n! is floor(n/p) + floor(n/p^2) + ... [Domain: prime p]. (ii) Consecutive Product Law: Product of k consecutive integers is always divisible by k!. (iii) Perfect Square Exponent Law: Every prime factor of a perfect square has an even exponent.",
        traps: "Trap 1 — Treating 0 or 1 as Prime, or Forgetting 2 Is Even: 2 is the only even prime, flipping parity products. Guardrail: Always test p = 2 first. | Trap 2 — Counting Only Powers of 2 Instead of Limiting Prime 3 in 12^k: Guardrail: Check the higher-power prime bottleneck.",
        triage: "Target Pace: 1.9–2.1 mins/Q. Number Properties dominates the 705–805 adaptive ceiling—verify integer vs. real-number restrictions before locking."
      },
      "gmac_qr_comb": {
        taxonomy: "[Cluster A: Disjoint Case Partitioning] Splitting 'at least / at most' committee constraints into mutually exclusive integer partitions. [Cluster B: Complementary Probability (1 - P(None))] Computing 'at least one' outcomes in 1 step. [Cluster C: Sequential Draws Without Replacement] Updating numerator and denominator by -1 per draw. [Cluster D: 2x2 Double-Set Matrix & 3-Circle Venn] Separating 'only two' from 'at least two' overlaps.",
        theorems: "(i) Complement Probability Law: P(At least one) = 1 - P(None). (ii) 2-Set Matrix Identity: Total = A + B - Both + Neither. (iii) Indistinguishable Arrangement Law: Permutations of n items with repeats = n! / (p! * q!).",
        traps: "Trap 1 — Double-Counting Overlaps via C(5,2)*C(7,2): Selecting 2 seniors then 2 from the remaining pool triple-counts 3-senior teams. Guardrail: Partition into disjoint (2S,2J) + (3S,1J). | Trap 2 — Confusing Order-Sensitive nPr with Unordered nCr.",
        triage: "Target Pace: 2.0–2.2 mins/Q. Ask 'Does swapping Alice and Bob create a new outcome?' before writing any factorial."
      },
      "gmac_qr_func": {
        taxonomy: "[Cluster A: Arithmetic & Geometric Series] Exploiting Mean = Median = (First + Last)/2 in evenly spaced sets and S_inf = a/(1 - r) for |r| < 1. [Cluster B: Recursive Sequence Periodicity] Computing the first 4–5 terms to expose repeating cycles or closed forms. [Cluster C: Descriptive Statistics & SD Shift Invariance] Separating location shifts (+c) from scale multiplication (*k). [Cluster D: Successive Compound Growth Multipliers] Chaining (1 + r1)(1 + r2) factors.",
        theorems: "(i) AP Mean-Median Symmetry: In any evenly spaced set, Mean = Median = (a_1 + a_n)/2. (ii) Standard Deviation Invariance: SD(X + c) = SD(X) and SD(kX) = |k|*SD(X). (iii) Inclusive Term Count: n = (Last - First)/d + 1.",
        traps: "Trap 1 — Off-by-One Errors in Inclusive Counting: Multiples of 4 from 12 to 96 inclusive is (96 - 12)/4 + 1 = 22 terms, NOT 21. Guardrail: Always add +1. | Trap 2 — Adding +25% and -20% Instead of Multiplying 1.25 * 0.80 = 1.00.",
        triage: "Target Pace: 1.7–1.9 mins/Q. Note that GOALisB 805 eliminates Geometry completely, increasing weight on sequences, functions, and statistics."
      }
    }[mod.id] || {};
    const paras = [
      mod.overview[0] || "",
      mod.overview[1] || "",
      extra.taxonomy || "",
      extra.theorems || "",
      extra.traps || "",
      extra.triage || ""
    ];
    return typeof window.formatSixPillarBlocks === "function"
      ? window.formatSixPillarBlocks(paras)
      : paras.map(p => `<p>${p}</p>`).join("");
  };

  const _gmatQrFullElaboration = (mod) => {
    const refMap = {
      "gmac_qr_alg": "GMAT-MOD-ALG",
      "gmac_qr_rates": "GMAT-MOD-RATE",
      "gmac_qr_num": "GMAT-MOD-NUM",
      "gmac_qr_comb": "GMAT-MOD-COMB",
      "gmac_qr_func": "GMAT-MOD-SEQ"
    };
    const ref = (window.IPM_CHAPTER_REFRESHERS || {})[refMap[mod.id]] || {};
    const metrics = ref.examMetrics || { weightage: "4–6 Qs / 21", targetPace: "2.0 mins / Q", format: "5-Choice PS (Zero Geo)", strategy: "Back-Solving & Pruning" };
    const prereqs = ref.prerequisites || [];
    const principles = ref.corePrinciples || [];
    const examples = mod.examples || [];

    return `
      ${_gmatQrFullElaboration(mod)}

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 text-xs">
        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="text-[10px] font-bold uppercase text-slate-400">Exam Weightage</div>
          <div class="font-extrabold text-slate-900 dark:text-white mt-0.5">${metrics.weightage}</div>
        </div>
        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="text-[10px] font-bold uppercase text-slate-400">Target Pace</div>
          <div class="font-extrabold text-emerald-600 mt-0.5">${metrics.targetPace}</div>
        </div>
        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="text-[10px] font-bold uppercase text-slate-400">GMAT Format</div>
          <div class="font-extrabold text-indigo-600 mt-0.5">${metrics.format}</div>
        </div>
        <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="text-[10px] font-bold uppercase text-slate-400">705+ Strategy</div>
          <div class="font-extrabold text-amber-600 mt-0.5">${metrics.strategy}</div>
        </div>
      </div>

      ${prereqs.length ? `
        <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/60 space-y-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-amber-700 dark:text-amber-300">Prerequisites &amp; Foundational Identities to Refresh</div>
          <ul class="list-disc list-inside text-xs text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed">
            ${prereqs.map(p => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      ` : ""}

      ${principles.length ? `
        <div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800/60 space-y-2">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">Core Principles, Theorems &amp; GMAC Execution Laws</div>
          <div class="space-y-2">
            ${principles.map((rule, i) => `
              <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                <strong class="text-indigo-700 dark:text-indigo-300">Law ${i + 1}:</strong> ${rule}
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      ${examples.length ? `
        <div class="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-2.5">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">Step-by-Step Worked Examples (${examples.length} Solved Walkthroughs)</div>
          ${examples.map((ex, i) => `
            <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/60 space-y-1.5 text-xs">
              <div class="font-extrabold text-slate-900 dark:text-white">Example ${i + 1}: ${ex.q}</div>
              <ol class="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300">
                ${(ex.steps || []).map(s => `<li>${s}</li>`).join("")}
              </ol>
            </div>
          `).join("")}
        </div>
      ` : ""}
    `;
  };

  window.renderTab1 = function (el) {
    const host = el || document.getElementById("main-workspace") || document.querySelector("main");
    if (!host) return;
    const mIdx = Number(window._ACTIVE_MODE_IDX ?? 0);
    const mod = QR_PILLARS[window._GMAC_QR_IDX] || QR_PILLARS[0];
    const isTheory = window._GMAC_QR_MODE === "theory";

    const sideHeader = mIdx === 1
      ? "Core Syllabus & Topic Mastery (OG) QUANT TAXONOMY (5 PILLARS)"
      : (mIdx === 2 ? "GMAC® EXECUTIVE ASSESSMENT (EA) QUANT (14 Qs • 30m)" : "GOALisB 805 QUANTITATIVE (5 PILLARS • ZERO GEO)");
    const pillarPrefix = mIdx === 1
      ? `GMAC® OG QUANT • PILLAR ${window._GMAC_QR_IDX + 1} OF 5`
      : (mIdx === 2 ? `GMAC® EA QUANT • PILLAR ${window._GMAC_QR_IDX + 1} OF 5` : `GOALisB 805 QR • PILLAR ${window._GMAC_QR_IDX + 1} OF 5`);
    const scaleChip = mIdx === 1 ? "OG 2025–26 Rubric" : (mIdx === 2 ? "EA 100–200 Scale" : "GOALisB 805 Scale");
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
              ${_gmatQrSixPillars(mod)}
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
