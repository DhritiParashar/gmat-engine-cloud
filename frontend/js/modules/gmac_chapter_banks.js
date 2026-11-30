// ==============================================================================
// GMAC OFFICIAL 16-CHAPTER WORKED WALKTHROUGHS & DRILL BANKS (12 PER CHAPTER)
// ==============================================================================
window.GMAC_CHAPTER_BANKS = {
  // ======================= TAB 1: 5 QR CHAPTERS (12 EACH) =======================
  gmac_qr_alg: {
    examples: [
      { q: "If |2x - 5| <= 9 and x is an integer, how many distinct values of x satisfy the inequality?", steps: ["Rewrite |2x - 5| <= 9 as -9 <= 2x - 5 <= 9.", "Add 5 across all parts: -4 <= 2x <= 14 => -2 <= x <= 7.", "Count integers from -2 to 7 inclusive: 7 - (-2) + 1 = 10 distinct integers."] },
      { q: "If x^2 - 7x + 10 = 0 and y = 2x - 3, what is the positive difference between the two possible values of y?", steps: ["Factor (x - 5)(x - 2) = 0 => x = 5 or x = 2.", "Corresponding y values: y1 = 2(5) - 3 = 7 and y2 = 2(2) - 3 = 1.", "Positive difference = |7 - 1| = 6."] },
      { q: "If 2x + 3y = 19 and 4x - y = 3, what is the value of x + y?", steps: ["Multiply second equation by 3: 12x - 3y = 9.", "Add to first equation: 14x = 28 => x = 2.", "Substitute x = 2: 4(2) - y = 3 => y = 5 => x + y = 7."] },
      { q: "For what values of k does the quadratic x^2 + kx + 9 = 0 have no real roots?", steps: ["Discriminant D = b^2 - 4ac < 0 => k^2 - 4(1)(9) < 0.", "k^2 < 36 => -6 < k < 6."] }
    ],
    drills: [
      { stem: "If 3^(2x - 1) = 27^(x - 2), what is the value of x?", opts: ["3", "4", "5", "6", "7"], ans: 2, exp: "27^(x - 2) = 3^(3x - 6). Equating exponents: 2x - 1 = 3x - 6 => x = 5." },
      { stem: "For which range of x is (x - 4)/(x + 2) < 0?", opts: ["x < -2", "-2 < x < 4", "x > 4", "x < -2 or x > 4", "-4 < x < 2"], ans: 1, exp: "Critical points -2 and 4 give opposite signs on -2 < x < 4." },
      { stem: "If x + y = 11 and xy = 24, what is the value of x^2 + y^2?", opts: ["49", "61", "73", "97", "121"], ans: 2, exp: "x^2 + y^2 = (x + y)^2 - 2xy = 121 - 48 = 73." },
      { stem: "How many integer solutions satisfy |x + 3| < 6?", opts: ["9", "10", "11", "12", "13"], ans: 2, exp: "-6 < x + 3 < 6 => -9 < x < 3 => integers -8 through 2 => 2 - (-8) + 1 = 11." },
      { stem: "If 5/(x - 2) = 3/(x + 4), what is x?", opts: ["-13", "-7", "7", "13", "14"], ans: 0, exp: "Cross-multiply: 5x + 20 = 3x - 6 => 2x = -26 => x = -13." },
      { stem: "If a > b > 0 and a^2 - b^2 = 35 while a - b = 5, what is the value of a?", opts: ["5", "6", "7", "8", "12"], ans: 1, exp: "a + b = 35 / 5 = 7. Adding (a + b = 7) and (a - b = 5) gives 2a = 12 => a = 6." },
      { stem: "Which inequality is equivalent to -3x + 7 >= 22?", opts: ["x >= -5", "x <= -5", "x >= 5", "x <= 5", "x <= -29/3"], ans: 1, exp: "-3x >= 15 => divide by -3 and flip sign => x <= -5." },
      { stem: "If x^2 - 9x + 18 = 0 and x > 4, what is the value of x^2 - 4x?", opts: ["5", "12", "18", "24", "36"], ans: 1, exp: "(x - 6)(x - 3) = 0; since x > 4, x = 6 => 36 - 24 = 12." }
    ]
  },

  gmac_qr_rates: {
    examples: [
      { q: "Machine A completes a batch in 6 hours and Machine B in 4 hours. Working together for 1.5 hours, what fraction of the batch remains?", steps: ["Combined rate = 1/6 + 1/4 = 5/12 batch/hour.", "Work done in 1.5 hours = (5/12)*(3/2) = 5/8.", "Remaining fraction = 1 - 5/8 = 3/8."] },
      { q: "A car travels 120 miles at 40 mph and returns along the same route at 60 mph. What is the average speed for the round trip?", steps: ["Total distance = 240 miles. Outbound time = 120/40 = 3 hrs; return = 120/60 = 2 hrs.", "Average speed = 240 / (3 + 2) = 48 mph."] },
      { q: "In what ratio must 15% sugar syrup be mixed with 40% sugar syrup to obtain a 25% sugar syrup?", steps: ["Alligation differences: (40 - 25) : (25 - 15) = 15 : 10 = 3 : 2."] },
      { q: "If the ratio of boys to girls is 3 : 5 and 12 more boys join, the ratio becomes 3 : 4. How many girls are in the class?", steps: ["Let boys = 3x, girls = 5x. Then (3x + 12) / 5x = 3 / 4.", "12x + 48 = 15x => 3x = 48 => x = 16 => Girls = 5(16) = 80."] }
    ],
    drills: [
      { stem: "A 40-liter solution is 25% saline. How many liters of pure water must be added to dilute it to 20% saline?", opts: ["5 L", "8 L", "10 L", "12 L", "15 L"], ans: 2, exp: "Pure saline = 10 L. Final volume = 10 / 0.20 = 50 L => Add 50 - 40 = 10 L." },
      { stem: "Pump X fills a tank in 8 hours; Drain Y empties it in 12 hours. With both open, how many hours to fill the empty tank?", opts: ["16", "20", "24", "28", "32"], ans: 2, exp: "Net rate = 1/8 - 1/12 = 1/24 tank/hr => 24 hours." },
      { stem: "Two trains 330 miles apart travel toward each other at 50 mph and 60 mph. In how many hours do they meet?", opts: ["2.5", "3.0", "3.3", "3.5", "4.0"], ans: 1, exp: "Closing speed = 50 + 60 = 110 mph => 330 / 110 = 3.0 hours." },
      { stem: "A 30-kg alloy of copper and zinc is 60% copper. How much pure copper must be added to make it 75% copper?", opts: ["12 kg", "15 kg", "18 kg", "20 kg", "24 kg"], ans: 2, exp: "Zinc stays constant at 40% of 30 = 12 kg. At 25% zinc, total weight = 12 / 0.25 = 48 kg => Add 18 kg." },
      { stem: "If 6 workers build 15 walls in 10 days, how many days do 8 workers need to build 24 walls at the same rate?", opts: ["10", "12", "14", "15", "16"], ans: 1, exp: "Man-days per wall = (6*10)/15 = 4. For 24 walls: (24*4)/8 = 12 days." },
      { stem: "The average of 5 numbers is 28. When one number is excluded, the average becomes 25. What is the excluded number?", opts: ["31", "35", "38", "40", "43"], ans: 3, exp: "Sum of 5 = 140; sum of 4 = 100 => excluded = 140 - 100 = 40." },
      { stem: "A runner covers the first half of a race at 10 km/h and the second half at 15 km/h. What is the average speed?", opts: ["11.5 km/h", "12.0 km/h", "12.5 km/h", "13.0 km/h", "13.5 km/h"], ans: 1, exp: "Harmonic mean = 2*10*15 / (10 + 15) = 300 / 25 = 12.0 km/h." },
      { stem: "If a : b = 2 : 3 and b : c = 4 : 5, what is a : c?", opts: ["2 : 5", "6 : 15", "8 : 15", "8 : 12", "10 : 12"], ans: 2, exp: "Scale b to 12: a : b = 8 : 12 and b : c = 12 : 15 => a : c = 8 : 15." }
    ]
  },

  gmac_qr_num: {
    examples: [
      { q: "What is the greatest integer k such that 12^k divides 20! evenly?", steps: ["Factor 12 = 2^2 * 3. Count factors of 3 in 20!: floor(20/3) + floor(20/9) = 6 + 2 = 8.", "Count factors of 2 in 20!: 10 + 5 + 2 + 1 = 18 => pairs of 2^2 = 9.", "Limiting prime is 3^8 => k = 8."] },
      { q: "How many trailing zeros are at the end of 35! ?", steps: ["Count factors of 5 in 35!: floor(35/5) + floor(35/25) = 7 + 1 = 8 trailing zeros."] },
      { q: "What is the units digit of 7^2026 ?", steps: ["Units digits of powers of 7 cycle every 4: {7, 9, 3, 1}.", "2026 = 4(506) + 2 => 2nd term in cycle = 9."] },
      { q: "How many positive factors does 360 have?", steps: ["Prime factorize 360 = 2^3 * 3^2 * 5^1.", "Total factors = (3 + 1)(2 + 1)(1 + 1) = 4 * 3 * 2 = 24."] }
    ],
    drills: [
      { stem: "When positive integer n is divided by 12, the remainder is 7. What is the remainder when 3n + 4 is divided by 12?", opts: ["1", "3", "5", "7", "9"], ans: 0, exp: "n = 12q + 7 => 3n + 4 = 36q + 25 = 12(3q + 2) + 1 => Remainder 1." },
      { stem: "What is the greatest common divisor (GCD) of 84 and 126?", opts: ["14", "21", "28", "42", "63"], ans: 3, exp: "84 = 2^2 * 3 * 7; 126 = 2 * 3^2 * 7 => GCD = 2 * 3 * 7 = 42." },
      { stem: "What is the units digit of 3^43 + 4^22 ?", opts: ["1", "3", "5", "7", "9"], ans: 1, exp: "3^43 ends in 7 (43 mod 4 = 3); 4^22 ends in 6 (even exponent). 7 + 6 = 13 => units digit 3." },
      { stem: "If p and q are distinct prime numbers and p + q = 19, what is pq?", opts: ["34", "38", "51", "57", "90"], ans: 0, exp: "Two primes summing to an odd number (19) must include 2 => 2 + 17 = 19 => 2 * 17 = 34." },
      { stem: "How many positive integers less than 100 are multiples of BOTH 4 and 6?", opts: ["6", "7", "8", "9", "16"], ans: 2, exp: "LCM(4, 6) = 12. Multiples of 12 under 100: 12, 24, ..., 96 => 96 / 12 = 8." },
      { stem: "If n is an odd integer, which of the following MUST be even?", opts: ["n^2 + 2", "3n + 4", "n^2 + n", "2n + 1", "n^3"], ans: 2, exp: "n^2 + n = n(n + 1), product of two consecutive integers, is always even." },
      { stem: "What is the smallest positive integer divisible by 6, 8, and 9?", opts: ["36", "48", "72", "108", "144"], ans: 2, exp: "LCM(6, 8, 9) = 2^3 * 3^2 = 72." },
      { stem: "When positive integer k is divided by 5, remainder is 3. What is the remainder when k^2 is divided by 5?", opts: ["0", "1", "2", "3", "4"], ans: 4, exp: "Test k = 3 => k^2 = 9 => 9 mod 5 = 4." }
    ]
  },

  gmac_qr_comb: {
    examples: [
      { q: "A committee of 3 is chosen from 4 Finance and 3 Marketing analysts. What is the probability at least 1 Marketing analyst is selected?", steps: ["Total committees = 7C3 = 35.", "Zero Marketing (all Finance) = 4C3 = 4.", "P(at least 1 Marketing) = 1 - 4/35 = 31/35."] },
      { q: "In how many ways can 5 executives sit in a row if A and B must sit next to each other?", steps: ["Treat (AB) as 1 block => 4! = 24 arrangements of blocks.", "A and B can swap internally in 2! = 2 ways => 24 * 2 = 48."] },
      { q: "A fair coin is tossed 4 times. What is the probability of getting at least 3 heads?", steps: ["4 heads = 1 way; 3 heads = 4C3 = 4 ways => 5 favorable out of 2^4 = 16 => 5/16."] },
      { q: "Out of 50 applicants, 30 have CFA, 25 have CPA, and 10 have both. How many have neither?", steps: ["Union = 30 + 25 - 10 = 45 => Neither = 50 - 45 = 5."] }
    ],
    drills: [
      { stem: "In a class of 60 students, 38 take Econ, 32 take Stats, and 10 take neither. How many take BOTH?", opts: ["16", "18", "20", "22", "24"], ans: 2, exp: "60 = 38 + 32 - Both + 10 => Both = 80 - 60 = 20." },
      { stem: "How many distinct 3-letter codes can be formed from {A, B, C, D, E} if no letter is repeated?", opts: ["10", "20", "60", "120", "125"], ans: 2, exp: "5P3 = 5 * 4 * 3 = 60." },
      { stem: "A bag holds 4 red and 6 blue marbles. Two marbles are drawn without replacement. What is P(both red)?", opts: ["2/15", "4/25", "1/5", "2/9", "4/15"], ans: 0, exp: "(4/10) * (3/9) = 12/90 = 2/15." },
      { stem: "How many 4-person task forces can be chosen from 7 managers?", opts: ["21", "28", "35", "70", "840"], ans: 2, exp: "7C4 = 7C3 = (7*6*5)/(3*2*1) = 35." },
      { stem: "Two six-sided dice are rolled. What is the probability that the sum is 9?", opts: ["1/12", "1/9", "5/36", "1/6", "7/36"], ans: 1, exp: "Pairs summing to 9: (3,6), (4,5), (5,4), (6,3) => 4/36 = 1/9." },
      { stem: "How many distinct arrangements can be made from the letters of the word LEVEL?", opts: ["20", "30", "60", "90", "120"], ans: 1, exp: "5! / (2! * 2!) = 120 / 4 = 30." },
      { stem: "If P(A) = 0.4 and P(B) = 0.5 and A, B are independent events, what is P(A or B)?", opts: ["0.20", "0.70", "0.75", "0.80", "0.90"], ans: 1, exp: "P(A or B) = 0.4 + 0.5 - (0.4*0.5) = 0.9 - 0.2 = 0.70." },
      { stem: "A password consists of 2 digits (0–9) followed by 1 vowel (A,E,I,O,U) with repetition allowed. How many passwords exist?", opts: ["450", "500", "900", "1000", "2600"], ans: 1, exp: "10 * 10 * 5 = 500." }
    ]
  },

  gmac_qr_func: {
    examples: [
      { q: "A sequence is defined by a_1 = 3 and a_n = 2*a_(n-1) - 1 for n > 1. Find a_5.", steps: ["a_1 = 3, a_2 = 5, a_3 = 9, a_4 = 17, a_5 = 33."] },
      { q: "Define x @ y = x^2 - 2y. What is the value of (3 @ 2) @ 1 ?", steps: ["First: 3 @ 2 = 3^2 - 2(2) = 5.", "Next: 5 @ 1 = 5^2 - 2(1) = 23."] },
      { q: "An arithmetic sequence has 1st term 7 and 10th term 43. What is the sum of the first 10 terms?", steps: ["Sum = (n/2)*(first + last) = (10/2)*(7 + 43) = 5 * 50 = 250."] },
      { q: "A laptop is discounted by 20% and then taxed at 10% on the discounted price. If the final price is $792, what was the original price?", steps: ["P * 0.80 * 1.10 = 0.88P = 792 => P = 792 / 0.88 = $900."] }
    ],
    drills: [
      { stem: "A stock rises 25% in Year 1 and falls 20% in Year 2. What is the net percentage change?", opts: ["-5%", "-2%", "0% (No change)", "+2%", "+5%"], ans: 2, exp: "1.25 * 0.80 = 1.00 => 0% net change." },
      { stem: "If f(x) = 3x - 4 and f(g(2)) = 11, what is the value of g(2)?", opts: ["3", "4", "5", "6", "7"], ans: 2, exp: "3*g(2) - 4 = 11 => 3*g(2) = 15 => g(2) = 5." },
      { stem: "What is the 20th term of the arithmetic sequence 4, 9, 14, 19, ...?", opts: ["94", "99", "100", "104", "109"], ans: 1, exp: "a_20 = 4 + (20 - 1)*5 = 4 + 95 = 99." },
      { stem: "A merchant marks goods 40% above cost and gives a 15% discount. What is the net profit percentage?", opts: ["19%", "21%", "25%", "26%", "34%"], ans: 0, exp: "1.40 * 0.85 = 1.19 => +19% profit." },
      { stem: "If $10,000 is invested at 8% annual interest compounded semi-annually for 1 year, what is the interest earned?", opts: ["$800", "$808", "$816", "$824", "$832"], ans: 2, exp: "10,000 * (1.04)^2 - 10,000 = 10,816 - 10,000 = $816." },
      { stem: "Define #n = n(n + 1)/2. What is #8 - #6 ?", opts: ["7", "13", "15", "21", "28"], ans: 2, exp: "#8 = 36, #6 = 21 => 36 - 21 = 15." },
      { stem: "The sum of 5 consecutive even integers is 130. What is the largest of the five integers?", opts: ["26", "28", "30", "32", "34"], ans: 2, exp: "Middle (3rd) integer = 130 / 5 = 26 => sequence 22, 24, 26, 28, 30 => largest = 30." },
      { stem: "If 2^x + 2^x + 2^x + 2^x = 2^12, what is x?", opts: ["3", "6", "8", "10", "11"], ans: 3, exp: "4 * 2^x = 2^2 * 2^x = 2^(x + 2) = 2^12 => x = 10." }
    ]
  },

  // ======================= TAB 2: 5 DI CHAPTERS (12 EACH) =======================
  gmac_di_ds: {
    examples: [
      { q: "Value DS: If x and y are positive integers, what is x + y? (1) 3x + 5y = 26  (2) x > y", steps: ["(1) yields (7, 1) -> x+y=8 and (2, 4) -> x+y=6 => Insufficient (Eliminate A, D).", "(2) x > y alone => Insufficient (Eliminate B).", "Combined: only (7, 1) has x > y => x + y = 8 => Sufficient (C)."] },
      { q: "Yes/No DS: Is integer n divisible by 6? (1) n is divisible by 3  (2) n^2 is divisible by 12", steps: ["(1) n=3 (No), n=6 (Yes) => Insufficient.", "(2) n^2 divisible by 2^2 * 3 => integer n has at least one 2 and one 3 => divisible by 6 (Always Yes) => Answer: B."] },
      { q: "Value DS: What is the value of x? (1) x^2 - 5x + 6 = 0  (2) x > 2", steps: ["(1) x = 2 or x = 3 => not unique => Insufficient.", "(2) x > 2 => Insufficient.", "Combined: x = 3 uniquely => Answer: C."] },
      { q: "Yes/No DS: Is xy > 0? (1) x + y > 0  (2) x - y > 0", steps: ["Test x = 5, y = 1 => xy = 5 > 0 (Yes).", "Test x = 5, y = -1 => x+y=4>0, x-y=6>0, but xy = -5 < 0 (No) => Answer: E."] }
    ],
    drills: [
      { stem: "If x is a real number, is x^2 > x? (1) x < 0  (2) |x| > 1", opts: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH TOGETHER are sufficient", "EACH statement ALONE is sufficient", "Statements (1) and (2) TOGETHER are NOT sufficient"], ans: 3, exp: "Both (1) x < 0 and (2) |x| > 1 guarantee x^2 > x. Answer: D." },
      { stem: "What percent of a Tech/Bond fund is in Tech? (1) Ratio of Tech to Bond is 3:5. (2) Total fund value is $240,000.", opts: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH TOGETHER are sufficient", "EACH statement ALONE is sufficient", "Statements (1) and (2) TOGETHER are NOT sufficient"], ans: 0, exp: "(1) gives 3/(3+5) = 37.5% directly. Answer: A." },
      { stem: "What is the value of integer k? (1) 14 < k < 17  (2) k is odd.", opts: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH TOGETHER are sufficient", "EACH statement ALONE is sufficient", "Statements (1) and (2) TOGETHER are NOT sufficient"], ans: 2, exp: "(1) leaves k in {15, 16}; (2) odd picks k = 15 uniquely. Answer: C." },
      { stem: "Is integer m even? (1) 3m + 1 is odd. (2) m + 5 is odd.", opts: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH TOGETHER are sufficient", "EACH statement ALONE is sufficient", "Statements (1) and (2) TOGETHER are NOT sufficient"], ans: 3, exp: "From (1), 3m is even => m is even. From (2), m + 5 is odd => m is even. Answer: D." },
      { stem: "What is the average of a, b, and c? (1) a + b = 14  (2) b + c = 18", opts: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH TOGETHER are sufficient", "EACH statement ALONE is sufficient", "Statements (1) and (2) TOGETHER are NOT sufficient"], ans: 4, exp: "a + 2b + c = 32 leaves b undetermined, so a + b + c varies. Answer: E." },
      { stem: "If p > 0, is p > 1? (1) p^2 > p  (2) 1/p < 1", opts: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH TOGETHER are sufficient", "EACH statement ALONE is sufficient", "Statements (1) and (2) TOGETHER are NOT sufficient"], ans: 3, exp: "For p > 0, both p^2 > p and 1/p < 1 imply p > 1. Answer: D." },
      { stem: "How many books did Maya buy? (1) She spent $48 total. (2) Each book cost $6.", opts: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH TOGETHER are sufficient", "EACH statement ALONE is sufficient", "Statements (1) and (2) TOGETHER are NOT sufficient"], ans: 2, exp: "48 / 6 = 8 books requires both statements. Answer: C." },
      { stem: "Is x > y? (1) x - y = 4  (2) x + y = 10", opts: ["Statement (1) ALONE is sufficient", "Statement (2) ALONE is sufficient", "BOTH TOGETHER are sufficient", "EACH statement ALONE is sufficient", "Statements (1) and (2) TOGETHER are NOT sufficient"], ans: 0, exp: "x - y = 4 > 0 immediately proves x > y. Answer: A." }
    ]
  },

  gmac_di_msr: {
    examples: [
      { q: "MSR Threshold: Tab 1 gives free shipping above 500 units, else $1,800 freight at $120/unit. Compare 480 vs 500 units.", steps: ["480 units = 480*120 + 1800 = $59,400.", "500 units = 500*120 + 0 = $60,000 => 480 units is $600 cheaper."] },
      { q: "MSR Rebate Tier: Tab 1 grants a 5% retroactive rebate once quarterly spend exceeds $40,000. Tab 2 shows $39,000 spend.", steps: ["Spend of $39,000 misses the $40,000 threshold by $1,000 => 0% rebate applies."] },
      { q: "MSR SLA Penalty: Tab 1 specifies $250/hr penalty for outages > 2 hrs. Tab 2 logs a 4.5-hr outage.", steps: ["Billable penalty hours = 4.5 - 2.0 = 2.5 hrs => 2.5 * $250 = $625."] },
      { q: "MSR FX Adjustment: Tab 1 pegs EUR/USD at 1.10 for Q1 and 1.15 for Q2. Tab 2 reports EUR 200k in Q1 and EUR 200k in Q2.", steps: ["USD Revenue = 200k*1.10 + 200k*1.15 = $220k + $230k = $450k."] }
    ],
    drills: [
      { stem: "Air freight costs $4.50/kg (2 days) vs Sea freight $1.20/kg (18 days) + $90/day holding cost. For 400 kg, which is cheaper and by how much?", opts: ["Sea by $120", "Sea by $240", "Air by $120", "Air by $240", "Exact tie"], ans: 2, exp: "Air = $1,980; Sea = $480 + $1,620 = $2,100 => Air is $120 cheaper." },
      { stem: "Tab 1: Cloud Plan A is $500/mo + $0.04/GB over 5,000 GB. Tab 2: June usage was 8,500 GB. What was June's bill?", opts: ["$540", "$600", "$640", "$740", "$840"], ans: 2, exp: "500 + 3,500 * 0.04 = 500 + 140 = $640." },
      { stem: "Tab 1: Bonus is 10% of salary if rating >= 4.5 AND attendance >= 95%. Tab 2: Analyst earns $90k, rating 4.7, attendance 94%.", opts: ["$0 bonus", "$4,500 bonus", "$9,000 bonus", "$9,400 bonus", "$10,000 bonus"], ans: 0, exp: "Attendance 94% < 95% fails the AND condition => $0 bonus." },
      { stem: "Tab 1: Tax credit equals 20% of R&D spend capped at $30,000. Tab 2: Firm spends $180,000 on R&D. What is the credit?", opts: ["$20,000", "$30,000", "$36,000", "$45,000", "$150,000"], ans: 1, exp: "20% of $180k = $36,000, capped at $30,000." },
      { stem: "Tab 1: Conference room holds max 24 people; overflow requires $400 AV link. Tab 2: 31 attendees RSVP. Total AV fee?", opts: ["$0", "$200", "$400", "$800", "$1,200"], ans: 2, exp: "31 > 24 triggers one overflow AV link = $400." },
      { stem: "Tab 1: Early-pay discount is 2% if paid within 10 days. Tab 2: $25,000 invoice paid on Day 9. Net payment?", opts: ["$24,000", "$24,500", "$24,750", "$24,950", "$25,000"], ans: 1, exp: "25,000 * 0.98 = $24,500." },
      { stem: "Tab 1: Overtime pays 1.5x base rate ($30/hr) past 40 hrs/wk. Tab 2: Technician logs 46 hrs. Total pay?", opts: ["$1,380", "$1,410", "$1,470", "$1,520", "$1,620"], ans: 2, exp: "40*30 + 6*45 = 1200 + 270 = $1,470." },
      { stem: "Tab 1: Return shipping is free for defective items; $12 deduction for fit issues. Tab 2: 3 fit returns, 2 defect returns.", opts: ["$12", "$24", "$36", "$48", "$60"], ans: 2, exp: "3 * $12 = $36." }
    ]
  },

  gmac_di_tpa: {
    examples: [
      { q: "TPA Mixture: Mix 20% acid (X) and 50% acid (Y) to form 30 L of 32% acid. Find [X, Y].", steps: ["Ratio X : Y = (50 - 32) : (32 - 20) = 18 : 12 = 3 : 2.", "Out of 30 L: X = 18 L, Y = 12 L."] },
      { q: "TPA Budget: Laptops ($1,200) and Tablets ($500) total 10 devices for $8,500. Find [Laptops, Tablets].", steps: ["1200L + 500(10 - L) = 8500 => 700L = 3500 => L = 5, T = 5."] },
      { q: "TPA Speed: Boat travels 36 km downstream in 2 hrs and returns upstream in 3 hrs. Find [Boat speed, Current speed].", steps: ["Downstream b + c = 18; Upstream b - c = 12 => b = 15 km/h, c = 3 km/h."] },
      { q: "TPA Logic: 'All certified auditors passed Ethics.' Select [Must Be True, Must Be False].", steps: ["Must Be True: 'Anyone who failed Ethics is not a certified auditor.' Must Be False: 'Some certified auditor failed Ethics.'"] }
    ],
    drills: [
      { stem: "Senior Analysts ($90/hr) and Junior Analysts ($50/hr) bill 20 hrs averaging $66/hr. Select [Senior Hrs, Junior Hrs]:", opts: ["[6, 14]", "[8, 12]", "[10, 10]", "[12, 8]", "[14, 6]"], ans: 1, exp: "Ratio = (66-50):(90-66) = 16:24 = 2:3 => 8 hrs Senior, 12 hrs Junior." },
      { stem: "If x + 2y = 17 and 3x - y = 9, identify [x, y]:", opts: ["[3, 7]", "[4, 6.5]", "[5, 6]", "[6, 5.5]", "[7, 5]"], ans: 2, exp: "x = 5, y = 6 satisfies both 5 + 12 = 17 and 15 - 6 = 9." },
      { stem: "Two investments at 6% and 10% yield $880 annual interest on $10,000 total principal. Select [6% Principal, 10% Principal]:", opts: ["[$2,000, $8,000]", "[$3,000, $7,000]", "[$4,000, $6,000]", "[$5,000, $5,000]", "[$6,000, $4,000]"], ans: 1, exp: "0.06(3000) + 0.10(7000) = 180 + 700 = $880." },
      { stem: "Rectangle perimeter is 34 cm and area is 60 cm^2. Select [Length, Width] with Length > Width:", opts: ["[10, 7]", "[12, 5]", "[15, 4]", "[20, 3]", "[11, 6]"], ans: 1, exp: "12 + 5 = 17 (half-perimeter) and 12 * 5 = 60." },
      { stem: "Pipe A fills in 4 hrs; Pipe B fills in 6 hrs. Select [Combined Rate/hr, Hours to Fill]:", opts: ["[5/12, 2.4 hrs]", "[1/5, 5.0 hrs]", "[5/24, 4.8 hrs]", "[2/5, 2.5 hrs]", "[1/10, 10 hrs]"], ans: 0, exp: "1/4 + 1/6 = 5/12 per hr => 12/5 = 2.4 hrs." },
      { stem: "Positive integers a and b satisfy a^2 - b^2 = 21 and a - b = 3. Select [a, b]:", opts: ["[4, 1]", "[5, 2]", "[6, 3]", "[7, 4]", "[8, 5]"], ans: 1, exp: "a + b = 7 and a - b = 3 => a = 5, b = 2." },
      { stem: "A box of 18 coins contains dimes ($0.10) and quarters ($0.25) totaling $3.30. Select [Dimes, Quarters]:", opts: ["[6, 12]", "[8, 10]", "[10, 8]", "[12, 6]", "[14, 4]"], ans: 1, exp: "8($0.10) + 10($0.25) = $0.80 + $2.50 = $3.30." },
      { stem: "If 2^a * 3^b = 72, identify [a, b]:", opts: ["[2, 3]", "[3, 2]", "[4, 1]", "[1, 4]", "[3, 3]"], ans: 1, exp: "72 = 8 * 9 = 2^3 * 3^2 => a = 3, b = 2." }
    ]
  },

  gmac_di_gi: {
    examples: [
      { q: "GI Scatter Plot: 12 cities plot 2024 vs 2025 EV adoption (%). If 9 cities lie above y = x, what percent grew?", steps: ["Points above y = x have y (2025) > x (2024) => 9 / 12 = 75%."] },
      { q: "GI Non-Zero Axis: Bar A reaches 55 and Bar B reaches 70 on a Y-axis starting at 50. Find true ratio B : A.", steps: ["Read actual axis values: 70 / 55 = 14 / 11 (~1.27x), NOT 4x visual height!"] },
      { q: "GI Box Plot: Q1 = 24, Median = 38, Q3 = 52. What is the Interquartile Range (IQR)?", steps: ["IQR = Q3 - Q1 = 52 - 24 = 28."] },
      { q: "GI Stacked Bar: 2024 total = $200M (30% Asia); 2025 total = $150M (40% Asia). Compare Asia dollar revenue.", steps: ["2024 Asia = $60M; 2025 Asia = $60M => Unchanged despite share rising from 30% to 40%!"] }
    ],
    drills: [
      { stem: "On a Revenue (X) vs Profit (Y) scatter plot, a dotted ray from the origin has slope 0.15. Points ABOVE this ray have profit margin:", opts: ["Less than 15%", "Equal to 15%", "Greater than 15%", "Negative", "Zero"], ans: 2, exp: "Slope Y/X = Profit Margin > 0.15 (15%)." },
      { stem: "In a 3-variable bubble chart plotting Ad Spend (X), Leads (Y), and Conversion Rate (Bubble Area), a large bubble near the bottom-left indicates:", opts: ["High spend, high leads", "Low spend, low leads, high conversion rate", "High spend, low conversion", "Negative correlation", "Zero conversion"], ans: 1, exp: "Bottom-left = low X & Y; large bubble area = high third variable (conversion rate)." },
      { stem: "A line chart shows quarterly subscribers: Q1=100k, Q2=120k, Q3=150k, Q4=150k. Which quarter had the highest percentage growth?", opts: ["Q1", "Q2 (+20%)", "Q3 (+25%)", "Q4 (0%)", "Tie Q2 & Q3"], ans: 2, exp: "Q2 growth = 20/100 = 20%; Q3 growth = 30/120 = 25%." },
      { stem: "In a histogram of 40 test scores, 10 fall in [60–70), 18 in [70–80), and 12 in [80–90]. Which interval contains the median?", opts: ["[60–70)", "[70–80)", "[80–90]", "Boundary 70", "Cannot determine"], ans: 1, exp: "20th and 21st scores fall inside the 11th–28th cumulative range => [70–80)." },
      { stem: "A scatter plot shows R^2 = 0.02 between coffee intake and typing speed. This indicates:", opts: ["Strong positive causation", "Virtually no linear relationship", "Strong inverse relationship", "100% correlation", "Outlier error"], ans: 1, exp: "R^2 = 0.02 means almost zero linear association." },
      { stem: "A dual-axis chart plots Units (left axis, 0–1000) and Price (right axis, $10–$50). Where the two lines cross:", opts: ["Units equal Price in dollars", "Revenue is maximized", "Only visual scale intersection—different units", "Profit is zero", "Growth equals 50%"], ans: 2, exp: "Crossing lines on dual-axis charts have different units and do not represent numerical equality." },
      { stem: "A pie chart shows Division A = 108 degrees. What percentage of company revenue does Division A generate?", opts: ["25%", "27%", "30%", "32%", "36%"], ans: 2, exp: "108 / 360 = 0.30 = 30%." },
      { stem: "If a trendline has equation y = -2.5x + 80, what is the predicted y when x = 12?", opts: ["40", "45", "50", "55", "60"], ans: 2, exp: "-2.5(12) + 80 = -30 + 80 = 50." }
    ]
  },

  gmac_di_ta: {
    examples: [
      { q: "TA Median Stability: 17 sorted countries; #9 is 3.4%. Four countries below #9 rise to 3.1%. Does the median change?", steps: ["3.1% < 3.4%, so all 4 stay below rank #9 => Median remains 3.4% (FALSE that median increases)."] },
      { q: "TA Sub-Group Median: 9 European firms sorted by Margin: {6%, 8%, 9%, 11%, 13%, 14%, 15%, 18%, 21%}. Find European median.", steps: ["Row (9 + 1)/2 = 5th value = 13%."] },
      { q: "TA Range Check: Max = $410M, Min = $85M. After removing the top outlier ($410M), new Max = $290M. How much did Range drop?", steps: ["Old range = 410 - 85 = $325M; New range = 290 - 85 = $205M => Drop = $120M."] },
      { q: "TA Ratio Filter: Which rows satisfy Export/Total > 0.40 when Total = $250M?", steps: ["Threshold = 0.40 * $250M = $100M => Filter rows with Export > $100M."] }
    ],
    drills: [
      { stem: "A table of 15 firms is sorted ascending by R&D Spend; Row 8 is $42M. If Row 15 ($190M) becomes $290M, what happens to Mean and Median?", opts: ["Both increase", "Mean +$6.67M; Median stays $42M", "Mean unchanged; Median increases", "Both unchanged", "Both +$100M"], ans: 1, exp: "+$100M / 15 = +$6.67M Mean; Row 8 Median ($42M) is unchanged." },
      { stem: "In a sorted 20-row table, which rows determine the median?", opts: ["Row 10 only", "Row 11 only", "Average of Rows 10 and 11", "Average of Rows 9 and 10", "Row 20 minus Row 1"], ans: 2, exp: "For even N = 20, median is the mean of rows N/2 (10) and N/2 + 1 (11)." },
      { stem: "A table lists 12 stores. Exactly 4 stores exceed $500k sales. What is the probability a randomly selected store exceeds $500k?", opts: ["1/4", "1/3", "2/5", "1/2", "2/3"], ans: 1, exp: "4 / 12 = 1/3." },
      { stem: "If every firm in a 10-row table receives a flat +$5M subsidy, what happens to Standard Deviation and Mean?", opts: ["Both +$5M", "Mean +$5M; Std Dev unchanged", "Mean unchanged; Std Dev +$5M", "Both unchanged", "Std Dev doubles"], ans: 1, exp: "Adding a constant shifts Mean by +$5M while leaving spread (Std Dev) unchanged." },
      { stem: "Sort by Column A (ascending), then break ties by Column B (descending). Which row comes first: (10, 40) or (10, 55)?", opts: ["(10, 40)", "(10, 55)", "Random", "Both removed", "Average of both"], ans: 1, exp: "Tie on Column A = 10 is broken descending on Column B => 55 precedes 40." },
      { stem: "A table shows Cost and Revenue for 8 products. A product has >25% gross margin iff Revenue / Cost >", opts: ["1.20", "1.25", "1.333", "1.50", "0.75"], ans: 2, exp: "(R - C)/R > 0.25 => 0.75R > C => R/C > 4/3 = 1.333." },
      { stem: "Among 11 sorted values, the 6th value is 50. If the 1st value drops from 20 to 5, the new median is:", opts: ["42.5", "45", "48.5", "50", "55"], ans: 3, exp: "6th value remains 50." },
      { stem: "A table has 25 rows. How many rows lie strictly above the median (assuming all values are distinct)?", opts: ["11", "12", "12.5", "13", "24"], ans: 1, exp: "Row 13 is the median; Rows 14 through 25 = 12 rows lie strictly above." }
    ]
  },

  // ======================= TAB 3: 6 VR CHAPTERS (12 EACH) =======================
  gmac_vr_na: {
    examples: [
      { q: "City X's bike lanes cut congestion 18%; therefore identical lanes in City Y will cut City Y's congestion.", steps: ["Negation Test: If City Y faces severe weather/terrain barriers preventing cycling, the conclusion collapses => Necessary Assumption."] },
      { q: "Solar panel costs fell 30% this decade, so residential solar installations will double next year.", steps: ["Necessary Assumption: Grid connection bottlenecks or permit backlogs will not cap residential installations."] },
      { q: "Our new onboarding app reduced HR processing time by 40%, so overall new-hire retention will rise.", steps: ["Necessary Assumption: Faster HR paperwork contributes to (or is not offset by) factors driving employee retention."] },
      { q: "No mammal lays eggs except monotremes; this newly discovered rainforest creature lays eggs, so it is a monotreme.", steps: ["Necessary Assumption: The newly discovered rainforest creature is a mammal."] }
    ],
    drills: [
      { stem: "Bookstores saw a 12% rise in print fiction sales after launching evening readings, proving readings boost sales. Required assumption?", opts: ["Print fiction sales did not rise 12% nationwide due to a film trend.", "Evening readings are more profitable than workshops.", "Attendees had never bought fiction before.", "Online retailers lack atmosphere.", "Nonfiction sales remained flat."], ans: 0, exp: "Negating (A) introduces a nationwide trend explaining the 12% rise without readings." },
      { stem: "Switching to LED streetlights cut City A's electricity bill by 22%, so City B will save 22% by switching to LEDs. Assumed?", opts: ["City B does not already use LEDs for most of its streetlights.", "Electricity rates will rise next year.", "LEDs last longer than halogen bulbs.", "City B has a larger population.", "Maintenance crews prefer LEDs."], ans: 0, exp: "If City B already uses LEDs, switching will not yield another 22% savings." },
      { stem: "Dr. Lin's patients who meditated daily had lower blood pressure; thus meditation lowers blood pressure. Required assumption?", opts: ["Patients with lower blood pressure were not simply more inclined to stick with daily meditation.", "Meditation requires 30 minutes daily.", "Medication is less effective.", "All patients followed the same diet.", "Blood pressure varies by age."], ans: 0, exp: "Rules out reverse causation." },
      { stem: "Because museum attendance rose after waiving Sunday admission fees, waiving fees every day will maximize annual revenue. Assumed?", opts: ["Gift shop and cafe spending by free visitors will offset lost weekday ticket revenue.", "Sunday was previously the busiest day.", "Tourists visit on weekdays.", "Operating costs will fall.", "Other museums charge fees."], ans: 0, exp: "Without ancillary spending offsetting lost ticket sales, total revenue could fall." },
      { stem: "The bridge passed stress tests for 40-ton trucks, so it is safe for all commercial traffic this winter. Assumed?", opts: ["Sub-zero winter temperatures do not weaken the bridge's structural steel below test tolerances.", "40-ton trucks are the heaviest vehicles.", "Traffic volume will stay constant.", "The bridge was built recently.", "Tolls will fund repairs."], ans: 0, exp: "Negating (A) shows winter cold compromises safety." },
      { stem: "Sales of electric heaters jumped in October, proving consumers expect an unusually cold winter. Assumed?", opts: ["Retailers did not offer unprecedented October clearance discounts on heaters.", "Gas prices remained stable.", "Heaters are energy efficient.", "Online orders outpaced store sales.", "October was warmer than average."], ans: 0, exp: "Rules out discounting as an alternative cause for October purchases." },
      { stem: "Airline X had the fewest lost-bag complaints per 1,000 passengers, so it handles luggage most carefully. Assumed?", opts: ["Airline X passengers are not significantly less likely to file formal complaints when bags are lost.", "Airline X flies mostly short routes.", "Ticket prices include checked bags.", "Other airlines use older scanners.", "Luggage tags rarely detach."], ans: 0, exp: "Reporting rate bias would break the link between complaints and actual lost bags." },
      { stem: "Since ancient pottery shards at Site M match clay from Valley K 200 km away, Site M residents traded with Valley K. Assumed?", opts: ["Clay with the identical mineral composition does not exist naturally near Site M.", "Valley K had a large population.", "Pottery was used for grain storage.", "Rivers connected the two regions.", "Site M was inhabited year-round."], ans: 0, exp: "If local clay had the same composition, long-distance trade isn't required." }
    ]
  },

  gmac_vr_sa: {
    examples: [
      { q: "Premise: Every division passing Q3 audit uses automated ledgers. Conclusion: Logistics does not pass Q3 audit.", steps: ["Sufficient Assumption: 'The Logistics division does not use automated ledgers.' (Triggers contrapositive)."] },
      { q: "Premise: Any policy increasing carbon taxes reduces manufacturing margins. Conclusion: Bill 42 reduces margins.", steps: ["Sufficient Assumption: 'Bill 42 is a policy that increases carbon taxes.'"] },
      { q: "Premise: Only senior partners may sign M&A term sheets. Conclusion: Maya may not sign M&A term sheets.", steps: ["Sufficient Assumption: 'Maya is not a senior partner.'"] },
      { q: "Premise: If inflation exceeds 4%, the central bank raises rates. If rates rise, bond prices fall. Conclusion: Bond prices will fall.", steps: ["Sufficient Assumption: 'Inflation will exceed 4%.'"] }
    ],
    drills: [
      { stem: "All fellowship-eligible staff completed >=2 cross-border rotations. Priya worked only in Mumbai. Conclusion?", opts: ["Priya will rotate next quarter.", "Priya is not eligible for the fellowship.", "Mumbai staff are ineligible.", "Two rotations guarantee selection.", "Priya joined recently."], ans: 1, exp: "Contrapositive: 0 rotations => not eligible." },
      { stem: "Premise: No sustainably harvested timber is sold without an FSC seal. Conclusion: This oak flooring was not sustainably harvested. Sufficient?", opts: ["This oak flooring is sold without an FSC seal.", "Most oak flooring lacks an FSC seal.", "FSC seals are expensive.", "Sustainable timber is rare.", "This flooring was imported."], ans: 0, exp: "Sustainable -> FSC seal; No FSC seal -> Not sustainable." },
      { stem: "Premise: Every startup funded by Apex VC has positive unit economics. Conclusion: CloudNova has positive unit economics. Sufficient?", opts: ["CloudNova was funded by Apex VC.", "CloudNova has high revenue growth.", "Apex VC funds software startups.", "Positive unit economics attract VCs.", "CloudNova is profitable."], ans: 0, exp: "Funded by Apex VC -> Positive unit economics." },
      { stem: "Premise: If a supplier misses two deadlines, its contract is terminated. Conclusion: Vendor Z's contract will not be terminated. Sufficient?", opts: ["Vendor Z will miss at most one deadline.", "Vendor Z offers the lowest prices.", "Contract termination is rare.", "Vendor Z delivered early last month.", "Deadlines are flexible."], ans: 0, exp: "If termination requires missing two deadlines (biconditional/only trigger) or testing contrapositive, missing <=1 prevents termination." },
      { stem: "Premise: All board members voted for the merger, and no one who voted for the merger opposed the dividend. Conclusion?", opts: ["No board member opposed the dividend.", "All who approved the dividend are on the board.", "The merger passed unanimously.", "Dividends will increase.", "Some board members abstained."], ans: 0, exp: "Board -> Voted Merger -> Did not oppose dividend." },
      { stem: "Premise: Any painting authenticated by Dr. Vance is valued over $1M. Conclusion: 'Autumn Mist' is not authenticated by Dr. Vance. Sufficient?", opts: ["'Autumn Mist' is valued at $650,000.", "'Autumn Mist' is unsigned.", "Dr. Vance specializes in modern art.", "Most paintings are under $1M.", "'Autumn Mist' is in a private collection."], ans: 0, exp: "Valued at $650k (< $1M) triggers contrapositive: not authenticated by Dr. Vance." },
      { stem: "Premise: Whenever humidity exceeds 80%, the cleanroom halts production. Conclusion: The cleanroom is operating today. What follows?", opts: ["Humidity today does not exceed 80%.", "Humidity today is below 50%.", "Production is ahead of schedule.", "Yesterday was dry.", "Sensors are calibrated."], ans: 0, exp: "Operating (not halted) -> Humidity <= 80%." },
      { stem: "Premise: Either the server crashed or the fiber line was cut. The fiber line is intact. Conclusion?", opts: ["The server crashed.", "Both occurred.", "Neither occurred.", "Maintenance is scheduled.", "Backup power failed."], ans: 0, exp: "Disjunctive syllogism: A or B, not B => A." }
    ]
  },

  gmac_vr_wk: {
    examples: [
      { q: "Claim: Firms adopting 4-day weeks saw 15% higher revenue/employee, proving shorter weeks boost productivity.", steps: ["Weakener: Self-selection bias—only high-margin firms with surging demand could afford to trial a 4-day week."] },
      { q: "Claim: Installing speed cameras reduced accidents at Main & 5th by 40%, proving cameras improve driver caution.", steps: ["Weakener: Traffic volume on Main & 5th dropped 45% because drivers detoured onto parallel residential streets."] },
      { q: "Strengthen: Coffee drinkers showed 20% lower liver enzyme levels.", steps: ["Strengthener: Among subjects with identical diet, BMI, and alcohol intake, daily coffee drinkers still showed 20% lower enzymes."] },
      { q: "Flaw: 'Every billionaire I interviewed wakes up at 5 AM; therefore waking at 5 AM causes financial success.'", steps: ["Flaw: Samples only successful outcomes (survivorship bias) without checking how many non-billionaires also wake at 5 AM."] }
    ],
    drills: [
      { stem: "Adults taking daily Vitamin D had 30% fewer winter infections, concluding Vitamin D prevents infection. Which weakens most?", opts: ["Supplements are inexpensive.", "Supplement users are far more likely to exercise regularly and get flu vaccines.", "Some infections are viral.", "The study spanned three winters.", "High doses cause mild side effects."], ans: 1, exp: "Confounding variables (exercise & flu vaccines) provide an alternative cause." },
      { stem: "After banning plastic bags, city landfill tonnage fell 8%, proving the bag ban reduced waste. Weakener?", opts: ["A major commercial construction boom ended the same year, halving heavy debris deliveries.", "Reusable bags cost $1.", "Neighboring cities kept plastic bags.", "Recycling bins were repainted.", "Paper bag use increased slightly."], ans: 0, exp: "Drop in construction debris explains the 8% landfill tonnage drop." },
      { stem: "A tutoring app raised average math scores by 14 points among students who completed all 20 modules. Weakener?", opts: ["Only the most motivated, high-performing students persisted through all 20 modules.", "The app works offline.", "20 modules take 6 weeks.", "Parents praised the interface.", "Verbal modules are planned next."], ans: 0, exp: "Attrition / self-selection bias among completers." },
      { stem: "Which finding most STRENGTHENS the claim that nocturnal pollinator moths are vital to wildflower reproduction?", opts: ["When nocturnal moths were excluded from test plots using fine mesh at night, wildflower seed production fell 65%.", "Bees visit wildflowers during the morning.", "Moths are attracted to white petals.", "Wildflowers bloom in late spring.", "Some moths migrate south."], ans: 0, exp: "Controlled removal of moths directly causes a 65% drop in seed output." },
      { stem: "Auto fatalities per mile fell 15% last year, so fewer people died in car crashes last year than the year before. Flaw?", opts: ["Confuses a rate per mile with the absolute number of fatalities when total miles driven may have risen sharply.", "Ignores motorcycle accidents.", "Assumes speed limits stayed constant.", "Relies on police reports.", "Ignores weather variations."], ans: 0, exp: "Rate vs. raw count fallacy." },
      { stem: "Hotel occupancy rose from 65% to 80% after renovating the lobby, proving lobby design drives bookings. Weakener?", opts: ["The city's largest rival convention hotel closed for structural repairs during that exact period.", "Renovations cost $2M.", "Room rates stayed flat.", "Guests liked the new lighting.", "Staff uniforms were updated."], ans: 0, exp: "Competitor closure displaced guests into this hotel." },
      { stem: "To cut paper waste, a firm will charge $0.10 per printed page. What weakens this plan's effectiveness?", opts: ["Department budgets automatically reimburse all employee printing charges without review.", "Printers use recycled paper.", "Digital signatures are available.", "Toner costs are rising.", "Most memos are under 3 pages."], ans: 0, exp: "Automatic reimbursement removes the financial deterrent." },
      { stem: "Survey: 88% of respondents on a tech blog's homepage oppose stricter AI regulation, proving the public opposes regulation. Flaw?", opts: ["Self-selected readers of a tech blog are unrepresentative of the general public.", "12% favored regulation.", "The poll ran for 48 hours.", "AI laws vary by country.", "Some respondents voted twice."], ans: 0, exp: "Biased, non-representative sample." }
    ]
  },

  gmac_vr_bf: {
    examples: [
      { q: "Paradox: Luxury watchmaker raised prices 25% yet unit sales rose 18% next quarter.", steps: ["Resolution: Higher pricing repositioned the brand into the ultra-luxury gifting segment, attracting affluent buyers."] },
      { q: "Boldface: '[1] Solar battery costs have dropped 40%. [2] Consequently, utility-scale solar will displace gas peaker plants by 2030.'", steps: ["[1] is a factual premise supporting [2], which is the main conclusion."] },
      { q: "Evaluate: 'Switching to remote work cut office rent, so company profit margins will rise.'", steps: ["Key question: 'Will remote collaboration delays reduce billable client output by more than the rent savings?'"] },
      { q: "Paradox: City added 200 new buses yet average commuter wait time increased.", steps: ["Resolution: The new buses were assigned exclusively to low-density outer suburbs while inner-city frequency was cut."] }
    ],
    drills: [
      { stem: "Airline cut fares 20% yet passenger load factor fell from 82% to 74%. Which resolves this?", opts: ["Fuel prices fell 10%.", "Competitors matched the cut while the airline replaced 120-seat jets with 180-seat aircraft.", "Business travelers book late.", "Website had brief downtime.", "Satisfaction scores improved."], ans: 1, exp: "50% larger seat capacity outpaced passenger growth, lowering percentage load factor." },
      { stem: "To evaluate whether banning smartphones in classrooms improves exam scores, which question is most useful?", opts: ["Do students in smartphone-banned classrooms achieve higher gains than students in control classrooms with identical teachers?", "How much do smartphones cost?", "Do parents own smartphones?", "Are tablets allowed?", "How long is each class period?"], ans: 0, exp: "Directly compares treatment vs. control outcomes." },
      { stem: "Paradox: Smartphone battery capacity doubled over 5 years, yet average time between charges stayed at 18 hours.", steps: ["Resolution: Brighter high-refresh screens and 5G background radios doubled hourly power draw."], opts: ["Screen brightness and 5G background processors doubled hourly power consumption over the same period.", "Chargers became faster.", "Phone weights stayed light.", "Lithium prices fluctuated.", "Users bought portable power banks."], ans: 0, exp: "Doubled capacity divided by doubled power draw = same 18-hour battery life." },
      { stem: "Boldface: 'Critics claim [1] high-speed rail is unprofitable. Yet [2] regional GDP gains exceed operating subsidies.'", opts: ["[1] is a position the author rebuts; [2] is evidence supporting the author's counter-conclusion.", "[1] is the main conclusion; [2] is a concession.", "Both are premises.", "Both are conclusions.", "[1] is background; [2] is a flaw."], ans: 0, exp: "[1] states the opposing view; [2] provides counter-evidence." },
      { stem: "Paradox: A hospital introduced an AI triage tool that cuts diagnosis time in half, yet average ER patient stay length rose.", opts: ["Faster diagnosis attracted complex transfer cases from neighboring hospitals that required multi-day inpatient beds.", "Nurses liked the AI interface.", "Hospital parking expanded.", "Ambulance sirens were updated.", "Lab fees stayed unchanged."], ans: 0, exp: "Higher acuity case mix increased average stay duration." },
      { stem: "Evaluate: 'Our new packaging is 100% biodegradable, so launching it will boost market share among eco-conscious shoppers.'", opts: ["Will the biodegradable packaging increase retail shelf price above what eco-conscious shoppers are willing to pay?", "What color is the packaging?", "How long does decomposition take in ocean water?", "Do competitors use cardboard?", "Is the factory solar-powered?"], ans: 0, exp: "Price elasticity test determines whether shoppers actually buy it." },
      { stem: "Paradox: Harvested cod tonnage fell 30% in 2025 despite fishing fleets spending 20% more hours at sea.", opts: ["Overfishing in prior years depleted mature cod stocks, forcing boats to search longer for smaller catches.", "Cod prices rose at wholesale.", "Fuel efficiency improved.", "Weather was unusually calm.", "Export tariffs dropped."], ans: 0, exp: "Stock depletion explains lower yield despite higher effort." },
      { stem: "Boldface: '[1] Municipal bond yields are tax-exempt. Thus [2] high-bracket investors earn higher after-tax returns from munis than corporate bonds.'", opts: ["[1] is a premise; [2] is the conclusion drawn from it.", "[1] is the conclusion; [2] is evidence.", "Both are opposing claims.", "[1] is an objection.", "[2] is an unstated assumption."], ans: 0, exp: "'Thus' signals [2] is the conclusion supported by premise [1]." }
    ]
  },

  gmac_vr_rc1: {
    examples: [
      { q: "Structure: Para 1 outlines classical elasticity; Para 2 introduces behavioral anchoring; Para 3 synthesizes when each holds.", steps: ["Primary Purpose: Reconcile two competing pricing models by defining the boundary conditions for each."] },
      { q: "Tone: Author describes traditional GDP metrics as 'indispensable for fiscal accounting yet blind to ecological depletion.'", steps: ["Author's Attitude: Balanced and analytical—acknowledges utility while noting a specific limitation."] },
      { q: "Pivot: 'For decades historians attributed the Bronze Age collapse to a single invasion. Recent paleoclimate cores, however, point to a 150-year megadrought.'", steps: ["Function of 'however': Signals a paradigm shift from monocausal invasion theories to environmental evidence."] },
      { q: "Main Idea: Passage traces how deep-ocean trenches sequester carbon faster than surface forests.", steps: ["Main Point: Deep marine trenches play an underappreciated, major role in long-term global carbon sequestration."] }
    ],
    drills: [
      { stem: "'Early advocates claimed open-plan offices would boost collaboration. Yet tracking across 14 HQs showed face-to-face talk fell 70%.' Function of 2nd sentence?", opts: ["Proves IM is superior.", "Presents empirical evidence contradicting early advocates' prediction.", "Recommends private offices.", "Explains acoustic privacy.", "Summarizes office history."], ans: 1, exp: "'Yet' introduces empirical data refuting the initial prediction." },
      { stem: "An author writes: 'While Dr. Gomez's archival discovery is undeniably groundbreaking, her chronological dating rests on a fragile assumption.' Author's tone toward Gomez?", opts: ["Dismissive and hostile", "Uncritically admiring", "Respectful of the discovery yet skeptical of the dating method", "Indifferent", "Sarcastic"], ans: 2, exp: "Praises the discovery ('undeniably groundbreaking') while critiquing the dating assumption." },
      { stem: "Passage Para 1 introduces a puzzle in bird navigation; Para 2 evaluates magnetic-field sensing; Para 3 favors quantum cryptochrome receptors. Primary purpose?", opts: ["Evaluate competing hypotheses to explain a biological phenomenon.", "Argue against laboratory bird research.", "Chronicle the history of ornithology.", "Compare bird and mammal eyesight.", "Describe avian migration routes."], ans: 0, exp: "Presents a puzzle and weighs competing explanatory mechanisms." },
      { stem: "When an RC author uses the phrase 'conventional wisdom holds that...', what most commonly follows in the next paragraph?", opts: ["Unqualified agreement", "A qualification or rebuttal introducing newer evidence", "A bibliography", "An unrelated anecdote", "A mathematical proof"], ans: 1, exp: "'Conventional wisdom' is a standard GMAC setup for a contrasting pivot." },
      { stem: "Passage discusses two 19th-century economists: Mill emphasized institutional reform, whereas Jevons focused on marginal utility math. Main organization?", opts: ["Chronological biography", "Compare and contrast two theoretical approaches", "Cause and effect", "Problem and policy proposal", "Refutation of both thinkers"], ans: 1, exp: "Contrasts Mill's institutional lens with Jevons's mathematical framework." },
      { stem: "Why does the author mention 'the 1973 oil embargo' in a passage about Japanese compact car exports?", opts: ["To illustrate an external shock that accelerated consumer demand for fuel-efficient imports.", "To argue for domestic oil drilling.", "To criticize highway speed limits.", "To explain shipping container design.", "To prove oil prices never recover."], ans: 0, exp: "Serves as an illustrative historical catalyst for fuel-efficiency demand." },
      { stem: "Which title best fits a passage explaining how mycelial fungal networks transfer nutrients between forest trees?", opts: ["Subterranean Symbiosis: Nutrient Exchange in Forest Ecosystems", "The Commercial Mushroom Industry", "Deforestation in Boreal Zones", "Photosynthesis in Alpine Pines", "Soil Erosion Control"], ans: 0, exp: "Captures both the mechanism (fungal networks) and ecological role (nutrient exchange)." },
      { stem: "If Para 2 begins with 'Moreover, recent satellite telemetry corroborates this pattern...', Para 2's role is to:", opts: ["Provide additional supporting evidence for the thesis introduced in Para 1.", "Contradict Para 1.", "Introduce a new unrelated topic.", "Conclude the essay.", "Question the telemetry accuracy."], ans: 0, exp: "'Moreover' + 'corroborates' signals reinforcing evidence." }
    ]
  },

  gmac_vr_rc2: {
    examples: [
      { q: "Text: 'Unlike deep-sea vents that sustain life without sunlight, shallow coral reefs depend on photosynthetic symbionts.'", steps: ["Inference: Shallow coral reefs cannot survive indefinitely in total darkness, whereas vent ecosystems can."] },
      { q: "Detail: 'Of the 420 manuscripts cataloged, fewer than 15% contained marginalia in vernacular dialects.'", steps: ["Supported Fact: Over 85% of the cataloged manuscripts lacked vernacular marginalia."] },
      { q: "Application: Author argues firms with decentralized R&D adapt faster to local regulations.", steps: ["Application: A pharma firm giving regional labs autonomy to reformulate drugs will clear local approvals faster."] },
      { q: "Inference: 'Although synthetic indigo eliminated agricultural indigo exports by 1910, artisanal weavers continued prized natural-dye production.'", steps: ["Inference: Natural indigo production persisted in niche artisanal markets after 1910."] }
    ],
    drills: [
      { stem: "'Electric trucks achieve lower per-km energy costs than diesel on routes under 300 km, though battery weight cuts long-haul payload by 12%.' Supported?", opts: ["Diesel will dominate forever.", "Electric trucks cost more per km on 200 km routes.", "On routes under 300 km, electric trucks have a per-km energy cost advantage over diesel.", "Payload is irrelevant.", "Cutting weight 12% eliminates charging."], ans: 2, exp: "Directly paraphrases the first clause." },
      { stem: "'No surviving Roman concrete harbor pier has suffered saltwater rebar corrosion because Roman concrete lacked embedded steel reinforcement.' Supported?", opts: ["Embedded steel reinforcement contributes to saltwater corrosion in modern concrete piers.", "Roman concrete was stronger than all modern alloys.", "Romans built piers only in freshwater.", "Modern engineers never use concrete.", "Saltwater dissolves volcanic ash."], ans: 0, exp: "Lack of steel prevented rebar corrosion, implying steel is the corrosion vulnerability." },
      { stem: "'Among surveyed CFOs, 62% cited cyber risk as a top-three threat, up from 41% three years earlier.' Which can be inferred?", opts: ["Cyber risk is now the #1 threat for 62% of CFOs.", "The proportion of surveyed CFOs ranking cyber risk among their top three threats increased by 21 percentage points.", "38% of CFOs ignore cybersecurity.", "Cyber attacks doubled in frequency.", "All CFOs increased IT budgets."], ans: 1, exp: "62% - 41% = +21 percentage points; avoids exaggerating 'top-three' into '#1'." },
      { stem: "'Because tardigrades enter cryptobiosis—halting metabolism—they survive extreme desiccation that is lethal to active cells.' Supported?", opts: ["Active metabolic processes make cells vulnerable to extreme desiccation.", "Tardigrades are immortal.", "Cryptobiosis occurs only in ocean trenches.", "All invertebrates enter cryptobiosis.", "Desiccation accelerates metabolism."], ans: 0, exp: "Halting metabolism enables survival of desiccation lethal to active cells." },
      { stem: "'Unlike traditional index funds that weight firms by market capitalization, equal-weight indices rebalance quarterly, incurring higher turnover.' Supported?", opts: ["Equal-weight indices experience higher portfolio turnover than traditional market-cap index funds.", "Market-cap funds never rebalance.", "Equal-weight funds always outperform.", "Quarterly rebalancing is illegal in Europe.", "Market-cap funds hold fewer stocks."], ans: 0, exp: "Explicitly stated comparison ('incurring higher turnover')." },
      { stem: "'Archaeologists found obsidian blades at Site A, yet the nearest volcanic obsidian source lies 400 km across open sea.' Inference?", opts: ["Ancient seafaring transport or maritime trade networks reached Site A.", "Site A had an active volcano.", "Obsidian blades were used as currency.", "Site A was abandoned due to eruptions.", "Metal tools were unknown."], ans: 0, exp: "Volcanic obsidian across 400 km of sea implies maritime transport/trade." },
      { stem: "'While caffeine blocks adenosine receptors to mask fatigue, it does not eliminate the underlying physiological sleep debt.' Supported?", opts: ["Caffeine temporarily conceals tiredness without replacing actual sleep recovery.", "Caffeine permanently cures sleep deprivation.", "Adenosine causes insomnia.", "Sleep debt cannot be repaid.", "Decaf coffee blocks adenosine."], ans: 0, exp: "'Masks fatigue' without eliminating 'underlying sleep debt'." },
      { stem: "'Only firms holding Tier-1 security clearance were invited to bid on the defense satellite contract.' Inference?", opts: ["Any firm invited to bid on the defense satellite contract held Tier-1 security clearance.", "All Tier-1 firms won contracts.", "Satellite contracts are always classified.", "Tier-2 firms submitted joint bids.", "Clearance takes five years."], ans: 0, exp: "'Only X were invited' => 'Invited -> X'." }
    ]
  }
};
