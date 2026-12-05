// ==============================================================================
// AUTHORITATIVE GMAC / 805 EDITION / OG / EA NATIVE TAB & MODE CONTROLLER
// ==============================================================================
(function () {
  const MODES = [
    {
      id: "GMAT_FOCUS",
      short: "GOALisB 805 Exam Simulator",
      sectionsLine: "GOALisB 805 Exam Simulator • QR (21 Qs • 45m) • VR (23 Qs • 45m) • DI (20 Qs • 45m) • 205–805 Scale",
      patternLine: "64 Qs | 135 Mins | Up to 3 Review Edits/Section",
      markingLine: "Computer-Adaptive (205–805 Scale) | Unanswered Penalty Active",
      serialPrefix: "GMAT-FOCUS64",
      mockTitle: "Full GOALisB 805 Exam Simulator Simulation (64 Qs • 135 Mins)",
      mockDesc: "QR (21 Qs • 45m) + VR (23 Qs • 45m) + DI (20 Qs • 45m) on the 205–805 scale with 5 choices (A–E) & up to 3 Review Edits/section.",
      qsCount: "64 Questions",
      clockStr: "135:00 Minutes (Paused)",
      scaleName: "GOALisB 805 Exam Simulator (205–805 Scale)",
      s1: "Quantitative Reasoning (21 Qs • 45m)",
      s2: "Verbal Reasoning (23 Qs • 45m)",
      s3: "Data Insights (20 Qs • 45m)",
      vSide: "GMAT™ FOCUS VERBAL STUDIO (23 Qs • 45m • ZERO SC)",
      vBadge: "GMAT™ FOCUS VERBAL (CR & RC • ZERO SC)",
      bannerBg: "#eef2ff", bannerBorder: "#c7d2fe", bannerColor: "#312e81",
      bannerText: "🎯 Active Track: GOALisB 805 Edition Official — 64 Qs • 135 Mins • 205–805 Scale (QR + VR + DI)",
      sprints: [
        { tag: "QUANT SECTIONAL • 45 MINS", title: "Quantitative Reasoning (Zero Geometry • 21 Qs • 45m)", desc: "Problem Solving (Choices A–E) across Algebra, Arithmetic, Number Properties & Word Problems (60–90 Scale).", meta: "21 Qs • 45m" },
        { tag: "VERBAL SECTIONAL • 45 MINS", title: "Verbal Reasoning CR & RC Clinic (23 Qs • 45m)", desc: "Zero-Sentence-Correction Critical Reasoning & Analytical Reading Comprehension simulation (60–90 Scale).", meta: "23 Qs • 45m" },
        { tag: "DATA INSIGHTS • 45 MINS", title: "Data Insights Deep Clinic (20 Qs • 45m)", desc: "Data Sufficiency (AD/BCE), Multi-Source Reasoning, Two-Part Analysis & Graphics Interpretation (60–90 Scale).", meta: "20 Qs • 45m" },
        { tag: "99TH %ILE HARD POOL", title: "Target 705+ Elite (99th %ile) Adaptive Sprint (30 Qs • 60m)", desc: "Upper-quartile 705–805 discriminator items engineered to protect early Q1–Q6 adaptive trajectory.", meta: "30 Qs • 60m" }
      ]
    },
    {
      id: "GMAC_OG",
      short: "GMAC® OG LAB",
      sectionsLine: "Core Syllabus & Topic Mastery • Problem Solving • Data Sufficiency • MSR/TPA/GI/TA • CR & RC",
      patternLine: "Official OG Difficulty Bands (Easy / Medium / Hard) | Concept + Distractor Audit",
      markingLine: "GMAC® Official Rubric | Deep Distractor & Elimination Mastery",
      serialPrefix: "GMAC-OG45",
      mockTitle: "Core Syllabus & Topic Mastery (OG) Mixed Benchmark (45 Qs • 90 Mins)",
      mockDesc: "Core Syllabus Problem Solving + Data Sufficiency + MSR/TPA + CR/RC calibrated across Easy, Medium & Hard OG bands.",
      qsCount: "45 Questions",
      clockStr: "90:00 Minutes (Paused)",
      scaleName: "Core Syllabus & Topic Mastery Accuracy (0–100%)",
      s1: "OG Quantitative Reasoning (15 Qs)",
      s2: "OG Verbal CR & RC (15 Qs)",
      s3: "OG Data Insights & DS (15 Qs)",
      vSide: "Core Syllabus & Topic Mastery (OG) VERBAL BANK (CR & RC)",
      vBadge: "GMAC® OG VERBAL (CR & RC • ZERO SC)",
      bannerBg: "#fef3c7", bannerBorder: "#fcd34d", bannerColor: "#78350f",
      bannerText: "📚 Active Track: GOALisB Core Syllabus Lab — Official Question-Bank Taxonomy & Distractor Audit",
      sprints: [
        { tag: "OG QUANT • 30 MINS", title: "OG Problem Solving Hard-Band Drill (15 Qs • 30m)", desc: "Core Syllabus 705+ level algebraic modeling, rates, combinatorics & number properties.", meta: "15 Qs • 30m" },
        { tag: "OG DATA SUFFICIENCY • 30 MINS", title: "OG Data Sufficiency AD/BCE Mastery Set (15 Qs • 30m)", desc: "Pure Value & Yes/No statement sufficiency drills calibrated to official GMAC C-trap patterns.", meta: "15 Qs • 30m" },
        { tag: "OG DATA INSIGHTS • 30 MINS", title: "OG MSR, Two-Part & Graphics Clinic (15 Qs • 30m)", desc: "Multi-tabbed synthesis, coupled two-part grids & scatter/table interpretation drills.", meta: "15 Qs • 30m" },
        { tag: "OG VERBAL • 30 MINS", title: "OG Critical Reasoning & RC Inference Lab (15 Qs • 30m)", desc: "Necessary/Sufficient assumptions, flaw analysis & dense passage inference.", meta: "15 Qs • 30m" }
      ]
    },
    {
      id: "GMAC_EA",
      short: "GMAC® EA",
      sectionsLine: "GOALisB 200 Executive Track • Integrated Reasoning (12 Qs) • Verbal (14 Qs) • Quant (14 Qs)",
      patternLine: "40 Qs | 90 Mins (30m/Section) | Multi-Stage Adaptive (No Review Edits)",
      markingLine: "100–200 EA Scale (152+ EMBA / Wharton / Columbia / ISB PGPpro Benchmark)",
      serialPrefix: "GMAC-EA40",
      mockTitle: "GOALisB 200 Executive Track Simulation (40 Qs • 90 Mins)",
      mockDesc: "Integrated Reasoning (12 Qs • 30m) + Verbal (14 Qs • 30m) + Quant (14 Qs • 30m) on the 100–200 Executive Assessment scale.",
      qsCount: "40 Questions",
      clockStr: "90:00 Minutes (Paused)",
      scaleName: "GOALisB 200 Executive Track (100–200 Scale)",
      s1: "EA Quantitative (14 Qs • 30m)",
      s2: "EA Verbal (14 Qs • 30m)",
      s3: "EA Integrated Reasoning (12 Qs • 30m)",
      vSide: "GMAC® EXECUTIVE ASSESSMENT (EA) VERBAL (14 Qs • 30m)",
      vBadge: "GMAC® EA VERBAL (CR & RC • 14 Qs)",
      bannerBg: "#ecfdf5", bannerBorder: "#6ee7b7", bannerColor: "#064e3b",
      bannerText: "🎓 Active Track: GOALisB 200 Executive Track — 40 Qs • 90 Mins • 100–200 Scale (EMBA / ISB PGPpro)",
      sprints: [
        { tag: "EA INTEGRATED REASONING • 30 MINS", title: "EA Integrated Reasoning Sprint (12 Qs • 30m)", desc: "Multi-Source Reasoning, Table Analysis, Graphics Interpretation & Two-Part Analysis (IR drives EA routing).", meta: "12 Qs • 30m" },
        { tag: "EA VERBAL • 30 MINS", title: "EA Verbal Reasoning Sprint (14 Qs • 30m)", desc: "Critical Reasoning & Reading Comprehension calibrated for Executive Assessment multi-stage routing.", meta: "14 Qs • 30m" },
        { tag: "EA QUANT • 30 MINS", title: "EA Quantitative + Data Sufficiency Sprint (14 Qs • 30m)", desc: "Problem Solving + Data Sufficiency combined in a 30-minute Executive Assessment Quant module.", meta: "14 Qs • 30m" },
        { tag: "EMBA 155+ BENCHMARK", title: "Wharton / Columbia / ISB PGPpro 155+ Readiness Drill (20 Qs • 40m)", desc: "High-yield upper-stage adaptive items targeting 155+ composite EA score.", meta: "20 Qs • 40m" }
      ]
    }
  ];

  const TRAPS_GMAC_36 = [
    // 12 QR TRAPS
    { id: "qr1", sec: "QR", title: "1. Dividing by a Variable Without Checking x = 0", trap: "Canceling x from x^2 = 5x to conclude x = 5.", why: "Drops the valid root x = 0, causing undercounting in 5-choice MCQ root-count problems (A–E).", fix: "Always factor: x(x - 5) = 0 => x in {0, 5}. Never divide by a variable unless x != 0 is given." },
    { id: "qr2", sec: "QR", title: "2. Squaring Both Sides & Keeping Extraneous Roots", trap: "Squaring sqrt(x + 6) = x to get x^2 - x - 6 = 0 and accepting both x = 3 and x = -2.", why: "Principal square root is always >= 0, so x = -2 fails LHS = 2 != RHS = -2.", fix: "Substitute every candidate root back into the original radical equation before locking Choice (A–E)." },
    { id: "qr3", sec: "QR", title: "3. Multiplying Inequalities by Unknown-Sign Variables", trap: "Multiplying (x - 4)/(x + 2) < 0 by (x + 2) to get x - 4 < 0.", why: "When x + 2 < 0, multiplying reverses the inequality sign; dropping this misses the lower bound.", fix: "Use critical-point sign intervals (-2 and 4) or multiply both sides by (x + 2)^2 > 0." },
    { id: "qr4", sec: "QR", title: "4. Percent Change vs. Percentage-Point Confusion", trap: "Adding +15% and -15% to conclude 0% net change.", why: "Successive percentage changes multiply (1.15 * 0.85 = 0.9775 => -2.25%), never add.", fix: "Multiply decimal growth factors sequentially: (1 + r1)(1 + r2)." },
    { id: "qr5", sec: "QR", title: "5. Assuming Variables Are Integers When Unstated", trap: "Testing only x = 1, 2, 3 when a prompt says 'x > 0' instead of 'positive integer x'.", why: "Fractions like x = 1/2 reverse power orderings (x^2 < x < sqrt(x)).", fix: "Circle the word 'integer' or 'real number' in the stem before testing numbers." },
    { id: "qr6", sec: "QR", title: "6. Treating 0 or 1 as Prime / Forgetting 2 Is Even", trap: "Assuming the product of two distinct primes is always odd.", why: "2 is the only even prime, making 2 * p even and shifting parity conclusions.", fix: "Always test p = 2 first in prime-parity and remainder problems." },
    { id: "qr7", sec: "QR", title: "7. Averaging Rates Instead of Total Distance / Total Time", trap: "Computing average speed of 40 mph out and 60 mph back as (40 + 60)/2 = 50 mph.", why: "More time is spent at the slower speed, pulling the true harmonic mean down to 48 mph.", fix: "Use Harmonic Mean 2ab/(a + b) or pick a convenient LCM distance like 120 miles." },
    { id: "qr8", sec: "QR", title: "8. Overlapping Sets Double-Counting 'Exactly Two'", trap: "Using A + B + C - (AB + BC + AC) + ABC when the prompt gives 'exactly two' instead of 'at least two'.", why: "'Exactly two' excludes the triple overlap, changing the coefficient on ABC.", fix: "Draw a 3-circle Venn diagram and label 'only' vs. 'at least' regions explicitly." },
    { id: "qr9", sec: "QR", title: "9. Permutations vs. Combinations Order Confusion", trap: "Using nPr when selecting an unordered committee or nCr when assigning distinct roles.", why: "Overcounts or undercounts by r!.", fix: "Ask: 'Does swapping Alice and Bob create a new outcome?' Yes = Permute; No = Combine." },
    { id: "qr10", sec: "QR", title: "10. Negative Base & Even Exponent Sign Trap", trap: "Evaluating -3^2 as +9 instead of -9.", why: "Without parentheses, exponentiation binds tighter than the unary minus sign.", fix: "Distinguish (-3)^2 = +9 from -3^2 = -9." },
    { id: "qr11", sec: "QR", title: "11. Inclusive Counting Off-By-One Error", trap: "Counting integers from 12 to 47 inclusive as 47 - 12 = 35.", why: "Subtracting endpoints drops the starting boundary term.", fix: "Always apply (Last - First)/Step + 1 => (47 - 12) + 1 = 36." },
    { id: "qr12", sec: "QR", title: "12. Ratio Part-to-Whole vs. Part-to-Part Mix-Up", trap: "Treating a 2:3 ratio of Men to Women as 2/3 of the total group.", why: "A 2:3 part-to-part ratio means Men represent 2/(2 + 3) = 2/5 of the whole.", fix: "Immediately write total parts = 2x + 3x = 5x." },

    // 12 DI / IR TRAPS
    { id: "di1", sec: "DI", title: "13. Data Sufficiency 'C-Trap' (Premature Combination)", trap: "Combining Statements (1) and (2) immediately because neither looks complete at first glance.", why: "GMAC embeds single-variable sufficiency inside Statement (2) while baiting test-takers into picking C.", fix: "Enforce the AD / BCE grid: test Statement (1) alone, then Statement (2) completely alone before combining." },
    { id: "di2", sec: "DI", title: "14. Treating 'Always No' as Insufficient in Yes/No DS", trap: "Marking Statement (1) insufficient because it proves x is NEVER positive.", why: "In Yes/No DS, a definite 'Always No' answers the question unambiguously and is 100% sufficient.", fix: "Ask: 'Does this statement yield one consistent answer (Always Yes or Always No)?' If yes, it is sufficient." },
    { id: "di3", sec: "DI", title: "15. Partial-Credit Assumption on MSR / Table Analysis", trap: "Rushing through the 3rd row of a Dichotomous Yes/No grid after solving rows 1 and 2.", why: "GMAC awards zero partial credit on multi-part DI/IR items; 2/3 correct scores 0.", fix: "Verify exact boundary words ('at least', 'strictly greater than', 'median') on all 3 rows." },
    { id: "di4", sec: "DI", title: "16. Misreading Non-Zero Y-Axis Baselines in Graphics", trap: "Assuming a bar twice as tall represents 2x the underlying value.", why: "GMAC truncates chart axes (e.g., starting at 45 instead of 0) to bait visual ratio errors.", fix: "Read exact tick values on both axes before computing ratios or percentage differences." },
    { id: "di5", sec: "DI", title: "17. Carrying Statement (1) Facts Into Statement (2)", trap: "Remembering 'x > 0' from Statement (1) while evaluating Statement (2) alone.", why: "Contaminates Statement (2) and causes false 'D' selections.", fix: "Physically cover Statement (1) when testing Statement (2) in isolation." },
    { id: "di6", sec: "DI", title: "18. Unsorted Median Eyeballing in Table Analysis", trap: "Picking the middle row of an unsorted 19-row table as the median.", why: "The median requires ascending/descending rank order.", fix: "Click the target column header to sort first, then read row (N + 1)/2." },
    { id: "di7", sec: "DI", title: "19. Bubble Chart Area vs. Radius Misinterpretation", trap: "Reading only X and Y coordinates while ignoring bubble size.", why: "In 3-variable bubble charts, bubble area encodes the third metric.", fix: "Check the bubble-size legend before answering comparative magnitude prompts." },
    { id: "di8", sec: "DI", title: "20. Two-Part Analysis Column Swap Error", trap: "Solving X = 12 and Y = 18 correctly, then clicking 18 in Column 1 and 12 in Column 2.", why: "Under time pressure, column headers may list Y before X.", fix: "Re-read both column headers immediately before clicking the radio buttons." },
    { id: "di9", sec: "DI", title: "21. MSR Policy Exception Overlooked on Tab 1", trap: "Calculating total cost from Tab 2's pricing table without checking Tab 1's email footnote.", why: "MSR questions hinge on cross-tab conditional exceptions (rebates, caps, deadlines).", fix: "Map all Tab 1 exception rules before running numbers on Tab 2." },
    { id: "di10", sec: "DI", title: "22. Correlation vs. Causation in Scatter Plots", trap: "Selecting 'Increasing X causes Y to rise' from a positively sloped scatter plot.", why: "Scatter plots show statistical association, never causal direction.", fix: "Prefer 'positively correlated' or 'tends to be higher' in Graphics Interpretation dropdowns." },
    { id: "di11", sec: "DI", title: "23. Percentage Share vs. Absolute Volume in Stacked Bars", trap: "Assuming a larger percentage segment means higher dollar revenue when total bar height shrank.", why: "40% of $100M ($40M) is less than 30% of $200M ($60M).", fix: "Multiply segment percentage by the total bar value before comparing." },
    { id: "di12", sec: "DI", title: "24. Quadratic Two-Root Sufficiency Trap in DS", trap: "Assuming x^2 = 16 is sufficient to find x.", why: "x^2 = 16 yields x = +4 or x = -4 (two distinct values => Insufficient unless x > 0 is given).", fix: "Always check whether even exponents allow negative roots." },

    // 12 VR TRAPS
    { id: "vr1", sec: "VR", title: "25. Confusing Sufficient vs. Necessary Assumptions in CR", trap: "Picking an extreme answer choice that guarantees the conclusion rather than one required by it.", why: "Necessary Assumptions are modest essential links; Sufficient Assumptions are overkill.", fix: "Apply the Negation Test: logically negate the choice—if the argument collapses, it is Necessary." },
    { id: "vr2", sec: "VR", title: "26. Out-of-Scope Comparison in CR Strengthen/Weaken", trap: "Selecting an option introducing an unlinked industry benchmark or unrelated time period.", why: "GMAC distractors sound plausible in real business life but fail to alter the premises-to-conclusion link.", fix: "Check whether the choice directly touches the causal bridge between evidence and conclusion." },
    { id: "vr3", sec: "VR", title: "27. Extreme Wording in Reading Comprehension Inference", trap: "Choosing RC options containing 'always', 'never', 'solely', or 'proves' when the passage is qualified.", why: "GMAC RC inference questions reward defensible, text-anchored paraphrases over sweeping claims.", fix: "Eliminate absolute modifiers unless explicitly supported verbatim in the passage." },
    { id: "vr4", sec: "VR", title: "28. Reversing Conditional Logic (If A -> B vs. If B -> A)", trap: "Inferring 'If B, then A' from a premise stating 'All A are B'.", why: "Formal conditional statements only guarantee the contrapositive ('If not B, then not A').", fix: "Write A -> B explicitly and eliminate any choice asserting B -> A." },
    { id: "vr5", sec: "VR", title: "29. Picking a Weakener on a Strengthen Question (Polarity Flip)", trap: "Getting drawn to a vivid choice that attacks the conclusion when the stem asks to strengthen.", why: "High-impact weakeners feel topically relevant and trick rushed readers.", fix: "Write '+S' or '-W' on your scratchpad before reading choices." },
    { id: "vr6", sec: "VR", title: "30. Boldface Role Confusion (Premise vs. Intermediate Conclusion)", trap: "Labeling a statement that supports the main conclusion as 'the main conclusion' because it has sub-evidence.", why: "An Intermediate Conclusion is supported by a premise AND in turn supports the final conclusion.", fix: "Apply the 'Therefore' test between the two boldfaced statements." },
    { id: "vr7", sec: "VR", title: "31. True-in-Passage but Wrong-Paragraph Trap in RC", trap: "Selecting a factual detail from Paragraph 3 to answer a question about Paragraph 1's purpose.", why: "GMAC tests structural function, not mere keyword recognition.", fix: "Verify which paragraph the stem anchors to before evaluating options." },
    { id: "vr8", sec: "VR", title: "32. Correlation-to-Causation Flaw Blindness", trap: "Missing that the author assumed X caused Y simply because X preceded Y.", why: "Ignores reverse causality (Y caused X) and third-factor common causes (Z caused both).", fix: "Look for an alternative cause or reverse-causality option on Flaw & Weaken stems." },
    { id: "vr9", sec: "VR", title: "33. Percentage vs. Raw Number Fallacy in CR", trap: "Concluding more total accidents occurred because accident rate per mile rose.", why: "If total miles driven fell sharply, total accidents could actually decrease.", fix: "Check whether the stimulus shifts between rates/percentages and absolute counts." },
    { id: "vr10", sec: "VR", title: "34. Resolve-the-Paradox Choice That Explains Only One Side", trap: "Picking a choice that explains why Fact A happened while leaving Fact B mysterious.", why: "A valid Paradox resolution must allow BOTH seemingly contradictory facts to be true simultaneously.", fix: "Test whether the choice bridges both sides of the discrepancy." },
    { id: "vr11", sec: "VR", title: "35. Sampling Bias Overlooked in Survey Arguments", trap: "Accepting a voluntary online poll as representative of all consumers.", why: "Self-selected respondents systematically differ from the broader target population.", fix: "Check whether the sample group represents the conclusion's population." },
    { id: "vr12", sec: "VR", title: "36. Author's Tone vs. Cited Critic's Tone in RC", trap: "Attributing a harsh critique mentioned in the passage to the author when the author later rebuts it.", why: "GMAC passages frequently introduce a conventional view only to overturn it in Paragraph 2.", fix: "Track transition pivots ('However', 'Yet', 'Recent evidence suggests')." }
  ];

  window._ACTIVE_MODE_IDX = Number(window._ACTIVE_MODE_IDX || 0);
  window._ACTIVE_TAB = Number(window._ACTIVE_TAB || 1);
  window._TRAP_FILTER = "ALL";
  window._SELECTED_SPRINT_IDX = 0;

  function getModeMocks(mIdx) {
    const meta = MODES[mIdx] || MODES[0];
    let all = [];
    for (const k of ["gmat_mock_history", "mba_mock_history", "ipm_mock_history", "goalisb_mock_history"]) {
      try {
        const arr = JSON.parse(localStorage.getItem(k) || "[]");
        if (Array.isArray(arr) && arr.length) { all = arr; break; }
      } catch (_) {}
    }
    return all.filter(item => {
      const tag = String(item.modeKey || item.track || item.serialId || item.id || "GMAT_FOCUS").toUpperCase();
      if (meta.id === "GMAC_OG") return tag.includes("GMAC_OG") || tag.includes("OG45");
      if (meta.id === "GMAC_EA") return tag.includes("GMAC_EA") || tag.includes("EA40");
      return !tag.includes("GMAC_OG") && !tag.includes("OG45") && !tag.includes("GMAC_EA") && !tag.includes("EA40");
    });
  }

  function getDefusedSet() {
    try { return new Set(JSON.parse(localStorage.getItem("gmac_defused_traps_v1") || "[]")); }
    catch (_) { return new Set(); }
  }
  window.toggleGmacTrapDefused = function (id) {
    const s = getDefusedSet();
    if (s.has(id)) s.delete(id); else s.add(id);
    localStorage.setItem("gmac_defused_traps_v1", JSON.stringify([...s]));
    window.renderTab6();
  };
  window.resetGmacDefusedTraps = function () {
    localStorage.removeItem("gmac_defused_traps_v1");
    window.renderTab6();
  };
  const TRAP_TO_CHAPTER = {
    qr1: "gmac_qr_alg", qr2: "gmac_qr_alg", qr3: "gmac_qr_alg", qr10: "gmac_qr_alg",
    qr4: "gmac_qr_rates", qr7: "gmac_qr_rates", qr12: "gmac_qr_rates",
    qr5: "gmac_qr_num", qr6: "gmac_qr_num",
    qr8: "gmac_qr_comb", qr9: "gmac_qr_comb", qr11: "gmac_qr_comb",
    di1: "gmac_di_ds", di2: "gmac_di_ds", di5: "gmac_di_ds", di12: "gmac_di_ds",
    di3: "gmac_di_msr", di9: "gmac_di_msr",
    di8: "gmac_di_tpa",
    di4: "gmac_di_gi", di7: "gmac_di_gi", di10: "gmac_di_gi", di11: "gmac_di_gi",
    di6: "gmac_di_ta",
    vr1: "gmac_vr_na", vr4: "gmac_vr_sa",
    vr2: "gmac_vr_wk", vr5: "gmac_vr_wk", vr8: "gmac_vr_wk", vr9: "gmac_vr_wk", vr11: "gmac_vr_wk",
    vr6: "gmac_vr_bf", vr10: "gmac_vr_bf",
    vr12: "gmac_vr_rc1",
    vr3: "gmac_vr_rc2", vr7: "gmac_vr_rc2"
  };

  const CHAPTER_DIAG_RUBRIC = {
    gmac_qr_alg: { sec: "QR", name: "QR Ch 1 — Algebraic Modeling, Quadratics & Inequalities", check: "Factor instead of dividing by variables (preserve x = 0), verify radical roots in the original equation, and use critical-point sign intervals for rational inequalities." },
    gmac_qr_rates: { sec: "QR", name: "QR Ch 2 — Rates, Work, Mixtures & Weighted Averages", check: "Never average speeds arithmetically—use Harmonic Mean 2ab/(a+b) or LCM distance, and apply alligation teeter-totter ratios for mixtures." },
    gmac_qr_num: { sec: "QR", name: "QR Ch 3 — Number Properties, Primes & Remainders", check: "Prime-factorize composite divisors, test p = 2 (the only even prime) first, and check integer vs. real-number constraints in the stem." },
    gmac_qr_comb: { sec: "QR", name: "QR Ch 4 — Combinatorics, Probability & Overlapping Sets", check: "Test whether order changes the outcome (nPr vs nCr), use 1 - P(none) for 'at least one', and distinguish 'only two' vs 'at least two' in Venn grids." },
    gmac_qr_func: { sec: "QR", name: "QR Ch 5 — Functions, Sequences & Compound Growth", check: "Multiply sequential decimal growth factors (1 + r1)(1 + r2) instead of adding percentages, and compute the first 4 terms of recursive sequences to spot cycles." },
    gmac_di_ds: { sec: "DI", name: "DI Ch 1 — Data Sufficiency (Value & Yes/No AD/BCE Grid)", check: "Enforce the AD/BCE grid strictly: evaluate Statement (1) alone, cover it when testing Statement (2) alone, and treat a definite 'Always No' in Yes/No DS as 100% sufficient." },
    gmac_di_msr: { sec: "DI", name: "DI Ch 2 — Multi-Source Reasoning (MSR Cross-Tab Synthesis)", check: "Map Tab 1 conditional policy exceptions (rebates, caps, SLAs) before computing numbers on Tab 2, and verify every row of Dichotomous Yes/No triplets (zero partial credit)." },
    gmac_di_tpa: { sec: "DI", name: "DI Ch 3 — Two-Part Analysis (Coupled Algebraic & Logic Grids)", check: "Verify Column 1 vs. Column 2 headers before clicking radio buttons so solved X and Y values are never swapped." },
    gmac_di_gi: { sec: "DI", name: "DI Ch 4 — Graphics Interpretation (Scatter, Bubble & Trend Prompts)", check: "Check whether the Y-axis starts at a non-zero baseline, read bubble-area legends, and never infer causation from a positively sloped scatter plot." },
    gmac_di_ta: { sec: "DI", name: "DI Ch 5 — Table Analysis (Sortable Spreadsheet Inference)", check: "Click the column header to sort before reading the median (row (N+1)/2 for odd N), and filter conditional subgroups before comparing means." },
    gmac_vr_na: { sec: "VR", name: "VR Ch 1 — Critical Reasoning: Necessary Assumptions", check: "Apply the Negation Test: logically negate the candidate choice—if the argument's conclusion collapses, that choice is required." },
    gmac_vr_sa: { sec: "VR", name: "VR Ch 2 — Critical Reasoning: Sufficient Assumptions", check: "Link any new term in the conclusion back to the premises using formal conditional chains (A -> B; contrapositive ~B -> ~A)." },
    gmac_vr_wk: { sec: "VR", name: "VR Ch 3 — Critical Reasoning: Weaken, Strengthen & Flaw", check: "Verify question polarity (+S vs -W), introduce an alternative cause or reverse causality to weaken, and watch for percentage-vs-raw-count shifts." },
    gmac_vr_bf: { sec: "VR", name: "VR Ch 4 — Critical Reasoning: Boldface, Evaluate & Paradox", check: "Apply the 'Therefore' test between boldfaced claims, use the Variance Test on Evaluate stems, and bridge both sides of a Paradox." },
    gmac_vr_rc1: { sec: "VR", name: "VR Ch 5 — Reading Comprehension: Structure, Purpose & Tone", check: "Track transition pivots ('However', 'Yet') to separate cited conventional views from the author's own qualified conclusion." },
    gmac_vr_rc2: { sec: "VR", name: "VR Ch 6 — Reading Comprehension: Inference & Detail Application", check: "Eliminate extreme modifiers ('always', 'never', 'solely') and anchor every inference choice to an explicit sentence in the passage." }
  };

  window.diagnoseGmacChapterTrap = function () {
    const q = (document.getElementById("gmac-trap-ai-input")?.value || "").trim();
    const sel = document.getElementById("gmac-trap-ai-select");
    const chKey = sel ? sel.value : "gmac_qr_alg";
    const meta = CHAPTER_DIAG_RUBRIC[chKey] || CHAPTER_DIAG_RUBRIC.gmac_qr_alg;
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const m = MODES[mIdx] || MODES[0];
    const out = document.getElementById("gmac-trap-ai-out");
    if (!q) {
      alert("Paste a question or click 'Ask AI Doubt Doctor ->' on any trap card first.");
      return;
    }
    if (!out) return;
    out.classList.remove("hidden");
    out.innerHTML = `
      <div class="space-y-1.5">
        <div class="font-extrabold text-indigo-900">${m.short} &bull; ${meta.name}</div>
        <div><strong>1. Stem &amp; Constraint Audit:</strong> Isolate exact target variable, domain bounds (integer vs. real), and question stem type before evaluating choices (A–E).</div>
        <div><strong>2. Chapter Trap Shield:</strong> ${meta.check}</div>
        <div><strong>3. 99th %ile Elimination Rule:</strong> Eliminate out-of-scope or boundary-violating distractors first to protect early-question adaptive trajectory.</div>
      </div>
    `;
  };

  window.askAiAboutGmacTrap = function (id) {
    const item = TRAPS_GMAC_36.find(t => t.id === id);
    if (!item) return;
    const ta = document.getElementById("gmac-trap-ai-input");
    const sel = document.getElementById("gmac-trap-ai-select");
    const chId = TRAP_TO_CHAPTER[id] || (item.sec === "QR" ? "gmac_qr_alg" : (item.sec === "DI" ? "gmac_di_ds" : "gmac_vr_na"));
    if (sel) sel.value = chId;
    if (ta) {
      ta.value = `[${item.title}] Trap: ${item.trap} — Explain the step-by-step elimination strategy and give a quick verification check.`;
      ta.focus();
    }
    window.diagnoseGmacChapterTrap();
  };

  // Native Tab 3: 100% GMAC / GOALisB 805 / OG / EA Verbal Studio (CR & RC Only — Zero CAT/TITA/SC)
  const VR_PILLARS = [
    {
      id: "gmac_vr_na",
      title: "Critical Reasoning: Necessary Assumptions (Negation Test)",
      focusMeta: "3–4 Qs per Section • Negation Test • Essential Defender Links",
      ogMeta: "OG 2025–26 Verbal Bank • Necessary vs. Sufficient Assumption Distinction",
      eaMeta: "EA Verbal (14 Qs • 30m) • Core Premise-to-Conclusion Bridge",
      overview: [
        "Necessary Assumption questions ask for an unstated premise that MUST be true for the author's conclusion to hold. Unlike Sufficient Assumptions, Necessary Assumptions are modest, essential links—often ruling out a fatal objection ('Defender' assumptions).",
        "Concept Bridge (The Negation Test): Logically negate the candidate answer choice ('some' -> 'none'; 'will' -> 'may not'; 'all' -> 'not all'). If the negated statement destroys the argument's conclusion, that choice is the required Necessary Assumption."
      ],
      examples: [
        {
          q: "Argument: City X's new bike lanes reduced downtown car congestion by 18% this year. Therefore, building identical bike lanes in City Y will similarly reduce City Y's downtown congestion.",
          steps: [
            "Identify Gap: City X's outcome is projected onto City Y without confirming comparable commuter conditions.",
            "Negation Test on 'City Y commuters do not face severe weather or terrain barriers absent in City X': If negated (City Y DOES face severe barriers preventing bike commuting), the conclusion collapses -> Valid Necessary Assumption."
          ]
        }
      ],
      drills: [
        {
          stem: "Editorial: Local bookstores saw a 12% rise in print fiction sales after launching evening author readings. Clearly, hosting evening author events boosts print fiction sales. Which is an assumption on which the argument depends?",
          opts: [
            "Print fiction sales did not rise by 12% across the entire country during the same period due to a major book-to-film trend.",
            "Evening author readings are more profitable than weekend children's workshops.",
            "Most attendees at evening author readings had never purchased print fiction before.",
            "Online retailers cannot replicate the atmosphere of live author events.",
            "Nonfiction sales at local bookstores remained flat during the same period."
          ],
          ans: 0,
          exp: "Negate (A): If print fiction sales rose 12% nationwide due to a film trend, the local rise cannot be attributed to evening readings—destroying the causal conclusion."
        }
      ]
    },
    {
      id: "gmac_vr_sa",
      title: "Critical Reasoning: Sufficient Assumptions (Formal Logic)",
      focusMeta: "2–3 Qs per Section • Conditional Chains • 100% Conclusion Guarantee",
      ogMeta: "OG Verbal Bank • 'If Added to Premises, Conclusion Follows Logically'",
      eaMeta: "EA Verbal • Deductive Bridge & Contrapositive Rules",
      overview: [
        "Sufficient Assumption stems ask: 'The conclusion follows logically if which one of the following is assumed?' Here, you want a strong rule that locks the premises to the conclusion with zero remaining doubt.",
        "Concept Bridge: Spot any new term appearing in the conclusion that was absent from the premises—the correct Sufficient Assumption almost always connects that exact premise term to the new conclusion term."
      ],
      examples: [
        {
          q: "Premise: Every division that passed the Q3 audit uses automated ledger checks. Conclusion: Therefore, the Logistics division does not pass the Q3 audit.",
          steps: [
            "Premise structure: Passed Q3 Audit -> Automated Ledger Checks (Contrapositive: No Automated Checks -> Did Not Pass).",
            "Missing Sufficient Link: 'The Logistics division does not use automated ledger checks.'"
          ]
        }
      ],
      drills: [
        {
          stem: "All employees eligible for the executive fellowship have completed at least two cross-border rotations. Priya has worked exclusively in the Mumbai office since joining the firm. Which conclusion follows logically?",
          opts: [
            "Priya will be selected for a cross-border rotation next quarter.",
            "Priya is not eligible for the executive fellowship.",
            "Most employees in the Mumbai office are ineligible for the fellowship.",
            "Completing two cross-border rotations guarantees fellowship selection.",
            "Priya has been with the firm for fewer than two years."
          ],
          ans: 1,
          exp: "Eligible -> >=2 rotations. Priya has 0 rotations (contrapositive trigger) => Priya is not eligible."
        }
      ]
    },
    {
      id: "gmac_vr_wk",
      title: "Critical Reasoning: Weaken, Strengthen & Logical Flaw",
      focusMeta: "5–6 Qs per Section • Alternative Cause • Sampling & Baseline Traps",
      ogMeta: "OG Verbal Bank • Causal, Statistical & Plan-Evaluation Stems",
      eaMeta: "EA Verbal • High-Frequency Executive Decision Audits",
      overview: [
        "Weaken, Strengthen, and Flaw questions represent the largest share of GOALisB 805 Critical Reasoning. Over 60% of stimuli rely on a causal leap (correlation -> causation), a biased sample, or a percentage-vs-raw-number shift.",
        "Concept Bridge: To Weaken a causal claim, introduce an Alternative Cause (Z caused Y) or show Reverse Causality (Y caused X). To Strengthen, rule out alternative causes or show that where X is absent, Y is also absent."
      ],
      examples: [
        {
          q: "Claim: Firms adopting 4-day workweeks reported 15% higher revenue per employee, proving shorter weeks boost productivity.",
          steps: [
            "Primary Flaw / Weakener: Self-selection bias—only firms already experiencing surging demand and high margins could afford to trial a 4-day week."
          ]
        }
      ],
      drills: [
        {
          stem: "A pharmaceutical study found that adults taking daily Vitamin D supplements had 30% fewer winter respiratory infections than non-users, concluding Vitamin D prevents infection. Which finding most seriously weakens the conclusion?",
          opts: [
            "Vitamin D supplements are inexpensive and widely available without a prescription.",
            "Adults who take daily supplements are significantly more likely to exercise regularly and get annual flu vaccinations than non-users.",
            "Some winter respiratory infections are viral rather than bacterial.",
            "The study tracked participants across three consecutive winter seasons.",
            "High doses of Vitamin D can cause mild side effects in a small fraction of patients."
          ],
          ans: 1,
          exp: "(B) introduces strong confounding variables (regular exercise and flu vaccinations) among supplement users, offering an alternative cause for lower infection rates."
        }
      ]
    },
    {
      id: "gmac_vr_bf",
      title: "Critical Reasoning: Boldface Structure, Evaluate & Paradox",
      focusMeta: "3–4 Qs per Section • Argument Role Mapping • Discrepancy Resolution",
      ogMeta: "OG 705+ Verbal Discriminators • Intermediate Conclusion vs. Premise",
      eaMeta: "EA Verbal • Upper-Stage Adaptive Discriminators",
      overview: [
        "Boldface, Evaluate-the-Argument, and Resolve-the-Paradox questions appear heavily in the upper scoring tiers (685–805). Boldface tests pure structural function rather than factual truth.",
        "Concept Bridge: On Evaluate questions, apply the 'Variance Test'—a useful question must yield one answer ('Yes') that strengthens the conclusion and an opposite answer ('No') that weakens it."
      ],
      examples: [
        {
          q: "Paradox: Luxury watchmaker Vesper raised retail prices by 25% yet unit sales volume increased by 18% the following quarter.",
          steps: [
            "Resolution: Raising prices repositioned the watches into the ultra-luxury gifting tier, attracting high-net-worth buyers who previously viewed the brand as mid-market."
          ]
        }
      ],
      drills: [
        {
          stem: "Although a regional airline cut ticket prices by 20% on all routes, its total passenger load factor fell from 82% to 74%. Which statement best resolves this discrepancy?",
          opts: [
            "Fuel prices declined by 10% during the same quarter.",
            "Competitors matched the 20% fare cut while the airline simultaneously replaced its 120-seat jets with 180-seat aircraft.",
            "Business travelers generally book flights closer to departure than leisure travelers.",
            "The airline's online booking portal experienced brief maintenance downtime.",
            "Customer satisfaction scores improved slightly following the fare reduction."
          ],
          ans: 1,
          exp: "Load factor = Seats Sold / Total Seat Capacity. Increasing aircraft capacity by 50% (120 -> 180 seats) while competitors matched fares caused capacity to outpace passenger growth."
        }
      ]
    },
    {
      id: "gmac_vr_rc1",
      title: "Reading Comprehension: Main Idea, Passage Structure & Tone",
      focusMeta: "2 Passages (6–7 Qs) • Pivot Tracking ('However' / 'Yet') • Author Attitude",
      ogMeta: "OG RC Bank • Business, Economics, Natural & Social Science Passages",
      eaMeta: "EA Verbal • Dense Passage Synthesis Under 2-Min/Q Pace",
      overview: [
        "GOALisB 805 Reading Comprehension pairs 250–350 word academic or business passages with 3 to 4 questions. Sentences are never tested for grammar—every question tests structural synthesis, authorial perspective, or inference.",
        "Concept Bridge: Read for structure, not trivia. Note Paragraph 1's conventional view, flag the transition pivot ('However', 'Recent studies challenge...'), and capture the author's qualifying adjectives."
      ],
      examples: [
        {
          q: "Structure Drill: Paragraph 1 outlines classical price-elasticity models; Paragraph 2 introduces behavioral anchoring; Paragraph 3 synthesizes when each applies.",
          steps: [
            "Primary Purpose: Reconcile two competing pricing frameworks by specifying the market conditions under which each holds."
          ]
        }
      ],
      drills: [
        {
          stem: "Passage Excerpt: 'Early proponents of open-plan offices argued that removing physical barriers would accelerate spontaneous collaboration. Yet longitudinal tracking across 14 corporate headquarters revealed that face-to-face interaction dropped by 70%, replaced by fragmented instant messaging as employees sought acoustic privacy.' What is the primary function of the second sentence?",
          opts: [
            "To prove that instant messaging is more productive than face-to-face meetings.",
            "To present empirical evidence that contradicts the outcome predicted by early advocates.",
            "To recommend redesigning all corporate headquarters with private offices.",
            "To explain why acoustic privacy is unimportant in modern workplaces.",
            "To summarize the historical origins of open-plan office architecture."
          ],
          ans: 1,
          exp: "Introduced by 'Yet', the second sentence provides empirical data directly refuting the prediction stated in the first sentence."
        }
      ]
    },
    {
      id: "gmac_vr_rc2",
      title: "Reading Comprehension: Inference, Detail & Application",
      focusMeta: "2 Passages (6–7 Qs) • Defensible Paraphrase • Avoiding Extreme Modifiers",
      ogMeta: "OG RC Inference Lab • 'Must Be True Based on the Passage'",
      eaMeta: "EA Verbal • Precision Elimination of Out-of-Scope Choices",
      overview: [
        "RC Inference questions require a statement that is 100% supported by the text without going beyond the author's evidence. Incorrect choices routinely exaggerate scope ('all', 'never', 'only') or import outside real-world assumptions.",
        "Concept Bridge: Treat every RC Inference choice like a courtroom exhibit—if you cannot point to the exact sentence in the passage that proves it, eliminate it."
      ],
      examples: [
        {
          q: "Text: 'Unlike deep-sea hydrothermal vents, which sustain chemosynthetic ecosystems independent of sunlight, shallow coral reefs depend on photosynthetic symbionts.'",
          steps: [
            "Valid Inference: Shallow coral reefs cannot thrive indefinitely in total absence of sunlight, whereas hydrothermal vent ecosystems can."
          ]
        }
      ],
      drills: [
        {
          stem: "Passage Excerpt: 'While battery-electric trucks achieve lower per-kilometer energy costs than diesel equivalents on regional routes under 300 km, heavy battery weight currently reduces maximum payload capacity by 12% on long-haul freight corridors.' Which statement is best supported by the excerpt?",
          opts: [
            "Diesel trucks will permanently dominate all commercial freight segments.",
            "Battery-electric trucks have higher per-kilometer energy costs than diesel trucks on 200 km routes.",
            "On routes under 300 km, battery-electric trucks enjoy an energy-cost advantage per kilometer over diesel trucks.",
            "Payload capacity is irrelevant to regional freight operators.",
            "Reducing battery weight by 12% would eliminate all charging delays."
          ],
          ans: 2,
          exp: "Directly supported by the first clause: battery-electric trucks achieve lower per-km energy costs than diesel on regional routes under 300 km."
        }
      ]
    }
  ];

  if (window.GMAC_CHAPTER_BANKS) {
    VR_PILLARS.forEach(p => {
      const b = window.GMAC_CHAPTER_BANKS[p.id];
      if (b) { p.examples = b.examples; p.drills = b.drills; }
    });
  }

  window._GMAC_VR_IDX = 0;
  window._GMAC_VR_MODE = "theory";
  window._GMAC_VR_ANS = {};

  const _gmatVrSixPillars = (modObj, idx) => {
    const guides = [
      [
        modObj.overview[0],
        modObj.overview[1],
        "[Cluster A: Defender Assumptions (Ruling Out Alternative Causes)] Eliminating external confounders that would invalidate a causal conclusion. [Cluster B: Bridge Assumptions (Connecting Premise to New Conclusion Term)] Supplying the unstated link between evidence and claim. [Cluster C: Plan-Feasibility Assumptions] Confirming no fatal obstacle blocks the proposed policy.",
        "(i) Negation Test Law: Logically negate the candidate choice ('some' -> 'none'; 'will' -> 'may not'); if the conclusion collapses, the choice is a Necessary Assumption. (ii) Modesty Law: Necessary assumptions are minimal essential requirements, rarely sweeping 'all/always' claims.",
        "Trap 1 — Picking a Sufficient Overkill Statement That Guarantees the Conclusion Instead of One Required by It. Guardrail: Apply the Negation Test strictly. | Trap 2 — Out-of-Scope Industry Comparisons.",
        "Target Pace: 1.8–2.0 mins/CR (23 VR questions in 45 mins, zero Sentence Correction on GOALisB 805)."
      ],
      [
        modObj.overview[0],
        modObj.overview[1],
        "[Cluster A: Formal Conditional Chains (A -> B -> C)] Linking multi-step premises deductively. [Cluster B: Contrapositive Triggers (~B -> ~A)] Deriving guaranteed negative conclusions. [Cluster C: Exclusive Set & Quantifier Bridges] Connecting 'All X are Y' with 'No Y is Z'.",
        "(i) Sufficient Bridge Law: Premise + Sufficient Assumption => 100% Deductive Certainty of Conclusion. (ii) Contrapositive Law: 'If A then B' is identical to 'If not B then not A' (never 'If B then A').",
        "Trap 1 — Reversing Conditional Direction (Inferring 'If B then A' from 'All A are B'). Guardrail: Write arrows A -> B on your scratchpad. | Trap 2 — Choosing a Weakened Partial Link That Leaves Loopholes.",
        "Target Pace: 1.7–1.9 mins/CR. Spot the unlinked term in the conclusion first and scan choices for that exact term."
      ],
      [
        modObj.overview[0],
        modObj.overview[1],
        "[Cluster A: Causal & Self-Selection Weakening] Exposing third-factor confounders, reverse causality, or biased samples. [Cluster B: Control-Group Strengthening] Demonstrating that where the cause is absent, the effect vanishes. [Cluster C: Statistical & Rate-vs-Count Flaws] Catching shifts between percentages and raw numbers.",
        "(i) Causal Triangulation Law: To prove X -> Y, rule out Z -> {X, Y} and Y -> X. (ii) Polarity Lock Law: Write '+S' or '-W' on your scratchpad before reading choices to prevent polarity flips.",
        "Trap 1 — Falling for a Vivid Weakener on a Strengthen Question (or Vice Versa). Guardrail: Mark +S / -W before scanning options. | Trap 2 — Confusing Rate Per Mile/Capita with Absolute Totals.",
        "Target Pace: 1.8–2.0 mins/CR. Eliminate choices that discuss unrelated time periods or unlinked competitor benchmarks."
      ],
      [
        modObj.overview[0],
        modObj.overview[1],
        "[Cluster A: Boldface Structural Role Mapping] Distinguishing Main Conclusion, Intermediate Conclusion, Supporting Premise, and Opposing Concession. [Cluster B: Evaluate-the-Argument Variance Test] Selecting the question whose 'Yes' vs 'No' answers swing conclusion validity. [Cluster C: Resolve-the-Paradox Reconciliation] Explaining two conflicting facts simultaneously.",
        "(i) 'Therefore' Direction Law: Between two boldfaced claims A and B, whichever follows 'Therefore' is the Conclusion supported by the other. (ii) Simultaneous Paradox Law: A valid resolution must allow BOTH conflicting facts to hold at once.",
        "Trap 1 — Labeling an Intermediate Conclusion as a Pure Premise (or Main Conclusion). Guardrail: Check whether the statement both receives support AND gives support. | Trap 2 — Picking a Paradox Choice That Explains Only Half the Discrepancy.",
        "Target Pace: 2.0–2.3 mins/CR. Boldface and Evaluate dominate the 705–805 adaptive band—map structure before reading choices."
      ],
      [
        modObj.overview[0],
        modObj.overview[1],
        "[Cluster A: Primary Purpose & Main Idea Synthesis] Capturing the central thesis across all paragraphs without getting stuck in Paragraph-1 background. [Cluster B: Rhetorical Function & Paragraph Role] Explaining why the author cites a specific study or historical counterexample. [Cluster C: Author Attitude vs. Cited Critics] Tracking transition pivots ('However', 'Yet', 'Recent findings').",
        "(i) Pivot-Anchor Law: The author's true thesis almost always appears immediately after a contrastive transition ('However', 'Yet', 'Nevertheless'). (ii) Function-Anchor Law: Read the claim sentence right before an example to determine its rhetorical role.",
        "Trap 1 — Attributing a Cited Scholar's View to the Author When the Author Later Rebuts It. Guardrail: Tag claims as [Conventional View] vs. [Author]. | Trap 2 — Choosing Narrow Detail Summaries as the Passage's Primary Purpose.",
        "Target Pace: 2.5 mins active structural read + 1.5 mins/Q (3–4 Qs per passage)."
      ],
      [
        modObj.overview[0],
        modObj.overview[1],
        "[Cluster A: Strict Textual Inference ('Must Be True')] Deriving defensible paraphrases directly entailed by passage premises. [Cluster B: Detail & Quantifier Precision] Auditing 'fewer than 15%', 'only', 'unlike', and comparative bounds. [Cluster C: Analogous Principle Application] Applying a passage's mechanism to a new business or scientific scenario.",
        "(i) Courtroom Warrant Law: Every valid RC Inference choice must be provable from one or two explicit sentences without outside assumptions. (ii) Quantifier Complement Law: 'Fewer than 15% contained X' strictly implies 'Over 85% lacked X'.",
        "Trap 1 — Selecting Choices with Extreme Absolutes ('always', 'never', 'solely', 'permanently') When the Text Is Qualified. Guardrail: Eliminate absolute modifiers immediately. | Trap 2 — True-in-Passage Detail That Answers the Wrong Paragraph.",
        "Target Pace: 1.6–1.9 mins/Q. Verify every inference word-for-word against its anchor sentence."
      ]
    ];
    const paras = guides[idx] || guides[0];
    return typeof window.formatSixPillarBlocks === "function"
      ? window.formatSixPillarBlocks(paras)
      : modObj.overview.map(p => `<p>${p}</p>`).join("");
  };

  const _gmatVrFullElaboration = (modObj, idx) => {
    const examples = modObj.examples || [];
    return `
      ${_gmatVrSixPillars(modObj, idx)}
      ${examples.length ? `
        <div class="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2.5 mt-3">
          <div class="text-[11px] font-extrabold uppercase tracking-wide text-emerald-800">Step-by-Step GMAC Logic Walkthroughs (${examples.length} Solved Examples)</div>
          ${examples.map((ex, i) => `
            <div class="p-3.5 rounded-xl bg-white border border-emerald-200 space-y-1.5 text-xs">
              <div class="font-extrabold text-slate-900">Example ${i + 1}: ${ex.q}</div>
              <ol class="list-decimal list-inside space-y-1 text-slate-700">
                ${(ex.steps || []).map(s => `<li>${s}</li>`).join("")}
              </ol>
            </div>
          `).join("")}
        </div>
      ` : ""}
    `;
  };

  window.renderTab3 = function (el) {
    const host = el || document.getElementById("main-workspace") || document.querySelector("main");
    if (!host) return;
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const m = MODES[mIdx] || MODES[0];
    const mod = VR_PILLARS[window._GMAC_VR_IDX] || VR_PILLARS[0];
    const isTheory = window._GMAC_VR_MODE === "theory";
    const scaleChip = mIdx === 1 ? "OG 2025–26 Verbal Rubric" : (mIdx === 2 ? "EA 100–200 Scale" : "GOALisB 805 Scale");

    host.innerHTML = `
      <div class="space-y-4">
        <div style="background:${m.bannerBg};border:1px solid ${m.bannerBorder};color:${m.bannerColor};" class="px-4 py-2.5 rounded-xl text-xs font-extrabold flex flex-wrap justify-between items-center gap-2">
          <span>${m.bannerText}</span>
          <span>Critical Reasoning &amp; Reading Comprehension Only (Zero SC &bull; 5 Choices A–E)</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-4 space-y-2.5">
            <div class="text-xs font-extrabold uppercase tracking-wider text-indigo-600 px-1">${m.vSide}</div>
            ${VR_PILLARS.map((item, idx) => {
              const act = idx === window._GMAC_VR_IDX;
              const metaTxt = mIdx === 1 ? item.ogMeta : (mIdx === 2 ? item.eaMeta : item.focusMeta);
              return `<button type="button" onclick="window._GMAC_VR_IDX=${idx}; window.renderTab3(); window.scrollTo({top:0,behavior:'smooth'});"
                class="w-full text-left p-4 rounded-2xl border transition cursor-pointer ${act ? 'bg-indigo-50/90 border-indigo-500 shadow-sm' : 'bg-white border-slate-200 hover:border-indigo-400'}">
                <div class="font-extrabold text-sm text-slate-900">${item.title}</div>
                <div class="text-[11px] text-slate-600 mt-1">${metaTxt}</div>
              </button>`;
            }).join("")}
          </div>

          <div class="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
            <div>
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">${m.vBadge} &bull; MODULE ${window._GMAC_VR_IDX + 1} OF 6</div>
              <h2 class="text-xl font-black text-slate-900 mt-0.5">${mod.title}</h2>
            </div>

            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="window._GMAC_VR_MODE='theory'; window.renderTab3();"
                style="background-color:${isTheory ? '#4f46e5' : '#f1f5f9'};color:${isTheory ? '#ffffff' : '#1e293b'};"
                class="px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer">
                Chapter Refresher &amp; Strategy
              </button>
              <button type="button" onclick="window._GMAC_VR_MODE='drills'; window.renderTab3();"
                style="background-color:${!isTheory ? '#4f46e5' : '#f1f5f9'};color:${!isTheory ? '#ffffff' : '#1e293b'};"
                class="px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer">
                Worked Walkthroughs &amp; Official VR Drills (${mod.examples.length + mod.drills.length})
              </button>
            </div>

            ${isTheory ? `
              <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold uppercase text-indigo-600">COMPREHENSIVE VERBAL OVERVIEW &amp; CONCEPT BRIDGE</span>
                  <span class="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold">${scaleChip}</span>
                </div>
                ${_gmatVrFullElaboration(mod, window._GMAC_VR_IDX)}
              </div>
            ` : `
              <div class="space-y-4">
                <div class="text-xs font-extrabold uppercase text-emerald-700">Step-by-Step GMAC Logic Walkthrough</div>
                ${mod.examples.map((ex, i) => `
                  <div class="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2 text-xs">
                    <div class="font-bold text-slate-900">Example ${i + 1}: ${ex.q}</div>
                    <ol class="list-decimal list-inside space-y-1 text-slate-700">
                      ${ex.steps.map(s => `<li>${s}</li>`).join("")}
                    </ol>
                  </div>
                `).join("")}

                <div class="text-xs font-extrabold uppercase text-indigo-700 pt-2">Interactive 5-Choice Verbal Drills (A–E)</div>
                ${mod.drills.map((d, di) => {
                  const key = mod.id + "_" + di;
                  const chosen = window._GMAC_VR_ANS[key];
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
                          return `<button type="button" onclick="window._GMAC_VR_ANS['${key}']=${oi}; window.renderTab3();"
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
      </div>
    `;
  };

  // Tab 4: Mode-Isolated Proctored Simulation
  window.renderTab4 = function (el) {
    const host = el || document.getElementById("main-workspace") || document.querySelector("main");
    if (!host) return;
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const m = MODES[mIdx] || MODES[0];
    const logs = getModeMocks(mIdx);
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const serial = `${m.serialPrefix}-${today}-#${String(logs.length + 1).padStart(2, "0")}`;

    host.innerHTML = `
      <div class="space-y-4">
        <div style="background:${m.bannerBg};border:1px solid ${m.bannerBorder};color:${m.bannerColor};" class="px-4 py-2.5 rounded-xl text-xs font-extrabold flex flex-wrap justify-between items-center gap-2">
          <span>${m.bannerText}</span>
          <span>Mode-Isolated Proctored Engine</span>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-extrabold uppercase">${m.short} &bull; PROCTORED SIMULATION</span>
            <span class="text-xs font-mono text-slate-500">Next Serial ID: <strong>${serial}</strong></span>
          </div>

          <div>
            <h2 class="text-2xl font-black text-slate-900">${m.mockTitle}</h2>
            <p class="text-xs md:text-sm text-slate-600 mt-1">${m.mockDesc}</p>
          </div>

          <div class="flex flex-wrap gap-3">
            <button type="button" onclick="window.selectUnifiedTab(5);"
              class="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-extrabold cursor-pointer">
              Sectional &amp; Sprint Mocks (Tab 5) &rarr;
            </button>
            <button type="button" onclick="if(typeof window.startProctoredMbaMock==='function') window.startProctoredMbaMock(); else alert('Starting ${m.mockTitle} [${serial}]');"
              class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold shadow cursor-pointer">
              &#9654; Start Proctored Mock (${m.qsCount.split(' ')[0]} Qs &bull; ${m.clockStr.split(':')[0]} Mins)
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-400">QUESTION COUNT</div>
              <div class="text-lg font-black text-slate-900 mt-1">${m.qsCount}</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-400">PROCTORED CLOCK</div>
              <div class="text-lg font-black text-amber-600 mt-1">${m.clockStr}</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-400">ACTIVE MODE TRACK</div>
              <div class="text-lg font-black text-emerald-700 mt-1">${m.short}</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-400">LOGGED MOCKS (${m.short})</div>
              <div class="text-lg font-black text-indigo-600 mt-1">${logs.length} Mock(s)</div>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap justify-between items-center gap-3 text-xs">
            <div class="flex items-center gap-2">
              <span class="font-extrabold text-indigo-700 uppercase">GMAC SECTION ORDER:</span>
              <select class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold text-slate-800">
                ${mIdx === 2
                  ? '<option>1. Integrated Reasoning &rarr; Verbal &rarr; Quant (Official EA Fixed Order)</option>'
                  : '<option>1. Quant &rarr; Verbal &rarr; Data Insights (Default)</option><option>2. Verbal &rarr; Data Insights &rarr; Quant</option><option>3. Data Insights &rarr; Quant &rarr; Verbal</option>'}
              </select>
            </div>
            <div class="font-bold text-slate-700">
              ${logs.length ? `Latest ${m.short} Attempt: <span class="text-emerald-700 font-black">${logs[0].score}/${logs[0].maxScore}</span> (${logs[0].serialId || m.id})` : `No ${m.short} mocks logged yet`}
            </div>
          </div>
        </div>
      </div>
    `;
  };

  // Tab 5: Sectional & Speed Sprints
  window.renderTab5 = function (el) {
    const host = el || document.getElementById("main-workspace") || document.querySelector("main");
    if (!host) return;
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const m = MODES[mIdx] || MODES[0];
    const sel = Number(window._SELECTED_SPRINT_IDX || 0);
    const activeSprint = m.sprints[sel] || m.sprints[0];

    host.innerHTML = `
      <div class="space-y-4">
        <div style="background:${m.bannerBg};border:1px solid ${m.bannerBorder};color:${m.bannerColor};" class="px-4 py-2.5 rounded-xl text-xs font-extrabold flex flex-wrap justify-between items-center gap-2">
          <span>${m.bannerText}</span>
          <span>Sectional &amp; Speed Sprint Practice Lab</span>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm">
          <div class="flex flex-wrap justify-between items-start gap-3">
            <div>
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">${m.short} &bull; SECTIONAL &amp; SPRINT PRACTICE LAB</div>
              <h2 class="text-2xl font-black text-slate-900 mt-0.5">Timed Sectional &amp; Speed Sprints (Excluded from Tab 7 Forecaster)</h2>
              <p class="text-xs text-slate-600 mt-1">Drill individual ${m.short} sections under real timers without skewing your Tab 7 full-mock baseline.</p>
            </div>
            <button type="button" onclick="window.selectUnifiedTab(4);"
              class="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-extrabold cursor-pointer">
              &larr; Go to Proctored Mock (Tab 4)
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            ${m.sprints.map((sp, i) => {
              const isSel = i === sel;
              return `<div onclick="window._SELECTED_SPRINT_IDX=${i}; window.renderTab5();"
                class="p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${isSel ? 'bg-indigo-50/70 border-indigo-500 shadow-sm' : 'bg-white border-slate-200 hover:border-indigo-400'}">
                <div>
                  <div class="text-[10px] font-extrabold uppercase text-indigo-600">${sp.tag}</div>
                  <div class="font-black text-sm text-slate-900 mt-1">${sp.title}</div>
                  <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${sp.desc}</p>
                </div>
                <div class="flex justify-between items-center pt-3 mt-3 border-t border-slate-200/70 text-xs font-extrabold">
                  <span class="text-slate-700">${sp.meta}</span>
                  <span class="${isSel ? 'text-indigo-700' : 'text-slate-400'}">${isSel ? 'Selected ✓' : 'Select →'}</span>
                </div>
              </div>`;
            }).join("")}
          </div>

          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap justify-between items-center gap-3">
            <div class="text-xs">
              <div class="font-extrabold text-slate-900">Ready to Launch: ${activeSprint.title}</div>
              <div class="text-slate-500 mt-0.5">Timed drill (${activeSprint.meta}) &bull; Instant explanations &amp; section pacing analytics</div>
            </div>
            <button type="button" onclick="alert('Launching ${activeSprint.title} under ${m.short}...');"
              class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold shadow cursor-pointer">
              &#9654; Launch Selected Sprint (${activeSprint.meta})
            </button>
          </div>
        </div>
      </div>
    `;
  };

  // Tab 6: Full 36-Trap GMAC Clinic (12 QR + 12 DI/IR + 12 VR)
  window.renderTab6 = function (el) {
    const host = el || document.getElementById("main-workspace") || document.querySelector("main");
    if (!host) return;
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const m = MODES[mIdx] || MODES[0];
    const flt = window._TRAP_FILTER || "ALL";
    const defused = getDefusedSet();
    const shown = flt === "ALL" ? TRAPS_GMAC_36 : TRAPS_GMAC_36.filter(t => t.sec === flt);
    const midLabel = mIdx === 2 ? "IR" : "DI";

    host.innerHTML = `
      <div class="space-y-4">
        <div style="background:${m.bannerBg};border:1px solid ${m.bannerBorder};color:${m.bannerColor};" class="px-4 py-2.5 rounded-xl text-xs font-extrabold flex flex-wrap justify-between items-center gap-2">
          <span>${m.bannerText}</span>
          <span>GMAC Adaptive &amp; Unanswered-Penalty Shield</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div>
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-rose-600">GMAC ADAPTIVE &amp; UNANSWERED-PENALTY SHIELD (${m.short})</div>
              <h2 class="text-xl font-black text-slate-900 mt-0.5">Trap Doctor Clinic (36 High-Frequency Traps &bull; 12 Per Section)</h2>
              <p class="text-xs text-slate-600 mt-1">Mastered &amp; Defused: <strong>${defused.size} / 36</strong> traps across QR, ${midLabel}, VR.</p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              ${["ALL", "QR", "DI", "VR"].map(code => {
                const active = flt === code;
                const dispCode = (mIdx === 2 && code === "DI") ? "IR" : code;
                const lbl = code === "ALL" ? "All Sections (36 Traps)" : `${dispCode} (12 Traps)`;
                return `<button type="button" onclick="window._TRAP_FILTER='${code}'; window.renderTab6();"
                  style="background-color:${active ? '#e11d48' : '#f1f5f9'};color:${active ? '#ffffff' : '#1e293b'};"
                  class="px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer">
                  ${lbl}
                </button>`;
              }).join("")}
              <button type="button" onclick="window.resetGmacDefusedTraps();"
                class="px-3.5 py-1.5 rounded-full bg-white border border-slate-300 text-slate-700 text-xs font-extrabold cursor-pointer">
                &#8635; Reset Traps
              </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[640px] overflow-y-auto pr-1">
              ${shown.map(item => {
                const isDone = defused.has(item.id);
                const secBadge = (mIdx === 2 && item.sec === "DI") ? "IR" : item.sec;
                return `
                  <div class="p-4 rounded-xl border space-y-2 text-xs ${isDone ? 'bg-emerald-50/60 border-emerald-300' : 'bg-slate-50 border-slate-200'}">
                    <div class="flex items-center justify-between gap-2">
                      <span class="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-extrabold text-[10px]">${secBadge}</span>
                      <button type="button" onclick="window.toggleGmacTrapDefused('${item.id}');"
                        class="px-2.5 py-1 rounded-lg border text-[11px] font-extrabold cursor-pointer ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300'}">
                        ${isDone ? '✓ Defused' : 'Mark Defused'}
                      </button>
                    </div>
                    <div class="font-extrabold text-slate-900 text-sm">${item.title}</div>
                    <div class="text-rose-700"><strong>Trap:</strong> ${item.trap}</div>
                    <div class="text-slate-600"><strong>Why It Happens:</strong> ${item.why}</div>
                    <div class="text-emerald-700"><strong>99th %ile Antidote:</strong> ${item.fix}</div>
                    <div class="pt-1">
                      <button type="button" onclick="window.askAiAboutGmacTrap('${item.id}');"
                        class="text-indigo-600 hover:underline font-extrabold text-[11px] cursor-pointer">
                        Ask AI Doubt Doctor &rarr;
                      </button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div class="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm text-xs">
            <div class="text-[11px] font-extrabold uppercase text-indigo-600">SOCRATIC AI TUTOR</div>
            <h3 class="text-lg font-black text-slate-900">AI Doubt &amp; Trap Breakdown</h3>
            <p class="text-slate-600">Click any trap card's <strong>Ask AI Doubt Doctor</strong> link or paste your own ${m.short} (QR, ${midLabel}, or VR) question below.</p>
            <label class="block font-bold text-slate-700 pt-1">Chapter &amp; Section Focus (All 16 Modules)</label>
            <select id="gmac-trap-ai-select" class="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-semibold text-xs">
              <optgroup label="Quantitative Reasoning (5 Chapters)">
                <option value="gmac_qr_alg">QR 1 — Algebraic Modeling, Quadratics &amp; Inequalities</option>
                <option value="gmac_qr_rates">QR 2 — Rates, Work, Mixtures &amp; Weighted Averages</option>
                <option value="gmac_qr_num">QR 3 — Number Properties, Primes &amp; Remainders</option>
                <option value="gmac_qr_comb">QR 4 — Combinatorics, Probability &amp; Overlapping Sets</option>
                <option value="gmac_qr_func">QR 5 — Functions, Sequences &amp; Compound Growth</option>
              </optgroup>
              <optgroup label="${midLabel} — ${mIdx === 2 ? 'Integrated Reasoning' : 'Data Insights'} (5 Chapters)">
                <option value="gmac_di_ds">${midLabel} 1 — Data Sufficiency (Value &amp; Yes/No AD/BCE)</option>
                <option value="gmac_di_msr">${midLabel} 2 — Multi-Source Reasoning (Cross-Tab Synthesis)</option>
                <option value="gmac_di_tpa">${midLabel} 3 — Two-Part Analysis (Coupled Grids)</option>
                <option value="gmac_di_gi">${midLabel} 4 — Graphics Interpretation (Scatter, Bubble &amp; Trends)</option>
                <option value="gmac_di_ta">${midLabel} 5 — Table Analysis (Sortable Spreadsheet Inference)</option>
              </optgroup>
              <optgroup label="Verbal Reasoning (6 Chapters — CR &amp; RC)">
                <option value="gmac_vr_na">VR 1 — CR: Necessary Assumptions (Negation Test)</option>
                <option value="gmac_vr_sa">VR 2 — CR: Sufficient Assumptions (Formal Logic)</option>
                <option value="gmac_vr_wk">VR 3 — CR: Weaken, Strengthen &amp; Logical Flaw</option>
                <option value="gmac_vr_bf">VR 4 — CR: Boldface, Evaluate &amp; Paradox</option>
                <option value="gmac_vr_rc1">VR 5 — RC: Main Idea, Structure &amp; Author Tone</option>
                <option value="gmac_vr_rc2">VR 6 — RC: Inference, Detail &amp; Application</option>
              </optgroup>
            </select>
            <textarea id="gmac-trap-ai-input" rows="5" placeholder="Paste any ${m.short} (QR, ${midLabel}, or VR) question here..." class="w-full p-2.5 rounded-xl border border-slate-300"></textarea>
            <button type="button" onclick="window.diagnoseGmacChapterTrap();"
              class="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold cursor-pointer">
              Diagnose Trap &amp; Solve Step-by-Step
            </button>
            <div id="gmac-trap-ai-out" class="hidden p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-950 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;
  };

  // Tab 7: Mode-Isolated Score & Target Forecaster
  window.renderTab7 = function (el) {
    const host = el || document.getElementById("main-workspace") || document.querySelector("main");
    if (!host) return;
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const m = MODES[mIdx] || MODES[0];
    const logs = getModeMocks(mIdx);

    const qr = Number(window._T7_S1 || 82);
    const vr = Number(window._T7_S2 || 81);
    const di = Number(window._T7_S3 || 80);
    const norm = Math.max(0, Math.min(1, ((qr + vr + di) - 180) / 90));

    let scoreTxt = "", pctTxt = "", tierTxt = "";
    if (mIdx === 0) {
      const sc = Math.min(805, Math.max(205, Math.round((205 + norm * 600 - 5) / 10) * 10 + 5));
      scoreTxt = `${sc} / 805`;
      pctTxt = `${Math.min(99.9, Math.max(1, Math.round((25 + norm * 74.8) * 10) / 10))} %ile`;
      tierTxt = sc >= 715 ? "Harvard / Stanford GSB / Wharton / Sloan Tier" : (sc >= 665 ? "INSEAD / LBS / Booth / Kellogg / ISB PGP Tier" : "Top-25 Global MBA / IIM PGPX Zone");
    } else if (mIdx === 1) {
      const pct = Math.round(50 + norm * 50);
      scoreTxt = `${pct}% OG`;
      pctTxt = pct >= 85 ? "Hard Band Ready" : (pct >= 70 ? "Medium Band Solid" : "Foundation Build");
      tierTxt = "Core Syllabus & Topic Mastery 2025–26 Mastery Readiness";
    } else {
      const ea = Math.min(200, Math.max(100, Math.round(100 + norm * 100)));
      scoreTxt = `${ea} / 200 EA`;
      pctTxt = ea >= 155 ? "92nd %ile EMBA" : (ea >= 150 ? "82nd %ile EMBA" : "Developing EA");
      tierTxt = ea >= 152 ? "Wharton EMBA / Columbia EMBA / ISB PGPpro Ready" : "Target 152+ for Top Executive MBA Programs";
    }

    const greEq = Math.min(340, Math.max(260, Math.round(260 + norm * 80)));
    const greUrl = location.hostname === "127.0.0.1" ? "http://127.0.0.1:8007?dual_pass_sync=1" : "https://gre-engine-cloud.onrender.com?dual_pass_sync=1";

    host.innerHTML = `
      <div class="space-y-4">
        <div style="background:${m.bannerBg};border:1px solid ${m.bannerBorder};color:${m.bannerColor};" class="px-4 py-2.5 rounded-xl text-xs font-extrabold flex flex-wrap justify-between items-center gap-2">
          <span>${m.bannerText}</span>
          <span>Mode-Isolated Forecaster (${logs.length} ${m.short} Mocks Logged)</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <div class="text-[11px] font-extrabold uppercase text-indigo-600">${m.scaleName}</div>
            <h2 class="text-xl font-black text-slate-900">Score, Percentile &amp; Target Forecaster</h2>
            <p class="text-xs text-slate-600">Isolated strictly to <strong>${m.short}</strong>. Sync Mock pulls exclusively from logged <strong>${m.short}</strong> attempts.</p>

            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="alert('Target ${scoreTxt} locked for ${m.short}!');"
                class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold cursor-pointer">
                Set ${m.short} Target
              </button>
              <button type="button" onclick="window.syncActiveModeForecasterOnly();"
                class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer">
                &#8635; Sync ${m.short} Mock
              </button>
            </div>

            ${[
              { key: "_T7_S1", lbl: m.s1, val: qr },
              { key: "_T7_S2", lbl: m.s2, val: vr },
              { key: "_T7_S3", lbl: m.s3, val: di }
            ].map(s => `
              <div class="space-y-1 pt-1">
                <div class="flex justify-between text-xs font-bold text-slate-800">
                  <span>${s.lbl}</span>
                  <span>${s.val} / 90</span>
                </div>
                <input type="range" min="60" max="90" value="${s.val}"
                  oninput="window['${s.key}']=Number(this.value); window.renderTab7();"
                  class="w-full accent-indigo-600 cursor-pointer" />
              </div>
            `).join("")}
          </div>

          <div class="lg:col-span-7 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div class="text-[10px] font-extrabold uppercase text-slate-400">TARGET PREVIEW (${m.short})</div>
                <div class="text-2xl font-black text-indigo-600 mt-1">${scoreTxt}</div>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div class="text-[10px] font-extrabold uppercase text-slate-400">BENCHMARK STANDING</div>
                <div class="text-2xl font-black text-emerald-600 mt-1">${pctTxt}</div>
              </div>
              <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div class="text-[10px] font-extrabold uppercase text-slate-400">PROGRAM READINESS</div>
                <div class="text-xs font-extrabold text-slate-900 mt-1.5">${tierTxt}</div>
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm text-xs flex flex-wrap justify-between items-center gap-2">
              <div>
                <div class="text-[10px] font-extrabold uppercase text-indigo-600">MODE-ISOLATED MOCK LOG (${m.short})</div>
                <div class="text-sm font-black text-slate-900 mt-0.5">
                  ${logs.length ? `Latest Logged ${m.short} Score: ${logs[0].score} / ${logs[0].maxScore} (${logs.length} attempt(s))` : `0 ${m.short} Mocks Logged Yet (Complete a Tab 4 simulation under ${m.short})`}
                </div>
              </div>
            </div>

            <div style="background:linear-gradient(135deg,#eef2ff,#ecfdf5);border:1px solid #a5b4fc;" class="p-4 rounded-2xl flex flex-wrap justify-between items-center gap-3 text-xs">
              <div>
                <div class="text-[10px] font-extrabold uppercase text-indigo-700">GLOBAL GRAD SUITE &bull; GMAC GMAT &harr; ETS GRE CONCORDANCE</div>
                <div class="text-sm font-black text-slate-900 mt-0.5">GOALisB 805 ${Math.min(805, Math.max(205, Math.round((205 + norm * 600 - 5) / 10) * 10 + 5))} / 805 &asymp; Equivalent ETS GRE: <span class="text-emerald-700">${greEq} / 340</span></div>
              </div>
              <a href="${greUrl}" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-extrabold no-underline">Compare in GRE Portal &rarr;</a>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  window.syncActiveModeForecasterOnly = function () {
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const m = MODES[mIdx] || MODES[0];
    const logs = getModeMocks(mIdx);
    if (!logs.length) {
      alert(`No logged mocks found for ${m.short}.\nTab 7 is strictly isolated to the selected mode—complete a simulation in Tab 4 under "${m.short}" first.`);
      return;
    }
    const pct = logs[0].maxScore ? (Number(logs[0].score) / Number(logs[0].maxScore)) : 0.7;
    const scaled = Math.min(90, Math.max(60, Math.round(60 + pct * 30)));
    window._T7_S1 = scaled; window._T7_S2 = scaled; window._T7_S3 = scaled;
    window.renderTab7();
  };

  // Defined helper functions (fixing the ReferenceErrors!)
  function applyHighContrastPillStyles(tabNum, modeIdx) {
    document.querySelectorAll("button").forEach(btn => {
      const t = (btn.textContent || "").trim();
      if (/^[1-7]\.\s/.test(t)) {
        const num = Number(t[0]);
        const isAct = num === tabNum;
        btn.classList.remove("bg-indigo-600", "text-white", "bg-white", "text-slate-700");
        btn.style.setProperty("background-color", isAct ? "#4f46e5" : "#ffffff", "important");
        btn.style.setProperty("color", isAct ? "#ffffff" : "#1e293b", "important");
        btn.style.setProperty("border-color", isAct ? "#4f46e5" : "#cbd5e1", "important");
        btn.style.setProperty("box-shadow", isAct ? "0 4px 10px rgba(79,70,229,0.28)" : "none", "important");
      }
      if (t.includes("Focus Official") || t.includes("Core Syllabus (OG-Aligned)") || t.includes("Executive Assessment (EA)")) {
        const mNum = t.includes("Core Syllabus") ? 1 : (t.includes("Executive Assessment") ? 2 : 0);
        const isAct = mNum === modeIdx;
        btn.classList.remove("bg-indigo-600", "text-white", "bg-white", "text-slate-700");
        btn.style.setProperty("background-color", isAct ? "#4f46e5" : "#ffffff", "important");
        btn.style.setProperty("color", isAct ? "#ffffff" : "#1e293b", "important");
        btn.style.setProperty("border-color", isAct ? "#4f46e5" : "#cbd5e1", "important");
        btn.querySelectorAll("span").forEach(sp => {
          sp.style.setProperty("color", isAct ? "#e0e7ff" : "#64748b", "important");
        });
      }
      if (/^(🌙\s*)?Dark Mode$/i.test(t) || /^(☀️\s*)?Light Mode$/i.test(t)) {
        btn.remove();
      }
    });
  }

  function syncHeaderSpecBar(mIdx) {
    const m = MODES[mIdx] || MODES[0];
    document.querySelectorAll("header div").forEach(el => {
      if (el.children.length === 0) {
        const st = (el.textContent || "").trim();
        if (st.startsWith("QR (21 Qs") || st.startsWith("GOALisB 805 Exam Simulator •") || st.startsWith("Core Syllabus & Topic Mastery •") || st.startsWith("GOALisB 200 Executive Track •")) {
          if (el.textContent !== m.sectionsLine) el.textContent = m.sectionsLine;
        }
      }
      const t = (el.textContent || "").trim();
      if (t.startsWith("Exam Sections:") && el.className.includes("justify-between")) {
        if (el.dataset.lastSpecMode !== String(mIdx)) {
          el.dataset.lastSpecMode = String(mIdx);
          el.innerHTML = `
            <div><strong class="text-indigo-700">Exam Sections:</strong> <span class="text-slate-700">${m.sectionsLine}</span></div>
            <div class="flex flex-wrap items-center gap-4 text-[11px]">
              <span><strong class="text-emerald-700">Pattern:</strong> ${m.patternLine}</span>
              <span><strong class="text-amber-700">Marking:</strong> ${m.markingLine}</span>
            </div>
          `;
        }
      }
    });
  }

  function decorateTab3ForActiveMode() {
    const ws = document.getElementById("main-workspace") || document.querySelector("main");
    if (!ws || Number(window._ACTIVE_TAB || 1) !== 3) return;
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const m = MODES[mIdx] || MODES[0];

    const oldDupBanner = document.getElementById("gmac-tab3-mode-banner"); if (oldDupBanner) oldDupBanner.remove();

    ws.querySelectorAll("div, span").forEach(node => {
      if (node.children.length > 0) return;
      const txt = (node.textContent || "").trim();
      if (
        txt === "GMAT VERBAL REASONING MODULES (7 CHAPTERS)" ||
        txt === "GMAT™ FOCUS VERBAL STUDIO (23 Qs • 45m • ZERO SC)" ||
        txt === "Core Syllabus & Topic Mastery (OG) VERBAL BANK (CR & RC)" ||
        txt === "GMAC® EXECUTIVE ASSESSMENT (EA) VERBAL (14 Qs • 30m)"
      ) {
        if (node.textContent !== m.vSide) node.textContent = m.vSide;
      }
      if (/^(GMAT VERBAL STUDIO|GMAT™ FOCUS VERBAL|GMAC® OG VERBAL|GMAC® EA VERBAL)\s*\(CR & RC/i.test(txt)) {
        const suffix = txt.includes("• MODULE") ? txt.slice(txt.indexOf("• MODULE")) : "";
        const nextTxt = suffix ? `${m.vBadge} ${suffix}` : m.vBadge;
        if (node.textContent !== nextTxt) node.textContent = nextTxt;
      }
    });
  }

  // Unified 1-to-7 Tab Router
  window.selectUnifiedTab = function (tabNum) {
    const t = Math.min(7, Math.max(1, Number(tabNum || 1)));
    window._ACTIVE_TAB = t;
    window._ACTIVE_TAB_NUM = t;
    const oldPgMount = document.getElementById("pgStudioLiveMount");
    if (oldPgMount && t >= 3) oldPgMount.remove();

    const ws = document.getElementById("main-workspace") || document.querySelector("main") || document.getElementById("tab-content");
    if (ws) ws.id = "main-workspace";
    const fn = window["renderTab" + t];
    if (typeof fn === "function") fn(ws);
    if (t === 3) decorateTab3ForActiveMode();
    window.scrollTo({ top: 0, behavior: "instant" });
    applyHighContrastPillStyles(t, Number(window._ACTIVE_MODE_IDX || 0));
  };

  window.switchTab = function (k) {
    const num = typeof k === "number" ? k : Number(String(k).replace(/\D/g, "")) || 1;
    window.selectUnifiedTab(num);
  };

  window.selectExamMode = function (idx) {
    const mIdx = Math.min(2, Math.max(0, Number(idx || 0)));
    window._ACTIVE_MODE_IDX = mIdx;
    if (typeof window.renderCleanHeader === "function") window.renderCleanHeader();
    syncHeaderSpecBar(mIdx);
    window.selectUnifiedTab(window._ACTIVE_TAB || 1);
  };

  // Capture-phase listener guarantees Tabs 1–7 & Modes 0–2 always fire cleanly
  if (!window._gmacCaptureInstalled) {
    document.addEventListener("click", function (e) {
      const btn = e.target && e.target.closest ? e.target.closest("button") : null;
      if (!btn) return;
      const t = (btn.textContent || "").trim();

      const tabMatch = t.match(/^([1-7])\.\s/);
      if (tabMatch) {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.selectUnifiedTab(Number(tabMatch[1]));
        return;
      }

      if (t.includes("Focus Official") || t.includes("Core Syllabus (OG-Aligned)") || t.includes("Executive Assessment (EA)")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const mIdx = t.includes("Core Syllabus") ? 1 : (t.includes("Executive Assessment") ? 2 : 0);
        window.selectExamMode(mIdx);
        return;
      }
    }, true);
    window._gmacCaptureInstalled = true;
  }

  function keepHeaderAndPillsLocked() {
    document.documentElement.classList.remove("dark");
    const isDual = localStorage.getItem("goalisb_pro_global_bundle_v1") === "PRO";
    const mIdx = Number(window._ACTIVE_MODE_IDX || 0);
    const tNum = Number(window._ACTIVE_TAB || 1);

    document.querySelectorAll("header button").forEach(btn => {
      const t = (btn.textContent || "").trim();
      if (isDual && t.includes("Dual Pass Active")) {
        btn.disabled = true;
        btn.style.pointerEvents = "none";
        btn.style.cursor = "default";
      }
      /* Exit / Logout delegated to triggerGoalisbLogout */
    });

    syncHeaderSpecBar(mIdx);
    applyHighContrastPillStyles(tNum, mIdx);
  }

  setInterval(keepHeaderAndPillsLocked, 250);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("DOMContentLoaded", () => {
    window.scrollTo(0, 0);
    window.selectUnifiedTab(1);
  });
  setTimeout(() => {
    window.selectUnifiedTab(window._ACTIVE_TAB || 1);
  }, 150);
})();


;(function installCleanExitLogoutModal() {
  if (window.__goalisbCleanLogoutInstalled) return;
  window.__goalisbCleanLogoutInstalled = true;

  window.triggerGoalisbLogout = function (e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
    }
    if (typeof closeExamOverlay === "function") {
      try { closeExamOverlay(false); } catch (_) {}
    }

    var isGre = /GRE/i.test(document.title || "") || window.location.port === "8007";
    var portalTitle = isGre ? "GRE Master (260–340)" : "GMAT Master (205–805)";
    var savedName = "Student";
    try {
      var prof = JSON.parse(localStorage.getItem("ipm_user_profile") || localStorage.getItem("goalisb_exam_prep_profile_v1") || "null");
      if (prof && prof.name) savedName = prof.name;
      else if (localStorage.getItem("goalisb_candidate_name")) savedName = localStorage.getItem("goalisb_candidate_name");
    } catch (_) {}

    var isDual = localStorage.getItem("goalisb_pro_global_bundle_v1") === "PRO";
    var isPro = isDual || localStorage.getItem("goalisb_pro_plan_gre_v1") === "PRO" || localStorage.getItem("goalisb_pro_plan_gmat_v1") === "PRO";

    var ov = document.getElementById("goalisb-auth-logout-modal");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "goalisb-auth-logout-modal";
      document.body.appendChild(ov);
    }
    ov.setAttribute("style", "position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,0.85);backdrop-filter:blur(4px);display:flex !important;align-items:center;justify-content:center;padding:20px;");
    ov.innerHTML =
      '<div style="max-width:450px;width:100%;background:#ffffff;border-radius:18px;border:1.5px solid #cbd5e1;padding:24px;box-shadow:0 24px 60px rgba(15,23,42,0.4);font-family:Segoe UI,system-ui,sans-serif;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<span style="padding:4px 10px;border-radius:999px;background:#fee2e2;color:#b91c1c;font-size:11px;font-weight:800;text-transform:uppercase;">Session Signed Out</span>' +
          '<button id="goalisb-relogin-close" type="button" style="border:none;background:none;font-size:20px;color:#64748b;cursor:pointer;line-height:1;">&times;</button>' +
        '</div>' +
        '<h2 style="margin:0 0 6px;font-size:20px;font-weight:800;color:#0f172a;">GOALisB ' + portalTitle + '</h2>' +
        '<p style="margin:0 0 16px;font-size:13px;color:#475569;line-height:1.45;">Your active workspace session is paused. Sign back in below, switch between Paid / Dual Pass and Free Explorer, or jump to another portal.</p>' +
        '<label style="display:block;font-size:11px;font-weight:800;color:#334155;text-transform:uppercase;margin-bottom:4px;">Candidate Name</label>' +
        '<input id="goalisb-relogin-name" type="text" value="' + savedName.replace(/"/g, "&quot;") + '" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1.5px solid #94a3b8;font-size:13.5px;font-weight:600;color:#0f172a;margin-bottom:12px;" />' +
        '<label style="display:block;font-size:11px;font-weight:800;color:#334155;text-transform:uppercase;margin-bottom:4px;">Active Subscription Tier</label>' +
        '<select id="goalisb-relogin-tier" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1.5px solid #94a3b8;font-size:13.5px;font-weight:700;color:#0f172a;background:#fff;margin-bottom:16px;">' +
          '<option value="dual" ' + (isDual ? "selected" : "") + '>Dual Pass Active (GMAT + GRE &bull; Paid Tier)</option>' +
          '<option value="pro" ' + (!isDual && isPro ? "selected" : "") + '>Single Portal Pro Active (Paid Tier)</option>' +
          '<option value="free" ' + (!isPro ? "selected" : "") + '>Free Explorer Plan (Standard Heuristic Mode)</option>' +
        '</select>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          '<button id="goalisb-relogin-submit" type="button" style="flex:1;padding:11px 16px;border-radius:11px;border:none;background:#4f46e5;color:#ffffff;font-size:13.5px;font-weight:800;cursor:pointer;">Sign In to Workspace &rarr;</button>' +
          '<a href="http://127.0.0.1:8005" style="padding:11px 14px;border-radius:11px;border:1.5px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:12.5px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;">CAT Portal (8005)</a>' +
        '</div>' +
      '</div>';

    document.getElementById("goalisb-relogin-close").onclick = function () {
      ov.style.setProperty("display", "none", "important");
    };

    document.getElementById("goalisb-relogin-submit").onclick = function () {
      var nameVal = (document.getElementById("goalisb-relogin-name").value || "Student").trim();
      var tierVal = document.getElementById("goalisb-relogin-tier").value;
      localStorage.setItem("goalisb_candidate_name", nameVal);

      if (tierVal === "dual") {
        localStorage.setItem("goalisb_pro_global_bundle_v1", "PRO");
        localStorage.setItem("goalisb_pro_plan_gre_v1", "PRO");
        localStorage.setItem("goalisb_pro_plan_gmat_v1", "PRO");
        localStorage.setItem("user_tier", "paid");
        localStorage.setItem("dual_pass_active", "true");
      } else if (tierVal === "pro") {
        localStorage.removeItem("goalisb_pro_global_bundle_v1");
        localStorage.setItem(isGre ? "goalisb_pro_plan_gre_v1" : "goalisb_pro_plan_gmat_v1", "PRO");
        localStorage.setItem("user_tier", "paid");
        localStorage.setItem("dual_pass_active", "false");
      } else {
        localStorage.removeItem("goalisb_pro_global_bundle_v1");
        localStorage.removeItem("goalisb_pro_plan_gre_v1");
        localStorage.removeItem("goalisb_pro_plan_gmat_v1");
        localStorage.setItem("user_tier", "free");
        localStorage.setItem("dual_pass_active", "false");
      }

      var hdr = document.querySelector("header");
      if (hdr) {
        hdr.querySelectorAll("span, div, button").forEach(function (el) {
          if (el.children.length === 0 && /Student|Candidate/i.test(el.textContent || "")) {
            el.textContent = el.textContent.replace(/Student|Candidate/i, nameVal);
          }
          if (el.children.length === 0 && /Dual Pass Active|Pro Learner Active|Free Explorer|Go Pro Learner/i.test(el.textContent || "")) {
            el.textContent = tierVal === "dual" ? "🌐 Dual Pass Active" : (tierVal === "pro" ? "👑 Pro Learner Active" : "⭐ Free Explorer Plan");
            el.style.background = tierVal === "free" ? "#64748b" : "#10b981";
            el.style.color = "#ffffff";
          }
        });
      }
      ov.style.setProperty("display", "none", "important");
    };
  };

  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button, a") : null;
    if (!btn) return;
    var txt = (btn.textContent || "").replace(/\s+/g, " ").trim();
    if (/Exit\s*\/\s*Logout/i.test(txt)) {
      window.triggerGoalisbLogout(e);
    }
  }, true);
})();
