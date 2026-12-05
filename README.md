# Kombinatorika va Graflar Nazariyasi — Interaktiv Test va O‘yinlar Ilovasi

**Kombinatorika va graflar nazariyasi** fanining barcha **15 ta mavzusi** asosida yaratilgan interaktiv ta’lim, test va o‘yinlar veb-ilovasi.

Ilova **takrorlanmas dinamik savollar generatori** (45 ta parametrik generator + 45 ta nazariy savollar bazasi) hamda **4 ta interaktiv o‘yin**ni o‘z ichiga oladi. Hech qanday tashqi build tizimisiz to‘g‘ridan-to‘g‘ri brauzerda yoki GitHub Pages orqali ishlaydi.

---

## Asosiy imkoniyatlar

### 1. Ikki qatlamli takrorlanmas savollar dvigateli (`js/engine/`)
- **45 ta parametrik generator** (har bir mavzu uchun 3 tadan): har safar yangi sonlar, to‘plamlar, darajalar, tangalar, panjara o‘lchamlari, BFS/DFS/Deykstra graflari va digraflar hosil qilinadi, to‘g‘ri javob aniq algoritm (Kruskal MST, DFS, BFS, Deykstra, $A^k$) bilan hisoblanadi.
- **45 ta nazariy savollar bazasi** (`js/data/staticBank.js`): asosiy teoremalar, isbotlar va IT tatbiqlari (SQL, Backtracking, Herbert Vilf, Kyonigsberg, Kuratovskiy, Iordan, STP, OSPF, DAG, Redei teoremasi).
- **Takrorlanmaslik nazorati (`questionFactory.js`)**: har bir savol o‘zining noyob imzosiga (`signature`) ega. Sessiya ichida ham, ketma-ket testlar o‘rtasida ham (`localStorage` xotirasi orqali) bir xil savollar takrorlanmaydi.
- **Jonli SVG chizmalar (`js/visuals/svgRenderer.js`)**: Venn diagrammalari, $(0,0)\to(m,n)$ panjaralar, tugun darajalari, tarozili graflar va yo‘naltirilgan digraflar (yoylar bilan) savollar ichida avtomatik chiziladi.

### 2. Test rejimi
- **Mashq rejimi:** har bir javobdan so‘ng qadamma-qadam matematik izoh ko‘rsatiladi.
- **Imtihon rejimi:** taymerli nazorat testi va yakunda barcha xatolar bo‘yicha batafsil tahlil.
- **Klaviatura boshqaruvi:** `1–4` tugmalari bilan javob tanlash, `Enter` bilan keyingi savolga o‘tish.

### 3. 4 ta interaktiv matematika va graf o‘yini (`js/games/`)
1. **Tezkor Blitz (60 soniya):** 3 ta jon va `x4` gacha kombo ko‘paytirgich bilan dinamik tezkor duel.
2. **Formula Ovchisi:** 24 talik bazadan har safar 6 ta yangi masala sharti va formulani eng qisqa vaqtda juftlash.
3. **Eyler Chizig‘i (SVG):** Konvert, Kapalak, Olmos halqasi va Oktaedr graflarining barcha qirralarini qalamni uzmasdan aynan 1 martadan chizish (Orqaga/Qayta va daraja ko‘rsatkichi bilan).
4. **MST Quruvchi (Kruskal / Prim SVG):** Har safar yangi tasodifiy tarozili tarmoq generatsiya qilinadi; o‘yinchi sikl hosil qilmasdan (jonli sikl tekshiruvi bilan) eng arzon Minimal Ostov Daraxtini quradi.

### 4. Qamrab olingan 15 ta mavzu
1. To‘plamlar va ular ustida amallar
2. Kombinatorika haqida umumiy tushuncha
3. Kombinatorika elementlari (Takrorlanmas: $P_n, A_n^k, C_n^k$)
4. Takroriy kombinatsiyalar ($\bar{A}_n^k, \bar{P}_n, \bar{C}_n^k$)
5. Paskal uchburchagi, Nyuton binomi va Fibonachchi sonlari
6. Kombinatorik amallarning algoritmik tahlili (DFS / Backtracking)
7. Hosil qiluvchi funksiyalar va ularning tatbiqi (Binet formulasi)
8. Graflar nazariyasiga kirish (Kyonigsberg, Handshaking lemmasi)
9. Graflar uchun ma’lumotlar tuzilmalari (Matritsalar, Nested Map, Ko‘phadlar)
10. Graflar ustida amallar, Eyler, Gamilton va Planar graflar
11. Daraxtlar, ularning xossalari va Ostov daraxti (MST — Kruskal & Prim)
12. Graflarda masofa va DFS (Chuqurlik bo‘yicha izlash, eksentrisitet, qavslar teoremasi)
13. Sath bo‘yicha izlash (BFS) metodi ($S_k(s)$ sferalar, $\sigma(v)$, ikki bo‘laklilik)
14. Eng qisqa yo‘llar va Deykstra algoritmi (Relaksatsiya, bulut invarianti, $O((V+E)\log V)$)
15. Yo‘naltirilgan graflar — Digraflar ($\deg^+/\deg^-$, $(A^k)_{ij}$, KBK, Redei turnirlari)

---

## Ishga tushirish

ES-modullar (`type="module"`) ishlashi uchun loyiha papkasida oddiy lokal server ishga tushiring:

```bash
python -m http.server 8080
```

So‘ng brauzerda quyidagi manzilni oching:
- **Asosiy ilova:** `http://localhost:8080/`
- **Avtomatik testlar:** `http://localhost:8080/tests/verify.html`

> **GitHub Pages:** Repozitoriy sozlamalarida *Settings → Pages → Branch: `main` (`/root`)* yoqilsa, ilova avtomatik ravishda onlayn ishga tushadi.
