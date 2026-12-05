/**
 * 45 Parametric Procedural Question Generators (3 distinct templates per each of the 15 topics).
 * Every invocation randomizes parameters, computes exact mathematical truth,
 * builds realistic distractors, and attaches live SVG diagrams where helpful.
 */
import {
  randInt, pick, shuffle, sampleUnique, factorial, nPr, nCr, multinomial, fibonacci,
  formatNum, buildNumericOptions, buildTextOptions, computeMSTKruskal,
  computeBFSDistances, computeDFSTraversal, computeMetricStats, computeDijkstra
} from "./mathUtils.js";
import {
  renderVennSVG, renderGridSVG, renderWeightedGraphSVG, renderDegreeRowSVG
} from "../visuals/svgRenderer.js";

function makeSetStr(arr) {
  return `{${[...arr].sort((a, b) => a - b).join(", ")}}`;
}

// ========================= TOPIC 1: To'plamlar =========================
function genT1SetOp() {
  const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const common = sampleUnique(pool, randInt(1, 2));
  const rest = pool.filter((x) => !common.includes(x));
  const onlyA = sampleUnique(rest, 2);
  const rest2 = rest.filter((x) => !onlyA.includes(x));
  const onlyB = sampleUnique(rest2, 2);

  const A = [...onlyA, ...common].sort((a, b) => a - b);
  const B = [...onlyB, ...common].sort((a, b) => a - b);
  const op = pick(["union", "inter", "diff", "symdiff"]);

  const opMap = {
    union: { sym: "A ∪ B", res: [...onlyA, ...common, ...onlyB], name: "Birlashma" },
    inter: { sym: "A ∩ B", res: [...common], name: "Kesishma" },
    diff: { sym: "A \\ B", res: [...onlyA], name: "Ayirma" },
    symdiff: { sym: "A △ B", res: [...onlyA, ...onlyB], name: "Simmetrik ayirma" }
  };

  const chosen = opMap[op];
  const correct = makeSetStr(chosen.res);
  const distractors = Object.entries(opMap)
    .filter(([k]) => k !== op)
    .map(([, v]) => makeSetStr(v.res));
  distractors.push(makeSetStr(onlyB));

  const { options, correctIndex } = buildTextOptions(correct, distractors);
  return {
    signature: `t1_op_${op}_${A.join("-")}_${B.join("-")}`,
    topicId: 1,
    difficulty: "easy",
    type: "procedural",
    prompt: `A = ${makeSetStr(A)} va B = ${makeSetStr(B)} to‘plamlar berilgan. ${chosen.sym} natijasini toping.`,
    visualHtml: renderVennSVG({
      onlyA: onlyA.sort((a, b) => a - b).join(","),
      both: common.sort((a, b) => a - b).join(","),
      onlyB: onlyB.sort((a, b) => a - b).join(","),
      highlight: op
    }),
    options,
    correctIndex,
    explanation: `${chosen.name} (${chosen.sym}) qoidasiga ko‘ra natija ${correct} ga teng.`
  };
}

function genT1InclusionExclusion() {
  const inter = randInt(4, 14);
  const onlyA = randInt(6, 18);
  const onlyB = randInt(5, 16);
  const neither = randInt(2, 8);
  const total = onlyA + inter + onlyB + neither;
  const sizeA = onlyA + inter;
  const sizeB = onlyB + inter;
  const unionSize = total - neither;

  const pair = pick([
    ["Telegram", "Instagram"],
    ["Python", "JavaScript"],
    ["Matematika", "Fizika"],
    ["Futbol", "Basketbol"]
  ]);
  const { options, correctIndex } = buildNumericOptions(inter, [
    sizeA + sizeB - total,
    onlyA,
    onlyB,
    inter + neither
  ], "nafar");

  return {
    signature: `t1_ie_${total}_${sizeA}_${sizeB}_${neither}`,
    topicId: 1,
    difficulty: "medium",
    type: "procedural",
    prompt: `Guruhda jami ${total} nafar talaba bor. Ulardan ${sizeA} nafari ${pair[0]}, ${sizeB} nafari ${pair[1]} bilan shug‘ullanadi, ${neither} nafari esa ikkalasini ham tanlamagan. Ikkalasini ham bir vaqtda tanlagan talabalar nechta?`,
    options,
    correctIndex,
    explanation: `Kamida bittasini tanlaganlar: |A ∪ B| = ${total} − ${neither} = ${unionSize}. Kesishma: |A ∩ B| = ${sizeA} + ${sizeB} − ${unionSize} = ${inter} nafar.`
  };
}

function genT1Cartesian() {
  const a = randInt(3, 7);
  const b = randInt(3, 6);
  const ans = a * b;
  const ctx = pick([
    [`${a} xil taom`, `${b} xil ichimlik`, "kombo juftligi"],
    [`${a} xil shim`, `${b} xil ko‘ylak`, "kiyim obrazi"],
    [`${a} ta foydalanuvchi`, `${b} xil kirish huquqi`, "SQL JOIN yozuvi"]
  ]);
  const { options, correctIndex } = buildNumericOptions(ans, [a + b, ans + a, ans - b, a * b * 2], "ta");
  return {
    signature: `t1_cart_${a}_${b}`,
    topicId: 1,
    difficulty: "easy",
    type: "procedural",
    prompt: `Sizda ${ctx[0]} (A to‘plam) va ${ctx[1]} (B to‘plam) bor. Dekart ko‘paytma A × B orqali jami nechta ${ctx[2]} hosil qilish mumkin?`,
    options,
    correctIndex,
    explanation: `Dekart ko‘paytma elementlari soni: |A × B| = |A| · |B| = ${a} × ${b} = ${ans} ta.`
  };
}

// ========================= TOPIC 2: Kombinatorika asoslari =========================
function genT2AddVsMul() {
  const isAdd = Math.random() < 0.45;
  const a = randInt(3, 6);
  const b = randInt(2, 5);
  const c = randInt(2, 4);
  if (isAdd) {
    const ans = a + b + c;
    const { options, correctIndex } = buildNumericOptions(ans, [a * b * c, a * b + c, ans + 2, ans - 1], "xil");
    return {
      signature: `t2_add_${a}_${b}_${c}`,
      topicId: 2,
      difficulty: "easy",
      type: "procedural",
      prompt: `Dasturchi ombordan faqat BITTA qurilma tanlashi kerak: ${a} xil MacBook, ${b} xil Windows YOKI ${c} xil Linux noutbuki bor. Jami necha xil tanlov mavjud?`,
      options,
      correctIndex,
      explanation: `Faqat bitta qurilma tanlanayotgani (YOKI bog‘lovchisi) uchun Qo‘shish qonuni ishlaydi: ${a} + ${b} + ${c} = ${ans} xil.`
    };
  }
  const ans = a * b * c;
  const { options, correctIndex } = buildNumericOptions(ans, [a + b + c, a * b + c, ans + a, ans * 2], "xil");
  return {
    signature: `t2_mul_${a}_${b}_${c}`,
    topicId: 2,
    difficulty: "easy",
    type: "procedural",
    prompt: `Server arxitekturasi uchun ${a} xil Operatsion tizim VA ${b} xil Web-server VA ${c} xil Ma’lumotlar bazasidan bittadan tanlanadi. Jami necha xil server muhiti qurish mumkin?`,
    options,
    correctIndex,
    explanation: `Barcha komponentlar birgalikda (VA bog‘lovchisi) tanlangani uchun Ko‘paytirish qonuni ishlaydi: ${a} × ${b} × ${c} = ${ans} xil.`
  };
}

function genT2ConstrainedPin() {
  const len = pick([3, 4]);
  const mode = pick(["noZero", "oddOnly"]);
  if (mode === "noZero") {
    const ans = 9 * Math.pow(10, len - 1);
    const { options, correctIndex } = buildNumericOptions(ans, [Math.pow(10, len), Math.pow(9, len), 8 * Math.pow(10, len - 1)], "ta");
    return {
      signature: `t2_pin_nz_${len}`,
      topicId: 2,
      difficulty: "medium",
      type: "procedural",
      prompt: `Bank kartasi uchun ${len} xonali raqamli PIN-kod (0–9) tuzilmoqda. 1-raqam “0” bo‘la olmaydi, qolgan xonalarda raqamlar takrorlanishi mumkin. Jami nechta PIN-kod mavjud?`,
      options,
      correctIndex,
      explanation: `1-xona uchun 9 ta (1–9), qolgan ${len - 1} ta xonaning har biri uchun 10 tadan tanlov: 9 × 10^${len - 1} = ${formatNum(ans)} ta.`
    };
  }
  const ans = Math.pow(5, len);
  const { options, correctIndex } = buildNumericOptions(ans, [Math.pow(10, len), 5 * len, nPr(5, len), Math.pow(4, len)], "ta");
  return {
    signature: `t2_pin_odd_${len}`,
    topicId: 2,
    difficulty: "medium",
    type: "procedural",
    prompt: `Faqat toq raqamlardan (1, 3, 5, 7, 9) foydalanib, takrorlanishga ruxsat etilgan nechta ${len} xonali kod tuzish mumkin?`,
    options,
    correctIndex,
    explanation: `Toq raqamlar 5 ta. Har bir xonaga 5 tadan variant tushadi: 5^${len} = ${formatNum(ans)} ta.`
  };
}

function genT2RouterPaths() {
  const ab = randInt(2, 5);
  const bc = randInt(2, 5);
  const ad = randInt(2, 4);
  const dc = randInt(2, 5);
  const direct = randInt(1, 3);
  const ans = ab * bc + ad * dc + direct;
  const { options, correctIndex } = buildNumericOptions(ans, [
    ab + bc + ad + dc + direct,
    ab * bc * ad * dc,
    ab * bc + ad * dc,
    ans + 4
  ], "ta");
  return {
    signature: `t2_router_${ab}_${bc}_${ad}_${dc}_${direct}`,
    topicId: 2,
    difficulty: "hard",
    type: "procedural",
    prompt: `A serverdan C serverga ma’lumot uzatishning 3 ta mustaqil yo‘nalishi bor: B orqali (A–B = ${ab}, B–C = ${bc} kabel), D orqali (A–D = ${ad}, D–C = ${dc} kabel) va to‘g‘ridan-to‘g‘ri A–C = ${direct} kabel. Jami nechta marshrut mavjud?`,
    options,
    correctIndex,
    explanation: `1-yo‘nalish: ${ab}×${bc}=${ab * bc}; 2-yo‘nalish: ${ad}×${dc}=${ad * dc}; 3-yo‘nalish: ${direct}. Mustaqil yo‘nalishlar qo‘shiladi: ${ab * bc} + ${ad * dc} + ${direct} = ${ans} ta.`
  };
}

