/**
 * Curated conceptual question bank (45 questions: 3 per each of the 15 topics).
 * Complements the procedural parametric generators so theoretical theorems,
 * proofs, and IT architecture insights are tested alongside dynamic calculations.
 */
export const STATIC_BANK = [
  // Topic 1
  {
    signature: "s_t1_1", topicId: 1, difficulty: "easy", type: "concept",
    prompt: "Onlayn do‘konlarda bir vaqtda “Samsung” VA “Narxi 3 mln so‘mgacha” filtrlarini qo‘llash qaysi to‘plam amaliga mos keladi?",
    options: ["Kesishma (A ∩ B)", "Birlashma (A ∪ B)", "Ayirma (A \\ B)", "Simmetrik ayirma (A △ B)"],
    correctIndex: 0,
    explanation: "Ikkala shartga bir vaqtda tushadigan obyektlarni ajratib olish (SQL AND buyrug‘i) to‘plamlar kesishmasidir: A ∩ B."
  },
  {
    signature: "s_t1_2", topicId: 1, difficulty: "medium", type: "concept",
    prompt: "To‘plamlar ustidagi Distributivlik (taqsimot) qonuni qaysi qatorda to‘g‘ri yozilgan?",
    options: [
      "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)",
      "A ∩ (B ∪ C) = (A ∪ B) ∩ (A ∪ C)",
      "A \\ (B ∪ C) = (A \\ B) ∪ (A \\ C)",
      "A ∪ (B ∩ C) = (A ∪ B) ∪ (A ∩ C)"
    ],
    correctIndex: 0,
    explanation: "Distributivlik qonuni: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) hamda A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)."
  },
  {
    signature: "s_t1_3", topicId: 1, difficulty: "easy", type: "concept",
    prompt: "A △ B (simmetrik ayirma) to‘plami qaysi ifodaga teng?",
    options: ["(A ∪ B) \\ (A ∩ B)", "(A ∩ B) \\ (A ∪ B)", "A \\ (A ∩ B)", "(A ∪ B) ∩ (A ∩ B)"],
    correctIndex: 0,
    explanation: "Simmetrik ayirma umumiy qism (A ∩ B) dan tashqari barcha elementlardir: A △ B = (A \\ B) ∪ (B \\ A) = (A ∪ B) \\ (A ∩ B)."
  },

  // Topic 2
  {
    signature: "s_t2_1", topicId: 2, difficulty: "easy", type: "concept",
    prompt: "Kombinatorikaning Qo‘shish qonuni (m + n) qaysi mantiqiy bog‘lovchiga mos keladi?",
    options: ["“YOKI” (variantlar bir vaqtda tanlanmaydi)", "“VA” (ketma-ket kombo tanlanadi)", "“EMAS” (inkor qilinadi)", "“FAQAT VA FAQAT” (ekvivalentlik)"],
    correctIndex: 0,
    explanation: "Qo‘shish qonuni mustaqil muqobil tanlovlar (“A YOKI B”, faqat bittasi olinadi) uchun qo‘llaniladi."
  },
  {
    signature: "s_t2_2", topicId: 2, difficulty: "medium", type: "concept",
    prompt: "QA testlashda 3 xil qurilma Q va 2 xil brauzer B ning barcha juftliklarini tuzish qaysi matematik tushuncha bilan ifodalanadi?",
    options: ["Dekart ko‘paytma (Q × B)", "To‘plamlar birlashmasi (Q ∪ B)", "Simmetrik ayirma (Q △ B)", "To‘plamlar kesishmasi (Q ∩ B)"],
    correctIndex: 0,
    explanation: "Barcha (qurilma, brauzer) tartiblangan juftliklari to‘plami Dekart ko‘paytma Q × B bo‘lib, uning soni |Q| · |B| = 6 ga teng."
  },
  {
    signature: "s_t2_3", topicId: 2, difficulty: "medium", type: "concept",
    prompt: "Bitta A to‘plam elementlaridan takrorlanishga ruxsat etib k o‘rinli kod tuzish soni qanday ifodalanadi?",
    options: ["Dekart daraja: |A|ᵏ", "Faktorial: |A|!", "Yig‘indi: |A| + k", "Ko‘paytma: |A| · k"],
    correctIndex: 0,
    explanation: "Har bir o‘ringa |A| tadan variant mos kelgani uchun k ta o‘rin uchun |A| × |A| × ... × |A| = |A|ᵏ (Dekart daraja) chiqadi."
  },

  // Topic 3
  {
    signature: "s_t3_1", topicId: 3, difficulty: "easy", type: "concept",
    prompt: "Nima uchun Guruhlash (Cₙᵏ) formulasida O‘rinlashtirish (Aₙᵏ) qiymati k! ga bo‘linadi?",
    options: [
      "Har bir k elementli guruhning o‘z ichidagi k! ta tartib takrorlanishini olib tashlash uchun",
      "Bo‘sh to‘plamni hisobdan chiqarish uchun",
      "Takrorlanuvchi elementlarni qo‘shish uchun",
      "Faktorial qiymatini kichraytirish uchun"
    ],
    correctIndex: 0,
    explanation: "Guruhlashda tartib muhim emas, shuning uchun Aₙᵏ da turlicha deb sanalgan bir xil guruhning k! ta o‘rin almashishi bitta guruhga qisqartiriladi: Cₙᵏ = Aₙᵏ / k!."
  },
  {
    signature: "s_t3_2", topicId: 3, difficulty: "easy", type: "concept",
    prompt: "30 talabadan 3 kishilik teng huquqli Hackathon jamoasi tuzishda qaysi formula ishlatiladi?",
    options: ["Guruhlash — C₃₀³ (tartib muhim emas)", "O‘rinlashtirish — A₃₀³ (tartib muhim)", "O‘rin almashtirish — P₃₀", "Takroriy o‘rinlashtirish — 30³"],
    correctIndex: 0,
    explanation: "Jamoada barcha a’zolar teng huquqli (lavozimlar farqlanmaydi) va bitta talaba ikki marta tanlanmaydi ⇒ C₃₀³."
  },
  {
    signature: "s_t3_3", topicId: 3, difficulty: "medium", type: "concept",
    prompt: "Matematik kelishuvga ko‘ra 0! (nol faktorial) nimaga teng?",
    options: ["1", "0", "Aniqlanmagan", "−1"],
    correctIndex: 0,
    explanation: "Bo‘sh to‘plamni tartiblashning yagona (1 ta) usuli mavjudligi va Cₙⁿ = n! / (n! · 0!) = 1 tengligi bajarilishi uchun 0! = 1 qabul qilingan."
  },

  // Topic 4
  {
    signature: "s_t4_1", topicId: 4, difficulty: "medium", type: "concept",
    prompt: "“Shar va to‘siqlar” (Stars and Bars) usulida k ta bir xil litsenziyani n ta bo‘limga ajratish uchun nechta to‘siq (|) kerak bo‘ladi?",
    options: ["n − 1 ta", "n ta", "k − 1 ta", "n + k ta"],
    correctIndex: 0,
    explanation: "n ta qutini (bo‘limni) bir-biridan ajratish uchun doimo (n − 1) ta to‘siq yetarli. Jami o‘rinlar soni esa k + n − 1 bo‘ladi."
  },
  {
    signature: "s_t4_2", topicId: 4, difficulty: "easy", type: "concept",
    prompt: "Bir xil turdagi paketlarni (masalan, 3 ta TCP va 5 ta UDP) qatorga tizish usullari soni qaysi formula bilan topiladi?",
    options: ["Takroriy o‘rin almashtirish: P̄ₙ = n! / (n₁! · n₂!)", "Takroriy o‘rinlashtirish: nᵏ", "Oddiy guruhlash: Cₙᵏ", "Oddiy o‘rin almashtirish: n!"],
    correctIndex: 0,
    explanation: "Barcha elementlar qatnashadi va ayrimlari o‘zaro farqlanmaydi — bu takroriy o‘rin almashtirishdir: 8! / (3! · 5!) = 56."
  },
  {
    signature: "s_t4_3", topicId: 4, difficulty: "hard", type: "concept",
    prompt: "Takroriy guruhlash formulasi C̄ₙᵏ qaysi oddiy kombinatsiyaga ekvivalent?",
    options: ["Cₙ₊ₖ₋₁ᵏ", "Cₙ₊ₖᵏ", "Cₙ₋₁ᵏ", "Cₙᵏ⁺¹"],
    correctIndex: 0,
    explanation: "C̄ₙᵏ = Cₙ₊ₖ₋₁ᵏ = Cₙ₊ₖ₋₁ⁿ⁻¹ = (n + k − 1)! / (k! · (n − 1)!)."
  },

  // Topic 5
  {
    signature: "s_t5_1", topicId: 5, difficulty: "easy", type: "concept",
    prompt: "Paskal uchburchagining asosiy muhandislik afzalligi (IT da) nimada?",
    options: [
      "Cₙᵏ ni faktorialsiz (faqat qo‘shish bilan) topib, Factorial Overflow ning oldini oladi",
      "Faqat tub sonlarni generatsiya qiladi",
      "Graflarning eng qisqa yo‘lini topadi",
      "Parollarni shifrlaydi"
    ],
    correctIndex: 0,
    explanation: "Cₙᵏ = Cₙ₋₁ᵏ⁻¹ + Cₙ₋₁ᵏ qoidasi katta n larda faktorial hisoblamasdan, dinamik dasturlash (qo‘shish) orqali aniq qiymat olish imkonini beradi."
  },
  {
    signature: "s_t5_2", topicId: 5, difficulty: "medium", type: "concept",
    prompt: "Chapga tekislangan Paskal uchburchagining qiya diagonallari bo‘ylab sonlarni qo‘shganda qaysi ketma-ketlik hosil bo‘ladi?",
    options: ["Fibonachchi sonlari (1, 1, 2, 3, 5, 8, ...)", "Tub sonlar (2, 3, 5, 7, 11, ...)", "Faktoriallar (1, 2, 6, 24, ...)", "Kvadrat sonlar (1, 4, 9, 16, ...)"],
    correctIndex: 0,
    explanation: "Paskal uchburchagining qiya diagonallari yig‘indisi aniq Fibonachchi ketma-ketligini beradi: 1, 1, 1+1=2, 1+2=3, 1+3+1=5, 1+4+3=8, ..."
  },
  {
    signature: "s_t5_3", topicId: 5, difficulty: "easy", type: "concept",
    prompt: "Nyuton binomi (a + b)ⁿ yoyilmasida jami nechta had (qo‘shiluvchi) mavjud?",
    options: ["n + 1 ta", "n ta", "2ⁿ ta", "n − 1 ta"],
    correctIndex: 0,
    explanation: "Indeks k = 0 dan k = n gacha o‘zgargani uchun (a + b)ⁿ yoyilmasida jami n + 1 ta had bo‘ladi."
  },

  // Topic 6
  {
    signature: "s_t6_1", topicId: 6, difficulty: "medium", type: "concept",
    prompt: "Takrorlanmas Guruhlash (Cₙᵏ) va Takroriy Guruhlash (C̄ₙᵏ) Backtracking kodlarining yagona farqi nimada?",
    options: [
      "Keyingi rekursiyada start = i + 1 (Cₙᵏ) o‘rniga start = i (C̄ₙᵏ) uzatiladi",
      "used[] massivi o‘rniga navbat (Queue) ishlatiladi",
      "Rekursiya o‘rniga saralash (Merge Sort) ishlatiladi",
      "path.pop() qatori olib tashlanadi"
    ],
    correctIndex: 0,
    explanation: "Takroriy guruhlashda joriy i-elementni yana tanlash mumkin, lekin oldingi indekslarga qaytib bo‘lmaydi — shuning uchun start = i qoldiriladi."
  },
  {
    signature: "s_t6_2", topicId: 6, difficulty: "medium", type: "concept",
    prompt: "Takroriy harflardan iborat so‘z (masalan “AAB”) anagrammalarini (P̄ₙ) dublikatsiz generatsiya qilish uchun qaysi tuzilma ishlatiladi?",
    options: ["Chastota xaritasi (Counter / HashMap)", "Faqat boolean used[] massivi", "Stek (Stack)ning o‘zi", "Ikki tomonlama bog‘langan ro‘yxat"],
    correctIndex: 0,
    explanation: "Counter har bir noyob belgining qolgan zaxirasini (count > 0) saqlaydi, shunda bir xil natijalar ikki marta chiqmaydi."
  },
  {
    signature: "s_t6_3", topicId: 6, difficulty: "easy", type: "concept",
    prompt: "Backtracking algoritmidagi path.pop() amalining vazifasi nima?",
    options: [
      "Rekursiyadan qaytgach oxirgi tanlovni bekor qilib, keyingi variant uchun holatni tozalash",
      "Dasturni butunlay to‘xtatish",
      "Massivni kamayish tartibida saralash",
      "Barcha natijalarni o‘chirib yuborish"
    ],
    correctIndex: 0,
    explanation: "Backtracking (“orqaga qaytish”) aynan path.pop() orqali oxirgi qadamni ortga qaytarib, boshqa shoxlarni tekshirish imkonini beradi."
  },

  // Topic 7
  {
    signature: "s_t7_1", topicId: 7, difficulty: "easy", type: "concept",
    prompt: "Hosil qiluvchi funksiya G(x) = a₀ + a₁x + a₂x² + ... da x o‘zgaruvchisi nimani anglatadi?",
    options: [
      "Raqamli qiymati bo‘lmagan, element indeksini ushlab turuvchi formal “ilgich” (placeholder)",
      "Har doim 1 ga teng konstanta",
      "Elementlarning o‘rtacha arifmetik qiymati",
      "Ketma-ketlikning oxirgi hadi"
    ],
    correctIndex: 0,
    explanation: "Herbert Vilf o‘xshatishiga ko‘ra G(x) — “kiyim osish arqoni”, xⁿ esa n-elementni ushlab turuvchi ilgichdir."
  },
  {
    signature: "s_t7_2", topicId: 7, difficulty: "medium", type: "concept",
    prompt: "Fibonachchi ketma-ketligining hosil qiluvchi funksiyasi qaysi javobda to‘g‘ri ko‘rsatilgan?",
    options: ["F(x) = x / (1 − x − x²)", "F(x) = 1 / (1 − x)", "F(x) = (1 + x)ⁿ", "F(x) = x / (1 + x²)"],
    correctIndex: 0,
    explanation: "F(x) − xF(x) − x²F(x) = x tenglamadan F(x) = x / (1 − x − x²) kelib chiqadi."
  },
  {
    signature: "s_t7_3", topicId: 7, difficulty: "medium", type: "concept",
    prompt: "Binet formulasi Fibonachchining n-hadini hisoblash vaqt murakkabligini qanday o‘zgartiradi?",
    options: ["O(n) sikldan O(1) to‘g‘ridan-to‘g‘ri formulaga tushiradi", "O(1) dan O(n²) ga oshiradi", "O(n!) ga oshiradi", "Faqat n ≤ 10 uchun ishlaydi"],
    correctIndex: 0,
    explanation: "Binet yopiq formulasi (Closed-form) tufayli for siklini aylantirmasdan O(1) vaqtda Fₙ ni hisoblash mumkin."
  },

  // Topic 8
  {
    signature: "s_t8_1", topicId: 8, difficulty: "easy", type: "concept",
    prompt: "Leonhard Eyler 1736-yilda qaysi mashhur masalani yechib Graflar nazariyasiga asos solgan?",
    options: ["Kyonigsbergning 7 ta ko‘prigi muammosi", "Kommivoyajer masalasi (TSP)", "To‘rt rang teoremasi", "Xanoy minorasi masalasi"],
    correctIndex: 0,
    explanation: "Eyler Kyonigsberg quruqliklarini tugun, 7 ta ko‘prikni qirra qilib modellashtirdi va barcha darajalar toq (5,3,3,3) bo‘lgani uchun bunday yo‘l yo‘qligini isbotladi."
  },
  {
    signature: "s_t8_2", topicId: 8, difficulty: "easy", type: "concept",
    prompt: "Yo‘naltirilmagan grafda sirtmoq (Loop) o‘zi tutashgan tugunning darajasiga nechta qo‘shadi?",
    options: ["+2", "+1", "0", "+3"],
    correctIndex: 0,
    explanation: "Sirtmoqning har ikki uchi ham aynan bitta tugunga tegishli bo‘lgani sababli u deg(v) ga +2 qo‘shadi (Handshaking lemmasi saqlanadi)."
  },
  {
    signature: "s_t8_3", topicId: 8, difficulty: "medium", type: "concept",
    prompt: "Instagram’dagi “Follow” (obuna bo‘lish) aloqasi qanday graf turiga kiradi?",
    options: ["Yo‘naltirilgan graf (Digraf)", "Yo‘naltirilmagan oddiy graf", "Daraxt (Tree)", "To‘liq graf (Kₙ)"],
    correctIndex: 0,
    explanation: "A foydalanuvchi B ga obuna bo‘lsa, B avtomatik A ga obuna bo‘lmaydi — aloqa bir tomonlama (yo‘naltirilgan yoy)."
  },

  // Topic 9
  {
    signature: "s_t9_1", topicId: 9, difficulty: "medium", type: "concept",
    prompt: "Qo‘shnilik matritsasi A ning k-darajasi (Aᵏ) dagi (i, j) elementi nimani bildiradi?",
    options: [
      "i tugundan j tugunga uzunligi aynan k qadamli marshrutlar sonini",
      "i va j orasidagi eng qisqa masofani",
      "Grafdagi jami tugunlar sonini",
      "Tugunlarning xromatik ranglari sonini"
    ],
    correctIndex: 0,
    explanation: "Matritsa ko‘paytirish qoidasiga ko‘ra (Aᵏ)ᵢⱼ aynan k ta qirradan iborat i → ... → j marshrutlar soniga teng."
  },
  {
    signature: "s_t9_2", topicId: 9, difficulty: "medium", type: "concept",
    prompt: "Millionlab tugunli siyrak (Sparse) yo‘l xaritasini saqlash va O(1) qirra qidirish uchun eng optimal tuzilma qaysi?",
    options: ["Nested Map (dict of dict / Adjacency Map)", "Qo‘shnilik matritsasi O(V²)", "Insidentlik matritsasi O(V·E)", "Qirralar ro‘yxati (Edge List)"],
    correctIndex: 0,
    explanation: "Nested Map faqat O(V + E) xotira sarflaydi va xesh-jadval tufayli (u, v) qirrasini O(1) o‘rtacha vaqtda tekshiradi."
  },
  {
    signature: "s_t9_3", topicId: 9, difficulty: "hard", type: "concept",
    prompt: "Bitta qirrasi 3 va undan ortiq tugunni birlashtiruvchi Gipergraflarni qaysi matritsa bilan ifodalash mumkin?",
    options: ["Insidentlik matritsasi (B)", "Faqat Qo‘shnilik matritsasi (A)", "Xromatik ko‘phad", "Oddiy juftliklar ro‘yxati"],
    correctIndex: 0,
    explanation: "Insidentlik matritsasida har bir ustun bitta qirrani bildiradi — shu qirraga nechta tugun tegishli bo‘lsa, ustundagi shuncha katakka 1 yoziladi."
  },

  // Topic 10
  {
    signature: "s_t10_1", topicId: 10, difficulty: "medium", type: "concept",
    prompt: "Kapalak (Bowtie) grafi (bitta markaziy tugunda tutashgan 2 ta uchburchak, darajalari 2,2,4,2,2) haqida qaysi fikr to‘g‘ri?",
    options: [
      "Eyler grafi (barcha darajalar juft), lekin Gamilton grafi EMAS (markaziy tugundan 2 marta o‘tiladi)",
      "Ham Eyler, ham Gamilton grafi",
      "Gamilton grafi, lekin Eyler grafi emas",
      "Na Eyler, na Gamilton grafi"
    ],
    correctIndex: 0,
    explanation: "Barcha darajalar juft (2,2,4,2,2) ⇒ Eyler sikli bor. Lekin markaziy 3-tugun kesish nuqtasi (Cut-vertex) bo‘lgani uchun barcha tugunlarni undan qayta o‘tmasdan aylanib bo‘lmaydi."
  },
  {
    signature: "s_t10_2", topicId: 10, difficulty: "easy", type: "concept",
    prompt: "Kuratovskiy teoremasiga ko‘ra, qaysi 2 ta fundamental graf planar emaslikning “taqiqlangan” asosi hisoblanadi?",
    options: ["K₅ va K₃,₃", "K₄ va K₂,₃", "C₅ va W₄", "K₃ va P₅"],
    correctIndex: 0,
    explanation: "Graf planar bo‘lishi uchun tarkibida K₅ (|E|=10 > 9) yoki K₃,₃ (|E|=9 > 8) ga gomeomorf qism-graf bo‘lmasligi zarur va yetarli."
  },
  {
    signature: "s_t10_3", topicId: 10, difficulty: "easy", type: "concept",
    prompt: "Qirralari takrorlanmaydigan, ammo tugunlari takrorlanishi mumkin bo‘lgan harakat ketma-ketligi nima deyiladi?",
    options: ["Zanjir (Trail)", "Oddiy zanjir / Yo‘l (Path)", "Marshrut (Walk)", "Sikl (Cycle)"],
    correctIndex: 0,
    explanation: "Marshrut (Walk): ikkalasi ham takrorlanishi mumkin; Zanjir (Trail): qirralar takrorlanmaydi; Oddiy yo‘l (Path): na qirra, na tugun takrorlanadi."
  },

  // Topic 11
  {
    signature: "s_t11_1", topicId: 11, difficulty: "easy", type: "concept",
    prompt: "Ethernet kommutatorlarida (Switch) Spanning Tree Protocol (STP) qaysi xavfning oldini oladi?",
    options: [
      "Paketlarning sikl bo‘ylab cheksiz aylanishi — Broadcast Storm halokatining",
      "SQL Injection hujumining",
      "Parollarni Brute-Force orqali buzishning",
      "Faktorial toshib ketishining"
    ],
    correctIndex: 0,
    explanation: "IEEE 802.1D STP protokoli ortiqcha sikl qirralarini mantiqan bloklab, tarmoqda siklsiz Ostov daraxti quradi."
  },
  {
    signature: "s_t11_2", topicId: 11, difficulty: "medium", type: "concept",
    prompt: "Iordan teoremasiga (1869) ko‘ra, har qanday bog‘langan daraxtning markazi nechta tugundan iborat bo‘lishi mumkin?",
    options: ["Aynan 1 ta tugun yoki o‘zaro qo‘shni 2 ta tugundan", "Doimo aynan 1 ta tugundan", "Istalgancha barg tugunlardan", "Kamida 3 ta tugundan"],
    correctIndex: 0,
    explanation: "Daraxtdan barglarni qavatma-qavat o‘chirib borsak, oxirida doimo yo 1 ta markaziy tugun, yo 1 qirra bilan ulangan 2 ta markaziy tugun qoladi."
  },
  {
    signature: "s_t11_3", topicId: 11, difficulty: "medium", type: "concept",
    prompt: "Kruskal va Prim algoritmlarining asosiy ishlash farqi nimada?",
    options: [
      "Kruskal eng arzon qirralarni saralab o‘rmonni birlashtiradi (DSU); Prim bitta ildizdan yagona daraxtni o‘stiradi (Min-Heap)",
      "Kruskal faqat yo‘naltirilgan graflarda, Prim esa faqat daraxtlarda ishlaydi",
      "Prim doim Kruskaldan ko‘ra kichikroq og‘irlik topadi",
      "Kruskal eng qimmat qirralardan boshlaydi"
    ],
    correctIndex: 0,
    explanation: "Ikkala ochko‘z (Greedy) algoritm ham bir xil minimal og‘irlikdagi MST topadi; Kruskal siyrak graflarda (DSU), Prim zich graflarda (Min-Heap) qulay."
  },

  // Topic 12: Masofa va DFS
  {
    signature: "s_t12_1", topicId: 12, difficulty: "easy", type: "concept",
    prompt: "Yo‘naltirilmagan grafda DFS bajarilganda qaysi turdagi qirralar umuman uchramaydi?",
    options: [
      "To‘g‘ri (forward) va ko‘ndalang (cross) qirralar",
      "Daraxt (tree) qirralari",
      "Teskari (back) qirralar",
      "Ko‘prik (bridge) qirralar"
    ],
    correctIndex: 0,
    explanation: "Yo‘naltirilmagan grafda DFS har bir qirrani yo daraxt qirrasi (yangi oq uchga), yo teskari qirra (ajdodga qaytuvchi) sifatida tasniflaydi."
  },
  {
    signature: "s_t12_2", topicId: 12, difficulty: "medium", type: "concept",
    prompt: "Har qanday bog‘lanishli grafning radiusi rad(G) va diametri diam(G) orasidagi fundamental tengsizlik qaysi?",
    options: [
      "rad(G) ≤ diam(G) ≤ 2·rad(G)",
      "diam(G) = 2·rad(G) doimo o‘rinli",
      "rad(G) ≤ diam(G) ≤ rad(G) + 1",
      "diam(G) ≤ rad(G)"
    ],
    correctIndex: 0,
    explanation: "Markaziy c ∈ Z(G) uch orqali uchburchak tengsizligini qo‘llasak, d(u,v) ≤ d(u,c) + d(c,v) ≤ 2·e(c) = 2·rad(G) kelib chiqadi."
  },
  {
    signature: "s_t12_3", topicId: 12, difficulty: "medium", type: "concept",
    prompt: "Nima uchun chuqur (masalan, 10⁶ uchli yo‘l) graflarda rekursiv DFS o‘rniga stek (LIFO) asosidagi iterativ DFS afzal?",
    options: [
      "Chaqiriqlar steki toshib ketishi (RecursionError / Stack Overflow) oldini olish uchun",
      "Iterativ DFS vaqt murakkabligini O(V + E) dan O(log V) ga tushirgani uchun",
      "Iterativ DFS eng qisqa yo‘lni ham qo‘shimcha navbatsiz topgani uchun",
      "Rekursiv DFS teskari qirralarni topa olmagani uchun"
    ],
    correctIndex: 0,
    explanation: "Rekursiv DFS da stek chuqurligi O(V) ga yetib, standart ~1000 rekursiya limitidan oshib ketishi mumkin; ikkala variant ham Θ(V + E) vaqtda ishlaydi."
  },

  // Topic 13: BFS metodi
  {
    signature: "s_t13_1", topicId: 13, difficulty: "easy", type: "concept",
    prompt: "BFS dan foydalanib grafning ikki bo‘lakli (bipartite) ekanini qanday aniqlash mumkin?",
    options: [
      "Bir sath ichidagi ikki uchni tutashtiruvchi qirra uchramasa — toq sikl yo‘q va graf ikki bo‘lakli",
      "Agar DFS daraxtida kamida bitta teskari qirra topilsa — graf ikki bo‘lakli",
      "Barcha qirralar soni tugunlar sonidan kichik bo‘lsagina ikki bo‘lakli bo‘ladi",
      "Har doim oxirgi sathdagi uchlar soni juft bo‘lishi shart"
    ],
    correctIndex: 0,
    explanation: "Sath juftligi bo‘yicha 2 rangga bo‘yashda faqat bir sath ichidagi qirra to‘qnashuv beradi — bu esa grafda toq uzunlikdagi sikl borligini isbotlaydi."
  },
  {
    signature: "s_t13_2", topicId: 13, difficulty: "medium", type: "concept",
    prompt: "Vaznlari faqat 0 yoki 1 bo‘lgan grafda eng qisqa yo‘lni O(V + E) vaqtda topish uchun 0–1 BFS qaysi ma’lumotlar tuzilmasidan foydalanadi?",
    options: [
      "Ikki uchli navbat — Dek (deque): 0-qirralar boshiga, 1-qirralar oxiriga qo‘yiladi",
      "Oddiy stek (LIFO): barcha qirralar boshiga qo‘yiladi",
      "Fibonachchi uyumi — O(E + V log V)",
      "Uchlik qidiruv daraxti — O(V²)"
    ],
    correctIndex: 0,
    explanation: "0-vaznli o‘tish masofani o‘zgartirmagani uchun dek boshiga, 1-vaznli o‘tish esa dek oxiriga qo‘yilib ustuvorlik logaritmik uyumsiz O(V+E) da saqlanadi."
  },
  {
    signature: "s_t13_3", topicId: 13, difficulty: "easy", type: "concept",
    prompt: "BFS va DFS algoritmlarining asosiy algoritmik farqi nimada?",
    options: [
      "BFS navbat (FIFO) dan foydalanib qatlam-qatlam kengayadi va vaznsiz eng qisqa yo‘lni topadi; DFS stek (LIFO) bilan chuqurga kiradi",
      "BFS faqat daraxtlarda, DFS esa faqat siklli graflarda ishlaydi",
      "BFS ning vaqt murakkabligi O(V²), DFS niki esa O(V)",
      "DFS vaznsiz eng qisqa yo‘lni doimo kafolatlaydi"
    ],
    correctIndex: 0,
    explanation: "Ikkala o‘tish ham Θ(V + E) vaqtda ishlaydi, ammo FIFO navbat tufayli BFS masofalarni sfera Sₖ(s) tartibida aniq ochadi."
  },

  // Topic 14: Deykstra algoritmi
  {
    signature: "s_t14_1", topicId: 14, difficulty: "easy", type: "concept",
    prompt: "Nima uchun Deykstra algoritmi manfiy vaznli qirralari bor grafda noto‘g‘ri ishlashi mumkin?",
    options: [
      "Bulutga kiritilgan uchning masofasi yakuniy hisoblanadi; manfiy qirra esa keyinchalik tashqaridan arzonroq yo‘l berib bulut lemmasini buzadi",
      "Manfiy sonlarni binar uyum (Min-Heap) da saqlab bo‘lmagani uchun",
      "Qo‘shnilik matritsasiga manfiy son yozish taqiqlanganligi uchun",
      "Relaksatsiya amali faqat butun musbat sonlarda ishlagani uchun"
    ],
    correctIndex: 0,
    explanation: "w ≥ 0 bo‘lgandagina bulut tashqarisidan ichkariga qaytadigan yo‘l uzunligi kamaymasligi (δ(s,y) ≤ δ(s,u)) kafolatlanadi."
  },
  {
    signature: "s_t14_2", topicId: 14, difficulty: "medium", type: "concept",
    prompt: "Siyrak (m ∼ n) yo‘l tarmoqlarida binar uyum (Min-Heap) yordamida amalga oshirilgan Deykstra algoritmining vaqt murakkabligi qancha?",
    options: [
      "O((n + m) log n)",
      "O(n³)",
      "O(n + m)",
      "O(n² · m)"
    ],
    correctIndex: 0,
    explanation: "Har bir Extract-Min va Decrease-Key (yoki lazy deletion bilan push) O(log n) vaqt olgani uchun jami murakkablik O((n + m) log n); oddiy massivda esa O(n²)."
  },
  {
    signature: "s_t14_3", topicId: 14, difficulty: "hard", type: "concept",
    prompt: "Aloqa tarmog‘ida har bir qirra pₑ ∈ (0, 1] ishonchlilikka ega bo‘lsa, ∏ pₑ ni maksimallashtiruvchi eng ishonchli yo‘lni Deykstra bilan topish uchun qanday vazn qo‘yiladi?",
    options: [
      "wₑ = −ln(pₑ) ≥ 0 — ko‘paytmani maksimallashtirish musbat yig‘indini minimallashtirishga aylanadi",
      "wₑ = pₑ — eng kichik ehtimolliklar yig‘indisi",
      "wₑ = 1 − pₑ — to‘liq ehtimollar ko‘paytmasiga ekvivalent",
      "wₑ = −pₑ — manfiy vazn sifatida"
    ],
    correctIndex: 0,
    explanation: "0 < pₑ ≤ 1 bo‘lganda −ln(pₑ) ≥ 0 bo‘ladi va max ∏ pₑ ⇔ min ∑ (−ln pₑ) bo‘lgani uchun standart Deykstra aniq ishlaydi."
  },

  // Topic 15: Digraflar
  {
    signature: "s_t15_1", topicId: 15, difficulty: "easy", type: "concept",
    prompt: "Sikllarsiz yo‘naltirilgan graf (DAG) haqidagi qaysi tasdiq har doim to‘g‘ri?",
    options: [
      "Kamida bitta manba (deg⁻ = 0), kamida bitta quyilish (deg⁺ = 0) bor va tugunlarni topologik tartiblash mumkin",
      "Barcha tugunlarida deg⁺(v) ≥ 1 bajariladi",
      "DAG ning kondensatsiyasi kamida bitta 2-siklga ega",
      "DAG da istalgan ikki tugun o‘zaro kuchli bog‘langan"
    ],
    correctIndex: 0,
    explanation: "Agar barcha tugunlarda deg⁺ ≥ 1 bo‘lganida sikl hosil bo‘lar edi (Sikl lemmasi). Demak DAG da albatta quyilish va manba mavjud va topologik tartiblanadi."
  },
  {
    signature: "s_t15_2", topicId: 15, difficulty: "medium", type: "concept",
    prompt: "Redei teoremasiga (1934) ko‘ra, har qanday turnir digrafida (har bir juftlik orasida aynan 1 ta yo‘naltirilgan yoy) nima doim mavjud?",
    options: [
      "Barcha tugunlardan bir martadan o‘tuvchi Gamilton zanjiri",
      "Barcha yoylardan o‘tuvchi yopiq Eyler sikli",
      "Kamida bitta manba va bitta quyilish",
      "Tugunlar orasida kuchli bog‘lanishlilik"
    ],
    correctIndex: 0,
    explanation: "Turnir kuchli bog‘langan bo‘lmasligi mumkin, lekin Redei teoremasi isbotlaganidek har bir turnirda albatta yo‘naltirilgan Gamilton zanjiri mavjud."
  },
  {
    signature: "s_t15_3", topicId: 15, difficulty: "medium", type: "concept",
    prompt: "Digrafda Kuchli Bog‘lanishli Komponentalarni (KBK) bitta tugunga siqib hosil qilingan kondensatsiya grafi qanday tuzilishga ega?",
    options: [
      "Doimo sikllarsiz yo‘naltirilgan graf — DAG",
      "Doimo to‘liq turnir",
      "Doimo Eyler sikliga ega multidigraf",
      "Doimo yo‘naltirilmagan daraxt"
    ],
    correctIndex: 0,
    explanation: "Agar kondensatsiyada C₁ → C₂ → ... → C₁ sikl bo‘lganida edi, u holda bu KBK lar barcha tugunlari o‘zaro erishiladigan bitta kattaroq KBK ga birlashib ketgan bo‘lar edi."
  }
];
