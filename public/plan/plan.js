/* The plan. Everything that can be counted is counted from the data, so this page stays right when the book list changes. */
(function () {
  const { P } = window.CX, B = window.BOOKS, $ = (id) => document.getElementById(id), folk = Object.values(P), used = B.filter((b) => b.read);
  const UI = {
    brand: ["Alalaam", "الأعلام"], brandSub: ["Who lived beside whom", "من عاصر من"], people: ["People", "الأشخاص"], cities: ["Cities", "المدن"], told: ["Narrations", "الروايات"], about: ["About", "عن الموقع"], plan: ["The plan", "الخطة"],
    h1: ["Filling fifteen centuries, book by book", "خمسة عشر قرنًا، كتابًا بعد كتاب"],
    p1: [() => `Our list has ${B.length} books. We have used ${used.length} of them so far, for one biography.`, () => `في قائمتنا ${n(B.length)} كتابًا. أخذنا من ${n(used.length)} منها حتى الآن، لسيرة واحدة.`],
    p2: ["A person belongs here if one of these books has an entry about that person.", "يدخل الشخص في هذا الموقع إذا ترجم له أحد هذه الكتب."],
    cH: ["Which book fills which century", "أي كتاب يغطّي أي قرن"], cT: ["Siyar A'lam al-Nubala' reaches about seven centuries, so we take its names first. After that, one book fills each later century.", "يغطّي سير أعلام النبلاء نحو سبعة قرون، فنبدأ بأسمائه. ثم يغطّي كتابٌ واحد كلَّ قرن بعدها."],
    cN: ["The bars are approximate. A person who lived in two centuries is counted in both.", "الأشرطة تقريبية. ومن عاش في قرنين حُسب فيهما معًا."],
    key: [["pl-used", ["Used so far", "أخذنا منه"]], ["pl-next", ["Planned", "ننوي قراءته"]], ["pl-none", ["No book chosen yet", "لم نختر له كتابًا"]]],
    cent: ["Hijri century", "القرن الهجري"], now: ["Figures on the site now", "الأعلام في الموقع الآن"],
    g1: ["Names first", "نبدأ بأسمائه"], g2: ["Also used for the first biography", "أخذنا منها للسيرة الأولى أيضًا"], g3: ["Next, by group", "ثم بحسب الفئة"], g4: ["Next, by century", "ثم بحسب القرن"], g5: ["Still empty", "ما زال خاليًا"], none: ["No book chosen yet", "لم نختر كتابًا بعد"],
    cov: [(a, b) => (a === b ? "Century " + a : "Centuries " + a + " to " + b), (a, b) => (a === b ? "القرن " + n(a) : "القرون " + n(a) + " إلى " + n(b))], cell: [(k, v) => "Century " + k + ": " + v, (k, v) => "القرن " + n(k) + ": " + n(v)],
    lH: ["Names first, depth later", "الأسماء أولًا، ثم التفصيل"], today: [(k) => "Today: " + k, (k) => "اليوم: " + n(k)],
    steps: [[["Named", "معروف الاسم"], ["Name, book and page. AI agents copy them from the contents lists.", "الاسم والكتاب والصفحة. ينقلها وكلاء الذكاء الاصطناعي من فهارس الكتب."], folk.length], [["Placed", "معروف المكان"], ["Cities, years, teachers and students. We approve them in batches.", "المدن والسنوات والشيوخ والتلاميذ. ونعتمدها دفعة بعد دفعة."], folk.filter((p) => p.stays.length).length], [["Narrated", "مروي بالأسانيد"], ["Every report, with its chain. Only for chosen figures. Ahmad ibn Hanbal is next.", "كل خبر بسنده، لأعلام مختارين فقط. والتالي أحمد بن حنبل."], Object.keys(window.NARR).length]],
    nH: ["What comes next", "الخطوة التالية"],
    nx: [[["First", "أولًا"], ["Get the contents list of Siyar A'lam al-Nubala'.", "الحصول على فهرس سير أعلام النبلاء."]], [["Then", "ثم"], ["Load it, count the figures in each century, and list the names that need a check.", "إدخاله، وعدّ الأعلام في كل قرن، وحصر الأسماء التي تحتاج إلى مراجعة."]]],
    wH: ["What to watch for", "ما ننتبه له"],
    wt: [[["Missing groups", "فئات غائبة"], ["These books are mostly about religious scholars. Without the two group books, we would miss poets and doctors.", "أكثر هذه الكتب في علماء الدين. ولولا كتابا الفئات لفاتنا الشعراء والأطباء."]], [["Shared names", "تشابه الأسماء"], ["Two people can have the same name. The database never joins them by itself.", "قد يحمل شخصان الاسم نفسه. وقاعدة البيانات لا تدمجهما من تلقاء نفسها."]], [["Still open", "سؤال مفتوح"], ["Which books cover the 14th and 15th centuries?", "ما الكتب التي تغطّي القرنين الرابع عشر والخامس عشر؟"]]],
  };
  let lang = "en"; try { lang = localStorage.getItem("kw_lang") === "ar" ? "ar" : "en"; } catch (e) {}
  const L = () => (lang === "ar" ? 1 : 0), t = (k) => UI[k][L()], n = (v) => (L() ? String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(v));
  const el = (tag, cls, txt) => { const x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; };
  /* the same count as the homepage: people with a stay in that century, inside the years 780 to 870 */
  const MIN = 780, MAX = 870, ce = (ah) => Math.floor(ah * 0.970224 + 621.5774), inC = (k) => { const a = Math.max(MIN, ce((k - 1) * 100 + 1)), b = Math.min(MAX, ce(k * 100)); return b < a ? 0 : folk.filter((p) => p.stays.some((s) => s[2] >= a && s[1] <= b)).length; };
  const all15 = Array.from({ length: 15 }, (_, i) => i + 1);
  function row(name, sub, fill, cls) { const r = el("div", "pl-row" + (cls ? " " + cls : "")), a = el("div", "pl-name"), k = el("div", "pl-track"); a.append(el("b", "", name)); if (sub) a.append(el("small", "", sub)); fill(k); r.append(a, k); return r; }
  const bar = (c, cls) => (k) => { const i = el("i", cls); i.style.gridColumn = c[0] + " / " + (c[1] + 1); k.setAttribute("role", "img"); k.setAttribute("aria-label", t("cov")(c[0], c[1])); k.append(i); };
  function chart() {
    const o = $("pl"); o.textContent = "";
    o.append(row(t("cent"), "", (k) => all15.forEach((c) => k.append(el("span", "", n(c)))), "pl-head"));
    o.append(row(t("now"), "", (k) => all15.forEach((c) => { const v = inC(c), s = el("span", v ? "" : "zero", n(v)); s.setAttribute("role", "img"); s.setAttribute("aria-label", t("cell")(c, v)); k.append(s); })));
    const wide = (b) => b.c[1] > b.c[0];
    [["g1", (b) => b.first], ["g2", (b) => b.read && !b.first], ["g3", (b) => !b.read && wide(b)], ["g4", (b) => !b.read && !wide(b)]].forEach(([g, f]) => { const s = B.filter(f); if (!s.length) return; o.append(el("h3", "", t(g))); s.forEach((b) => o.append(row(L() ? b.ar : b.en, b.by[L()] + (L() ? "، " : ". ") + b.on[L()].split(". ")[0].replace(/\.$/, ""), bar(b.c, b.read ? "pl-used" : "pl-next")))); });
    const gap = all15.filter((c) => !B.some((b) => b.c[0] <= c && c <= b.c[1])); if (gap.length) o.append(el("h3", "", t("g5")), row(t("none"), "", bar([gap[0], gap[gap.length - 1]], "pl-none")));
  }
  function list(id) { const d = $(id); d.textContent = ""; UI[id].forEach(([a, b]) => { const g = el("div"); g.append(el("dt", "", a[L()]), el("dd", "", b[L()])); d.append(g); }); }
  function all() {
    const r = document.documentElement; r.lang = lang; r.dir = L() ? "rtl" : "ltr"; document.querySelectorAll("[data-t]").forEach((e) => { const v = t(e.dataset.t); e.textContent = typeof v === "function" ? v() : v; }); document.title = t("brand") + " — " + t("plan"); $("lang").textContent = L() ? "English" : "العربية"; $("lang").lang = L() ? "en" : "ar";
    const k = $("key"); k.textContent = ""; UI.key.forEach(([c, x]) => { const li = el("li"); li.append(el("i", c), x[L()]); k.append(li); });
    chart(); list("nx"); list("wt");
    const s = $("steps"); s.textContent = ""; UI.steps.forEach(([a, b, c], i) => { const li = el("li"), h = el("h3"); h.append(el("span", "", n(i + 1)), a[L()]); li.append(h, el("p", "", b[L()]), el("p", "pl-now", t("today")(c))); s.append(li); });
  }
  $("lang").onclick = () => { lang = L() ? "en" : "ar"; try { localStorage.setItem("kw_lang", lang); } catch (e) {} all(); }; all();
})();
