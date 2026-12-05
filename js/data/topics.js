/**
 * Complete syllabus metadata, core formulas, and study notes for all 15 topics
 * of "Kombinatorika va graflar nazariyasi" (TIU, 2026).
 */
export const TOPICS = [
  {
    id: 1,
    shortTitle: "To‘plamlar va amallar",
    title: "To‘plamlar va ular ustida amallar",
    summary: "Birlashma, kesishma, ayirma, simmetrik ayirma, Venn diagrammasi va Dekart ko‘paytma.",
    formulas: [
      "A ∪ B = {x | x ∈ A yoki x ∈ B}  (Birlashma)",
      "A ∩ B = {x | x ∈ A va x ∈ B}    (Kesishma)",
      "A \\ B = {x | x ∈ A va x ∉ B}    (Ayirma)",
      "A △ B = (A \\ B) ∪ (B \\ A)       (Simmetrik ayirma)",
      "|A ∪ B| = |A| + |B| − |A ∩ B|   (Qo‘shish-ayirish)",
      "|A × B| = |A| · |B|             (Dekart ko‘paytma)"
    ],
    keyNote: "SQL WHERE shartidagi AND kesishmaga (∩), onlayn do‘kon filtrlari esa A ∩ B ∩ C amaliga mos keladi."
  },
  {
    id: 2,
    shortTitle: "Kombinatorika asoslari",
    title: "Kombinatorika haqida umumiy tushuncha",
    summary: "Qo‘shish (“YOKI”) va ko‘paytirish (“VA”) qonunlari, variantlar daraxti, Dekart daraja.",
    formulas: [
      "Qo‘shish qonuni (YOKI):  m + n",
      "Ko‘paytirish qonuni (VA):  m · n",
      "3 to‘plam Dekart ko‘paytmasi:  |A × B × C| = |A| · |B| · |C|",
      "Dekart daraja (takroriy tanlov):  |Aⁿ| = |A|ⁿ"
    ],
    keyNote: "Agar faqat bitta variant tanlansa — qo‘shiladi (YOKI); ketma-ket birgalikda kombo tuzilsa — ko‘paytiriladi (VA)."
  },
  {
    id: 3,
    shortTitle: "Takrorlanmas elementlar",
    title: "Kombinatorika elementlari (Takrorlanmas)",
    summary: "Faktorial, o‘rin almashtirish (Pₙ), o‘rinlashtirish (Aₙᵏ) va guruhlash (Cₙᵏ).",
    formulas: [
      "n! = 1 · 2 · 3 · ... · n,   0! = 1",
      "O‘rin almashtirish (k = n):  Pₙ = n!",
      "O‘rinlashtirish (Tartib MUHIM):  Aₙᵏ = n! / (n − k)!",
      "Guruhlash (Tartib MUHIM EMAS):  Cₙᵏ = n! / (k! · (n − k)!)"
    ],
    keyNote: "Asosiy savol: tanlanganlarning o‘rni almashsa ma’no o‘zgaradimi? Ha bo‘lsa Aₙᵏ, yo‘q bo‘lsa Cₙᵏ ishlatiladi."
  },
  {
    id: 4,
    shortTitle: "Takroriy kombinatsiyalar",
    title: "Takroriy kombinatsiyalar (guruhlashlar)",
    summary: "Takroriy o‘rinlashtirish (Āₙᵏ), takroriy o‘rin almashtirish (P̄ₙ) va “Shar va to‘siqlar” (C̄ₙᵏ).",
    formulas: [
      "Takroriy o‘rinlashtirish:  Āₙᵏ = nᵏ",
      "Takroriy o‘rin almashtirish:  P̄ₙ(n₁,...,nₖ) = n! / (n₁! · n₂! · ... · nₖ!)",
      "Takroriy guruhlash (Shar va to‘siqlar):  C̄ₙᵏ = Cₙ₊ₖ₋₁ᵏ = (n+k−1)! / (k!(n−1)!)"
    ],
    keyNote: "k ta bir xil resursni n ta qutiga bo‘lishda (n−1) ta to‘siq kerak bo‘ladi: jami o‘rinlar k + n − 1."
  },
  {
    id: 5,
    shortTitle: "Paskal va Nyuton",
    title: "Paskal uchburchagi, Nyuton binomi va Fibonachchi",
    summary: "Paskal qoidasi, binomial koeffitsiyent xossalari, Fibonachchi sonlari va panjara yo‘llari.",
    formulas: [
      "Paskal qoidasi:  Cₙᵏ = Cₙ₋₁ᵏ⁻¹ + Cₙ₋₁ᵏ",
      "Nyuton binomi:  (a + b)ⁿ = Σ (k=0..n) Cₙᵏ aⁿ⁻ᵏ bᵏ  (n + 1 ta had)",
      "Simmetriya va yig‘indi:  Cₙᵏ = Cₙⁿ⁻ᵏ;   Σ Cₙᵏ = 2ⁿ",
      "Fibonachchi:  Fₙ = Fₙ₋₁ + Fₙ₋₂  (1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89...)",
      "Panjara eng qisqa yo‘llari (0,0)→(m,n):  Cₘ₊ₙⁿ"
    ],
    keyNote: "Paskal qoidasi katta n larda faktorial toshib ketishidan (Factorial Overflow) qochishga yordam beradi."
  },
  {
    id: 6,
    shortTitle: "Kombinatorik algoritmlar",
    title: "Kombinatorik amallarning algoritmik tahlili",
    summary: "DFS va Backtracking (Orqaga qaytish), used/Counter/start mexanizmlari va Big-O baholash.",
    formulas: [
      "Aₙᵏ / Pₙ:  used[i] bool massivi  |  Vaqt: O(n! / (n−k)!) va O(n!)",
      "Āₙᵏ:       used massivi yo‘q     |  Vaqt: O(nᵏ),  Xotira: O(k)",
      "P̄ₙ:        Counter (HashMap) > 0 |  Vaqt: O(n! / (n₁!...nₖ!))",
      "Cₙᵏ vs C̄ₙᵏ: start = i + 1 (takrorlanmas) vs start = i (takroriy)"
    ],
    keyNote: "Backtracking 3 qadamdan iborat: tanlash (append) → rekursiya → holatni tozalash (pop)."
  },
  {
    id: 7,
    shortTitle: "Hosil qiluvchi funksiyalar",
    title: "Hosil qiluvchi funksiyalar va ularning tatbiqi",
    summary: "Darajali qatorlar, Zarlar va Tangalar (Coin Change) masalasi, Fibonachchi va Binet formulasi.",
    formulas: [
      "Ta’rif:  G(x) = Σ (n=0..∞) aₙ xⁿ",
      "Birlik qator (1,1,1,...):  1 / (1 − x)",
      "Nyuton binomi GF:  (1 + x)ⁿ = Σ Cₙᵏ xᵏ",
      "Fibonachchi GF:  F(x) = x / (1 − x − x²)",
      "Binet formulasi (O(1)):  Fₙ = (1/√5)·[((1+√5)/2)ⁿ − ((1−√5)/2)ⁿ]"
    ],
    keyNote: "Ko‘phadlarni ko‘paytirganda xᵃ · xᵇ = xᵃ⁺ᵇ bo‘lgani uchun yig‘indilarni sanash masalalari algebraga aylanadi."
  },
  {
    id: 8,
    shortTitle: "Graflar nazariyasiga kirish",
    title: "Graflar nazariyasiga kirish",
    summary: "Kyonigsberg 7 ko‘prigi, Qo‘l berib ko‘rishish lemmasi, digraflar va maxsus graflar.",
    formulas: [
      "Qo‘l berib ko‘rishish lemmasi:  Σ deg(v) = 2|E|",
      "Digraf muvozanati:  Σ deg⁻(v) = Σ deg⁺(v) = |E|",
      "To‘liq graf Kₙ:  |E| = n(n − 1) / 2",
      "Ikki bo‘lakli to‘liq graf Kₘ,ₙ:  |V| = m + n,  |E| = m · n",
      "Sirtmoq (Loop) tugun darajasiga +2 qo‘shadi"
    ],
    keyNote: "Har qanday yo‘naltirilmagan grafda toq darajali tugunlar soni doimo JUFT bo‘ladi."
  },
  {
    id: 9,
    shortTitle: "Graf ma’lumot tuzilmalari",
    title: "Graflar uchun ma’lumotlar tuzilmalari",
    summary: "Izomorfizm, planarlik, xarakteristik va xromatik ko‘phad, Nested Map, A va B matritsalari.",
    formulas: [
      "Eyler planar formulasi:  |V| − |E| + |F| = 2",
      "Xarakteristik ko‘phad:  P_G(λ) = det(λI − A)",
      "Aᵏ matritsasi:  (Aᵏ)ᵢⱼ = i dan j ga k qadamli marshrutlar soni",
      "Insidentlik matritsasi B (|V|×|E|):  ustun yig‘indisi = 2 (digrafda 0)",
      "Laplas matritsasi:  L = B_dir · B_dirᵀ = D − A"
    ],
    keyNote: "Katta siyrak tarmoqlarda Nested Map (O(V+E) xotira, O(1) qidiruv) eng optimal tanlovdir."
  },
  {
    id: 10,
    shortTitle: "Graf amallari, Eyler va Gamilton",
    title: "Graflar ustida amallar. Eyler, Gamilton va Planar graflar",
    summary: "Birlashtirish, biriktirish, Dekart ko‘paytma; Eyler, Dirak–Ore va Kuratovskiy teoremalari.",
    formulas: [
      "Biriktirish (G₁ + G₂):  |E| = |E₁| + |E₂| + |V₁|·|V₂|   (Wₙ = Cₙ + K₁)",
      "Dekart ko‘paytma (G₁ □ G₂):  |V| = |V₁||V₂|,  |E| = |V₁||E₂| + |V₂||E₁|",
      "Eyler sikli ⇔ barcha deg(v) juft;  Eyler zanjiri ⇔ aynan 2 ta toq tugun",
      "Dirak (n≥3): deg(v) ≥ n/2  |  Ore: qo‘shni bo‘lmagan u,v uchun deg(u)+deg(v) ≥ n",
      "Planar chegaralar:  |E| ≤ 3|V| − 6  (uchburchaksiz: |E| ≤ 2|V| − 4);  K₅, K₃,₃ planar emas"
    ],
    keyNote: "Eyler barcha QIRRALARDAN (O(V) da tekshiriladi), Gamilton barcha TUGUNLARDAN (NP-to‘liq) 1 marta o‘tadi."
  },
  {
    id: 11,
    shortTitle: "Daraxtlar va Ostov daraxti",
    title: "Daraxtlar, ularning xossalari va Ostov daraxti (MST)",
    summary: "Bog‘lamlilik, ko‘prik, 5 ekvivalent xossa, Keli, Kirxgof, Kruskal va Prim algoritmlari.",
    formulas: [
      "Daraxt: |E| = |V| − 1   |   O‘rmon (c ta daraxt): |E| = |V| − c",
      "Uitni tengsizligi:  κ(G) ≤ λ(G) ≤ δ(G)",
      "Binar daraxt: k-bosqich max 2ᵏ; jami max 2ʰ⁺¹ − 1; to‘liqda L = I + 1",
      "Keli formulasi: Tₙ = nⁿ⁻²  (Prifer kodi uzunligi n − 2)",
      "Sikllomatik son (xordalar):  ν(G) = |E| − |V| + 1",
      "Kruskal: O(E log E) [DSU]   |   Prim: O(E log V) [Min-Heap]"
    ],
    keyNote: "Ethernet tarmoqlarida Spanning Tree Protocol (STP) cheksiz siklik aylanish (Broadcast Storm) oldini oladi."
  },
  {
    id: 12,
    shortTitle: "Masofa va DFS",
    title: "Graflarda masofa va DFS (Chuqurlik bo‘yicha izlash)",
    summary: "Masofa metrikasi, eksentrisitet, radius, diametr, markaz, DFS d/f vaqtlari va qirralar tasnifi.",
    formulas: [
      "Eksentrisitet, radius, diametr:  e(v) = max d(v,u),  rad = min e(v),  diam = max e(v)",
      "Radius–diametr tengsizligi:  rad(G) ≤ diam(G) ≤ 2·rad(G)",
      "DFS qavslar teoremasi:  [d[u], f[u]] va [d[v], f[v]] kesishmaydi yoki biri ichida",
      "Teskari qirralar (bog‘lanishli grafda):  m − n + 1  (sikl bor ⇔ teskari qirra bor)",
      "DFS murakkabligi (qo‘shnilik ro‘yxati):  Θ(V + E)   |   Xotira: O(V)"
    ],
    keyNote: "Yo‘naltirilmagan grafda DFS faqat daraxt va teskari qirralar beradi; to‘g‘ri va ko‘ndalang qirralar uchramaydi."
  },
  {
    id: 13,
    shortTitle: "BFS va eng qisqa sath",
    title: "Sath bo‘yicha izlash (BFS) metodi",
    summary: "Navbat (FIFO), Sₖ(s) sferalar, vaznsiz eng qisqa yo‘llar daraxti, σ(v) sanash va ikki bo‘laklilik.",
    formulas: [
      "Sfera va shar:  Sₖ(s) = {v : d(s,v) = k},   Bₖ(s) = ∪_{i≤k} Sᵢ(s)",
      "Sathlar lemmasi:  {u,v} ∈ E ⇒ |d(s,u) − d(s,v)| ≤ 1",
      "Eng qisqa yo‘llar soni:  σ(v) = ∑_{u∈N(v), d(s,u)=d(s,v)−1} σ(u)",
      "Ikki bo‘laklilik sharti:  bir sath ichida qirra yo‘q ⇔ toq sikl yo‘q",
      "BFS (Navbat FIFO):  O(V + E)   |   0–1 BFS (Dek):  O(V + E)"
    ],
    keyNote: "BFS vaznsiz graflarda aniq masofani beradi; ikki marta BFS daraxt diametrini O(V) vaqtda topadi."
  },
  {
    id: 14,
    shortTitle: "Deykstra algoritmi",
    title: "Eng qisqa yo‘llar. Deykstra (Dijkstra) algoritmi",
    summary: "Vaznli graflar, relaksatsiya, tarang qirralar, bulut invarianti, ustuvor navbat va A* kengaytmasi.",
    formulas: [
      "Uchburchak tengsizligi:  δ(s,v) ≤ δ(s,u) + w(u,v)   (Tarang qirra: tenglik)",
      "Relaksatsiya (Relax):  d[v] > d[u] + w(u,v) ⇒ d[v] ← d[u] + w(u,v), π[v] ← u",
      "Qo‘llanish sharti:  w(u,v) ≥ 0 (manfiy vaznsiz)  |  Manfiy vazn: Bellman–Ford O(VE)",
      "Vaqt (Binar uyum / Heap):  O((V + E) log V)   |   Oddiy massiv: O(V²)",
      "Fibonachchi uyumi:  O(E + V log V)   |   A* kaliti: d[v] + h(v)"
    ],
    keyNote: "Bulutga tortilayotgan eng kichik d[u] li uch w ≥ 0 shartida doimo aniq δ(s,u) masofaga ega bo‘ladi."
  },
  {
    id: 15,
    shortTitle: "Digraflar (Yo‘naltirilgan)",
    title: "Yo‘naltirilgan graflarda marshrut, zanjir va sikl",
    summary: "Digraf D=(V,A), deg⁺/deg⁻ darajalar lemmasi, (Aᵏ)ᵢⱼ marshrutlar, KBK, Eyler digrafi va turnirlar.",
    formulas: [
      "Darajalar lemmasi:  ∑ deg⁺(v) = ∑ deg⁻(v) = |A|",
      "Manba: deg⁻(v) = 0   |   Quyilish (sink): deg⁺(v) = 0",
      "Oddiy digraf maksimal yoylari:  n(n − 1)   |   Soni: 2ⁿ⁽ⁿ⁻¹⁾",
      "Uzunligi k marshrutlar soni: (Aᵏ)ᵢⱼ   |   deg⁺(v) ≥ 1 ∀v ⇒ sikl mavjud",
      "Eyler digrafi:  ∀v: deg⁺(v) = deg⁻(v)   |   Turnir (Redei): doim Gamilton zanjiri bor"
    ],
    keyNote: "Sikllarsiz digraf (DAG) topologik tartiblanadi; kuchli komponentalar (KBK) kondensatsiyasi doim DAG bo‘ladi."
  }
];

export function getTopicById(id) {
  return TOPICS.find((t) => t.id === Number(id)) || TOPICS[0];
}
