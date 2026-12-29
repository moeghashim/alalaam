(function () {
  const { SRC } = window.CX, B = window.BOOKS, $ = (id) => document.getElementById(id);
  const UI = {
    brand: ["Alalaam", "الأعلام"], brandSub: ["Who lived beside whom", "من عاصر من"], people: ["People", "الأشخاص"], cities: ["Cities", "المدن"], told: ["Narrations", "الروايات"], about: ["About", "عن الموقع"], board: ["Project plan on the Whiteboard", "خطة المشروع على السبورة"],
    h1: ["About Alalaam", "عن الأعلام"],
    p1: ["Alalaam is about the figures of Islamic history: scholars, poets, doctors, scientists and rulers. A book tells you about one person at a time. Here you also see who was around that person.", "الأعلام موقع عن أعلام التاريخ الإسلامي من علماء وشعراء وأطباء وحكّام. الكتاب يحدّثك عن شخص واحد، وهنا ترى أيضًا من كان حوله."],
    p2: ["You can see their teachers and students, the cities they lived in, and the people who lived there in the same years.", "ترى شيوخه وتلاميذه، والمدن التي سكنها، ومن سكنها معه في السنوات نفسها."],
    bH: ["The books", "الكتب"], bT: ["A person belongs here if one of these books has an entry about that person. The small boxes show the Hijri centuries, 1 to 15, that each book covers. They are approximate.", "يدخل الشخص في هذا الموقع إذا ترجم له أحد هذه الكتب. والمربّعات الصغيرة تبيّن القرون الهجرية، من ١ إلى ١٥، التي يغطّيها كل كتاب على وجه التقريب."],
    readH: ["We read these for the first biography", "كتب قرأناها للسيرة الأولى"], nextH: ["We plan to read these next", "كتب ننوي قراءتها بعدها"], nextT: ["We have not taken anything from these books yet. No book is chosen for the 14th and 15th centuries.", "لم نأخذ من هذه الكتب شيئًا بعد. ولم نختر كتابًا للقرنين الرابع عشر والخامس عشر."],
    died: [(v) => "died " + v + " AH", (v) => "ت " + n(v) + "هـ"], cov: [(a, b) => (a === b ? "Century " + a : "Centuries " + a + " to " + b), (a, b) => (a === b ? "القرن " + n(a) : "القرون " + n(a) + " إلى " + n(b))],
    howH: ["How to read what you see", "كيف تقرأ ما تراه"],
    how: [[["Recorded", "مسجَّل"], ["A source says that the two people knew each other.", "ذكر مصدر أن أحدهما عرف الآخر."]], [["Could have met", "ربما التقيا"], ["They lived in the same city in the same years. This does not prove that they met.", "سكنا المدينة نفسها في السنوات نفسها. وهذا لا يثبت أنهما التقيا."]], [["When sources disagree", "حين تختلف المصادر"], ["We show each answer, who gave it, and the chain of people who carried it.", "نعرض كل جواب، ومن قاله، وسند من نقله."]], [["We do not grade reports", "لا نحكم على الأخبار"], ["If a scholar judged a report, we quote that scholar by name.", "إذا حكم عالم على خبر نقلنا حكمه وسمّيناه."]], [["Estimated years", "السنوات التقديرية"], ["Many years are estimates. They are marked with “c.”", "كثير من السنوات تقديري، ونضع قبله كلمة «نحو»."]]],
    webH: ["Sources of the first 32 lives", "مصادر السير الأولى"], webT: ["The first 32 timelines are a draft. Almost all of them come from web pages, not from the books above. We will check them against the books.", "الخطوط الزمنية لأول ٣٢ شخصًا مسودّة. أُخذ معظمها من صفحات على الشبكة لا من الكتب أعلاه، وسنراجعها على الكتب."], webN: [(k) => "Show the " + k + " sources", (k) => "عرض المصادر، وعددها " + n(k)],
  };
  let lang = "en"; try { lang = localStorage.getItem("kw_lang") === "ar" ? "ar" : "en"; } catch (e) {}
  const L = () => (lang === "ar" ? 1 : 0), t = (k) => UI[k][L()], n = (v) => (L() ? String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(v));
  const el = (tag, cls, txt) => { const x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; };
  function shelf(id, list) {
    const u = $(id); u.textContent = "";
    list.forEach((b) => { const li = el("li"), a = el("div"), m = el("div", "meta"), h = el("h4", "", b.ar), s = el("div", "cs"); h.lang = "ar"; h.dir = "rtl"; a.append(h); if (!L()) a.append(el("p", "tr", b.en));
      m.append(el("p", "", b.by[L()] + (L() ? "، " : ", ") + t("died")(b.d)), el("p", "on", b.on[L()])); for (let k = 1; k <= 15; k++) s.append(el("i", k >= b.c[0] && k <= b.c[1] ? "y" : "")); s.setAttribute("role", "img"); s.setAttribute("aria-label", t("cov")(b.c[0], b.c[1])); m.append(s); li.append(a, m); u.append(li); });
  }
  function all() {
    const r = document.documentElement; r.lang = lang; r.dir = L() ? "rtl" : "ltr"; document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t))); document.title = t("brand") + " — " + t("about"); $("lang").textContent = L() ? "English" : "العربية"; $("lang").lang = L() ? "en" : "ar";
    shelf("read", B.filter((b) => b.read)); shelf("next", B.filter((b) => !b.read));
    const d = $("how"); d.textContent = ""; UI.how.forEach(([a, b]) => { const g = el("div"); g.append(el("dt", "", a[L()]), el("dd", "", b[L()])); d.append(g); });
    const w = $("web"), s = Object.values(SRC); w.textContent = ""; $("web-n").textContent = t("webN")(s.length); s.forEach((x) => { const li = el("li"); if (x[1]) { const a = el("a", "", String(x[0]).replace(/[*_]/g, "")); a.href = x[1]; a.target = "_blank"; a.rel = "noopener"; a.dir = "auto"; li.append(a); } else li.append(x[0]); w.append(li); });
  }
  $("lang").onclick = () => { lang = L() ? "en" : "ar"; try { localStorage.setItem("kw_lang", lang); } catch (e) {} all(); }; all();
})();