// ========================= TOPIC 3: Takrorlanmas elementlar =========================
function genT3Permutations() {
  const n = randInt(4, 7);
  const ans = factorial(n);
  const ctx = pick([
    `${n} ta serverni ketma-ket ishga tushirish`,
    `${n} ta musiqadan iborat pleylistni tartiblash`,
    `${n} ta dasturchini qator ish stollariga joylashtirish`
  ]);
  const { options, correctIndex } = buildNumericOptions(ans, [Math.pow(n, 2), factorial(n - 1), factorial(n) / 2, n * (n - 1)], "xil");
  return {
    signature: `t3_pn_${n}`,
    topicId: 3,
    difficulty: "easy",
    type: "procedural",
    prompt: `${ctx}ning jami necha xil ketma-ketligi mavjud (barcha elementlar qatnashadi)?`,
    options,
    correctIndex,
    explanation: `Barcha n = ${n} ta element qatnashib, o‘zaro o‘rin almashgani uchun: P_${n} = ${n}! = ${formatNum(ans)} xil.`
  };
}

function genT3Arrangements() {
  const n = randInt(6, 11);
  const k = pick([2, 3]);
  const ans = nPr(n, k);
  const roles = k === 2 ? "1-o‘rin (iPhone) va 2-o‘rin (AirPods)" : "Oltin, Kumush va Bronza medallari";
  const { options, correctIndex } = buildNumericOptions(ans, [nCr(n, k), Math.pow(n, k), ans - n, n * k], "xil");
  return {
    signature: `t3_ank_${n}_${k}`,
    topicId: 3,
    difficulty: "medium",
    type: "procedural",
    prompt: `Musobaqada ${n} ta ishtirokchi qatnashmoqda. ${roles} uchun g‘oliblarni necha xil usulda taqsimlash mumkin?`,
    options,
    correctIndex,
    explanation: `O‘rinlar har xil (TARTIB MUHIM!) va takrorlanish yo‘q ⇒ O‘rinlashtirish: A_${n}^${k} = ${n}! / (${n - k})! = ${formatNum(ans)} xil.`
  };
}

function genT3Combinations() {
  const n = randInt(7, 13);
  const k = pick([2, 3]);
  const ans = nCr(n, k);
  const ctx = pick([
    `${n} ta serverdan aynan ${k} ta zaxira (backup) serverni tanlash`,
    `${n} nafar nomzoddan ${k} kishilik teng huquqli jamoa tuzish`,
    `${n} ta yangi funksiyadan ixtiyoriy ${k} tasini testlash uchun tanlash`
  ]);
  const { options, correctIndex } = buildNumericOptions(ans, [nPr(n, k), n * k, nCr(n, k) + n, nCr(n - 1, k)], "xil");
  return {
    signature: `t3_cnk_${n}_${k}`,
    topicId: 3,
    difficulty: "medium",
    type: "procedural",
    prompt: `${ctx}ning necha xil usuli mavjud (tartib ahamiyatsiz)?`,
    options,
    correctIndex,
    explanation: `Tartib muhim emas va elementlar takrorlanmaydi ⇒ Guruhlash: C_${n}^${k} = ${n}! / (${k}! · ${n - k}!) = ${formatNum(ans)} xil.`
  };
}

// ========================= TOPIC 4: Takroriy kombinatsiyalar =========================
function genT4RepArrange() {
  const base = pick([2, 3, 4, 5, 6]);
  const k = base <= 3 ? randInt(4, 6) : randInt(3, 4);
  const ans = Math.pow(base, k);
  const { options, correctIndex } = buildNumericOptions(ans, [Math.pow(k, base), base * k, nCr(base + k - 1, k), ans * base], "xil");
  return {
    signature: `t4_ar_${base}_${k}`,
    topicId: 4,
    difficulty: "easy",
    type: "procedural",
    prompt: `So‘rovnomada ${k} ta savol bor va har bir savolga ${base} xil javob variantidan birini belgilash mumkin. Foydalanuvchi so‘rovnomani jami necha xil usulda to‘ldira oladi?`,
    options,
    correctIndex,
    explanation: `Har bir savol uchun ${base} ta mustaqil variant mavjud (takroriy o‘rinlashtirish): Ā_${base}^${k} = ${base}^${k} = ${formatNum(ans)} xil.`
  };
}

function genT4RepPerm() {
  const a = randInt(2, 4);
  const b = randInt(2, 4);
  const c = pick([0, 1, 2]);
  const total = a + b + c;
  const counts = c > 0 ? [a, b, c] : [a, b];
  const ans = multinomial(counts);
  const desc = c > 0
    ? `${a} ta Audio, ${b} ta Video va ${c} ta Matn paketi`
    : `${a} ta TCP va ${b} ta UDP paketi`;
  const denomText = counts.map((x) => `${x}!`).join(" · ");
  const { options, correctIndex } = buildNumericOptions(ans, [factorial(total) / a, nCr(total + 1, a), ans * 2, Math.max(1, ans - total)], "xil");
  return {
    signature: `t4_pr_${counts.join("_")}`,
    topicId: 4,
    difficulty: "medium",
    type: "procedural",
    prompt: `Router jami ${total} ta paketni (${desc}) ketma-ket uzatishi kerak. Bir xil turdagi paketlar farqlanmasa, uzatish ketma-ketliklari soni nechta?`,
    options,
    correctIndex,
    explanation: `Takroriy o‘rin almashtirish: P̄_${total}(${counts.join(",")}) = ${total}! / (${denomText}) = ${formatNum(ans)} xil.`
  };
}

function genT4StarsBars() {
  const n = randInt(2, 4);
  const k = randInt(4, 8);
  const ans = nCr(n + k - 1, k);
  const { options, correctIndex } = buildNumericOptions(ans, [nCr(n + k, k), Math.pow(n, k), n * k, nCr(k, n)], "xil");
  return {
    signature: `t4_cr_${n}_${k}`,
    topicId: 4,
    difficulty: "hard",
    type: "procedural",
    prompt: `${n} xil server turiga ${k} ta mutlaqo bir xil RAM modulini necha xil usulda taqsimlash mumkin (ba’zi serverlarga 0 ta tushishi ham mumkin)?`,
    options,
    correctIndex,
    explanation: `“Shar va to‘siqlar” (takroriy guruhlash): C̄_${n}^${k} = C_${n + k - 1}^${k} = C_${n + k - 1}^${n - 1} = ${formatNum(ans)} xil taqsimot.`
  };
}

// ========================= TOPIC 5: Paskal, Nyuton, Fibonachchi =========================
function genT5RowSum() {
  const n = randInt(4, 10);
  const askInverse = Math.random() < 0.45;
  const total = Math.pow(2, n);
  if (askInverse) {
    const { options, correctIndex } = buildNumericOptions(n, [n - 1, n + 1, n + 2, Math.floor(total / 2)]);
    return {
      signature: `t5_inv_${n}`,
      topicId: 5,
      difficulty: "easy",
      type: "procedural",
      prompt: `Paskal uchburchagining qaysi n-qatori elementlari yig‘indisi ${formatNum(total)} ga teng?`,
      options,
      correctIndex,
      explanation: `n-qator elementlari yig‘indisi 2ⁿ ga teng. 2ⁿ = ${formatNum(total)} ⇒ n = ${n}.`
    };
  }
  const { options, correctIndex } = buildNumericOptions(total, [Math.pow(2, n - 1), Math.pow(2, n + 1), n * n, nCr(n, 2)]);
  return {
    signature: `t5_sum_${n}`,
    topicId: 5,
    difficulty: "easy",
    type: "procedural",
    prompt: `Paskal uchburchagining ${n}-qatoridagi barcha binomial koeffitsiyentlar yig‘indisi (C_${n}⁰ + C_${n}¹ + ... + C_${n}^${n}) nimaga teng?`,
    options,
    correctIndex,
    explanation: `Binomial koeffitsiyentlar yig‘indisi xossasiga ko‘ra: Σ C_${n}^k = 2^${n} = ${formatNum(total)}.`
  };
}

function genT5GridPaths() {
  const m = randInt(2, 5);
  const n = randInt(2, 4);
  const ans = nCr(m + n, n);
  const { options, correctIndex } = buildNumericOptions(ans, [m * n, factorial(m + n), nPr(m + n, n), nCr(m + n - 1, n)], "ta");
  return {
    signature: `t5_grid_${m}_${n}`,
    topicId: 5,
    difficulty: "medium",
    type: "procedural",
    prompt: `Robot-marshrutizator (0, 0) nuqtadan (${m}, ${n}) nuqtaga faqat O‘ngga va Tepaga yurib yetib borishi kerak. Eng qisqa yo‘llar soni nechta?`,
    visualHtml: renderGridSVG(m, n),
    options,
    correctIndex,
    explanation: `Jami ${m} + ${n} = ${m + n} ta qadam tashlanadi (${m} ta o‘ngga, ${n} ta tepaga). Usullar soni: C_${m + n}^${n} = ${formatNum(ans)} ta.`
  };
}

function genT5FibonacciStairs() {
  const steps = randInt(5, 10);
  // 1-qavat: 1, 2-qavat: 2, ..., N-qavat: F_{N+1}
  const ans = fibonacci(steps + 1);
  const { options, correctIndex } = buildNumericOptions(ans, [fibonacci(steps), fibonacci(steps + 2), Math.pow(2, steps - 1), steps * 2], "xil");
  return {
    signature: `t5_fib_${steps}`,
    topicId: 5,
    difficulty: "medium",
    type: "procedural",
    prompt: `Monitoring skaneri har qadamda 1 yoki 2 qavat yuqoriga sakray oladi. Skaner ${steps}-qavatga jami necha xil usulda chiqa oladi?`,
    options,
    correctIndex,
    explanation: `Usul(N) = Usul(N−1) + Usul(N−2) Fibonachchi qoidasiga tushadi (1→1, 2→2, 3→3, 4→5, 5→8, ...). ${steps}-qavat uchun javob: F_${steps + 1} = ${ans} xil.`
  };
}

