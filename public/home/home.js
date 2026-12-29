/* Homepage. Everything here is counted from the same data as the Crossings page, so it grows when the data grows. */
(function () {
  const { P, CITIES, FIELDS, TIES, MIN, MAX } = window.CX, NARR = window.NARR, N = NARR.ibnmain, $ = (id) => document.getElementById(id);
  const UI = {
    brand: ["Alalaam", "الأعلام"], brandSub: ["Who lived beside whom", "من عاصر من"], people: ["People", "الأشخاص"], cities: ["Cities", "المدن"], told: ["Narrations", "الروايات"], about: ["About", "عن الموقع"], plan: ["The plan", "الخطة"],
    h1: ["Every great life had neighbours", "لكل عَلَمٍ جيران"],
    lead: ["Find a figure in Islamic history: a scholar, a poet, a doctor or a ruler. See who taught them, who learned from them, and who lived in the same city.", "ابحث عن عَلَمٍ من أعلام التاريخ الإسلامي: عالِم أو شاعر أو طبيب أو حاكم. وانظر من علّمه، ومن أخذ عنه، ومن سكن مدينته."],
    eH: ["Fifteen Hijri centuries", "خمسة عشر قرنًا هجريًّا"], eT: ["The goal is every century, from the first to today. The number shows how many figures we have. Choose a century that has a number.", "غايتنا كل القرون، من الأول إلى اليوم. والرقم عدد من لدينا من الأعلام. اختر قرنًا فيه رقم."], cName: [(k) => k + (k > 3 ? "th" : ["", "st", "nd", "rd"][k]) + " century AH", (k) => "القرن " + n(k) + " الهجري"], soon: ["no figures yet", "لا أعلام بعد"], cAll: ["Show all", "عرض الكل"],
    mH: ["Paths that crossed", "طرق تقاطعت"], with: ["and", "و"],
    ph: ["A name, a field or a city", "اسم أو مجال أو مدينة"], none: ["We do not have this name yet.", "ليس لدينا هذا الاسم بعد."], city: ["City", "مدينة"],
    say: [(y, c, k) => ["In ", y, ", ", k, " of these people lived in ", c, "."], (y, c, k) => ["في سنة ", y, " كان في ", c, " ", k, " من هؤلاء."]],
    pick: ["City", "المدينة"], year: ["Year", "السنة"], choose: ["Choose a name to see whose path that person crossed.", "اختر اسمًا لترى من تقاطع طريقه معه."],
    rec: ["Recorded: they knew each other", "مسجَّل: عرف أحدهما الآخر"], pos: ["Same city, same years: could have met", "المدينة نفسها والسنوات نفسها: ربما التقيا"], open: ["Open this life", "افتح سيرته"], back: ["Back to the city", "العودة إلى المدينة"], sum: [(a, b) => `${a} recorded, ${b} could have met`, (a, b) => `${a} مسجَّل، و${b} ربما التقوا`],
    verH: ["A story changes as people pass it on", "يتغيّر الخبر كلما انتقل"], verT: ["We go back to the old books and show you each version, and the people who carried it. Here is one example. One man told a dream, and three books took it from the same student. Look at how the sentence ends.", "نرجع إلى الكتب القديمة ونعرض كل رواية ومن نقلها. وهذا مثال واحد: حكى رجل منامًا، ونقلته ثلاثة كتب من طريق تلميذ واحد. انظر كيف تنتهي الجملة."], verA: ["See how all six versions travelled", "انظر كيف انتقلت الروايات الست"],
    cH: ["Follow a city", "تتبّع مدينة"], cT: ["The height of each line shows how many of these people lived there in each year, from 780 to 870.", "ارتفاع كل خط يبيّن كم من هؤلاء كان في المدينة كل سنة، من ٧٨٠ إلى ٨٧٠."],
    haveH: ["What we have today", "ما لدينا اليوم"], srcN: [(a, b) => `Our list has ${a} books. We have used ${b} of them so far, for one biography.`, (a, b) => `في قائمتنا ${a} كتابًا. أخذنا من ${b} منها حتى الآن، لسيرة واحدة.`], srcA: ["See the books", "انظر الكتب"], l1: ["Named", "معروف الاسم"], l1t: ["We have the name and the field.", "لدينا الاسم والمجال."], l2: ["Placed", "معروف المكان"], l2t: ["We also know the cities and the years. Many years are estimates.", "ونعرف أيضًا المدن والسنوات، وكثير منها تقديري."], l3: ["Narrated", "مروي بالأسانيد"], l3t: ["We also read the old books, report by report, with the chains.", "وقرأنا أيضًا الكتب القديمة خبرًا خبرًا بأسانيدها."],
    note: ["We started with 32 people around Baghdad, 780–870, to test the idea. This is a draft. A shared city and shared years do not prove a meeting. Check the sources before you cite a year.", "بدأنا باثنين وثلاثين شخصًا حول بغداد، ٧٨٠–٨٧٠، لاختبار الفكرة. هذه مسودّة. اشتراك المدينة والسنوات لا يثبت اللقاء. راجع المصادر قبل الاستشهاد بأي سنة."],
  };
  let lang = "en", year = 820, city = "baghdad", me = null, era = 0; try { lang = localStorage.getItem("kw_lang") === "ar" ? "ar" : "en"; } catch (e) {}
  const L = () => (lang === "ar" ? 1 : 0), t = (k) => UI[k][L()], n = (v) => (L() ? String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(v));
  const el = (tag, cls, txt) => { const x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; };
  const calm = matchMedia("(prefers-reduced-motion:reduce)"), folk = Object.values(P).sort((a, b) => a.life[0] - b.life[0]);
  const here = (p, c, y) => p.stays.some((s) => s[0] === c && s[1] <= y && y <= s[2]), count = (c, y) => folk.filter((p) => here(p, c, y)).length;
  const meets = (a, b) => a.stays.some((x) => b.stays.some((y) => { if (x[0] !== y[0]) return false; const lo = Math.max(x[1], y[1]), hi = Math.min(x[2], y[2]); return hi > lo || (hi === lo && (x[2] - x[1] <= 1 || y[2] - y[1] <= 1)); }));
  const knew = (a, b) => TIES.some((x) => x.includes(a) && x.includes(b));
  const span = (p) => (/a/.test(p.life[2]) ? (L() ? "نحو " : "c. ") : "") + n(p.life[0]) + "–" + (/b/.test(p.life[2]) ? (L() ? "نحو " : "c. ") : "") + n(p.life[1]);
  const ce = (ah) => Math.floor(ah * 0.970224 + 621.5774), seen = (p, a, b) => p.stays.some((s) => s[2] >= Math.max(a, MIN) && s[1] <= Math.min(b, MAX));
  const century = (k) => [Math.max(MIN, ce((k - 1) * 100 + 1)), Math.min(MAX, ce(k * 100))], inEra = (p) => !era || seen(p, ...century(era));
  let YEARS = Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i); const ALL = YEARS, tot = {}; Object.keys(CITIES).forEach((c) => (tot[c] = folk.filter((p) => p.stays.some((s) => s[0] === c && s[2] >= MIN && s[1] <= MAX)).length));
  const order = Object.keys(CITIES).filter((c) => tot[c]).sort((a, b) => tot[b] - tot[a]);

  /* ---- the centuries: the map of the whole project, filled or not ---- */
  function drawCent() { const o = $("cent"); o.textContent = ""; for (let k = 1; k <= 15; k++) { const [a, b] = century(k), c = b >= a ? folk.filter((p) => seen(p, a, b)).length : 0, li = el("li"), x = el(c ? "button" : "span"); if (c) { x.type = "button"; x.setAttribute("aria-pressed", era === k); x.onclick = () => { stop(); setEra(era === k ? 0 : k); $("cent").children[k - 1].firstChild.focus({ preventScroll: true }); }; } x.append(el("small", "", n(k)), el("b", "", c ? n(c) : ""), el("span", "vh", t("cName")(k) + (c ? "" : ": " + t("soon")))); li.append(x); o.append(li); } }
  function setEra(k) { era = k; const [a, b] = k ? century(k) : [MIN, MAX]; YEARS = Array.from({ length: b - a + 1 }, (_, i) => a + i); year = Math.min(b, Math.max(a, year)); me = null; yr.min = a; yr.max = b; $("y0").textContent = n(a); $("y1").textContent = n(b); drawCent(); drawNames(); drawBars(); light(); }

  /* ---- the wall of names ---- */
  function drawNames() { const w = $("names"); w.textContent = ""; folk.filter(inEra).forEach((p) => { const b = el("button", "", p.name[lang]); b.type = "button"; b.dataset.id = p.id; b.onclick = () => { stop(); me = me === p.id ? null : p.id; light(); }; w.append(b, document.createTextNode(" ")); }); }
  function drawBars() { const b = $("bars"), m = Math.max(...YEARS.map((y) => count(city, y))), top = Math.max(m, 4); b.textContent = ""; YEARS.forEach((y) => { const i = el("i"); i.dataset.y = y; i.style.height = (count(city, y) / top) * 100 + "%"; b.append(i); }); }
  let shape = "";
  function light() {
    const say = $("say"), key = me ? "p" + me : "c", f = $("names"); f.classList.toggle("sel", !!me); let rec = 0, pos = 0;
    f.querySelectorAll("button").forEach((b) => { const id = b.dataset.id; let c = ""; if (me) { if (id === me) c = "me"; else if (knew(id, me)) { c = "n-rec"; rec++; } else if (meets(P[id], P[me])) { c = "n-pos"; pos++; } } else if (here(P[id], city, year)) c = "n-in"; b.className = c; b.setAttribute("aria-pressed", id === me); });
    $("bars").querySelectorAll("i").forEach((i) => (i.className = !me && +i.dataset.y === year ? "on" : "")); $("yr").value = year; $("yr").setAttribute("aria-valuetext", n(year));
    if (me) {
      const p = P[me]; say.textContent = ""; const h = el("p", "big"), a = el("a", "", p.name[lang]); a.href = "/crossings#" + me; h.append(a, " ", el("small", "", FIELDS[p.field][lang] + (L() ? "، " : ", ") + span(p))); const k = el("ul", "k2"); [["n-rec", rec, "rec"], ["n-pos", pos, "pos"]].forEach(([c, v, s]) => { const li = el("li"); li.append(el("b", c, n(v)), document.createTextNode(t(s))); k.append(li); });
      const g = el("p", "acts"), o = el("a", "go", t("open")), r = el("button", "", t("back")); o.href = "/crossings#" + me; r.type = "button"; r.onclick = () => { me = null; light(); }; g.append(o, r); say.append(h, k, g); $("live").textContent = p.name[lang] + ": " + t("sum")(n(rec), n(pos));
    } else {
      if (shape !== "c" + lang) { say.textContent = ""; const h = el("p", "big line"), y = el("b", "yy"), k = el("b", "kk"), s = el("button"); y.id = "s-y"; k.id = "s-k"; s.id = "s-c"; s.type = "button"; s.setAttribute("aria-haspopup", "listbox"); s.setAttribute("aria-expanded", "false"); s.onclick = () => openCities($("s-l").hidden); s.onkeydown = (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openCities(true); } };
        const ls = el("ul", "h-cities"); ls.id = "s-l"; ls.hidden = true; ls.tabIndex = -1; ls.setAttribute("role", "listbox"); ls.setAttribute("aria-label", t("pick")); ls.onkeydown = cityKeys; const wrap = el("span", "pick"); wrap.append(s, ls); t("say")(y, wrap, k).forEach((x) => h.append(x)); say.append(h, el("p", "hint", t("choose"))); }
      $("s-y").textContent = n(year); $("s-k").textContent = n(count(city, year)); const s = $("s-c"); s.textContent = CITIES[city][lang]; s.setAttribute("aria-label", t("pick") + ": " + CITIES[city][lang]);
    }
    shape = me ? key : "c" + lang;
  }
  /* the list of cities, with the number of people in the chosen year */
  let on = 0;
  function openCities(v) {
    const l = $("s-l"), b = $("s-c"); if (!l) return; l.hidden = !v; b.setAttribute("aria-expanded", v); if (!v) return; stop(); l.textContent = "";
    order.forEach((c, i) => { const k = count(c, year), li = el("li", k ? "" : "zero"); li.id = "ct" + i; li.setAttribute("role", "option"); li.setAttribute("aria-selected", c === city); li.append(el("span", "", CITIES[c][lang]), el("small", "", n(k))); li.onclick = () => pickCity(i); li.onpointermove = () => i !== on && mark(i); l.append(li); });
    mark(order.indexOf(city)); l.focus({ preventScroll: true }); const r = l.getBoundingClientRect(); l.style.maxHeight = Math.max(220, Math.min(430, innerHeight - r.top - 16)) + "px"; l.children[on].scrollIntoView({ block: "nearest" });
  }
  function mark(i) { const l = $("s-l"); on = i; [...l.children].forEach((x, j) => x.classList.toggle("at", j === i)); l.setAttribute("aria-activedescendant", "ct" + i); }
  function pickCity(i) { city = order[i]; openCities(false); drawBars(); light(); tell(); $("s-c").focus({ preventScroll: true }); }
  function cityKeys(e) { const m = order.length, go = { ArrowDown: Math.min(on + 1, m - 1), ArrowUp: Math.max(on - 1, 0), Home: 0, End: m - 1 }[e.key]; if (go !== undefined) { e.preventDefault(); mark(go); $("s-l").children[go].scrollIntoView({ block: "nearest" }); } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickCity(on); } else if (e.key === "Escape") { openCities(false); $("s-c").focus({ preventScroll: true }); } else if (e.key === "Tab") openCities(false); else if (e.key.length === 1) { const f = order.findIndex((c, j) => j !== on && plain(CITIES[c][lang]).startsWith(plain(e.key)) && j > on), g = f >= 0 ? f : order.findIndex((c) => plain(CITIES[c][lang]).startsWith(plain(e.key))); if (g >= 0) { mark(g); $("s-l").children[g].scrollIntoView({ block: "nearest" }); } } }
  document.addEventListener("pointerdown", (e) => { const l = $("s-l"); if (l && !l.hidden && !e.target.closest(".pick")) openCities(false); });
  const tell = () => ($("live").textContent = t("say")(n(year), CITIES[city][lang], n(count(city, year))).join(""));
  const yr = $("yr"); let raf = 0; function stop() { cancelAnimationFrame(raf); raf = 0; }
  function intro() { if (calm.matches || document.hidden) return; const a = performance.now(), D = 2600, to = 820; year = MIN; light(); const f = (now) => { const k = Math.min(1, (now - a) / D), y = Math.round(MIN + (to - MIN) * (1 - Math.pow(1 - k, 2))); if (y !== year) { year = y; light(); } raf = k < 1 ? requestAnimationFrame(f) : 0; }; raf = requestAnimationFrame(f); }
  yr.min = MIN; yr.max = MAX; yr.oninput = () => { stop(); year = +yr.value; me = null; light(); }; yr.onchange = tell;

  /* ---- search: marks, hamza, and al- do not matter ---- */
  const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640'’ʿʾ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/(^|\s)(al-|ال)/g, "$1").replace(/\bibn\b|\bbin\b|(^|\s)ابن(?=\s)|(^|\s)بن(?=\s)/g, " ").replace(/\s+/g, " ").trim();
  const ALSO = { physician: ["doctor", "medicine", "طب", "حكيم"], scientist: ["mathematician", "astronomer", "رياضيات", "فلك"], ruler: ["ruler", "king", "حاكم"], musician: ["singer", "مغنّ", "غناء"], jurist: ["law", "fiqh", "فقه"], hadith: ["narrator", "حديث"], grammarian: ["grammar", "نحو", "لغة"] };
  const index = folk.map((p) => ({ href: "/crossings#" + p.id, name: (l) => p.name[l], sub: () => FIELDS[p.field][lang] + (L() ? "، " : ", ") + span(p), k: [p.name.en, p.name.ar].map(plain), f: [FIELDS[p.field].en, FIELDS[p.field].ar, ...(ALSO[p.field] || [])].map(plain) })).concat(order.map((c) => ({ href: "/crossings#city/" + c, name: (l) => CITIES[c][l], sub: () => t("city"), k: [CITIES[c].en, CITIES[c].ar].map(plain), f: [] })));
  let hits = [], cur = -1; const q = $("hq"), list = $("hits");
  function find() { const s = plain(q.value); hits = !s ? [] : index.map((x) => ({ x, r: x.k.some((k) => k.startsWith(s)) ? 0 : x.k.some((k) => (" " + k).includes(" " + s)) ? 1 : x.k.some((k) => k.includes(s)) ? 2 : x.f.some((k) => k.includes(s)) ? 3 : 9 })).filter((h) => h.r < 9).sort((a, b) => a.r - b.r).slice(0, 7).map((h) => h.x); cur = -1; list.textContent = "";
    hits.forEach((x, i) => { const li = el("li"), a = el("a"); li.id = "hit" + i; li.setAttribute("role", "option"); li.setAttribute("aria-selected", "false"); a.href = x.href; a.tabIndex = -1; a.append(el("b", "", x.name(lang)), el("small", "", x.sub())); li.append(a); list.append(li); }); if (s && !hits.length) { const li = el("li", "no", t("none")); li.setAttribute("role", "option"); li.setAttribute("aria-disabled", "true"); list.append(li); } show(!!s); }
  const show = (v) => { list.hidden = !v; q.setAttribute("aria-expanded", v); if (!v) q.removeAttribute("aria-activedescendant"); };
  q.oninput = find; q.onfocus = () => q.value && find(); document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".q")) show(false); }); document.querySelector(".q").addEventListener("focusout", (e) => { if (e.relatedTarget && !e.relatedTarget.closest(".q")) show(false); });
  q.onkeydown = (e) => { if (e.key === "Escape") { show(false); return; } if (e.key === "Enter") { const x = hits[Math.max(cur, 0)]; if (x) { e.preventDefault(); location.href = x.href; } return; } if (!/^Arrow(Up|Down)$/.test(e.key) || !hits.length) return; e.preventDefault(); cur = (cur + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length; [...list.children].forEach((li, i) => li.setAttribute("aria-selected", i === cur)); q.setAttribute("aria-activedescendant", "hit" + cur); };

  /* ---- examples taken from the data ---- */
  const marked = (e, s) => { s.split(/[{}]/).forEach((x, i) => x && e.append(i % 2 ? el("mark", "", x) : x)); return e; };
  function examples() {
    const v = N.vers.find((x) => x.id === "dream"), o = $("ends3"); o.textContent = "";
    v.vs.slice(0, 3).forEach((x) => { const li = el("li"), a = el("p", "ar"), i = x.ar.indexOf("ومهد"), b = N.books[x.b[0][0]]; a.lang = "ar"; a.dir = "rtl"; marked(a, "…" + x.ar.slice(i)); li.append(a); if (!L()) li.append(marked(el("p", "en"), "…" + x.en.slice(x.en.indexOf("He made")))); li.append(el("p", "bk", b.n[L()] + (L() ? "، " : ", ") + n(x.b[0][1]))); o.append(li); });
    const M = $("met"); M.textContent = ""; [["mutasim","masawayh"],["ziryab","ghazal"],["mutawakkil","fadl"],["asmai","jahiz"]].forEach(([a, b]) => { const x = TIES.find((z) => z.includes(a) && z.includes(b)); if (!x) return; const li = el("li"), h = el("h3"); [a, b].forEach((i, j) => { const l = el("a", "", P[i].name[lang]); l.href = "/crossings#" + i; const w = el("span"); w.append(l, el("small", "", FIELDS[P[i].field][lang])); if (j) h.append(el("i", "", t("with"))); h.append(w); }); li.append(h, el("p", "", x[3][lang])); M.append(li); });
    const pl = $("places"), top = Math.max(...ALL.map((y) => count("baghdad", y))); pl.textContent = ""; order.slice(0, 8).forEach((c) => { const li = el("li"), a = el("a"), W = ALL.length, pts = ALL.map((y, i) => `${i},${20 - (count(c, y) / top) * 19} ${i + 1},${20 - (count(c, y) / top) * 19}`).join(" "); a.href = "/crossings#city/" + c; a.append(el("b", "", CITIES[c][lang])); const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", `0 0 ${W} 20`); s.setAttribute("preserveAspectRatio", "none"); s.setAttribute("aria-hidden", "true"); const g = document.createElementNS(s.namespaceURI, "polygon"); g.setAttribute("points", `0,20 ${pts} ${W},20`); s.append(g); a.append(s, el("small", "", L() ? n(tot[c]) + (tot[c] > 10 ? " شخصًا" : " أشخاص") : tot[c] + " people")); li.append(a); pl.append(li); });
    $("src-n").textContent = t("srcN")(n(window.BOOKS.length), n(window.BOOKS.filter((b) => b.read).length));
    const h = $("have"); h.textContent = ""; [["l1", folk.length], ["l2", folk.filter((p) => p.stays.length).length], ["l3", Object.keys(NARR).length]].forEach(([k, v]) => { const li = el("li"); li.append(el("b", "", n(v)), el("h3", "", t(k)), el("p", "", t(k + "t"))); h.append(li); });
  }
  function all() { const r = document.documentElement; r.lang = lang; r.dir = L() ? "rtl" : "ltr"; document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t))); document.title = t("brand"); $("lang").textContent = L() ? "English" : "العربية"; $("lang").lang = L() ? "en" : "ar"; q.placeholder = t("ph"); $("yr").setAttribute("aria-label", t("year")); shape = ""; setEra(era); examples(); if (q.value) find(); show(false); }
  $("lang").onclick = () => { stop(); lang = L() ? "en" : "ar"; try { localStorage.setItem("kw_lang", lang); } catch (e) {} all(); };
  all(); intro();
})();
