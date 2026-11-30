/**
 * 33 Parametric Procedural Question Generators (3 distinct templates per each of the 11 topics).
 * Every invocation randomizes parameters, computes exact mathematical truth,
 * builds realistic distractors, and attaches live SVG diagrams where helpful.
 */
import {
  randInt, pick, sampleUnique, factorial, nPr, nCr, multinomial, fibonacci,
  formatNum, buildNumericOptions, buildTextOptions, computeMSTKruskal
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

/**
 * Registry mapping topicId (1..11) to its array of procedural generator functions.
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
};