// ========================= TOPIC 6: Kombinatorik algoritmlar =========================
function genT6Complexity() {
  const cases = [
    {
      name: "O‘rin almashtirish (Pₙ)",
      time: "O(n!)",
      space: "O(n)",
      reason: "Barcha n! ta o‘rin almashtirish generatsiya qilinadi, rekursiya chuqurligi n."
    },
    {
      name: "Takroriy o‘rinlashtirish (Āₙᵏ)",
      time: "O(nᵏ)",
      space: "O(k)",
      reason: "Har k ta darajada n tadan shoxlanish bo‘ladi ⇒ jami nᵏ ta barg, stek chuqurligi k."
    },
    {
      name: "Guruhlash (Cₙᵏ)",
      time: "O(Cₙᵏ)",
      space: "O(k)",
      reason: "Faqat Cₙᵏ ta noyob guruh generatsiya qilinadi, rekursiya chuqurligi k."
    }
  ];
  const item = pick(cases);
  const { options, correctIndex } = buildTextOptions(
    `${item.time} vaqt, ${item.space} xotira`,
    ["O(n²) vaqt, O(n²) xotira", "O(log n) vaqt, O(1) xotira", "O(2ⁿ) vaqt, O(n!) xotira", "O(n) vaqt, O(n²) xotira"]
  );
  return {
    signature: `t6_comp_${item.time}`,
    topicId: 6,
    difficulty: "medium",
    type: "procedural",
    prompt: `Backtracking yordamida ${item.name} ning barcha variantlarini generatsiya qilish algoritmining vaqt va qo‘shimcha xotira (call stack) murakkabligi qanday?`,
    options,
    correctIndex,
    explanation: item.reason
  };
}

function genT6OutputCount() {
  const n = randInt(4, 7);
  const k = pick([2, 3]);
  const withRep = Math.random() < 0.5;
  const ans = withRep ? nCr(n + k - 1, k) : nCr(n, k);
  const nextStart = withRep ? "i" : "i + 1";
  const { options, correctIndex } = buildNumericOptions(ans, [
    withRep ? nCr(n, k) : nCr(n + k - 1, k),
    nPr(n, k),
    Math.pow(n, k)
  ], "ta");
  return {
    signature: `t6_trace_${n}_${k}_${withRep ? "rep" : "norep"}`,
    topicId: 6,
    difficulty: "hard",
    type: "procedural",
    prompt: `combine(elements, k=${k}, start=0) Backtracking funksiyasida len(elements) = ${n} va keyingi rekursiyada next_start = ${nextStart} uzatilmoqda. Funksiya ekranga jami nechta natija chop etadi?`,
    options,
    correctIndex,
    explanation: `next_start = ${nextStart} bu ${withRep ? "takroriy guruhlash (C̄ₙᵏ = C_{n+k-1}^k)" : "takrorlanmas guruhlash (Cₙᵏ)"} algoritmidir ⇒ jami ${formatNum(ans)} ta natija chiqadi.`
  };
}

function genT6ControlRule() {
  const scenarios = [
    {
      goal: "Parol buzish (Brute-Force, takroriy o‘rinlashtirish Āₙᵏ)",
      ans: "used[] massivi ishlatilmaydi, sikl har safar 0 dan boshlanadi",
      wrong: ["start = i + 1 ishlatiladi", "Counter > 0 tekshiriladi", "Faqat k = n holatida ishlaydi"]
    },
    {
      goal: "Dron marshrutlari (barcha nuqtalardan 1 marta o‘tish — Pₙ)",
      ans: "used[i] bool massivi orqali olingan tugunlar belgilanadi",
      wrong: ["start = i ishlatiladi", "used[] umuman kerak emas", "Faqat juft indekslar olinadi"]
    },
    {
      goal: "Load Balancing (6 serverdan tartibsiz 3 tasini tanlash — Cₙᵏ)",
      ans: "start = i + 1 uzatilib, faqat oldinga siljinadi",
      wrong: ["start = i uzatiladi", "used[] ishlatilmaydi va 0 dan yuriladi", "Counter bilan kamaytiriladi"]
    }
  ];
  const sc = pick(scenarios);
  const { options, correctIndex } = buildTextOptions(sc.ans, sc.wrong);
  return {
    signature: `t6_rule_${sc.goal.slice(0, 12)}`,
    topicId: 6,
    difficulty: "easy",
    type: "procedural",
    prompt: `${sc.goal} masalasini Backtracking kodida yozishda qaysi nazorat mexanizmi tanlanadi?`,
    options,
    correctIndex,
    explanation: `To‘g‘ri tanlov: ${sc.ans}.`
  };
}

// ========================= TOPIC 7: Hosil qiluvchi funksiyalar =========================
function genT7BinomCoeff() {
  const n = randInt(6, 12);
  const k = randInt(2, 4);
  const ans = nCr(n, k);
  const { options, correctIndex } = buildNumericOptions(ans, [nPr(n, k), n * k, nCr(n, k - 1), nCr(n - 1, k)]);
  return {
    signature: `t7_binom_${n}_${k}`,
    topicId: 7,
    difficulty: "easy",
    type: "procedural",
    prompt: `G(x) = (1 + x)^${n} hosil qiluvchi funksiyasi yoyilmasida x^${k} hadining oldidagi koeffitsiyent nimaga teng?`,
    options,
    correctIndex,
    explanation: `Nyuton binomiga ko‘ra (1 + x)^${n} da x^${k} ning koeffitsiyenti C_${n}^${k} = ${formatNum(ans)} ga teng.`
  };
}

function genT7DiceSum() {
  const target = randInt(3, 11);
  // Exact ways for 2 standard 6-sided dice summing to target
  const ans = 6 - Math.abs(7 - target);
  const { options, correctIndex } = buildNumericOptions(ans, [ans + 1, ans + 2, Math.max(1, ans - 1), target - 1], "ta");
  return {
    signature: `t7_dice2_${target}`,
    topicId: 7,
    difficulty: "medium",
    type: "procedural",
    prompt: `2 ta standart (1–6) zar tashlandi. G(x) = (x + x² + x³ + x⁴ + x⁵ + x⁶)² hosil qiluvchi funksiyasida x^${target} ning koeffitsiyenti (yig‘indi ${target} chiqish usullari soni) nechta?`,
    options,
    correctIndex,
    explanation: `a + b = ${target} (1 ≤ a, b ≤ 6) shartini qanoatlantiruvchi juftliklar soni: 6 − |7 − ${target}| = ${ans} ta.`
  };
}

function genT7CoinChangeGF() {
  const coinSets = [
    [1, 2, 5],
    [1, 3, 5],
    [2, 5, 10],
    [1, 2, 10]
  ];
  const coins = pick(coinSets);
  const correct = `1 / [(1 − x^${coins[0]})(1 − x^${coins[1]})(1 − x^${coins[2]})]`.replace("x^1", "x");
  const w1 = `(1 + x^${coins[0]})(1 + x^${coins[1]})(1 + x^${coins[2]})`.replace("x^1", "x");
  const w2 = `1 / (1 − x^${coins[0] + coins[1] + coins[2]})`;
  const w3 = `x^${coins[0]} + x^${coins[1]} + x^${coins[2]}`.replace("x^1", "x");
  const { options, correctIndex } = buildTextOptions(correct, [w1, w2, w3]);
  return {
    signature: `t7_coins_${coins.join("_")}`,
    topicId: 7,
    difficulty: "hard",
    type: "procedural",
    prompt: `Cheksiz miqdordagi ${coins.join(", ")} so‘mlik tangalar yordamida N so‘m yig‘ish usullari sonini topuvchi hosil qiluvchi funksiya G(x) qanday yoziladi?`,
    options,
    correctIndex,
    explanation: `Har bir c nominalli cheksiz tanga (1 + xᶜ + x²ᶜ + ...) = 1/(1 − xᶜ) qatorini beradi. Mustaqil tanlovlar ko‘paytiriladi: ${correct}.`
  };
}

// ========================= TOPIC 8: Graflar nazariyasiga kirish =========================
function genT8Handshaking() {
  const n = randInt(4, 6);
  const valid = Math.random() < 0.7;
  const degs = [];
  for (let i = 0; i < n - 1; i += 1) degs.push(randInt(1, n - 1));
  const sumSoFar = degs.reduce((a, b) => a + b, 0);
  const last = (sumSoFar % 2 === 0) ? (valid ? 2 : 3) : (valid ? 3 : 2);
  degs.push(last);
  const totalSum = degs.reduce((a, b) => a + b, 0);

  if (valid) {
    const edges = totalSum / 2;
    const { options, correctIndex } = buildNumericOptions(edges, [totalSum, edges + 1, Math.max(1, edges - 1), n], "ta");
    return {
      signature: `t8_hs_val_${degs.join("_")}`,
      topicId: 8,
      difficulty: "easy",
      type: "procedural",
      prompt: `Yo‘naltirilmagan grafda ${n} ta tugunning darajalari: ${degs.join(", ")}. Qo‘l berib ko‘rishish lemmasiga ko‘ra grafda nechta qirra (|E|) bor?`,
      visualHtml: renderDegreeRowSVG(degs),
      options,
      correctIndex,
      explanation: `Σ deg(v) = ${degs.join(" + ")} = ${totalSum} = 2|E| ⇒ |E| = ${totalSum} / 2 = ${edges} ta qirra.`
    };
  }

  const { options, correctIndex } = buildTextOptions(
    "Mumkin emas (darajalar yig‘indisi toq son)",
    [
      `Ha, mumkin (${Math.floor(totalSum / 2)} ta qirra)`,
      `Ha, mumkin (${totalSum} ta qirra)`,
      `Ha, bu to‘liq K_${n} grafi`
    ]
  );
  return {
    signature: `t8_hs_inv_${degs.join("_")}`,
    topicId: 8,
    difficulty: "medium",
    type: "procedural",
    prompt: `Tugunlarining darajalari ${degs.join(", ")} bo‘lgan yo‘naltirilmagan graf mavjud bo‘lishi mumkinmi?`,
    visualHtml: renderDegreeRowSVG(degs),
    options,
    correctIndex,
    explanation: `Darajalar yig‘indisi ${totalSum} (toq son). Qo‘l berib ko‘rishish lemmasiga (Σ deg = 2|E|) ko‘ra yig‘indi doimo juft bo‘lishi shart — bunday graf mavjud emas!`
  };
}

