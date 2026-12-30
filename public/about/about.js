(function () {
  const { SRC } = window.CX, B = window.BOOKS, used = B.filter((b) => b.read).length, $ = (id) => document.getElementById(id);
  /* cs = the centuries of a book, in any order. The list in the site files gives a first and a last one (c). */
  const all15 = Array.from({ length: 15 }, (_, i) => i + 1), cs = (b) => b.cs || all15.filter((k) => k >= b.c[0] && k <= b.c[1]), empty = all15.filter((k) => !B.some((b) => cs(b).includes(k)));
  const runs = (list) => list.reduce((o, k) => { const r = o[o.length - 1]; if (r && r[1] === k - 1) r[1] = k; else o.push([k, k]); return o; }, []);
  const and = (list, w) => (list.length < 2 ? list.join("") : list.slice(0, -1).join(w[0]) + w[1] + list[list.length - 1]);
  const span = (list) => and(runs(list).map(([a, b]) => (a === b ? "the " + nth(a) : "the " + nth(a) + " to the " + nth(b))), [", ", " and "]), spanAr = (list) => and(runs(list).map(([a, b]) => (a === b ? n(a) : "من " + n(a) + " إلى " + n(b))), [" و", " و"]);
  const UI = {
    brand: ["Alalaam", "الأعلام"], brandSub: ["Who lived beside whom", "من عاصر من"], people: ["People", "الأشخاص"], cities: ["Cities", "المدن"], told: ["Narrations", "الروايات"], about: ["About", "عن الموقع"], plan: ["The plan", "الخطة"],
    h1: ["About Alalaam", "عن الأعلام"],
    p1: ["Alalaam is about the figures of Islamic history: scholars, poets, doctors, scientists and rulers. A book tells you about one person at a time. Here you also see who was around that person.", "الأعلام موقع عن أعلام التاريخ الإسلامي من علماء وشعراء وأطباء وحكّام. الكتاب يحدّثك عن شخص واحد، وهنا ترى أيضًا من كان حوله."],
    p2: ["You can see their teachers and students, the cities they lived in, and the people who lived there in the same years.", "ترى شيوخه وتلاميذه، والمدن التي سكنها، ومن سكنها معه في السنوات نفسها."],
    bH: [() => "Our " + B.length + " books", () => "كتبنا، وعددها " + n(B.length)], bT: ["A person belongs here if one of these books has an entry about that person. The 15 boxes are the 15 Hijri centuries. A black box means that the book covers that century, approximately.", "يدخل الشخص في هذا الموقع إذا ترجم له أحد هذه الكتب. والمربّعات الخمسة عشر هي القرون الهجرية الخمسة عشر، والمربّع الأسود يعني أن الكتاب يغطّي ذلك القرن على وجه التقريب."],
    readH: [() => "We used " + used + " of them for the first biography", () => "أخذنا السيرة الأولى من " + n(used) + " منها"], nextH: [() => "We plan to read the other " + (B.length - used), () => "وننوي القراءة من الباقي، وعدده " + n(B.length - used)], nextT: [() => "We have not taken anything from these books yet." + (empty.length ? " No book is chosen yet for " + span(empty) + " century." : ""), () => "لم نأخذ من هذه الكتب شيئًا بعد." + (empty.length ? " ولم نختر كتابًا بعد لهذه القرون: " + spanAr(empty) + "." : "")],
    died: [(v) => "died " + v + " AH", (v) => "ت " + n(v) + "هـ"], cov: [(k) => (k.length === 15 ? "Covers all 15 centuries" : "Covers " + span(k) + " century AH"), (k) => (k.length === 15 ? "يغطّي القرون الخمسة عشر كلها" : k.length === 1 ? "يغطّي القرن " + n(k[0]) + " الهجري" : "يغطّي القرون " + spanAr(k) + " الهجرية")],
    howH: ["How to read what you see", "كيف تقرأ ما تراه"],
    how: [[["Recorded", "مسجَّل"], ["A source says that the two people knew each other.", "ذكر مصدر أن أحدهما عرف الآخر."]], [["Could have met", "ربما التقيا"], ["They lived in the same city in the same years. This does not prove that they met.", "سكنا المدينة نفسها في السنوات نفسها. وهذا لا يثبت أنهما التقيا."]], [["When sources disagree", "حين تختلف المصادر"], ["We show each answer, who gave it, and the chain of people who carried it.", "نعرض كل جواب، ومن قاله، وسند من نقله."]], [["We do not grade reports", "لا نحكم على الأخبار"], ["If a scholar judged a report, we quote that scholar by name.", "إذا حكم عالم على خبر نقلنا حكمه وسمّيناه."]], [["Estimated years", "السنوات التقديرية"], ["Many years are estimates. They are marked with “c.”", "كثير من السنوات تقديري، ونضع قبله كلمة «نحو»."]]],
    webH: ["Sources of the first 32 lives", "مصادر السير الأولى"], webT: ["The first 32 timelines are a draft. Almost all of them come from web pages, not from the books above. We will check them against the books.", "الخطوط الزمنية لأول ٣٢ شخصًا مسودّة. أُخذ معظمها من صفحات على الشبكة لا من الكتب أعلاه، وسنراجعها على الكتب."], webN: [(k) => "Show the " + k + " sources", (k) => "عرض المصادر، وعددها " + n(k)],
  };
  let lang = "en"; try { lang = localStorage.getItem("kw_lang") === "ar" ? "ar" : "en"; } catch (e) {}
  const L = () => (lang === "ar" ? 1 : 0), t = (k) => UI[k][L()], n = (v) => (L() ? String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(v));
  const nth = (k) => k + (k > 3 ? "th" : ["", "st", "nd", "rd"][k]);
  const el = (tag, cls, txt) => { const x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; };
  function shelf(id, list) {
    const u = $(id); u.textContent = "";
    list.forEach((b) => { const li = el("li"), a = el("div"), m = el("div", "meta"), h = el("h4", "", b.ar), s = el("div", "cs"); h.lang = "ar"; h.dir = "rtl"; a.append(h); if (!L() && b.en) a.append(el("p", "tr", b.en));
      const ks = cs(b), by = b.by[L()] || b.by[1 - L()], on = b.on[L()]; const who = [by, b.d && t("died")(b.d)].filter(Boolean).join(L() ? "، " : ", "); m.append(...(who ? [el("p", "", who)] : []), ...(!on || /^The \d+th century$/.test(b.on[0]) ? [] : [el("p", "on", on)]), ...(ks.length ? [el("p", "cv", t("cov")(ks))] : [])); all15.forEach((k) => s.append(el("i", ks.includes(k) ? "y" : ""))); s.setAttribute("aria-hidden", "true"); m.append(s); li.append(a, m); u.append(li); });
  }
  function all() {
    const r = document.documentElement; r.lang = lang; r.dir = L() ? "rtl" : "ltr"; document.querySelectorAll("[data-t]").forEach((e) => { const v = t(e.dataset.t); e.textContent = typeof v === "function" ? v() : v; }); document.title = t("brand") + " — " + t("about"); $("lang").textContent = L() ? "English" : "العربية"; $("lang").lang = L() ? "en" : "ar";
    shelf("read", B.filter((b) => b.read)); shelf("next", B.filter((b) => !b.read));
    const d = $("how"); d.textContent = ""; UI.how.forEach(([a, b]) => { const g = el("div"); g.append(el("dt", "", a[L()]), el("dd", "", b[L()])); d.append(g); });
    const w = $("web"), s = Object.values(SRC); w.textContent = ""; $("web-n").textContent = t("webN")(s.length); s.forEach((x) => { const li = el("li"); if (x[1]) { const a = el("a", "", String(x[0]).replace(/[*_]/g, "")); a.href = x[1]; a.target = "_blank"; a.rel = "noopener"; a.dir = "auto"; li.append(a); } else li.append(x[0]); w.append(li); });
  }
  $("lang").onclick = () => { lang = L() ? "en" : "ar"; try { localStorage.setItem("kw_lang", lang); } catch (e) {} all(); }; all();
})();