function genT8CompleteOrBipartite() {
  const isComplete = Math.random() < 0.5;
  if (isComplete) {
    const n = randInt(5, 11);
    const ans = (n * (n - 1)) / 2;
    const { options, correctIndex } = buildNumericOptions(ans, [n * (n - 1), n * n, n - 1, ans + n], "ta");
    return {
      signature: `t8_kn_${n}`,
      topicId: 8,
      difficulty: "easy",
      type: "procedural",
      prompt: `To‘liq graf K_${n} (${n} ta tugun, har biri qolgan barchasi bilan ulangan) da jami nechta qirra mavjud?`,
      options,
      correctIndex,
      explanation: `To‘liq grafda qirralar soni: |E| = C_${n}² = ${n}·(${n}−1)/2 = ${ans} ta.`
    };
  }
  const m = randInt(3, 6);
  const n = randInt(3, 7);
  const ans = m * n;
  const { options, correctIndex } = buildNumericOptions(ans, [m + n, (m + n) * (m + n - 1) / 2, m * n + m, 2 * m * n], "ta");
  return {
    signature: `t8_kmn_${m}_${n}`,
    topicId: 8,
    difficulty: "easy",
    type: "procedural",
    prompt: `Ikki bo‘lakli to‘liq graf K_{${m},${n}} da jami nechta qirra mavjud?`,
    options,
    correctIndex,
    explanation: `K_{m,n} da V₁ (${m} ta) ning har bir tuguni V₂ (${n} ta) ning barcha tugunlariga ulanadi: |E| = ${m} × ${n} = ${ans} ta.`
  };
}

function genT8RegularGraph() {
  const r = pick([2, 3, 4]);
  const n = r % 2 === 1 ? pick([6, 8, 10, 12]) : randInt(5, 10);
  const ans = (n * r) / 2;
  const { options, correctIndex } = buildNumericOptions(ans, [n * r, n + r, ans + n, (n * (n - 1)) / 2], "ta");
  return {
    signature: `t8_reg_${n}_${r}`,
    topicId: 8,
    difficulty: "medium",
    type: "procedural",
    prompt: `${n} ta serverning har biri aynan ${r} tadan boshqa serverga ulangan (${r}-regulyar tarmoq). Tizimda jami nechta kabel (qirra) bor?`,
    options,
    correctIndex,
    explanation: `Darajalar yig‘indisi: ${n} × ${r} = ${n * r}. Handshaking lemmasiga ko‘ra |E| = ${n * r} / 2 = ${ans} ta kabel.`
  };
}

// ========================= TOPIC 9: Graf ma'lumot tuzilmalari =========================
function genT9EulerPlanar() {
  const v = randInt(4, 10);
  const e = randInt(v, Math.min(3 * v - 6, v + 7));
  const f = 2 - v + e;
  const { options, correctIndex } = buildNumericOptions(f, [f + 1, Math.max(1, f - 1), e - v, v + e - 2], "ta soha");
  return {
    signature: `t9_euler_f_${v}_${e}`,
    topicId: 9,
    difficulty: "easy",
    type: "procedural",
    prompt: `Bog‘lamli planar grafda |V| = ${v} ta tugun va |E| = ${e} ta qirra bor. Eyler formulasiga ko‘ra u tekislikni nechta sohaga (|F|) ajratadi?`,
    options,
    correctIndex,
    explanation: `Eyler planar formulasi: |V| − |E| + |F| = 2 ⇒ |F| = 2 − ${v} + ${e} = ${f} ta soha.`
  };
}

function genT9Chromatic() {
  const k = randInt(3, 6);
  const isDiamond = Math.random() < 0.55;
  if (isDiamond) {
    const ans = k * (k - 1) * (k - 2) * (k - 2);
    const { options, correctIndex } = buildNumericOptions(ans, [k * (k - 1) * (k - 2), Math.pow(k, 4), k * Math.pow(k - 1, 3), ans + k], "xil");
    return {
      signature: `t9_chrom_diam_${k}`,
      topicId: 9,
      difficulty: "hard",
      type: "procedural",
      prompt: `Etalon (Olmos) grafining xromatik ko‘phadi P_G(k) = k(k − 1)(k − 2)². Ushbu grafni k = ${k} xil rang bilan qo‘shni tugunlarni bir xil bo‘yamasdan necha xil usulda bo‘yash mumkin?`,
      options,
      correctIndex,
      explanation: `P_G(${k}) = ${k} · (${k - 1}) · (${k - 2})² = ${formatNum(ans)} xil bo‘yash usuli.`
    };
  }
  const ans = k * (k - 1) * (k - 2);
  const { options, correctIndex } = buildNumericOptions(ans, [Math.pow(k, 3), k * (k - 1), nCr(k, 3), ans * 2], "xil");
  return {
    signature: `t9_chrom_k3_${k}`,
    topicId: 9,
    difficulty: "medium",
    type: "procedural",
    prompt: `K₃ uchburchak grafining xromatik ko‘phadi P(k) = k(k − 1)(k − 2). Uni k = ${k} xil rangga necha xil to‘g‘ri usulda bo‘yash mumkin?`,
    options,
    correctIndex,
    explanation: `P(${k}) = ${k} × ${k - 1} × ${k - 2} = ${formatNum(ans)} xil.`
  };
}

function genT9IncidenceSize() {
  const v = randInt(4, 11);
  const e = randInt(v + 1, v + 10);
  const correct = `${v} × ${e} (satrlar: V, ustunlar: E)`;
  const { options, correctIndex } = buildTextOptions(correct, [
    `${v} × ${v} (kvadrat matritsa)`,
    `${e} × ${e} (kvadrat matritsa)`,
    `${e} × ${v} (satrlar: E, ustunlar: V)`,
    `${v + 1} × ${e} (satrlar: V+1, ustunlar: E)`
  ]);
  return {
    signature: `t9_inc_${v}_${e}`,
    topicId: 9,
    difficulty: "easy",
    type: "procedural",
    prompt: `|V| = ${v} ta tugun va |E| = ${e} ta qirradan iborat grafning Insidentlik matritsasi (B) o‘lchami qanday bo‘ladi?`,
    options,
    correctIndex,
    explanation: `Insidentlik matritsasida satrlar tugunlarni (|V|), ustunlar qirralarni (|E|) ifodalaydi ⇒ o‘lchami ${v} × ${e}.`
  };
}

// ========================= TOPIC 10: Graf amallari, Eyler, Gamilton, Planar =========================
function genT10GraphOps() {
  const v1 = randInt(2, 5);
  const e1 = randInt(v1 - 1, Math.min(v1 * (v1 - 1) / 2, v1 + 1));
  const v2 = randInt(2, 5);
  const e2 = randInt(v2 - 1, Math.min(v2 * (v2 - 1) / 2, v2 + 1));
  const isJoin = Math.random() < 0.5;

  if (isJoin) {
    const ans = e1 + e2 + v1 * v2;
    const { options, correctIndex } = buildNumericOptions(ans, [e1 + e2, v1 * e2 + v2 * e1, v1 * v2, ans + v1], "ta");
    return {
      signature: `t10_join_${v1}_${e1}_${v2}_${e2}`,
      topicId: 10,
      difficulty: "medium",
      type: "procedural",
      prompt: `Ajralgan G₁ (|V₁|=${v1}, |E₁|=${e1}) va G₂ (|V₂|=${v2}, |E₂|=${e2}) graflarini Biriktirish (Join: G₁ + G₂) natijasida jami nechta qirra hosil bo‘ladi?`,
      options,
      correctIndex,
      explanation: `Biriktirish formulasi: |E(G₁ + G₂)| = |E₁| + |E₂| + |V₁|·|V₂| = ${e1} + ${e2} + ${v1}×${v2} = ${ans} ta qirra.`
    };
  }
  const ans = v1 * e2 + v2 * e1;
  const { options, correctIndex } = buildNumericOptions(ans, [e1 + e2 + v1 * v2, v1 * v2, e1 * e2, ans + 2], "ta");
  return {
    signature: `t10_prod_${v1}_${e1}_${v2}_${e2}`,
    topicId: 10,
    difficulty: "medium",
    type: "procedural",
    prompt: `G₁ (|V₁|=${v1}, |E₁|=${e1}) va G₂ (|V₂|=${v2}, |E₂|=${e2}) graflarning Dekart ko‘paytmasi (G₁ □ G₂) da nechta qirra bo‘ladi?`,
    options,
    correctIndex,
    explanation: `Dekart ko‘paytmasi qirralari: |E(G₁ □ G₂)| = |V₁|·|E₂| + |V₂|·|E₁| = ${v1}×${e2} + ${v2}×${e1} = ${ans} ta.`
  };
}

function genT10EulerCriteria() {
  const mode = pick(["circuit", "trail", "none"]);
  let degs;
  let correct;
  let why;
  if (mode === "circuit") {
    degs = [2, 4, 2, 4, 2, pick([2, 4])];
    correct = "Ha, Eyler sikli mavjud (yopiq holda chiziladi)";
    why = "Barcha tugunlarning darajasi juft son (toq tugunlar 0 ta) ⇒ Eyler sikli mavjud.";
  } else if (mode === "trail") {
    degs = [3, 3, 4, 2, pick([2, 4]), 2];
    correct = "Faqat ochiq Eyler zanjiri mavjud (sikli yo‘q)";
    why = "Grafda aynan 2 ta toq darajali tugun bor ⇒ biridan boshlab ikkinchisida tugovchi Eyler zanjiri mavjud.";
  } else {
    degs = [3, 3, 3, 3, 2, pick([2, 4])];
    correct = "Eyler sikli ham, zanjiri ham mavjud emas";
    why = "Toq darajali tugunlar soni 4 ta (> 2) ⇒ qalamni uzmasdan chizib bo‘lmaydi.";
  }
  const { options, correctIndex } = buildTextOptions(correct, [
    "Ha, Eyler sikli mavjud (yopiq holda chiziladi)",
    "Faqat ochiq Eyler zanjiri mavjud (sikli yo‘q)",
    "Eyler sikli ham, zanjiri ham mavjud emas",
    "Bu graf bog‘lamsiz o‘rmon hisoblanadi"
  ]);
  return {
    signature: `t10_eul_${mode}_${degs.join("_")}`,
    topicId: 10,
    difficulty: "easy",
    type: "procedural",
    prompt: `Bog‘lamli graf tugunlarining darajalari: ${degs.join(", ")}. Eyler mezoniga ko‘ra bu graf haqida nima deyish mumkin?`,
    visualHtml: renderDegreeRowSVG(degs),
    options,
    correctIndex,
    explanation: why
  };
}

function genT10PlanarBound() {
  const v = randInt(5, 14);
  const ans = 3 * v - 6;
  const { options, correctIndex } = buildNumericOptions(ans, [2 * v - 4, (v * (v - 1)) / 2, 3 * v - 3, 2 * v + 2], "ta");
  return {
    signature: `t10_planar_${v}`,
    topicId: 10,
    difficulty: "medium",
    type: "procedural",
    prompt: `|V| = ${v} ta tugunli oddiy planar grafda eng ko‘pi bilan nechta qirra (|E|_max) bo‘lishi mumkin?`,
    options,
    correctIndex,
    explanation: `Oddiy planar graf chegarasi: |E| ≤ 3|V| − 6 = 3(${v}) − 6 = ${ans} ta qirra.`
  };
}

// ========================= TOPIC 11: Daraxtlar va Ostov daraxti =========================
function genT11ForestFormula() {
  const c = randInt(1, 5);
  const v = randInt(c + 6, c + 22);
  const e = v - c;
  if (c === 1) {
    const { options, correctIndex } = buildNumericOptions(e, [v, v + 1, v - 2, (v * (v - 1)) / 2], "ta");
    return {
      signature: `t11_tree_${v}`,
      topicId: 11,
      difficulty: "easy",
      type: "procedural",
      prompt: `${v} ta server bog‘langan daraxt (Tree) topologiyasida ulangan. Tarmoqda jami nechta kabel (qirra) ishlatilgan?`,
      options,
      correctIndex,
      explanation: `n tugunli daraxtda doimo |E| = |V| − 1 = ${v} − 1 = ${e} ta qirra bo‘ladi.`
    };
  }
  const { options, correctIndex } = buildNumericOptions(c, [c + 1, Math.max(1, c - 1), v - e + 1, e], "ta");
  return {
    signature: `t11_forest_${v}_${e}`,
    topicId: 11,
    difficulty: "medium",
    type: "procedural",
    prompt: `${v} ta tugun va ${e} ta qirradan iborat siklsiz graf (o‘rmon) nechta bog‘lamlilik komponentasiga (alohida daraxtga) ega?`,
    options,
    correctIndex,
    explanation: `O‘rmon formulasi: |E| = |V| − c ⇒ c = |V| − |E| = ${v} − ${e} = ${c} ta daraxt (komponenta).`
  };
}

function genT11CayleyOrCyclomatic() {
  const isCayley = Math.random() < 0.5;
  if (isCayley) {
    const n = randInt(3, 6);
    const ans = Math.pow(n, n - 2);
    const { options, correctIndex } = buildNumericOptions(ans, [Math.pow(n, n - 1), factorial(n), Math.pow(n - 1, n - 2), n * (n - 1)], "ta");
    return {
      signature: `t11_cayley_${n}`,
      topicId: 11,
      difficulty: "medium",
      type: "procedural",
      prompt: `Keli (Cayley) formulasiga ko‘ra, raqamlangan n = ${n} ta tugun ustida jami nechta turli daraxt qurish mumkin?`,
      options,
      correctIndex,
      explanation: `Keli teoremasi: T_${n} = ${n}^(${n}−2) = ${n}^${n - 2} = ${formatNum(ans)} ta daraxt.`
    };
  }
  const v = randInt(6, 15);
  const e = randInt(v + 2, v + 10);
  const chords = e - v + 1;
  const { options, correctIndex } = buildNumericOptions(chords, [e - v, v - 1, chords + 1, Math.max(1, chords - 1)], "ta");
  return {
    signature: `t11_cyc_${v}_${e}`,
    topicId: 11,
    difficulty: "medium",
    type: "procedural",
    prompt: `Bog‘lamli grafda |V| = ${v} va |E| = ${e} bo‘lsa, uni Ostov daraxtiga aylantirish uchun nechta ortiqcha qirrani (xordani) o‘chirish kerak?`,
    options,
    correctIndex,
    explanation: `Sikllomatik son (fundamental sikllar): ν(G) = |E| − |V| + 1 = ${e} − ${v} + 1 = ${chords} ta qirra o‘chiriladi.`
  };
}

function genT11DynamicMST() {
  const nodes = [
    { label: "A", x: 55, y: 100 },
    { label: "B", x: 165, y: 38 },
    { label: "C", x: 165, y: 162 },
    { label: "D", x: 300, y: 38 },
    { label: "E", x: 300, y: 162 }
  ];
  const pairs = [
    [0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 4], [3, 4]
  ];
  const edges = pairs.map(([u, v], idx) => ({
    id: `e${idx}`,
    u,
    v,
    w: randInt(1, 9)
  }));
  const { totalWeight, mstEdges } = computeMSTKruskal(nodes.length, edges);
  const chosenDesc = mstEdges.map((e) => `(${nodes[e.u].label},${nodes[e.v].label})=${e.w}`).join(" + ");
  const { options, correctIndex } = buildNumericOptions(totalWeight, [
    totalWeight + 1,
    totalWeight + 2,
    Math.max(4, totalWeight - 1),
    totalWeight + 3
  ]);
  return {
    signature: `t11_mst_${edges.map((e) => e.w).join("_")}`,
    topicId: 11,
    difficulty: "hard",
    type: "procedural",
    prompt: `Chizmadagi tarozili bog‘lamli grafning Minimal Ostov Daraxti (MST) umumiy og‘irligini (Kruskal yoki Prim algoritmi bo‘yicha) toping.`,
    visualHtml: renderWeightedGraphSVG({ nodes, edges }),
    options,
    correctIndex,
    explanation: `Kruskal bo‘yicha sikl bermaydigan eng arzon 4 ta qirra: ${chosenDesc} = ${totalWeight}.`
  };
}

// Shared planar layout helpers for Topics 12-15 (non-crossing clean layouts)
const SIX_NODE_LAYOUT = [
  { label: "A", x: 48, y: 100 },
  { label: "B", x: 142, y: 40 },
  { label: "C", x: 142, y: 160 },
  { label: "D", x: 242, y: 40 },
  { label: "E", x: 242, y: 160 },
  { label: "F", x: 318, y: 100 }
];

function buildPlanarSixEdges(includeList) {
  return includeList.map(([u, v], idx) => ({ id: `e${idx}`, u, v }));
}

// ========================= TOPIC 12: Masofa va DFS =========================
function genT12MetricCenterOrDiam() {
  // Base spine guarantees connected 6-vertex graph; add random planar subset of chords
  const base = [[0, 1], [1, 3], [3, 5], [0, 2], [2, 4]];
  const chords = [[1, 2], [1, 4], [3, 4], [4, 5]];
  const mask = randInt(1, 14); // non-empty varied chord configuration
  const pairs = [...base];
  chords.forEach((pair, idx) => {
    if ((mask >> idx) & 1) pairs.push(pair);
  });
  const edges = buildPlanarSixEdges(pairs);
  const { eccentricities, radius, diameter, centerIndices } = computeMetricStats(6, edges);
  const askKind = pick(["diam", "rad", "ecc"]);

  if (askKind === "ecc") {
    const vIdx = randInt(0, 5);
    const ans = eccentricities[vIdx];
    const { options, correctIndex } = buildNumericOptions(ans, [
      Math.max(1, ans - 1),
      ans + 1,
      ans + 2,
      radius === ans ? diameter + 1 : radius
    ]);
    return {
      signature: `t12_ecc_${mask}_${vIdx}`,
      topicId: 12,
      difficulty: "medium",
      type: "procedural",
      prompt: `Chizmadagi vaznsiz grafda ${SIX_NODE_LAYOUT[vIdx].label} uchning eksentrisiteti e(${SIX_NODE_LAYOUT[vIdx].label}) nechaga teng?`,
      visualHtml: renderWeightedGraphSVG({ nodes: SIX_NODE_LAYOUT, edges, highlightNodes: [vIdx] }),
      options,
      correctIndex,
      explanation: `e(v) = max u d(v, u). ${SIX_NODE_LAYOUT[vIdx].label} uchdan eng uzoq uchgacha eng qisqa yo‘l uzunligi ${ans} ga teng.`
    };
  }

  const isDiam = askKind === "diam";
  const ans = isDiam ? diameter : radius;
  const centerStr = centerIndices.map((i) => SIX_NODE_LAYOUT[i].label).join(", ");
  const { options, correctIndex } = buildNumericOptions(ans, [
    Math.max(1, ans - 1),
    ans + 1,
    ans + 2,
    isDiam ? radius : diameter
  ]);
  return {
    signature: `t12_${askKind}_${mask}`,
    topicId: 12,
    difficulty: "medium",
    type: "procedural",
    prompt: isDiam
      ? `Chizmadagi bog‘lanishli grafning diametri diam(G) nechaga teng?`
      : `Chizmadagi bog‘lanishli grafning radiusi rad(G) nechaga teng?`,
    visualHtml: renderWeightedGraphSVG({ nodes: SIX_NODE_LAYOUT, edges }),
    options,
    correctIndex,
    explanation: `Eksentrisitetlar [A..F]: (${eccentricities.join(", ")}). rad(G) = ${radius}, diam(G) = ${diameter}, markaz Z(G) = {${centerStr}}.`
  };
}

function genT12DFSOrderOrTime() {
  const templates = [
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [3, 5]],
    [[0, 1], [0, 2], [1, 3], [2, 4], [4, 5], [3, 4]],
    [[0, 1], [1, 2], [1, 3], [2, 4], [3, 5], [4, 5]],
    [[0, 1], [0, 2], [1, 4], [2, 3], [3, 5], [4, 5]]
  ];
  const tplIdx = randInt(0, templates.length - 1);
  const startIdx = randInt(0, 2);
  const edges = buildPlanarSixEdges(templates[tplIdx]);
  const { entry, exit, order } = computeDFSTraversal(6, edges, startIdx, false);
  const startLbl = SIX_NODE_LAYOUT[startIdx].label;

  if (pick([true, false])) {
    const targetIdx = randInt(0, 5);
    const targetLbl = SIX_NODE_LAYOUT[targetIdx].label;
    const ans = exit[targetIdx];
    const { options, correctIndex } = buildNumericOptions(ans, [
      entry[targetIdx],
      Math.max(2, ans - 1),
      ans + 1,
      ans + 2
    ]);
    return {
      signature: `t12_dfstime_${tplIdx}_${startIdx}_${targetIdx}`,
      topicId: 12,
      difficulty: "hard",
      type: "procedural",
      prompt: `${startLbl} uchdan boshlab alifbo tartibida DFS bajarilsa (d[${startLbl}]=1), ${targetLbl} uchning chiqish vaqti f[${targetLbl}] nechaga teng bo‘ladi?`,
      visualHtml: renderWeightedGraphSVG({ nodes: SIX_NODE_LAYOUT, edges, highlightNodes: [startIdx] }),
      options,
      correctIndex,
      explanation: `DFS tashrif tartibi: ${order.map((i) => SIX_NODE_LAYOUT[i].label).join(" → ")}. ${targetLbl} uchun kirish d[${targetLbl}] = ${entry[targetIdx]}, chiqish f[${targetLbl}] = ${ans}.`
    };
  }

  const bfsFallback = computeBFSDistances(6, edges, startIdx, false).order;
  const labels = (arr) => arr.map((i) => SIX_NODE_LAYOUT[i].label).join(" → ");
  const correctStr = labels(order);
  const revAdj = [...order].slice(0, 1).concat([...order].slice(1).reverse());
  const sw1 = [...order];
  [sw1[1], sw1[2]] = [sw1[2], sw1[1]];
  const sw2 = [...order];
  [sw2[2], sw2[3]] = [sw2[3], sw2[2]];
  const sw3 = [...order];
  [sw3[4], sw3[5]] = [sw3[5], sw3[4]];
  const { options, correctIndex } = buildTextOptions(correctStr, [
    labels(bfsFallback),
    labels(sw1),
    labels(sw2),
    labels(sw3),
    labels(revAdj)
  ]);
  return {
    signature: `t12_dfsord_${tplIdx}_${startIdx}`,
    topicId: 12,
    difficulty: "medium",
    type: "procedural",
    prompt: `${startLbl} uchdan boshlab qo‘shnilar alifbo tartibida ko‘rilsa, DFS uchlarga kirish tartibi qanday bo‘ladi?`,
    visualHtml: renderWeightedGraphSVG({ nodes: SIX_NODE_LAYOUT, edges, highlightNodes: [startIdx] }),
    options,
    correctIndex,
    explanation: `Alifbo bo‘yicha chuqurlikka kirish ketma-ketligi: ${correctStr}.`
  };
}

function genT12BackEdgesOrBrackets() {
  if (pick([true, false])) {
    const n = randInt(7, 22);
    const c = randInt(1, 3);
    const backEdges = randInt(2, 12);
    const m = n - c + backEdges;
    const { options, correctIndex } = buildNumericOptions(backEdges, [
      m - n,
      backEdges + c,
      Math.max(1, backEdges - 1),
      m - n + c + 2
    ]);
    return {
      signature: `t12_back_${n}_${m}_${c}`,
      topicId: 12,
      difficulty: "medium",
      type: "procedural",
      prompt: `n = ${n} ta uch, m = ${m} ta qirra va c = ${c} ta bog‘lanishli komponentaga ega yo‘naltirilmagan grafda DFS o‘rmoni qurilganda nechta teskari qirra (back edge) hosil bo‘ladi?`,
      options,
      correctIndex,
      explanation: `DFS o‘rmonida daraxt qirralari soni n − c = ${n - c}. Teskari qirralar soni = m − (n − c) = ${m} − ${n - c} = ${backEdges}.`
    };
  }

  const du = randInt(1, 6);
  const span = randInt(3, 8);
  const fu = du + 2 * span + 1;
  const relType = pick(["desc", "disjoint", "anc"]);
  let dv;
  let fv;
  let correctText;
  if (relType === "desc") {
    dv = du + 1;
    fv = fu - 1;
    correctText = "v uch DFS daraxtida u ning avlodi (quyi tuguni)";
  } else if (relType === "anc") {
    dv = Math.max(1, du - 1);
    fv = fu + 3;
    correctText = "u uch DFS daraxtida v ning avlodi (quyi tuguni)";
  } else {
    dv = fu + randInt(1, 3);
    fv = dv + randInt(1, 5);
    correctText = "u va v DFS daraxtida hech biri ikkinchisining avlodi emas";
  }
  const actualDu = relType === "anc" ? dv + 1 : du;
  const actualFu = relType === "anc" ? fv - 2 : fu;
  const { options, correctIndex } = buildTextOptions(correctText, [
    "v uch DFS daraxtida u ning avlodi (quyi tuguni)",
    "u uch DFS daraxtida v ning avlodi (quyi tuguni)",
    "u va v DFS daraxtida hech biri ikkinchisining avlodi emas",
    "(u, v) albatta ko‘ndalang qirra hisoblanadi"
  ]);
  return {
    signature: `t12_br_${relType}_${actualDu}_${actualFu}_${dv}_${fv}`,
    topicId: 12,
    difficulty: "hard",
    type: "procedural",
    prompt: `Qavslar teoremasiga ko‘ra, DFS vaqt belgilari [d[u], f[u]] = [${actualDu}, ${actualFu}] va [d[v], f[v]] = [${dv}, ${fv}] bo‘lsa, u va v haqida qaysi xulosa to‘g‘ri?`,
    options,
    correctIndex,
    explanation: `Qavslar teoremasiga ko‘ra, intervallar ichma-ich yotsa ([d[v], f[v]] ⊂ [d[u], f[u]]), ichki uch ajdodning avlodi bo‘ladi; kesishmasa, qarindoshlik yo‘q.`
  };
}

// ========================= TOPIC 13: BFS metodi =========================
function genT13BFSLayerOrBipartite() {
  const base = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]];
  const extraChords = [[1, 2], [1, 4], [3, 4]];
  const mask = randInt(0, 7);
  const pairs = [...base];
  extraChords.forEach((p, idx) => {
    if ((mask >> idx) & 1) pairs.push(p);
  });
  const edges = buildPlanarSixEdges(pairs);
  const startIdx = pick([0, 5]);
  const startLbl = SIX_NODE_LAYOUT[startIdx].label;
  const { dist } = computeBFSDistances(6, edges, startIdx, false);
  const layer2 = [];
  const layer1 = [];
  const layer3 = [];
  dist.forEach((d, idx) => {
    if (d === 1) layer1.push(SIX_NODE_LAYOUT[idx].label);
    if (d === 2) layer2.push(SIX_NODE_LAYOUT[idx].label);
    if (d === 3) layer3.push(SIX_NODE_LAYOUT[idx].label);
  });

  const targetK = layer2.length > 0 ? 2 : 1;
  const targetArr = targetK === 2 ? layer2 : layer1;
  const correctStr = `{${targetArr.join(", ")}}`;
  const allOther = SIX_NODE_LAYOUT.map((n) => n.label).filter((l) => l !== startLbl);
  const d1 = `{${layer1.join(", ")}}`;
  const d3 = layer3.length > 0 ? `{${layer3.join(", ")}}` : `{${allOther.slice(0, 3).join(", ")}}`;
  const dAlt1 = `{${targetArr.slice(0, -1).concat([startLbl]).sort().join(", ")}}`;
  const dAlt2 = `{${allOther.slice(1, 4).join(", ")}}`;
  const dAlt3 = `{${targetArr.join(", ")}, ${startLbl}}`;

  const { options, correctIndex } = buildTextOptions(correctStr, [d1, d3, dAlt1, dAlt2, dAlt3]);
  return {
    signature: `t13_layer_${mask}_${startIdx}_${targetK}`,
    topicId: 13,
    difficulty: "easy",
    type: "procedural",
    prompt: `Chizmadagi vaznsiz grafda ${startLbl} uchdan BFS bajarilganda, S_${targetK}(${startLbl}) sath (masofasi aynan ${targetK} ga teng uchlar to‘plami) qaysi?`,
    visualHtml: renderWeightedGraphSVG({ nodes: SIX_NODE_LAYOUT, edges, highlightNodes: [startIdx] }),
    options,
    correctIndex,
    explanation: `${startLbl} dan BFS qatlamlari: d = 1 → {${layer1.join(", ")}}; d = 2 → {${layer2.join(", ") || "∅"}}.`
  };
}

function genT13ShortestPathCountSigma() {
  // Rich planar combinations guaranteeing varied sigma(F) values without crossing diagonals
  const combos = [
    [[0, 1], [0, 2], [1, 3], [2, 3], [3, 5], [2, 4], [4, 5]],
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [3, 5], [4, 5]],
    [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]],
    [[0, 1], [0, 2], [1, 4], [2, 4], [1, 3], [3, 5], [4, 5], [3, 4]],
    [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [1, 4]],
    [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]]
  ];
  const idx = randInt(0, combos.length - 1);
  const edges = buildPlanarSixEdges(combos[idx]);
  const { dist, sigma } = computeBFSDistances(6, edges, 0, false);
  const ans = sigma[5];
  const { options, correctIndex } = buildNumericOptions(ans, [
    Math.max(1, ans - 1),
    ans + 1,
    ans + 2,
    ans + 3
  ]);
  return {
    signature: `t13_sigma_${idx}_${ans}`,
    topicId: 13,
    difficulty: "medium",
    type: "procedural",
    prompt: `A uchdan F uchgacha (masofa d(A,F) = ${dist[5]}) nechta turli eng qisqa yo‘l mavjud — σ(F) qiymatini toping?`,
    visualHtml: renderWeightedGraphSVG({ nodes: SIX_NODE_LAYOUT, edges, highlightNodes: [0, 5] }),
    options,
    correctIndex,
    explanation: `BFS sathi bo‘yicha σ(v) = ∑ σ(u) formulasi qo‘llanilsa, A dan F gacha eng qisqa yo‘llar soni σ(F) = ${ans} ta.`
  };
}

function genT13BidirectionalOrTreeDiam() {
  if (pick([true, false])) {
    const b = pick([3, 4, 5, 6, 8, 10]);
    const halfK = pick([2, 3]);
    const k = halfK * 2;
    const singleBFS = Math.pow(b, k);
    const bidirBFS = 2 * Math.pow(b, halfK);
    const ratio = Math.round(singleBFS / bidirBFS);
    const { options, correctIndex } = buildNumericOptions(ratio, [
      b * halfK,
      Math.pow(b, halfK),
      Math.max(2, Math.round(ratio / 2)),
      ratio * 2
    ], "marta");
    return {
      signature: `t13_bidir_${b}_${k}`,
      topicId: 13,
      difficulty: "hard",
      type: "procedural",
      prompt: `Har bir uchning b = ${b} ta qo‘shnisi bo‘lgan grafda d(s,t) = ${k}. Oddiy BFS (≈ bᵏ) ga nisbatan ikki tomonlama BFS (≈ 2·b^(k/2)) ochiladigan uchlar sonini taxminan necha marta kamaytiradi?`,
      options,
      correctIndex,
      explanation: `Oddiy BFS: ${b}^${k} = ${formatNum(singleBFS)}; ikki tomonlama: 2·${b}^${halfK} = ${formatNum(bidirBFS)}. Nisbat ≈ ${formatNum(ratio)} marta.`
    };
  }

  const n = randInt(12, 60);
  const m = randInt(n, 3 * n);
  const isDense = pick([true, false]);
  const bfsTotal = n * (n + m);
  const extraCount = randInt(4, 15);
  const treeEdges = n - 1 + extraCount;
  const { options, correctIndex } = isDense
    ? buildTextOptions("O(n(n + m))", ["O(n + m)", "O(n³)", "O(m log n)", "O(n² log n)"])
    : buildNumericOptions(2, [n, n - 1, Math.min(n, 4)], "marta");

  if (!isDense) {
    return {
      signature: `t13_twobfs_${n}`,
      topicId: 13,
      difficulty: "easy",
      type: "procedural",
      prompt: `n = ${n} uchli daraxtning (m = ${n - 1}) diametrini barcha juftliklar o‘rniga tezkor usulda aniq topish uchun eng kamida necha marta BFS o‘tkazish kifoya?`,
      options,
      correctIndex,
      explanation: `Daraxt diametri ixtiyoriy s dan 1-BFS (eng uzoq u ni topish) va u dan 2-BFS orqali atigi 2 marta BFS bilan O(n) vaqtda topiladi.`
    };
  }

  return {
    signature: `t13_mat_${bfsTotal}_${treeEdges}`,
    topicId: 13,
    difficulty: "medium",
    type: "procedural",
    prompt: `n uchli va m qirrali vaznsiz grafda barcha (u, v) juftliklar uchun to‘liq masofa matritsasini qo‘shnilik ro‘yxatidagi BFS yordamida hisoblash murakkabligi qancha?`,
    options,
    correctIndex,
    explanation: `Bitta uchdan BFS O(n + m) vaqt oladi; barcha n ta uchdan ishga tushirilsa jami O(n(n + m)) bo‘ladi (qo‘shnilik matritsasida esa O(n³)).`
  };
}

// ========================= TOPIC 14: Deykstra algoritmi =========================
function buildWeightedSixGraph() {
  // Planar 6-node weighted graph where multi-hop path is carefully cheaper or competitive
  const pairs = [
    [0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 4], [3, 4], [3, 5], [4, 5]
  ];
  const direct = randInt(8, 14);
  const edges = pairs.map(([u, v], idx) => {
    let w = randInt(1, 9);
    if (idx === 0) w = direct; // A-B heavier or varied
    if (idx === 1) w = randInt(1, 3); // A-C cheap shortcut
    if (idx === 2) w = randInt(1, 3); // B-C cheap
    return { id: `e${idx}`, u, v, w };
  });
  return edges;
}

function genT14DijkstraShortestDist() {
  const nodes = SIX_NODE_LAYOUT.map((n, i) => ({
    ...n,
    label: ["s", "a", "b", "c", "d", "t"][i]
  }));
  const edges = buildWeightedSixGraph();
  const { dist, parent } = computeDijkstra(6, edges, 0, false);
  const ans = dist[5];

  // Reconstruct exact path
  const path = [];
  let cur = 5;
  while (cur !== -1) {
    path.push(nodes[cur].label);
    cur = parent[cur];
  }
  path.reverse();

  const { options, correctIndex } = buildNumericOptions(ans, [
    Math.max(1, ans - 1),
    ans + 1,
    ans + 2,
    ans + 3
  ]);
  return {
    signature: `t14_dist_${edges.map((e) => e.w).join("_")}`,
    topicId: 14,
    difficulty: "medium",
    type: "procedural",
    prompt: `Chizmadagi vaznli grafda Deykstra algoritmi yordamida s dan t gacha eng qisqa yo‘l masofasi δ(s, t) ni toping.`,
    visualHtml: renderWeightedGraphSVG({ nodes, edges, highlightNodes: [0, 5] }),
    options,
    correctIndex,
    explanation: `Deykstra relaksatsiyasi natijasida eng qisqa yo‘l ${path.join(" → ")} bo‘lib, umumiy vazni δ(s, t) = ${ans}.`
  };
}

function genT14CloudOrderOrRelax() {
  const nodes = SIX_NODE_LAYOUT.slice(0, 5).map((n, i) => ({
    ...n,
    label: ["s", "a", "b", "c", "d"][i]
  }));
  // Keep 5 nodes cleanly weighted to guarantee deterministic step-by-step cloud growth
  const pairs = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 4], [3, 4]];
  const edges = pairs.map(([u, v], idx) => ({
    id: `e${idx}`,
    u,
    v,
    w: randInt(1, 11)
  }));
  const { dist, cloudOrder } = computeDijkstra(5, edges, 0, false);
  const fmtOrder = (arr) => arr.map((i) => nodes[i].label).join(" → ");
  const correctStr = fmtOrder(cloudOrder);

  const bfsOrd = computeBFSDistances(5, edges, 0, false).order;
  const sw1 = [...cloudOrder];
  [sw1[1], sw1[2]] = [sw1[2], sw1[1]];
  const sw2 = [...cloudOrder];
  [sw2[2], sw2[3]] = [sw2[3], sw2[2]];
  const sw3 = [...cloudOrder];
  [sw3[3], sw3[4]] = [sw3[4], sw3[3]];
  const sw4 = [...cloudOrder];
  [sw4[1], sw4[3]] = [sw4[3], sw4[1]];

  const { options, correctIndex } = buildTextOptions(correctStr, [
    fmtOrder(bfsOrd),
    fmtOrder(sw1),
    fmtOrder(sw2),
    fmtOrder(sw3),
    fmtOrder(sw4)
  ]);

  return {
    signature: `t14_cloud_${edges.map((e) => e.w).join("_")}`,
    topicId: 14,
    difficulty: "hard",
    type: "procedural",
    prompt: `s uchdan Deykstra algoritmi bajarilganda (teng masofalarda alifbo tartibi tanlanadi), uchlar Bulut C ga qaysi tartibda tortiladi?`,
    visualHtml: renderWeightedGraphSVG({ nodes, edges, highlightNodes: [0] }),
    options,
    correctIndex,
    explanation: `Yakuniy masofalar: ${nodes.map((n, i) => `${n.label}:${dist[i]}`).join(", ")}. Bulutga kirish tartibi: ${correctStr}.`
  };
}

function genT14DijkstraComplexityOrCounter() {
  if (pick([true, false])) {
    // Negative-edge trap counterexample (like 14-ma'ruza slide 18)
    const wSA = randInt(2, 5);
    const wSB = wSA + randInt(2, 5);
    const backNeg = wSB - wSA + randInt(1, 3);
    const falseDistA = wSA;
    const trueDistA = wSB - backNeg;
    const { options, correctIndex } = buildNumericOptions(falseDistA, [
      trueDistA,
      wSB,
      wSA + wSB,
      Math.max(1, trueDistA - 1)
    ]);
    return {
      signature: `t14_neg_${wSA}_${wSB}_${backNeg}`,
      topicId: 14,
      difficulty: "hard",
      type: "procedural",
      prompt: `Yo‘naltirilgan grafda s→a (w=${wSA}), s→b (w=${wSB}) va b→a (w=−${backNeg}) yoylar bor. Manfiy yoylarga qaramay Deykstra ishga tushirilsa, a uch birinchi bulutga kirgach qaysi noto‘g‘ri d[a] qiymat bilan yopiladi?`,
      options,
      correctIndex,
      explanation: `${wSA} < ${wSB} bo‘lgani uchun a uch avval d[a]=${wSA} bilan bulutga yopiladi, garchi keyinchalik s→b→a yo‘li ${wSB}−${backNeg}=${trueDistA} bo‘lsa ham.`
    };
  }

  // Bottleneck capacity (Eng keng kanal) or Relax check
  const p1A = randInt(4, 9);
  const p1B = randInt(3, 8);
  const p2A = randInt(6, 12);
  const p2B = randInt(5, 11);
  const cap1 = Math.min(p1A, p1B);
  const cap2 = Math.min(p2A, p2B);
  const bestCap = Math.max(cap1, cap2);
  const sumMin = Math.min(p1A + p1B, p2A + p2B);
  const { options, correctIndex } = buildNumericOptions(bestCap, [
    Math.min(cap1, cap2),
    Math.max(p1A, p2A),
    sumMin,
    bestCap + 1
  ], "Mbps");

  return {
    signature: `t14_bottle_${p1A}_${p1B}_${p2A}_${p2B}`,
    topicId: 14,
    difficulty: "medium",
    type: "procedural",
    prompt: `s dan t ga ikkita parallel kanal bor: 1-yo‘l (${p1A} va ${p1B} Mbps ketma-ket bo‘g‘inlar), 2-yo‘l (${p2A} va ${p2B} Mbps). Eng keng yo‘l (bottleneck) modifikatsiyasi bo‘yicha maksimal o‘tkazuvchanlik nechaga teng?`,
    options,
    correctIndex,
    explanation: `1-yo‘l tor joyi min(${p1A},${p1B})=${cap1}; 2-yo‘l min(${p2A},${p2B})=${cap2}. Maksimali max(${cap1},${cap2}) = ${bestCap} Mbps.`
  };
}

// ========================= TOPIC 15: Digraflar =========================
function buildRandomDigraph5() {
  const nodes = SIX_NODE_LAYOUT.slice(0, 5);
  const candidateArcs = [
    [0, 1], [1, 0], [1, 2], [2, 0], [1, 3], [3, 4], [4, 2], [2, 3], [0, 2], [3, 1]
  ];
  const mask = randInt(15, 1000);
  const arcs = [];
  candidateArcs.forEach(([u, v], idx) => {
    if ((mask >> idx) & 1) arcs.push({ id: `a${arcs.length}`, u, v });
  });
  // Guarantee at least 4 arcs
  if (arcs.length < 4) {
    arcs.push({ id: "ax0", u: 0, v: 1 }, { id: "ax1", u: 1, v: 2 }, { id: "ax2", u: 2, v: 3 }, { id: "ax3", u: 3, v: 4 });
  }
  return { nodes, edges: arcs, mask };
}

function genT15DegreeLemmaOrUnderlying() {
  const { nodes, edges, mask } = buildRandomDigraph5();
  const degOut = new Array(nodes.length).fill(0);
  const degIn = new Array(nodes.length).fill(0);
  const undirSet = new Set();

  for (const e of edges) {
    degOut[e.u] += 1;
    degIn[e.v] += 1;
    const lo = Math.min(e.u, e.v);
    const hi = Math.max(e.u, e.v);
    undirSet.add(`${lo}-${hi}`);
  }

  const askKind = pick(["underlying", "degSumNode", "totalDeg"]);
  if (askKind === "underlying") {
    const ans = undirSet.size;
    const { options, correctIndex } = buildNumericOptions(ans, [
      edges.length,
      edges.length + 1,
      Math.max(1, ans - 1),
      ans + 2
    ]);
    return {
      signature: `t15_undir_${mask}`,
      topicId: 15,
      difficulty: "medium",
      type: "procedural",
      prompt: `Chizmadagi D digrafda |A| = ${edges.length} ta yoy mavjud. Yo‘nalishlarni olib tashlab hosil qilingan asosiy yo‘naltirilmagan grafda nechta qirra bo‘ladi?`,
      visualHtml: renderWeightedGraphSVG({ nodes, edges, directed: true }),
      options,
      correctIndex,
      explanation: `Qarama-qarshi yoylar juftligi (u ⇄ v) asosiy grafda 1 ta qirraga birlashadi. Shuning uchun qirralar soni ${ans} ta.`
    };
  }

  if (askKind === "degSumNode") {
    const idx = randInt(0, 4);
    const ans = degOut[idx] + degIn[idx];
    const lbl = nodes[idx].label;
    const { options, correctIndex } = buildNumericOptions(ans, [
      degOut[idx],
      degIn[idx],
      ans + 1,
      ans + 2
    ]);
    return {
      signature: `t15_node_${mask}_${idx}`,
      topicId: 15,
      difficulty: "easy",
      type: "procedural",
      prompt: `Chizmadagi digrafda ${lbl} tugunning to‘liq darajasi deg⁺(${lbl}) + deg⁻(${lbl}) nechaga teng?`,
      visualHtml: renderWeightedGraphSVG({ nodes, edges, directed: true, highlightNodes: [idx] }),
      options,
      correctIndex,
      explanation: `Chiqish darajasi deg⁺(${lbl}) = ${degOut[idx]}, kirish darajasi deg⁻(${lbl}) = ${degIn[idx]} ⇒ yig‘indi = ${ans}.`
    };
  }

  const totalArcs = edges.length;
  const sources = degIn.filter((d) => d === 0).length;
  const sinks = degOut.filter((d) => d === 0).length;
  const { options, correctIndex } = buildNumericOptions(totalArcs, [
    totalArcs * 2,
    Math.max(1, totalArcs - 1),
    totalArcs + 2,
    sources + sinks + totalArcs + 1
  ]);
  return {
    signature: `t15_sum_${mask}`,
    topicId: 15,
    difficulty: "easy",
    type: "procedural",
    prompt: `Chizmadagi digraf uchun darajalar lemmasiga ko‘ra ∑ deg⁺(v) yig‘indisi nechaga teng? (Manbalar: ${sources}, quyilishlar: ${sinks})`,
    visualHtml: renderWeightedGraphSVG({ nodes, edges, directed: true }),
    options,
    correctIndex,
    explanation: `Darajalar lemmasi: ∑ deg⁺(v) = ∑ deg⁻(v) = |A| = ${totalArcs}.`
  };
}

function genT15WalkMatrixAk() {
  const nodes = [
    { label: "1", x: 95, y: 45 },
    { label: "2", x: 265, y: 45 },
    { label: "3", x: 95, y: 155 },
    { label: "4", x: 265, y: 155 }
  ];
  const candidateArcs = [
    [0, 1], [1, 2], [2, 0], [0, 2], [2, 3], [1, 3], [3, 1], [3, 0]
  ];
  const mask = randInt(25, 250);
  const arcs = [];
  candidateArcs.forEach(([u, v], i) => {
    if ((mask >> i) & 1) arcs.push({ id: `d${arcs.length}`, u, v });
  });
  if (arcs.length < 3) arcs.push({ id: "dx1", u: 0, v: 1 }, { id: "dx2", u: 1, v: 2 }, { id: "dx3", u: 2, v: 0 });

  // Build adjacency matrix A and compute A^2, A^3
  const n = 4;
  const A = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const e of arcs) A[e.u][e.v] = 1;

  const mul = (X, Y) => {
    const Z = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i += 1) {
      for (let j = 0; j < n; j += 1) {
        for (let k = 0; k < n; k += 1) Z[i][j] += X[i][k] * Y[k][j];
      }
    }
    return Z;
  };
  const A2 = mul(A, A);
  const A3 = mul(A2, A);
  const power = pick([2, 3]);
  const M = power === 2 ? A2 : A3;
  const src = randInt(0, 3);
  const dst = randInt(0, 3);
  const ans = M[src][dst];

  const { options, correctIndex } = buildNumericOptions(ans, [
    ans + 1,
    ans + 2,
    Math.max(0, ans - 1),
    A[src][dst] + 3
  ]);
  return {
    signature: `t15_ak_${mask}_${power}_${src}_${dst}`,
    topicId: 15,
    difficulty: "hard",
    type: "procedural",
    prompt: `Chizmadagi D digrafda (A^${power})_{${src + 1},${dst + 1}} — ya’ni ${src + 1} tugundan ${dst + 1} tugunga uzunligi ${power} ga teng yo‘naltirilgan marshrutlar soni nechta?`,
    visualHtml: renderWeightedGraphSVG({ nodes, edges: arcs, directed: true, highlightNodes: [src, dst] }),
    options,
    correctIndex,
    explanation: `Qo‘shnilik matritsasi darajasi teoremasiga ko‘ra, (A^${power})_{${src + 1},${dst + 1}} element aynan uzunligi ${power} marshrutlar sonini beradi: ${ans} ta.`
  };
}

function genT15MaxArcsOrEulerTrail() {
  if (pick([true, false])) {
    const n = randInt(5, 13);
    const simpleMax = n * (n - 1);
    const tourArcs = (n * (n - 1)) / 2;
    const isSimple = pick([true, false]);
    const ans = isSimple ? simpleMax : tourArcs;
    const { options, correctIndex } = buildNumericOptions(ans, [
      isSimple ? tourArcs : simpleMax,
      n * n,
      n * (n + 1),
      Math.max(2, ans - n)
    ]);
    return {
      signature: `t15_maxarcs_${n}_${isSimple ? "s" : "t"}`,
      topicId: 15,
      difficulty: "easy",
      type: "procedural",
      prompt: isSimple
        ? `n = ${n} ta tugunli oddiy digrafda (sirtmoq va karrali yoylarsiz) ko‘pi bilan nechta yoy bo‘lishi mumkin?`
        : `n = ${n} ta jamoa qatnashadigan turnir digrafida (har juftlik orasida aynan 1 ta yoy) nechta yoy mavjud?`,
      options,
      correctIndex,
      explanation: isSimple
        ? `Oddiy digrafda u → v va v → u farqli yoylar, shu bois maksimal n(n−1) = ${n}·${n - 1} = ${simpleMax} ta yoy.`
        : `Turnirda har ikki tugun orasida 1 yoy bor: C(${n},2) = n(n−1)/2 = ${tourArcs} ta yoy.`
    };
  }

  // Directed Euler trail start/end selection
  const labels = ["A", "B", "C", "D", "E"];
  const perm = shuffle([0, 1, 2, 3, 4]);
  const startIdx = perm[0];
  const endIdx = perm[1];
  const baseDeg = labels.map(() => randInt(1, 3));
  const degOut = [...baseDeg];
  const degIn = [...baseDeg];
  degOut[startIdx] += 1; // deg+ - deg- = 1
  degIn[endIdx] += 1;    // deg- - deg+ = 1
  const askStart = pick([true, false]);
  const correctLbl = labels[askStart ? startIdx : endIdx];
  const tableDesc = labels.map((l, i) => `${l}(+${degOut[i]}, −${degIn[i]})`).join("; ");
  const wrongDistractors = labels.filter((l) => l !== correctLbl);

  const { options, correctIndex } = buildTextOptions(correctLbl, wrongDistractors);
  return {
    signature: `t15_euler_${startIdx}_${endIdx}_${askStart ? "s" : "e"}_${degOut.join("")}`,
    topicId: 15,
    difficulty: "medium",
    type: "procedural",
    prompt: `Kuchsiz bog‘langan digrafda tugunlarning (deg⁺, deg⁻) darajalari: ${tableDesc}. Eyler zanjiri ${askStart ? "qaysi tugundan BOSHLANISHI" : "qaysi tugunda TUGASHI"} shart?`,
    options,
    correctIndex,
    explanation: `Digrafda Eyler zanjiri boshida deg⁺ − deg⁻ = 1 (${labels[startIdx]}), oxirida deg⁻ − deg⁺ = 1 (${labels[endIdx]}), qolganlarida deg⁺ = deg⁻ bo‘ladi.`
  };
}

/**
 * Registry mapping topicId (1..15) to its array of procedural generator functions.
 */
export const GENERATORS_BY_TOPIC = {
  1: [genT1SetOp, genT1InclusionExclusion, genT1Cartesian],
  2: [genT2AddVsMul, genT2ConstrainedPin, genT2RouterPaths],
  3: [genT3Permutations, genT3Arrangements, genT3Combinations],
  4: [genT4RepArrange, genT4RepPerm, genT4StarsBars],
  5: [genT5RowSum, genT5GridPaths, genT5FibonacciStairs],
  6: [genT6Complexity, genT6OutputCount, genT6ControlRule],
  7: [genT7BinomCoeff, genT7DiceSum, genT7CoinChangeGF],
  8: [genT8Handshaking, genT8CompleteOrBipartite, genT8RegularGraph],
  9: [genT9EulerPlanar, genT9Chromatic, genT9IncidenceSize],
  10: [genT10GraphOps, genT10EulerCriteria, genT10PlanarBound],
  11: [genT11ForestFormula, genT11CayleyOrCyclomatic, genT11DynamicMST],
  12: [genT12MetricCenterOrDiam, genT12DFSOrderOrTime, genT12BackEdgesOrBrackets],
  13: [genT13BFSLayerOrBipartite, genT13ShortestPathCountSigma, genT13BidirectionalOrTreeDiam],
  14: [genT14DijkstraShortestDist, genT14CloudOrderOrRelax, genT14DijkstraComplexityOrCounter],
  15: [genT15DegreeLemmaOrUnderlying, genT15WalkMatrixAk, genT15MaxArcsOrEulerTrail],
};
