/* Crossings: person first, cities as lanes, time across. */
(function () {
  const { P, CITIES, FIELDS, TIES, SRC, MIN, MAX, cityOrder } = window.CX;
  const $ = (id) => document.getElementById(id);
  const UI = {
    brand: ["Alalaam", "الأعلام"], brandSub: ["Who lived beside whom", "من عاصر من"], about: ["About", "عن الموقع"], plan: ["The plan", "الخطة"], find: ["Choose a person", "اختر شخصية"], findH: ["Choose a person", "اختر شخصية"], findP: ["Search by name, field or city", "ابحث بالاسم أو المجال أو المدينة"],
    noRes: ["No person matches. Try a city or a field.", "لا نتيجة. جرّب مدينة أو مجالًا."], close: ["Close", "إغلاق"],
    mapH: ["Who was where, and when", "من كان أين، ومتى"], segL: ["Which people to show", "من يظهر في الرسم"],
    all: ["All fields", "كل المجالات"], other: ["Other fields only", "مجالات أخرى فقط"], same: ["Same field only", "المجال نفسه فقط"],
    rec: ["Recorded: they knew each other", "مسجَّل: عرف أحدهما الآخر"], pos: ["Same city, same years: could have met", "المدينة نفسها والسنوات نفسها: ربما التقيا"], els: ["Lived then, in another city or years", "عاش في الزمن نفسه في مكان آخر"], fade: ["Faded end: the year is an estimate", "طرف باهت: السنة تقديرية"],
    teachers: ["Teachers", "الشيوخ"], students: ["Students", "التلاميذ"], peers: ["Peers, patrons, family", "الأقران والرعاة والأهل"], noneRec: ["None recorded here", "لا أحد مسجَّل هنا"],
    teacher: ["Teacher", "شيخ"], student: ["Student", "تلميذ"], patron: ["Patron", "راعٍ"], client: ["Under patronage", "في رعايته"], peer: ["Colleague", "زميل"], rival: ["In dispute", "بينهما خلاف"], family: ["Family", "قرابة"], k_family: ["Family", "قرابة"],
    year: ["Year", "السنة"], unknown: ["Place not certain", "المكان غير مؤكّد"], here: ["In the same city", "في المدينة نفسها"], meanwhile: ["Elsewhere in this year", "في أماكن أخرى هذه السنة"], nobody: ["Nobody else in this collection", "لا أحد آخر في هذه المجموعة"],
    others: ["Other places", "أماكن أخرى"], lifeH: ["Every stay, and who was there", "كل إقامة، ومن كان هناك"],
    recH: ["Recorded meetings and ties", "لقاءات وصلات مسجَّلة"], posH: ["Could have met", "ربما التقوا"], est: ["Both years are estimates.", "السنتان تقديريتان."], estA: ["The first year is an estimate.", "السنة الأولى تقديرية."], estB: ["The last year is an estimate.", "السنة الأخيرة تقديرية."], firm: ["Both years come from a source.", "السنتان من مصدر."],
    alone: ["Nobody else in this collection was there in these years.", "لم يكن هناك أحد آخر من هذه المجموعة في هذه السنوات."],
    mean: ["At the same time:", "وفي الوقت نفسه:"], alsoH: ["Also there, and known from another record", "كان هناك أيضًا، ومعروف من خبر آخر"], inC: [" in ", " في "], noPlace: ["Recorded, but not in a shared stay", "مسجَّل، لكن بلا إقامة مشتركة"], source: ["Source: ", "المصدر: "],
    srcH: ["Sources for these stays", "مصادر هذه الإقامات"], srcH2: ["Sources", "المصادر"], readH: ["How to read this", "كيف تقرأ هذا"],
    readT: ["A shared city and shared years do not prove a meeting. A meeting is marked as recorded only when a source describes it. Many years are estimates from reigns and from the order of events, so check them before you cite them.", "اشتراك المدينة والسنوات لا يثبت اللقاء. لا نعدّ اللقاء مسجَّلًا إلا إذا وصفه مصدر. كثير من السنوات تقدير مبني على عهود الخلفاء وترتيب الأحداث، فراجعها قبل الاستشهاد بها."],
    c: ["c. ", "نحو "], showAll: ["Show all", "عرض الكل"], chartL: ["Chart of cities and years. The same facts are in the list below.", "رسم المدن والسنوات. المعلومات نفسها في القائمة أدناه."],
  };
  Object.assign(UI, {
    people: ["People", "الأشخاص"], cities: ["Cities", "المدن"], told: ["Narrations", "الروايات"], findC: ["Choose a city", "اختر مدينة"], findCP: ["Search by city", "ابحث باسم المدينة"], noCity: ["No city matches.", "لا توجد مدينة بهذا الاسم."],
    mapC: ["Who was in %, and when", "من كان في %، ومتى"], howMany: ["How many", "العدد"], born: ["b. ", "و "], died: ["d. ", "ت "], inColl: [" in this collection, 780–870", " في هذه المجموعة، ٧٨٠–٨٧٠"],
    came: ["Came from", "قدموا من"], left: ["Left for", "رحلوا إلى"], longest: ["Longest stays", "أطول الإقامات"], yrs: [(k) => (k === 1 ? "1 year" : k + " years"), (k) => (k === 1 ? "سنة" : k === 2 ? "سنتان" : k <= 10 ? n(k) + " سنوات" : n(k) + " سنة")],
    kIn: ["In the city in the chosen year", "في المدينة في السنة المختارة"], kOut: ["There in other years", "فيها في سنوات أخرى"], kPick: ["Select a line to see who that person could have met here", "اختر خطًّا لترى من ربما التقى به صاحبه هنا"],
    hereNow: ["Here in this year", "هنا في هذه السنة"], otherC: ["Other cities in this year", "مدن أخرى في هذه السنة"], openLife: ["Open this life", "افتح سيرته"], showAllP: ["Show everyone", "أظهر الجميع"], recShort: ["Recorded: knew each other", "مسجَّل: عرف أحدهما الآخر"],
    decH: ["%, decade by decade", "%، عقدًا بعد عقد"], arr: ["Arrived", "قدم"], dep: ["Left", "رحل"], endH: ["Deaths", "وفيات"], fromC: [" from ", " من "], toC: [" to ", " إلى "], and: [" and ", " و"], still: ["No arrivals or departures. Here in these years: ", "لا قدوم ولا رحيل. كان هنا في هذه السنوات: "],
    k_teacher: ["Teacher and student", "شيخ وتلميذ"], k_patron: ["Patronage", "رعاية"], k_peer: ["Colleagues", "زمالة"], k_rival: ["Dispute", "خلاف"],
    collH: ["What this city view counts", "ما الذي يعدّه هذا العرض"], collT: ["It counts only the people in this collection, not everyone who lived in the city. A low line means that we have few people there. It does not mean that the city was quiet. Open a person to see the sources for the years.", "يعدّ أشخاص هذه المجموعة فقط، لا كل من سكن المدينة. العدد القليل يعني أن لدينا فيها أشخاصًا قليلين، ولا يعني أن المدينة كانت خاملة. افتح سيرة الشخص لترى مصادر السنوات."],
  });
  Object.assign(UI, {
    mTold: ["Narrations", "الروايات"], tHead: ["%b books, %n first narrators, one life", "%b كتب، %n من الرواة الأوائل، حياة واحدة"], tLead: ["Each book passes on older reports. Choose a question. Then see who said what, and who passed it on.", "ينقل كل كتاب أخبارًا أقدم منه. اختر سؤالًا، ثم انظر من قال ماذا، ومن نقله عنه."],
    tByQ: ["By question", "بحسب السؤال"], tByN: ["By narrator", "بحسب الراوي"], tCap: ["Questions about this life, and the answers that each book gives", "أسئلة عن هذه الحياة والأجوبة التي في كل كتاب"], tQ: ["Question", "السؤال"], tJudged: ["Who judged it", "من حكم فيه"], tAgree: ["The reports agree", "الأخبار متّفقة"], tOpen: ["Left open in these books", "لم تحكم فيه هذه الكتب"],
    tFirsts: [(k) => (k === 1 ? "1 first narrator" : k + " first narrators"), (k) => (k === 1 ? "راوٍ أول واحد" : k === 2 ? "راويان أوّلان" : n(k) + " رواة أوائل")], tChains: ["How it reached the books (isnad)", "كيف وصل إلى الكتب (الإسناد)"], tChainsL: ["Picture of the chains. The same chains are in the reports below.", "رسم الأسانيد. والأسانيد نفسها مع الأخبار أدناه."],
    tKs: ["The book gives the chain", "ذكر الكتاب السند"], tKo: ["The book names only the first narrator", "اقتصر الكتاب على الراوي الأول"], tKx: ["Not named, or unknown to a scholar", "غير مسمّى، أو لا يعرفه أحد العلماء"], tJ: ["%'s judgement", "حكم %"], tSeeH: ["What you can check yourself", "ما يمكنك التحقّق منه بنفسك"], tNoChain: ["No chain given", "بلا سند"],
    tPrev: ["Previous question", "السؤال السابق"], tNext: ["Next question", "السؤال التالي"], tPickN: ["Read this life as one person told it. The number shows how many questions they answer.", "اقرأ هذه الحياة كما رواها شخص واحد. والرقم عدد الأسئلة التي يجيب عنها."], tAs: ["As told by %", "برواية %"], tOthers: ["Others say:", "وقال غيره:"], tAllSame: ["The other narrators say the same.", "ووافقه بقية الرواة."], tAlone: ["Nobody else tells this.", "لم يروه غيره."], tCompare: ["Compare the reports", "قارن الأخبار"],
    tH1: ["First narrator", "الراوي الأول"], tH2: ["Passed on by", "نقله عنه"], tH3: ["Book", "الكتاب"], tRuleH: ["What this page does not do", "ما لا تفعله هذه الصفحة"], tRule: ["It does not grade the reports. It quotes a judgement only when a scholar in these books gives one. The Arabic is quoted from the three books, sometimes shortened with dots. The English is a new translation.", "لا تحكم الصفحة على الأخبار، ولا تنقل حكمًا إلا إذا قاله عالم في هذه الكتب. والنصوص منقولة من الكتب الثلاثة، وقد تُختصر بنقاط."], tBooks: ["The books", "الكتب"],
    tByS: ["What people said", "ماذا قيل عنه"], tByV: ["One report, many versions", "خبر واحد وروايات"],
    sHead: ["% scholars speak about him", "ماذا قال فيه % عالمًا"], vHead: ["%r reports in %v versions", "%r أخبار في %v رواية"], sJump: ["Go to", "انتقل إلى"],
    sLead: ["What other scholars said about him, for and against. Under each saying you see the people who carried it, from the speaker to the book.", "ما قاله العلماء فيه مدحًا ونقدًا. وتحت كل قول ترى من نقله، من القائل إلى الكتاب."], sPick: ["Choose a speaker, or read them all.", "اختر قائلًا، أو اقرأ الجميع."], sAll: ["Everyone", "الجميع"], sChain: ["How the words reached the book", "كيف وصل القول إلى الكتاب"], sAlso: ["Also in", "وهو أيضًا في"], sAns: ["% answers", "جواب %"], sVer: [(k) => `See the ${k} versions of this`, (k) => (k === 2 ? "انظر الروايتين" : "انظر الروايات الـ" + n(k))],
    vLead: ["Someone said a thing once. Many people passed it on, and the words sometimes changed. Choose a report, then follow each route from the first speaker to the words that we read today.", "قال أحدهم قولًا، فنقله كثيرون، وتغيّرت ألفاظه أحيانًا. اختر خبرًا، ثم تتبّع كل طريق من قائله الأول إلى اللفظ الذي نقرؤه اليوم."], vN: [(k) => k + " versions", (k) => (k === 2 ? "روايتان" : n(k) + " روايات")],
    vSame: ["What every version shares", "ما تتّفق عليه الروايات"], vTree: ["One root, different routes", "أصل واحد وطرق مختلفة"], vTreeT: ["The first speaker is at the start. The words that each route gives are at the end. Choose a version to follow its route.", "القائل الأول في البداية، وفي نهاية كل طريق اللفظ الذي وصلنا منه. اختر رواية لتتبّع طريقها."], vRoot: ["The root", "الأصل"], vWords: ["The words that arrived", "اللفظ الذي وصل"], vSplit: ["splits here", "يتفرّع هنا"], vKs: ["All names are given", "الأسماء كلها مذكورة"], vKo: ["Names are left out here", "أسماء غير مذكورة هنا"], vKm: ["Words that change", "ألفاظ تتغيّر"],
    vPart: ["Which version has which part?", "ماذا في كل رواية؟"], vPartC: ["Part of the report", "جزء من الخبر"], vYes: ["yes", "نعم"], vNo: ["no", "لا"], vAll: ["Read every version", "اقرأ كل الروايات"], vV: ["Version %", "الرواية %"], vFull: ["gives the full chain", "ذكر السند كاملًا"], vOnly: ["gives only: %", "اقتصر على: %"], vNoC: ["gives no chain", "بلا سند"], vPath: ["Follow this route", "تتبّع هذا الطريق"],
    tFrom: ["See who narrated what", "انظر من روى ماذا"], tNone: ["No reports collected yet", "لم تُجمع الأخبار بعد"], tNoneT: ["This view needs the original reports with their chains. So far we have them for one person.", "يحتاج هذا العرض إلى الأخبار الأصلية بأسانيدها. وهي لدينا الآن لشخص واحد."], tSee: ["See %", "انظر %"],
    mTime: ["Timeline", "الخط الزمني"], mRead: ["Biography", "السيرة"], glance: ["At a glance", "لمحة"], livedIn: ["Lived in", "أقام في"], field: ["Field", "المجال"], lifeS: ["Life", "العمر"],
    onTime: ["See on the timeline", "على الخط الزمني"], worksH: ["Works", "الأعمال"], askH: ["What we do not know for certain", "ما لا نعرفه على وجه اليقين"], couldH: ["Who else was there", "من كان هناك أيضًا"],
    couldT: ["They could have met: same city, same years. No source in this collection records a meeting.", "ربما التقوا، فقد كانوا في المدينة نفسها في السنوات نفسها. ولا يذكر مصدر في هذه المجموعة لقاءً."], nextH: ["Read next", "اقرأ بعد ذلك"],
    draftH: ["About this text", "عن هذا النص"], draftT: ["This biography is a draft. It is a short retelling from the sources beside it and from general reference knowledge. Check it against the classical books before you cite it.", "هذه السيرة مسوّدة. وهي عرض موجز من المصادر المذكورة هنا ومن المعارف المرجعية العامة. راجعها على كتب التراجم قبل الاستشهاد بها."], here2: ["in this collection", "في هذه المجموعة"],
  });
  const BIOS = window.BIOS || {}; let read = false;
  const NOTES = {
    baghdad: ["The Abbasid capital, founded in 762. Most lives in this collection pass through it.", "عاصمة العباسيين، أُسّست سنة ٧٦٢. تمرّ بها أكثر السير في هذه المجموعة."],
    samarra: ["The new capital from 836. The court moved here, and many scholars and artists followed.", "العاصمة الجديدة منذ ٨٣٦. انتقل إليها البلاط، فتبعه علماء وفنانون كثيرون."],
    basra: ["The port city of grammar, theology and prose. Many started here and then left for Baghdad.", "مدينة الميناء والنحو والكلام والنثر. بدأ كثيرون هنا ثم رحلوا إلى بغداد."],
    cordoba: ["Capital of the Umayyads of al-Andalus, far to the west of the Abbasid court.", "عاصمة الأمويين في الأندلس، بعيدًا إلى الغرب من بلاط العباسيين."],
    raqqa: ["A city on the Euphrates. Harun al-Rashid moved his court here in 796.", "مدينة على الفرات. نقل هارون الرشيد بلاطه إليها سنة ٧٩٦."],
    kufa: ["Older than Baghdad, and the rival of Basra in grammar.", "أقدم من بغداد، ومنافسة البصرة في النحو."],
    medina: ["The city of Malik ibn Anas. Students of law and hadith came here from every region.", "مدينة مالك بن أنس. قصدها طلاب الفقه والحديث من كل ناحية."],
    mecca: ["Pilgrimage brought scholars together here for short stays.", "جمع الحجّ العلماء هنا في إقامات قصيرة."],
    fustat: ["The old capital of Egypt, now part of Cairo.", "عاصمة مصر القديمة، وهي اليوم جزء من القاهرة."],
  };
  let view = "person", city = "baghdad", pin = null;
  let lang = "en", me = "abutammam", year = 835, mode = "all", rtl = false;
  try { lang = localStorage.getItem("kw_lang") === "ar" ? "ar" : "en"; } catch (e) {}
  const t = (k) => UI[k][lang === "ar" ? 1 : 0];
  const n = (v) => (lang === "ar" ? String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(v));
  const span = (a, b, ap) => { ap = ap || ""; const c = t("c"); return a === b ? (ap ? c : "") + n(a) : (ap.includes("a") ? c : "") + n(a) + "–" + (ap.includes("b") ? c : "") + n(b); };
  const el = (tag, cls, txt) => { const x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; };
  const fieldOf = (p) => FIELDS[p.field][lang];

  const tieOf = (a, b) => TIES.filter((x) => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a));
  const role = (tie, focus) => { const first = tie[0] === focus; return tie[2] === "teacher" ? (first ? "student" : "teacher") : tie[2] === "patron" ? (first ? "client" : "patron") : tie[2]; };
  const meet = (x, y) => { if (x[0] !== y[0]) return null; const lo = Math.max(x[1], y[1]), hi = Math.min(x[2], y[2]);
    if (!(hi > lo || (hi === lo && (x[2] - x[1] <= 1 || y[2] - y[1] <= 1)))) return null;
    const s = x[1] >= y[1] ? x : y, e = x[2] <= y[2] ? x : y; return { lo, hi, ap: (s[3].includes("a") ? "a" : "") + (e[3].includes("b") ? "b" : "") }; };
  const at = (p, y) => p.stays.filter((s) => s[1] <= y && y <= s[2]).pop() || null;
  const allowed = (p) => p.id === me || mode === "all" || (mode === "same") === (p.field === P[me].field);
  const everyone = () => Object.values(P).filter(allowed);

  /* chart range: the life of the chosen person, inside the period of the collection */
  function range() {
    const s = P[me].stays; let a = Math.max(MIN, Math.min(s[0][1], (P[me].gaps[0] || [9999])[0]) - 1), b = Math.min(MAX, s[s.length - 1][2] + 1);
    if (b - a < 24) { b = Math.min(MAX, a + 24); a = Math.max(MIN, b - 24); }
    return [a, b];
  }
  const measure = document.createElement("canvas").getContext("2d");
  const wText = (s, w, px) => { measure.font = `${w} ${px}px Tajawal, sans-serif`; return measure.measureText(s).width; };
  let geo = null;

  function layout() {
    const [y0, y1] = range(), chart = $("chart"), lanePx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lane"));
    const W = Math.max(chart.clientWidth, 0) - lanePx, X = (y) => ((y - y0) / (y1 - y0)) * W;
    const mine = P[me].stays, life = [Math.max(P[me].life[0], y0), Math.min(P[me].life[1], y1)];
    const items = [];
    everyone().forEach((p) => p.stays.forEach((s, i) => {
      const a = Math.max(s[1], y0), b = Math.min(s[2], y1);
      if (b < y0 || a > y1 || b < a) return;
      if (p.id !== me && (s[1] > life[1] || s[2] < life[0])) return;
      const isMe = p.id === me, cr = isMe ? [] : mine.map((m) => meet(m, s)).filter((c) => c && c.hi >= y0 && c.lo <= y1);
      const known = !isMe && tieOf(me, p.id).length > 0, cls = isMe ? "me" : cr.length ? (known ? "rec" : "pos") : "els";
      items.push({ key: p.id + i, p, s, a, b, cr, cls });
    }));
    const count = {}; items.forEach((i) => (count[i.s[0]] = count[i.s[0]] || new Set()).add(i.p.id));
    const own = new Set(items.filter((i) => i.cls === "me").map((i) => i.s[0]));
    const lanes = cityOrder.filter((c) => own.has(c) || (count[c] && count[c].size > 1)).map((c) => ({ id: c, mine: own.has(c), items: [] }));
    const rest = { id: "_", mine: false, items: [] }, by = Object.fromEntries(lanes.map((l) => [l.id, l]));
    items.forEach((i) => (by[i.s[0]] || rest).items.push(i)); if (rest.items.length) lanes.push(rest);
    const rank = { me: 0, rec: 1, pos: 2, els: 3 }; let top = 0;
    lanes.forEach((l) => {
      l.items.sort((a, b) => rank[a.cls] - rank[b.cls] || a.a - b.a);
      const rows = [];
      l.items.forEach((i) => {
        i.label = i.p.name[lang]; i.sub = l.id === "_" ? CITIES[i.s[0]][lang] : i.cls === "els" || i.cls === "me" ? "" : fieldOf(i.p);
        const w = wText(i.label, i.cls === "me" || i.cls === "rec" ? 800 : 500, i.cls === "me" ? 17 : 15) + (i.sub ? wText(i.sub, 400, 14) + 7 : 0);
        i.x = X(i.a); i.w = Math.max(X(i.b) - i.x, 6);
        i.lx = Math.min(i.cr.length ? X(Math.max(i.cr[0].lo, y0)) : i.x, W - w - 2); // names line up where the shared years begin, inside the plot
        const from = Math.min(i.x, i.lx), to = Math.max(i.x + i.w, i.lx + w) + 12;
        let r = 0; while ((rows[r] || []).some(([f, e]) => f < to && from < e)) r++;
        (rows[r] = rows[r] || []).push([from, to]); i.r = r;
      });
      const first = l.mine ? 36 : 30; l.top = top; l.h = 8 + first + Math.max(0, rows.length - 1) * 29 + 6;
      l.items.forEach((i) => (i.y = top + 6 + (i.r ? first + (i.r - 1) * 29 : 0))); top += l.h;
    });
    return { y0, y1, W, X, lanes, items, H: top };
  }

  function drawChart() {
    const chart = $("chart"), old = {}; chart.querySelectorAll(".st").forEach((e) => (old[e.dataset.k] = e));
    let axis = chart.querySelector(".axis"), body = chart.querySelector(".body");
    if (!axis) {
      axis = el("div", "axis"); body = el("div", "body"); body.append(el("div", "lanes"), el("div", "plot"));
      const inp = el("input"); inp.type = "range"; inp.step = 1; inp.id = "yr"; axis.append(inp, el("div", "knob"), el("div", "ticks")); chart.append(axis, body);
      inp.addEventListener("input", () => setYear(+inp.value));
      const plot = body.querySelector(".plot"); let drag = false;
      const pick = (e) => { const r = plot.getBoundingClientRect(), x = rtl ? r.right - e.clientX : e.clientX - r.left; setYear(Math.round(geo.y0 + (x / r.width) * (geo.y1 - geo.y0))); };
      plot.addEventListener("pointerdown", (e) => { if (e.target.closest(".st") || e.pointerType === "touch") return; drag = true; plot.setPointerCapture(e.pointerId); pick(e); });
      plot.addEventListener("pointermove", (e) => drag && pick(e)); plot.addEventListener("pointerup", () => (drag = false));
      plot.addEventListener("click", (e) => { if (!e.target.closest(".st")) pick(e); });
    }
    geo = view === "city" ? cityLayout() : layout(); const g = geo, isCity = view === "city"; chart.classList.toggle("cv", isCity); const fx = (x, w) => (rtl ? g.W - x - (w || 0) : x), side = rtl ? "right" : "left";
    year = Math.max(g.y0, Math.min(g.y1, year));
    const inp = $("yr"); inp.min = g.y0; inp.max = g.y1; inp.value = year; inp.setAttribute("aria-label", t("year"));
    const step = g.y1 - g.y0 > 55 ? 10 : 5, ticks = axis.querySelector(".ticks"); ticks.textContent = "";
    const plot = body.querySelector(".plot"), lanesEl = body.querySelector(".lanes"); lanesEl.textContent = ""; body.style.height = g.H + "px";
    plot.querySelectorAll(".vline,.room,svg,.needle").forEach((e) => e.remove());
    const back = document.createDocumentFragment();
    for (let y = Math.ceil(g.y0 / step) * step; y <= g.y1; y += step) { const k = el("span", "tick", n(y)); k.style.left = fx(g.X(y)) + "px"; ticks.append(k); const v = el("i", "vline"); v.style.left = fx(g.X(y)) + "px"; back.append(v); }
    g.lanes.forEach((l) => {
      const d = el("div", "lane" + (l.mine ? " mine" : "")); d.style.top = l.top + "px"; d.style.height = l.h + "px"; const lb = el("b"); if (isCity) { d.classList.add("fld"); lb.textContent = l.label; } else if (l.id === "_") lb.textContent = t("others"); else { const cb = el("button", "", CITIES[l.id][lang]); cb.type = "button"; cb.onclick = () => goCity(l.id); lb.append(cb); } d.append(lb); lanesEl.append(d);
      if (!isCity) l.items.filter((i) => i.cls === "me").forEach((i) => { const r = el("i", "room"); r.style.cssText = `left:${fx(i.x, i.w)}px;width:${i.w}px;top:${l.top + 1}px;height:${l.h - 1}px`; back.append(r); });
    });
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"); svg.setAttribute("aria-hidden", "true"); back.append(svg);
    plot.prepend(back);
    const link = (pid, cls) => { const its = g.items.filter((i) => i.p.id === pid).sort((a, b) => a.s[1] - b.s[1]);
      its.slice(1).forEach((b, k) => { const a = its[k], x1 = fx(a.x + a.w), x2 = fx(b.x), dy = pid === me ? 26 : 22, ya = a.y + dy, yb = b.y + dy, m = Math.max(10, Math.abs(x2 - x1) * 0.5) * (rtl ? -1 : 1);
        const p = document.createElementNS(NS, "path"); p.setAttribute("d", `M${x1},${ya} C${x1 + m},${ya} ${x2 - m},${yb} ${x2},${yb}`); p.setAttribute("class", cls + (b.s[1] - a.s[2] > 1 ? " gap" : "")); svg.append(p); }); };
    if (isCity) { const sp = stripPath(g, city, 62, (y) => fx(g.X(y)), g.W), p = document.createElementNS(NS, "path"); p.setAttribute("class", "area"); p.setAttribute("d", `M${fx(0)},62L${sp.d.slice(1)}L${fx(g.W)},62Z`); p.setAttribute("transform", "translate(0,8)"); svg.append(p); }
    else link(me, "");
    g.items.forEach((i) => {
      let b = old[i.key]; const fresh = !b; if (fresh) { b = el("button"); b.type = "button"; b.dataset.k = i.key; } delete old[i.key]; b.textContent = "";
      const early = i.s[1] < g.y0, late = i.s[2] > g.y1;
      b.className = "st " + i.cls + (i.s[3].includes("a") && !early ? " fa" : "") + (i.s[3].includes("b") && !late ? " fb" : "");
      b.style.width = i.w + "px"; b.style.transform = `translate(${fx(i.x, i.w)}px,${i.y}px)`;
      const ln = el("span", "ln"); b.append(ln);
      i.cr.forEach((c) => { const lo = Math.max(c.lo, g.y0), hi = Math.min(c.hi, g.y1), x = g.X(lo) - i.x, w = Math.max(g.X(hi) - g.X(lo), 7), s = el("span", "cr" + (c.lo === i.s[1] ? " s" : "") + (c.hi === i.s[2] ? " e" : "")); s.style[side] = x + "px"; s.style.width = w + "px"; b.append(s); });
      const nm = el("span", "nm", i.label); if (i.sub) { nm.append(" "); nm.append(el("em", "", i.sub)); } nm.style.insetInlineStart = i.lx - i.x + "px"; if (i.label) b.append(nm);
      if (i.from) { const f = el("span", "fr" + (i.fromCity ? " go" : ""), i.from); b.append(f); } if (i.to) { const f = el("span", "to" + (i.toCity ? " go" : ""), i.to); b.append(f); } i.el = b;
      b.title = b.ariaLabel = `${i.p.name[lang]}, ${fieldOf(i.p)}. ${CITIES[i.s[0]][lang]}, ${span(i.s[1], i.s[2], i.s[3])}`;
      b.setAttribute("aria-pressed", isCity && pin === i.p.id); if (!isCity) b.removeAttribute("aria-pressed");
      b.onclick = () => (isCity ? setPin(pin === i.p.id ? null : i.p.id) : i.p.id === me ? setYear(Math.round((i.a + i.b) / 2)) : go(i.p.id, i));
      const hot = (on) => { if (isCity) { b.classList.toggle("hot", on); return; } chart.classList.toggle("hv", on && i.p.id !== me); chart.querySelectorAll(".st.hot").forEach((x) => x.classList.remove("hot")); svg.querySelectorAll(".hv").forEach((x) => x.remove()); if (on && i.p.id !== me) { g.items.filter((q) => q.p.id === i.p.id).forEach((q) => plot.querySelector(`[data-k="${q.key}"]`).classList.add("hot")); link(i.p.id, "hv"); } };
      b.onmouseenter = b.onfocus = () => hot(true); b.onmouseleave = b.onblur = () => hot(false);
      plot.append(b);
    });
    Object.values(old).forEach((e) => e.remove()); chart.classList.remove("hv");
    const nd = el("i", "needle"); nd.style.top = 0; plot.append(nd); $("scroll").setAttribute("aria-label", t("chartL")); moveYear(); showYear();
  }
  function moveYear() { const x = geo.X(year), l = (rtl ? geo.W - x : x) + "px"; document.querySelector(".knob").style.left = l; document.querySelector(".knob").textContent = n(year); document.querySelector(".needle").style.left = l; $("yr").setAttribute("aria-valuetext", n(year)); if (view === "city" && !pin) geo.items.forEach((i) => i.el && i.el.classList.toggle("out", at(i.p, year) !== i.s)); }
  function showYear() { const sc = $("scroll"), room = $("chart").offsetWidth - sc.clientWidth; if (room > 0) { const x = Math.max(0, Math.min(room, geo.X(year) - sc.clientWidth * 0.35)); sc.scrollLeft = rtl ? -x : x; } else sc.scrollLeft = 0; }
  function setYear(y) { y = Math.max(geo.y0, Math.min(geo.y1, y)); if (y === year) return; year = y; $("yr").value = y; if (pin) { pin = null; drawKey(); drawChart(); } moveYear(); drawNow(); }

  const personRow = (p, cls, right) => { const b = el("button", "pl"); b.type = "button"; if (cls) b.append(el("i", cls)); b.append(el("b", "", p.name[lang]), el("small", "", right)); b.onclick = () => go(p.id); const li = el("li"); li.append(b); return li; };
  function drawNow() {
    if (view === "city") return drawCityNow();
    const box = $("now"), my = at(P[me], year); box.textContent = "";
    const head = el("div"); head.append(el("div", "y", n(year))); const a = el("p", "at", P[me].name[lang]); a.append(el("br"), el("span", "", my ? CITIES[my[0]][lang] : t("unknown"))); head.append(a); box.append(head);
    const rest = everyone().filter((p) => p.id !== me).map((p) => ({ p, s: at(p, year) })).filter((x) => x.s);
    const known = (p) => tieOf(me, p.id).length > 0;
    const here = rest.filter((x) => my && x.s[0] === my[0]).sort((x, y) => known(y.p) - known(x.p)), away = rest.filter((x) => !my || x.s[0] !== my[0]).sort((x, y) => cityOrder.indexOf(x.s[0]) - cityOrder.indexOf(y.s[0]));
    const block = (title, rows) => { const d = el("div"); d.append(el("h3", "", title)); if (rows.length) { const u = el("ul"); u.append(...rows); d.append(u); } else d.append(el("p", "none", t("nobody"))); box.append(d); };
    if (my) block(t("here"), here.map((x) => personRow(x.p, known(x.p) ? "k-rec" : "k-pos", fieldOf(x.p))));
    block(t("meanwhile"), away.map((x) => personRow(x.p, "", CITIES[x.s[0]][lang])));
  }

  function drawWho() {
    $("who").classList.remove("cw"); $("who").classList.toggle("rw", isRead());
    const p = P[me], w = $("who"); w.textContent = "";
    const l = el("div"); l.append(el("h1", "", p.name[lang]), el("p", "sub", `${fieldOf(p)}, ${span(p.life[0], p.life[1], p.life[2])}`), el("p", "bio", p.bio[lang]), modes()); w.append(l); if (isRead()) return;
    const g = { teacher: [], student: [], peer: [] };
    TIES.forEach((x) => { if (x[0] !== me && x[1] !== me) return; const r = role(x, me), o = P[x[0] === me ? x[1] : x[0]]; (g[r] || g.peer).push([o, r]); });
    const box = el("div", "ties");
    [["teacher", "teachers"], ["student", "students"], ["peer", "peers"]].forEach(([k, title]) => {
      const d = el("div"), u = el("ul"), rows = []; d.append(el("h2", "", t(title)));
      g[k].forEach(([o, r]) => { const b = el("button", "", o.name[lang]); b.type = "button"; b.append(el("small", "", k === "peer" ? `${fieldOf(o)}، `.replace("، ", lang === "ar" ? "، " : ", ") + t(r) : fieldOf(o))); b.onclick = () => go(o.id); const li = el("li"); li.append(b); rows.push(li); });
      (p.out[k] || []).forEach((o) => { const li = el("li"); li.append(el("span", "off", o[lang])); rows.push(li); });
      if (!rows.length) { const li = el("li"); li.append(el("span", "off", t("noneRec"))); rows.push(li); }
      u.append(...(rows.length > 6 ? rows.slice(0, 5) : rows)); d.append(u);
      if (rows.length > 6) { const li = el("li"), b = el("button", "more", `${t("showAll")} (${n(rows.length)})`); b.type = "button"; b.onclick = () => { li.remove(); u.append(...rows.slice(5)); rows[5].firstChild.focus(); }; li.append(b); u.append(li); }
      box.append(d);
    }); w.append(box);
  }

  const plain = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // Tajawal has no macrons
  const cityHead = (s) => { const h = el("h3"), b = el("button", "", CITIES[s[0]][lang]); b.type = "button"; b.onclick = () => { if (!(s[1] <= year && year <= s[2])) year = Math.round((Math.max(s[1], MIN) + Math.min(s[2], MAX)) / 2); goCity(s[0]); }; h.append(b); return h; };
  const srcLine = (k) => { const s = el("p", "s", t("source")); if (SRC[k][1]) { const a = el("a", "", plain(SRC[k][0])); a.href = SRC[k][1]; a.target = "_blank"; a.rel = "noopener"; s.append(a); } else s.append(SRC[k][0]); return s; };
  function drawLife() {
    const box = $("life"), p = P[me], used = new Set(), told = {}; box.textContent = ""; box.append(el("h2", "", t("lifeH"))); const ol = el("ol"); box.append(ol);
    const recCard = (o, x, extra) => { const li = el("li"), b = el("button", "", o.name[lang]); b.type = "button"; b.onclick = () => go(o.id); li.append(b, el("div", "r", [t(role(x, me)), fieldOf(o), extra].filter(Boolean).join(lang === "ar" ? "، " : ", ")), el("p", "", x[3][lang]), srcLine(x[4])); return li; };
    const chips = (hs, cls) => { const u = el("ul", "chips " + cls); hs.forEach((h) => { const q = el("li"), b = el("button"); b.type = "button"; b.append(el("b", "", h.o.name[lang]), el("span", "", fieldOf(h.o) + (lang === "ar" ? "، " : ", ") + span(h.c.lo, h.c.hi, h.c.ap))); b.onclick = () => go(h.o.id); q.append(b); u.append(q); }); return u; };
    const rows = p.stays.map((s) => ({ s, y: s[1] })).concat(p.gaps.map((g) => ({ g, y: g[0] + 0.5 }))).sort((a, b) => a.y - b.y);
    rows.forEach(({ s, g }) => {
      const li = el("li", "stay" + (g ? " gap" : "")), l = el("div"), r = el("div"); li.append(l, r); ol.append(li);
      if (g) { l.append(el("div", "yr", span(g[0], g[1])), el("h3", "", t("unknown"))); r.append(el("p", "mean", g[2][lang])); return; }
      const ap = s[3]; l.append(el("div", "yr", span(s[1], s[2], ap)), cityHead(s), el("p", "dt", t(ap === "ab" ? "est" : ap === "a" ? "estA" : ap === "b" ? "estB" : "firm")));
      const hit = []; everyone().forEach((o) => { if (o.id === me) return; let c = null; o.stays.forEach((q) => { const m = meet(s, q); if (m) c = c ? { lo: Math.min(c.lo, m.lo), hi: Math.max(c.hi, m.hi), ap: c.ap } : m; }); if (c) hit.push({ o, c, ties: tieOf(me, o.id) }); });
      const rec = hit.filter((h) => h.ties.length), pos = hit.filter((h) => !h.ties.length).sort((a, b) => (a.o.field === p.field) - (b.o.field === p.field) || a.c.lo - b.c.lo);
      if (rec.length) { r.append(el("h4", "", t("recH"))); const u = el("ul", "recs"); const also = []; rec.forEach((h) => { const x = h.ties[0], shown = used.has(h.o.id) || (x[5] && x[5] !== s[0]) || (x[6] && !(s[1] <= x[6] && x[6] <= s[2])); if (shown) also.push(h); else { used.add(h.o.id); u.append(recCard(h.o, x, span(h.c.lo, h.c.hi, h.c.ap))); } });
        if (u.children.length) r.append(u); else r.lastChild.remove(); if (also.length) r.append(el("h4", "", t("alsoH")), chips(also, "known")); }
      if (pos.length) { r.append(el("h4", "", t("posH"))); r.append(chips(pos, "")); }
      if (!hit.length) r.append(el("p", "none", t("alone")));
      const mid = Math.round((s[1] + s[2]) / 2), seen = new Set([s[0]]), far = [];
      everyone().filter((o) => o.id !== me).sort((a, b) => (told[a.id] || 0) - (told[b.id] || 0) || (a.field === p.field) - (b.field === p.field)).forEach((o) => { const q = at(o, mid); if (q && !seen.has(q[0]) && far.length < 4) { seen.add(q[0]); told[o.id] = (told[o.id] || 0) + 1; far.push([o, q[0]]); } });
      if (far.length) { const m = el("p", "mean", t("mean") + " "); far.forEach(([o, c], i) => { const b = el("button", "", o.name[lang]); b.type = "button"; b.onclick = () => go(o.id); m.append(b, ` (${fieldOf(o)})${t("inC")}${CITIES[c][lang]}${i < far.length - 1 ? (lang === "ar" ? "، " : ", ") : "."}`); }); r.append(m); }
    });
    const left = TIES.filter((x) => (x[0] === me || x[1] === me)).map((x) => [P[x[0] === me ? x[1] : x[0]], x]).filter(([o]) => !used.has(o.id) && allowed(o));
    if (left.length) { const li = el("li", "stay gap"), l = el("div"), r = el("div"), u = el("ul", "recs"); l.append(el("h3", "", t("noPlace"))); left.forEach(([o, x]) => u.append(recCard(o, x, ""))); r.append(u); li.append(l, r); ol.append(li); }
    const f = $("foot"); f.textContent = ""; const a = el("div"), b = el("div"), u = el("ul"); a.append(el("h2", "", t("readH")), el("p", "", t("readT"))); b.append(el("h2", "", t("srcH")));
    p.src.forEach((k) => { const i = el("li"); if (SRC[k][1]) { const h = el("a", "", plain(SRC[k][0])); h.href = SRC[k][1]; h.target = "_blank"; h.rel = "noopener"; i.append(h); } else i.append(SRC[k][0]); u.append(i); }); b.append(u); f.append(a, b);
  }

  function drawChrome() {
    rtl = lang === "ar"; document.documentElement.lang = lang; document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
    const lb = $("lang"); lb.textContent = rtl ? "English" : "العربية"; lb.lang = rtl ? "en" : "ar"; const fk = view === "city" ? "findC" : "find"; $("find").querySelector("span").textContent = $("finder-h").textContent = t(fk); $("find").setAttribute("aria-label", t(fk)); $("seg").hidden = view === "city";
    $("finder-x").setAttribute("aria-label", t("close")); $("q").placeholder = t(view === "city" ? "findCP" : "findP");
    const seg = $("seg"); seg.querySelectorAll("label").forEach((e) => e.remove());
    ["all", "other", "same"].forEach((m) => { const l = el("label", "", t(m)), i = el("input"); i.type = "radio"; i.name = "mode"; i.checked = m === mode; i.onchange = () => { mode = m; drawChart(); drawNow(); drawLife(); }; l.prepend(i); seg.append(l); });
  }
  function drawKey() { const k = $("key"); k.textContent = ""; (view === "city" ? (pin ? [["k-me", P[pin].name[lang]], ["k-rec", t("rec")], ["k-pos", t("pos")], ["k-fade", t("fade")]] : [["k-me", t("kIn")], ["k-out", t("kOut")], ["k-fade", t("fade")], ["", t("kPick")]]) : [["k-me", P[me].name[lang]], ["k-rec", t("rec")], ["k-pos", t("pos")], ["k-els", t("els")], ["k-fade", t("fade")]]).forEach(([c, x]) => { const li = el("li"); if (c) li.append(el("i", c)); li.append(document.createTextNode(x)); k.append(li); }); }

  const norm = (s) => s.toLowerCase().replace(/[\u064B-\u0652'’]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  function drawFinder() {
    if (view === "city") return drawCityFinder();
    const q = norm($("q").value.trim()), box = $("flist"); box.textContent = ""; let any = false;
    Object.keys(FIELDS).forEach((f) => {
      const ps = Object.values(P).filter((p) => p.field === f && (!q || norm([p.name.en, p.name.ar, FIELDS[f].en, FIELDS[f].ar, ...p.stays.map((s) => CITIES[s[0]].en + " " + CITIES[s[0]].ar)].join(" ")).includes(q)));
      if (!ps.length) return; any = true; const s = el("section"); s.append(el("h3", "", FIELDS[f][lang]));
      ps.sort((a, b) => a.life[0] - b.life[0]).forEach((p) => { const b = el("button", "", p.name[lang]); b.type = "button"; b.append(el("small", "", span(p.life[0], p.life[1]))); b.onclick = () => { $("finder").close(); go(p.id); }; s.append(b); }); box.append(s);
    });
    if (!any) box.append(el("p", "none", t("noRes")));
  }


  /* ---------- CITY VIEW: one city, fields as lanes, people as lines ---------- */
  const folk = Object.values(P);
  const inCity = (c, y) => folk.filter((p) => { const s = at(p, y); return s && s[0] === c; });
  const gapBetween = (p, a, b) => p.gaps.some((g) => g[0] >= a - 1 && g[1] <= b + 1);
  const cameFrom = (p, i) => { const s = p.stays[i], q = p.stays[i - 1]; return q && q[0] !== s[0] && !gapBetween(p, q[2], s[1]) ? q[0] : null; };
  const wentTo = (p, i) => { const s = p.stays[i], q = p.stays[i + 1]; return q && q[0] !== s[0] && !gapBetween(p, s[2], q[1]) ? q[0] : null; };
  const staysIn = (c) => { const r = []; folk.forEach((p) => p.stays.forEach((s, i) => { if (s[0] === c && s[2] >= MIN && s[1] <= MAX) r.push({ p, s, i }); })); return r; };
  const peak = (c) => { let b = MIN, m = 0; for (let y = MIN; y <= MAX; y++) { const k = inCity(c, y).length; if (k > m) { m = k; b = y; } } return [b, m]; };
  const comma = () => (lang === "ar" ? "، " : ", ");
  const count = (k) => (lang === "ar" ? (k === 1 ? "شخص واحد" : k === 2 ? "شخصان" : k <= 10 ? n(k) + " أشخاص" : n(k) + " شخصًا") : k === 1 ? "1 person" : k + " people");

  function cityLayout() {
    const all = staysIn(city); let y0 = Math.max(MIN, Math.min(...all.map((x) => x.s[1])) - 1), y1 = Math.min(MAX, Math.max(...all.map((x) => x.s[2])) + 1);
    if (y1 - y0 < 24) { const m = Math.round((y0 + y1) / 2); y0 = Math.max(MIN, m - 12); y1 = Math.min(MAX, y0 + 24); y0 = Math.max(MIN, y1 - 24); }
    const lanePx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--lane")), W = Math.max($("chart").clientWidth, 0) - lanePx, X = (y) => ((y - y0) / (y1 - y0)) * W;
    const mine = pin ? all.filter((x) => x.p.id === pin).map((x) => x.s) : [];
    const lanes = [{ id: "#", label: t("howMany"), items: [], strip: true, top: 0, h: 74 }], items = []; let top = 74;
    Object.keys(FIELDS).forEach((f) => {
      const who = [...new Set(all.filter((x) => x.p.field === f).map((x) => x.p))].sort((a, b) => a.stays.find((s) => s[0] === city)[1] - b.stays.find((s) => s[0] === city)[1]);
      if (!who.length) return; const l = { id: f, label: FIELDS[f][lang], items: [], field: true }, rows = [];
      who.forEach((p) => {
        const its = all.filter((x) => x.p === p).map(({ s, i }) => {
          const a = Math.max(s[1], y0), b = Math.min(s[2], y1), x = X(a), w = Math.max(X(b) - x, 6), cr = pin && p.id !== pin ? mine.map((m) => meet(m, s)).filter(Boolean) : [];
          const cls = !pin ? "in" : p.id === pin ? "me" : cr.length ? (tieOf(pin, p.id).length ? "rec" : "pos") : "els";
          return { key: p.id + i, p, s, a, b, x, w, cr, cls, label: p.name[lang], sub: "", i };
        });
        const box = [];
        its.forEach((q, k) => {
          const nw = wText(q.label, 800, cls17(q)), prev = its[k - 1], next = its[k + 1], fr = cameFrom(p, q.i), to = wentTo(p, q.i);
          q.lx = Math.min(q.x, W - nw - 2); if (prev && q.lx < prev.lx + wText(prev.label, 800, 15) + 8) q.label = "";
          const born = q.s[1] === p.life[0] && q.s[1] > y0, died = q.s[2] === p.life[1] && q.s[2] < y1;
          const ft = fr ? CITIES[fr][lang] : born ? t("born") + n(p.life[0]) : "", tt = to ? CITIES[to][lang] : died ? t("died") + n(p.life[1]) : "";
          const fw = wText(ft, 400, 14) + 18, tw = wText(tt, 400, 14) + 18;
          if (ft && q.s[1] >= y0 && q.x - fw > (prev ? prev.end : 0)) { q.from = ft; q.fromCity = !!fr; }
          if (tt && q.s[2] <= y1 && q.x + q.w + tw < (next ? next.x : W)) { q.to = tt; q.toCity = !!to; }
          q.end = q.x + q.w + (q.to ? tw : 0);
          box.push([Math.min(q.lx, q.from ? q.x - fw : q.x), Math.max(q.lx + (q.label ? nw : 0), q.x + q.w + (q.to ? tw : 0)) + 12]);
        });
        let r = 0; while ((rows[r] || []).some(([f1, e1]) => box.some(([f2, e2]) => f1 < e2 && f2 < e1))) r++;
        (rows[r] = rows[r] || []).push(...box); its.forEach((q) => { q.r = r; l.items.push(q); items.push(q); });
      });
      l.top = top; l.h = 10 + rows.length * 32 + 6; l.items.forEach((q) => (q.y = top + 8 + q.r * 32)); top += l.h; lanes.push(l);
    });
    return { y0, y1, W, X, lanes, items, H: top };
  }
  const cls17 = (q) => (q.cls === "me" ? 17 : 15);
  function stripPath(g, c, h, X, W) { let m = 1; for (let y = g.y0; y <= g.y1; y++) m = Math.max(m, inCity(c, y).length); let d = ""; for (let y = g.y0; y < g.y1; y++) { const v = h - (inCity(c, y).length / m) * (h - 4); d += (d ? "L" : "M") + X(y).toFixed(1) + "," + v.toFixed(1) + "L" + X(y + 1).toFixed(1) + "," + v.toFixed(1); } return { d, m }; }

  function drawCityWho() {
    const w = $("who"), all = staysIn(city); w.textContent = ""; w.classList.add("cw");
    const l = el("div"), people = new Set(all.map((x) => x.p.id)); l.append(el("h1", "", CITIES[city][lang]), el("p", "sub", `${count(people.size)}${t("inColl")}`)); if (NOTES[city]) l.append(el("p", "bio", NOTES[city][lang === "ar" ? 1 : 0])); w.append(l);
    const move = (fn) => { const m = {}; all.forEach((x) => { const c = fn(x.p, x.i); if (c) (m[c] = m[c] || []).push(x.p); }); return Object.entries(m).sort((a, b) => b[1].length - a[1].length); };
    const box = el("div", "ties"), col = (title, rows) => { const d = el("div"), u = el("ul"); d.append(el("h2", "", title)); if (!rows.length) { const li = el("li"); li.append(el("span", "off", t("noneRec"))); rows.push(li); }
      u.append(...(rows.length > 4 ? rows.slice(0, 3) : rows)); if (rows.length > 4) { const li = el("li"), b = el("button", "more", `${t("showAll")} (${n(rows.length)})`); b.type = "button"; b.onclick = () => { li.remove(); u.append(...rows.slice(3)); rows[3].querySelector("button").focus(); }; li.append(b); u.append(li); } d.append(u); box.append(d); };
    const cityRow = ([c, ps]) => { const li = el("li"), b = el("button", "", CITIES[c][lang]); b.type = "button"; b.append(el("small", "", [...new Set(ps)].map((p) => p.name[lang]).join(comma()))); b.onclick = () => goCity(c); li.append(b); return li; };
    col(t("came"), move(cameFrom).map(cityRow)); col(t("left"), move(wentTo).map(cityRow));
    const long = {}; all.forEach((x) => { const o = (long[x.p.id] = long[x.p.id] || { p: x.p, y: 0 }); o.y += Math.min(x.s[2], MAX) - Math.max(x.s[1], MIN); });
    col(t("longest"), Object.values(long).filter((o) => o.y > 0).sort((a, b) => b.y - a.y).slice(0, 4).map((o) => { const li = el("li"), b = el("button", "", o.p.name[lang]); b.type = "button"; b.append(el("small", "", fieldOf(o.p) + comma() + t("yrs")(o.y))); b.onclick = () => openLife(o.p.id); li.append(b); return li; }));
    w.append(box);
  }

  function drawCityNow() {
    const box = $("now"); box.textContent = "";
    const block = (title, rows, empty) => { const d = el("div"); d.append(el("h3", "", title)); if (rows.length) { const u = el("ul"); u.append(...rows); d.append(u); } else d.append(el("p", "none", empty)); box.append(d); };
    const life = (p, cls, right) => { const li = personRow(p, cls, right); li.firstChild.onclick = () => openLife(p.id); return li; };
    if (pin) {
      const p = P[pin], ms = p.stays.filter((s) => s[0] === city), hit = [];
      folk.forEach((o) => { if (o.id === pin) return; let c = null; ms.forEach((m) => o.stays.forEach((q) => { const k = meet(m, q); if (k) (c = c || []).push(k); })); if (c) hit.push({ o, c, k: tieOf(pin, o.id).length > 0 }); });
      const head = el("div"); head.append(el("div", "y pn", p.name[lang])); const a = el("p", "at", ""); a.append(el("span", "", fieldOf(p) + comma() + ms.map((s) => span(s[1], s[2], s[3])).join(comma()))); head.append(a);
      const acts = el("div", "acts"), o1 = el("button", "act pri", t("openLife")), o2 = el("button", "act", t("showAllP")); o1.type = o2.type = "button"; o1.onclick = () => openLife(pin); o2.onclick = () => setPin(null); acts.append(o1, o2); head.append(acts); box.append(head);
      const rows = (k, c) => hit.filter((h) => h.k === k).sort((x, y) => x.c[0].lo - y.c[0].lo).map((h) => { const li = life(h.o, c, h.c.map((k) => span(k.lo, k.hi, k.ap)).join(comma())); li.querySelector("b").append(el("em", "", fieldOf(h.o))); return li; });
      block(t("recShort"), rows(true, "k-rec"), t("noneRec")); block(t("posH"), rows(false, "k-pos"), t("nobody")); return;
    }
    const here = inCity(city, year), order = Object.keys(FIELDS), head = el("div"); head.append(el("div", "y", n(year))); const a = el("p", "at", CITIES[city][lang]); a.append(el("br"), el("span", "", here.length ? count(here.length) : t("nobody"))); head.append(a); box.append(head);
    if (here.length) block(t("hereNow"), here.sort((x, y) => order.indexOf(x.field) - order.indexOf(y.field)).map((p) => life(p, "", fieldOf(p))));
    const oth = cityOrder.map((c) => [c, inCity(c, year)]).filter(([c, ps]) => c !== city && ps.length).sort((x, y) => y[1].length - x[1].length);
    block(t("otherC"), oth.map(([c, ps]) => { const li = el("li"), b = el("button", "pl"); b.type = "button"; b.append(el("b", "", CITIES[c][lang]), el("small", "", ps.length === 1 ? ps[0].name[lang] : count(ps.length))); b.onclick = () => goCity(c); li.append(b); return li; }), t("nobody"));
  }

  function drawCityLife() {
    const box = $("life"), all = staysIn(city); box.textContent = ""; box.append(el("h2", "", t("decH").replace("%", CITIES[city][lang]))); const ol = el("ol"); box.append(ol);
    const nameBtn = (p) => { const b = el("button", "", p.name[lang]); b.type = "button"; b.onclick = () => openLife(p.id); return b; };
    const ties = []; TIES.forEach((x) => { if (x[5] && x[5] !== city) return; let c = null; P[x[0]].stays.forEach((a) => P[x[1]].stays.forEach((b) => { if (a[0] !== city) return; const m = meet(a, b); if (m && !c && m.hi >= MIN && (!x[6] || (m.lo <= x[6] && x[6] <= m.hi))) c = m; })); if (c) ties.push({ x, c }); });
    for (let d = MIN; d < MAX; d += 10) {
      const e = d + 9, last = d + 10 >= MAX, hi = last ? MAX : e, there = [...new Set(all.filter((x) => x.s[1] <= hi && x.s[2] >= d).map((x) => x.p))]; if (!there.length) continue;
      const arr = all.filter((x) => x.s[1] >= d && x.s[1] <= hi && x.s[1] > x.p.life[0]), dep = all.filter((x) => x.s[2] >= d && x.s[2] <= hi && x.s[2] < x.p.life[1]), end = all.filter((x) => x.s[2] >= d && x.s[2] <= hi && x.s[2] === x.p.life[1]), tt = ties.filter((k) => { const y = k.x[6] || Math.max(k.c.lo, MIN); return y >= d && y <= hi; });
      const li = el("li", "stay"), l = el("div"), r = el("div"); l.append(el("h3", "", n(d) + "–" + n(hi)), el("p", "dt", count(there.length))); li.append(l, r); ol.append(li);
      const line = (title, xs, fn) => { if (!xs.length) return; r.append(el("h4", "", title)); const m = el("p", "mean ln2"); xs.sort((a, b) => a.s[fn === "to" ? 2 : 1] - b.s[fn === "to" ? 2 : 1]).forEach((x, k) => { const c = fn === "from" ? cameFrom(x.p, x.i) : fn === "to" ? wentTo(x.p, x.i) : null, y = fn === "from" ? x.s[1] : x.s[2], ap = x.s[3].includes(fn === "from" ? "a" : "b"); m.append(nameBtn(x.p), (c ? (fn === "from" ? t("fromC") : t("toC")) + CITIES[c][lang] : "") + ` (${ap ? t("c") : ""}${n(y)})${k < xs.length - 1 ? comma() : ""}`); }); r.append(m); };
      line(t("arr"), arr, "from"); line(t("dep"), dep, "to"); line(t("endH"), end, "");
      if (tt.length) { r.append(el("h4", "", t("recH"))); const u = el("ul", "recs"); tt.sort((a, b) => a.c.lo - b.c.lo).forEach(({ x, c }) => { const q = el("li"), h = el("div", "pair"); h.append(nameBtn(P[x[0]]), t("and"), nameBtn(P[x[1]])); q.append(h, el("div", "r", t("k_" + x[2]) + comma() + span(c.lo, c.hi, c.ap)), el("p", "", x[3][lang]), srcLine(x[4])); u.append(q); }); r.append(u); }
      if (!arr.length && !dep.length && !end.length && !tt.length) r.append(el("p", "none", t("still") + there.map((p) => p.name[lang]).join(comma()) + "."));
    }
    const f = $("foot"); f.textContent = ""; const a = el("div"), b = el("div"); a.append(el("h2", "", t("readH")), el("p", "", t("readT"))); b.append(el("h2", "", t("collH")), el("p", "", t("collT"))); f.append(a, b);
  }

  function drawCityFinder() {
    const q = norm($("q").value.trim()), box = $("flist"); box.textContent = ""; const g = { y0: MIN, y1: MAX }, u = el("div", "c-list"); let any = false;
    cityOrder.map((c) => [c, new Set(staysIn(c).map((x) => x.p.id)).size]).filter(([c, k]) => k && (!q || norm(CITIES[c].en + " " + CITIES[c].ar).includes(q))).sort((a, b) => b[1] - a[1]).forEach(([c, k]) => {
      any = true; const b = el("button"); b.type = "button"; const s = stripPath(g, c, 26, (y) => ((lang === "ar" ? MAX - y : y - MIN) / (MAX - MIN)) * 200, 200), x0 = lang === "ar" ? 200 : 0;
      b.append(el("b", "", CITIES[c][lang]), el("small", "", count(k))); b.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 200 26" preserveAspectRatio="none" aria-hidden="true"><path d="M${x0},26L${s.d.slice(1)}L${200 - x0},26Z"/></svg>`); b.onclick = () => { $("finder").close(); goCity(c); }; u.append(b);
    });
    box.append(any ? u : el("p", "none", t("noCity")));
  }

  /* ---------- BIOGRAPHY: the life as text, no chart ---------- */
  const isRead = () => view === "person" && (read || tell);
  const mode2 = () => (tell ? "told" : read ? "read" : "time");
  function modes() { const d = el("nav", "modes"); [["time", "mTime"], ["read", "mRead"], ["told", "mTold"]].forEach(([v, k]) => { const b = el("button", "", t(k)); b.type = "button"; if (mode2() === v) b.setAttribute("aria-current", "page"); b.onclick = () => { if (mode2() !== v) { read = v === "read"; tell = v === "told"; save(); draw(); $("who").querySelector(".modes [aria-current]").focus({ preventScroll: true }); } }; d.append(b); }); return d; }
  function toCity(c) { const own = P[me].stays.filter((s) => s[0] === c); if (own.length && !own.some((s) => s[1] <= year && year <= s[2])) { const s = own[0]; year = Math.round((Math.max(s[1], MIN) + Math.min(s[2], MAX)) / 2); } goCity(c); }
  const pLink = (id, txt) => { const a = el("a", "pl-a", txt || P[id].name[lang]); a.href = "#read/" + id; a.dataset.p = id; a.onclick = (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); hidePop(); go(id); }; return a; };
  const cLink = (c, txt, y) => { const a = el("a", "ct-a", txt || CITIES[c][lang]); a.href = "#city/" + c; a.dataset.c = c; a.onclick = (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); hidePop(); if (y) year = y; toCity(c); }; return a; };
  function prose(text, y) { const p = el("p"); let i = 0; for (const m of text.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) { p.append(text.slice(i, m.index)); const mid = m[1] === "banumusa" && lang === "en" && !/(^|[.:] )$/.test(text.slice(0, m.index)); p.append(m[1][0] === "@" ? cLink(m[1].slice(1), m[2], y) : pLink(m[1], m[2] || (mid ? "the Banu Musa" : ""))); i = m.index + m[0].length; } p.append(text.slice(i)); return p; }
  function drawRead() {
    const box = $("life"), p = P[me], b = BIOS[me], L = lang === "ar" ? 1 : 0; box.textContent = ""; box.className = "life read";
    const art = el("article"), side = el("aside", "side"); box.append(art, side);
    b.s.forEach((x) => {
      const sec = el("section", "tale"), k = el("p", "kick"), s = at(p, x[0]); if (s) k.append(cLink(s[0], "", x[0]), document.createTextNode(comma() + span(s[1], s[2], s[3]))); else k.append(t("c") + n(x[0]));
      const h = el("h2", "", x[1 + L]); sec.append(k, h, prose(x[3 + L], x[0]));
      if (x[0] >= MIN) { const q = el("button", "tl", t("onTime")); q.type = "button"; q.setAttribute("aria-label", t("onTime") + ": " + x[1 + L]); q.onclick = () => { year = x[0]; read = false; save(); draw(); document.querySelector(".map").scrollIntoView(); }; k.append(q); } art.append(sec);
    });
    if (b.works.length) { const sec = el("section"), u = el("ul", "works"); sec.append(el("h2", "", t("worksH"))); b.works.forEach((w) => { const li = el("li"); li.append(el("b", "", w[L])); if (w[2 + L]) li.append(el("span", "", w[2 + L])); u.append(li); }); sec.append(u); art.append(sec); }
    const by = {}; p.stays.forEach((s) => folk.forEach((o) => { if (o.id === me || tieOf(me, o.id).length) return; if (o.stays.some((q) => { const m = meet(s, q); return m && m.hi >= MIN; })) (by[s[0]] = by[s[0]] || new Set()).add(o.id); }));
    if (Object.keys(by).length) { const sec = el("section", "could"); sec.append(el("h2", "", t("couldH")), el("p", "small", t("couldT"))); const u = el("dl"); Object.entries(by).forEach(([c, set]) => { const dt = el("dt"), dd = el("dd"); dt.append(cLink(c)); [...set].map((i) => P[i]).sort((x, y) => (x.field === p.field) - (y.field === p.field)).forEach((o, i, a) => dd.append(pLink(o.id), ` (${fieldOf(o)})${i < a.length - 1 ? comma() : ""}`)); u.append(dt, dd); }); sec.append(u); art.append(sec); }
    if (b.ask.length) { const sec = el("section"), u = el("ul", "ask"); sec.append(el("h2", "", t("askH"))); b.ask.forEach((q) => u.append(el("li", "", q[L]))); sec.append(u); if (NARR[me]) { const nb = el("button", "act", t("tFrom")); nb.type = "button"; nb.onclick = () => { read = false; tell = true; save(); draw(); up(); }; sec.append(nb); } art.append(sec); }
    const ids = [...new Set(TIES.filter((x) => x.includes(me)).map((x) => (x[0] === me ? x[1] : x[0])))].sort((x, y) => (P[x].field === "ruler") - (P[y].field === "ruler")).slice(0, 2), far = Object.values(by).flatMap((x) => [...x]).find((i) => P[i].field !== p.field && P[i].field !== "ruler" && !ids.includes(i)); if (far) ids.push(far);
    const nx = el("section"), u = el("ul", "next"); nx.append(el("h2", "", t("nextH"))); ids.forEach((i) => { const li = el("li"), a = pLink(i); a.removeAttribute("data-p"); a.textContent = ""; a.append(el("b", "", P[i].name[lang]), el("em", "", fieldOf(P[i])), el("span", "", P[i].bio[lang])); li.append(a); u.append(li); }); nx.append(u); art.append(nx);
    side.append(el("h2", "", t("glance"))); const dl = el("dl"); side.append(dl); const row = (k, nodes) => { if (!nodes.length) return; const dd = el("dd"); nodes.forEach((x) => { const d = el("div"); d.append(...[].concat(x)); dd.append(d); }); dl.append(el("dt", "", k), dd); };
    const fb = el("button", "", fieldOf(p)); fb.type = "button"; fb.onclick = () => openFinder(fieldOf(p)); row(t("lifeS"), [span(p.life[0], p.life[1], p.life[2])]); row(t("field"), [fb]);
    const lived = {}; p.stays.forEach((s) => (lived[s[0]] = lived[s[0]] || []).push(span(s[1], s[2], s[3]))); row(t("livedIn"), Object.entries(lived).map(([c, y]) => [cLink(c), el("small", "", y.join(comma()))]));
    const g = { teacher: [], student: [], peer: [] }; TIES.forEach((x) => { if (!x.includes(me)) return; const q = role(x, me), o = x[0] === me ? x[1] : x[0]; (g[q] || g.peer).push([pLink(o), el("small", "", q === "teacher" || q === "student" ? fieldOf(P[o]) : t(q))]); });
    ["teacher", "student"].forEach((k) => (p.out[k] || []).forEach((o) => g[k].push(o[lang]))); row(t("teachers"), g.teacher); row(t("students"), g.student); row(t("peers"), g.peer);
    const f = $("foot"); f.textContent = ""; const a = el("div"), c = el("div"), su = el("ul"); a.append(el("h2", "", t("draftH")), el("p", "", t("draftT"))); c.append(el("h2", "", t("srcH2")));
    p.src.forEach((k) => { const i = el("li"); if (SRC[k][1]) { const h = el("a", "", plain(SRC[k][0])); h.href = SRC[k][1]; h.target = "_blank"; h.rel = "noopener"; i.append(h); } else i.append(SRC[k][0]); su.append(i); }); c.append(su); f.append(a, c);
  }
  /* ---------- NARRATIONS: one life, told by many, with the chain of each report ---------- */
  const NARR = window.NARR || {}; let tell = false, tq = "age", tby = "q", tn = "duri", ts = "", tv = "dream", tr = 0;
  const L2 = (a) => a[lang === "ar" ? 1 : 0];
  const letter = (k) => (lang === "ar" ? { A: "أ", B: "ب", C: "ج", D: "د" }[k] : k);
  const badge = (k, tag) => el(tag || "i", "bg p" + k, letter(k));
  const pages = (p) => p.split(";").map((x) => x.trim()).join("; ").replace("Siyar", lang === "ar" ? "السير" : "Siyar");
  const nPages = (p) => (lang === "ar" ? n(pages(p)) : pages(p));
  function tName(N, id, tag) { const o = N.who[id]; if (o.pid && P[o.pid]) return pLink(o.pid, L2(o.n)); return el(tag || "b", "", L2(o.n)); }
  const tellersOf = (q, k) => new Set(q.r.filter((r) => r.p === k).map((r) => r.w)).size;

  function drawTold() {
    const box = $("life"), N = NARR[me], f = $("foot"); box.textContent = ""; box.className = "life told"; f.textContent = "";
    if (!N) {
      const d = el("div", "empty"); d.append(el("h2", "", t("tNone")), el("p", "", t("tNoneT"))); const has = Object.keys(NARR); has.forEach((i) => { const b = el("button", "act pri", t("tSee").replace("%", P[i].name[lang])); b.type = "button"; b.onclick = () => go(i); d.append(b); }); box.append(d); return;
    }
    const firsts = new Set(N.qs.flatMap((q) => q.r.map((r) => r.w)));
    const top = el("div", "t-top"), l = el("div"); l.append(el("h2", "", tby === "s" ? t("sHead").replace("%", n(new Set(N.said.map((x) => x.s).filter((x) => x !== "self")).size)) : tby === "v" ? t("vHead").replace("%r", n(N.vers.length)).replace("%v", n(N.vers.reduce((a, x) => a + x.vs.length, 0))) : t("tHead").replace("%b", n(Object.keys(N.books).length)).replace("%n", n(firsts.size))), el("p", "lead", t({ s: "sLead", v: "vLead" }[tby] || "tLead"))); top.append(l);
    const sg = el("div", "modes sm"); [["q", "tByQ"], ["n", "tByN"], ...(N.said ? [["s", "tByS"]] : []), ...(N.vers ? [["v", "tByV"]] : [])].forEach(([v, k]) => { const b = el("button", "", t(k)); b.type = "button"; b.setAttribute("aria-pressed", tby === v); b.onclick = () => { tby = v; save(); drawTold(); }; sg.append(b); }); top.append(sg); box.append(top);
    ({ q: byQuestion, n: byNarrator, s: bySaying, v: byVersion })[tby](N, box);
    const a = el("div"), c = el("div"), u = el("ul"); a.append(el("h2", "", t("tRuleH")), el("p", "", t("tRule"))); c.append(el("h2", "", t("tBooks"))); Object.values(N.books).forEach((b) => u.append(el("li", "", L2(b.n) + comma() + n(L2(b.a))))); c.append(u); f.append(a, c);
  }

  function byQuestion(N, box) {
    const bk = Object.keys(N.books), wrap = el("div", "t-scroll"), tb = el("table", "grid-t"), hr = el("tr"); wrap.tabIndex = 0; wrap.setAttribute("role", "region"); wrap.setAttribute("aria-label", t("tCap"));
    const cap = el("caption", "vh", t("tCap")); tb.append(cap); const th = (x, c) => { const e = el("th", c, x); e.scope = "col"; return e; };
    hr.append(th(t("tQ"), "")); bk.forEach((b) => { const e = th(L2(N.books[b].n), "bk"); e.append(el("small", "", L2(N.books[b].a))); hr.append(e); }); hr.append(th(t("tJudged"), "jd")); const hd = el("thead"), bd = el("tbody"); hd.append(hr); tb.append(hd, bd);
    N.qs.forEach((q) => {
      const tr = el("tr", q.id === tq ? "on" : ""), h = el("th"); h.scope = "row"; const b = el("button", "", L2(q.q)); b.type = "button"; if (q.id === tq) b.setAttribute("aria-current", "true"); b.onclick = () => pickQ(q.id); h.append(b); tr.append(h); tr.onclick = (e) => { if (!e.target.closest("button")) pickQ(q.id); };
      bk.forEach((k) => { const td = el("td"), has = Object.keys(q.pos).filter((x) => q.r.some((r) => r.p === x && r.c.some((c) => c.b === k))); has.forEach((x) => { const i = badge(x); i.title = L2(q.pos[x]); td.append(i); }); if (!has.length) td.append(el("span", "dash", "–")); tr.append(td); });
      const j = el("td", "jd"); j.textContent = q.j ? q.j.map((x) => L2(x.w)).join(comma()) : Object.keys(q.pos).length === 1 ? t("tAgree") : t("tOpen"); tr.append(j); bd.append(tr);
    });
    wrap.append(tb); box.append(wrap); const d = el("article", "t-q"); d.id = "t-q"; box.append(d); oneQuestion(N, d);
  }
  function pickQ(id, stay) { tq = id; tby = "q"; save(); drawTold(); if (!stay) { const e = $("t-q"); e.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); e.querySelector("h2").focus({ preventScroll: true }); } }

  function oneQuestion(N, d) {
    const q = N.qs.find((x) => x.id === tq) || N.qs[0], ks = Object.keys(q.pos);
    const hq = el("h2", "", L2(q.q)); hq.tabIndex = -1; d.append(el("p", "kick", L2(q.h)), hq);
    const an = el("ul", "ans"); ks.forEach((k) => { const li = el("li"), c = tellersOf(q, k); li.append(badge(k), el("b", "", L2(q.pos[k])), el("small", "", t("tFirsts")(c))); an.append(li); }); d.append(an);
    d.append(el("h3", "", t("tChains"))); const lg = el("ul", "key"); [["s", "tKs"], ["o", "tKo"], ["x", "tKx"]].forEach(([c, k]) => { if (c === "x" && !q.r.some((r) => [r.w, ...r.c.flatMap((z) => z.v || [])].some((i) => N.who[i] && N.who[i].x))) return; const li = el("li"); li.append(el("i", "kl " + (c === "x" ? "odd" : c)), document.createTextNode(t(k))); lg.append(li); }); d.append(lg);
    const sc = el("div", "t-scroll"); sc.tabIndex = 0; sc.setAttribute("role", "region"); sc.setAttribute("aria-label", t("tChainsL")); const g = el("div", "isnad"); sc.append(g); d.append(sc); isnad(N, q, g);
    if (q.j) q.j.forEach((j) => { const b = el("section", "judge"); b.append(el("h3", "", t("tJ").replace("%", L2(j.w)))); const bq = el("blockquote", "ar", "«" + j.ar + "»"); bq.lang = "ar"; bq.dir = "rtl"; b.append(bq); if (lang !== "ar") b.append(el("p", "", j.en)); b.append(el("p", "src", nPages(j.p))); d.append(b); });
    const see = el("section", "see"); see.append(el("h3", "", t("tSeeH")), el("p", "", L2(q.see))); d.append(see);
    ks.forEach((k) => { const s = el("section", "pos"), h = el("h3"); h.append(badge(k), document.createTextNode(L2(q.pos[k]))); s.append(h); const u = el("div", "reps"); q.r.filter((r) => r.p === k).forEach((r) => u.append(report(N, r))); s.append(u); d.append(s); });
    const i = N.qs.indexOf(q), nav = el("nav", "pn"); [[i - 1, "tPrev"], [i + 1, "tNext"]].forEach(([x, k]) => { if (!N.qs[x]) return; const b = el("button", x > i ? "nx" : ""); b.type = "button"; b.append(el("small", "", t(k)), el("b", "", L2(N.qs[x].q))); b.onclick = () => pickQ(N.qs[x].id); nav.append(b); }); d.append(nav);
  }

  function report(N, r) {
    const c = el("article", "rep p" + r.p), o = N.who[r.w], h = el("h4"); h.append(tName(N, r.w)); if (o.t) h.append(el("small", "", L2(o.t))); c.append(h);
    const m = el("blockquote", "ar", r.ar); m.lang = "ar"; m.dir = "rtl"; c.append(m); if (lang !== "ar") c.append(el("p", "tr", r.en));
    const u = el("ul", "ch"); r.c.forEach((k) => { const li = el("li"), b = el("b", "", L2(N.books[k.b].n)), pth = el("span"); li.append(b, el("small", "", nPages(k.p)));
      if (k.v) { [r.w, ...k.v].forEach((x, i) => { if (i) pth.append(lang === "ar" ? " ← " : " → "); const w = N.who[x]; pth.append(el(w && w.x ? "em" : "span", "", w ? L2(w.n) : L2(N.books[x].n))); }); } else pth.textContent = t("tNoChain"); li.append(pth); u.append(li); }); c.append(u); return c;
  }

  function byNarrator(N, box) {
    const cnt = {}; N.qs.forEach((q) => q.r.forEach((r) => (cnt[r.w] = cnt[r.w] || new Set()).add(q.id))); const ids = Object.keys(cnt).sort((a, b) => cnt[b].size - cnt[a].size); if (!cnt[tn]) tn = ids[0];
    const bar = el("div", "tellers"); bar.setAttribute("role", "group"); bar.setAttribute("aria-label", t("tPickN")); ids.forEach((i) => { const b = el("button", "", L2(N.who[i].n)); b.type = "button"; b.setAttribute("aria-pressed", i === tn); b.append(el("small", "", n(cnt[i].size))); b.onclick = () => { tn = i; save(); drawTold(); $("life").querySelector('.tellers [aria-pressed="true"]').focus({ preventScroll: true }); }; bar.append(b); }); box.append(el("p", "small", t("tPickN")), bar);
    const o = N.who[tn], a = el("article", "t-n"), h = el("h2"); h.append(t("tAs").replace("%", L2(o.n))); a.append(h); if (o.t) a.append(el("p", "lead", L2(o.t) + "."));
    N.qs.filter((q) => cnt[tn].has(q.id)).forEach((q) => { const s = el("section", "n-row"), l = el("div"), r = el("div"); l.append(el("p", "kick", L2(q.h)), el("h3", "", L2(q.q))); q.r.filter((x) => x.w === tn).forEach((x) => { const an = el("p", "said"); an.append(badge(x.p), document.createTextNode(L2(q.pos[x.p]))); r.append(an, report(N, x)); });
      const mine = new Set(q.r.filter((x) => x.w === tn).map((x) => x.p)), oth = q.r.filter((x) => !mine.has(x.p)), v = el("p", "vs"); if (oth.length) { v.append(t("tOthers") + " "); Object.keys(q.pos).filter((k) => !mine.has(k)).forEach((k, i) => { if (i) v.append(" "); v.append(badge(k), document.createTextNode(` ${L2(q.pos[k])} (${q.r.filter((x) => x.p === k).map((x) => L2(N.who[x.w].n)).join(comma())}).`)); }); } else v.append(t(q.r.length > 1 ? "tAllSame" : "tAlone")); r.append(v);
      const b = el("button", "tl", t("tCompare")); b.type = "button"; b.setAttribute("aria-label", t("tCompare") + ": " + L2(q.q)); b.onclick = () => pickQ(q.id); r.append(b); s.append(l, r); a.append(s); });
    box.append(a);
  }

  /* what people said about this person: each saying with the people who carried it */
  const pathText = (N, a) => a.map((x) => L2((N.who[x] || N.books[x]).n)).join(lang === "ar" ? " ← " : " → ");
  const arabic = (x) => { const m = el("blockquote", "ar"); m.lang = "ar"; m.dir = "rtl"; return mark(m, x); };
  function mark(e, x) { x.split(/[{}]/).forEach((s, i) => s && e.append(i % 2 ? el("mark", "", s) : document.createTextNode(s))); return e; }
  function steps(N, first, c) {
    const u = el("ol", "steps"), add = (x, k) => { const li = el("li", k); li.append(x); u.append(li); return li; };
    add(tName(N, first), "from"); if (c.v) c.v.forEach((x) => { const w = N.who[x]; add(w ? L2(w.n) : L2(N.books[x].n), w && w.x ? "odd" : ""); }); else add(t("tNoChain"), "none");
    add(el("b", "", L2(N.books[c.b].n)), "to").append(el("small", "", nPages(c.p))); return u;
  }
  function judged(j, head) { const b = el("section", "judge"); b.append(el("h4", "", head.replace("%", L2(j.w))), arabic("«" + j.ar + "»")); if (lang !== "ar") b.append(el("p", "", j.en)); b.append(el("p", "src", nPages(j.p))); return b; }
  function bySaying(N, box) {
    const cnt = {}; N.said.forEach((x) => (cnt[x.s] = (cnt[x.s] || 0) + 1)); const ids = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]);
    const bar = el("div", "tellers"); bar.setAttribute("role", "group"); bar.setAttribute("aria-label", t("sPick")); ["", ...ids].forEach((i) => { const b = el("button", "", i ? L2(N.who[i].n) : t("sAll")); b.type = "button"; b.setAttribute("aria-pressed", i === ts); b.append(el("small", "", n(i ? cnt[i] : N.said.length))); b.onclick = () => { ts = i; save(); drawTold(); $("life").querySelector('.tellers [aria-pressed="true"]').focus({ preventScroll: true }); }; bar.append(b); }); box.append(el("p", "small", t("sPick")), bar);
    const jp = el("p", "jump", t("sJump") + ": "); Object.entries(N.themes).forEach(([k, name]) => { const c = N.said.filter((x) => x.th === k && (!ts || x.s === ts)).length; if (!c) return; const b = el("button", "", L2(name)); b.type = "button"; b.append(el("small", "", n(c))); b.onclick = () => { const h = $("th-" + k); h.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); h.querySelector("h2").focus({ preventScroll: true }); }; jp.append(b); }); if (jp.children.length > 1) box.append(jp);
    Object.entries(N.themes).forEach(([k, name]) => {
      const list = N.said.filter((x) => x.th === k && (!ts || x.s === ts)); if (!list.length) return; const sec = el("section", "sayings"); sec.id = "th-" + k; const h2 = el("h2", "", L2(name)); h2.tabIndex = -1; sec.append(h2);
      list.forEach((x) => {
        const a = el("article", "say"), who = el("div", "say-w"), b = el("div"), o = N.who[x.s]; const h = el("h3"); h.append(tName(N, x.s, "span")); who.append(h); if (o.t) who.append(el("p", "small", L2(o.t)));
        b.append(arabic("«" + x.ar + "»")); if (lang !== "ar") b.append(el("p", "tr", x.en)); if (x.a) b.append(judged(x.a, t("sAns")));
        b.append(el("p", "kick", t("sChain")), steps(N, x.s, x.c[0]));
        if (x.c.length > 1) { const u = el("ul", "ch"); x.c.slice(1).forEach((c) => { const li = el("li"); li.append(document.createTextNode(t("sAlso") + " "), el("b", "", L2(N.books[c.b].n)), el("small", "", nPages(c.p)), el("span", "", c.v ? pathText(N, [x.s, ...c.v]) : t("tNoChain"))); u.append(li); }); b.append(u); }
        if (x.ver) { const v = N.vers.find((z) => z.id === x.ver), q = el("button", "tl", t("sVer")(v.vs.length)); q.type = "button"; q.setAttribute("aria-label", t("sVer")(v.vs.length) + ": " + L2(v.t)); q.onclick = () => pickV(x.ver, true); b.append(q); }
        a.append(who, b); sec.append(a);
      }); box.append(sec);
    });
  }

  /* one report in its versions: the root, the routes, and the words at the end of each route */
  function pickV(id, move) { tby = "v"; tv = id; tr = 0; save(); drawTold(); const h = $("t-v"); if (move) h.scrollIntoView({ block: "start" }); h.querySelector("h2").focus({ preventScroll: true }); }
  function byVersion(N, box) {
    const v = N.vers.find((x) => x.id === tv) || N.vers[0], bar = el("div", "v-pick"); bar.setAttribute("role", "group"); bar.setAttribute("aria-label", t("tByV"));
    N.vers.forEach((x) => { const b = el("button"); b.type = "button"; b.setAttribute("aria-pressed", x === v); b.append(el("b", "", L2(x.t)), el("small", "", L2(N.who[x.root].n) + comma() + t("vN")(x.vs.length))); b.onclick = () => pickV(x.id); bar.append(b); }); box.append(bar);
    const d = el("article", "t-v"); d.id = "t-v"; box.append(d); const h = el("h2", "", L2(v.t)); h.tabIndex = -1; d.append(h, el("p", "lead", L2(v.lead)));
    const sm = el("section", "same"); sm.append(el("h3", "", t("vSame")), arabic(v.same[0])); if (lang !== "ar") sm.append(el("p", "tr", v.same[1])); d.append(sm);
    d.append(el("h3", "", t("vTree")), el("p", "small", t("vTreeT"))); const lg = el("ul", "key"); [["s", "vKs"], ["o", "vKo"], ["m", "vKm"]].forEach(([c, k]) => { if (c === "o" && !v.vs.some((x) => x.dot)) return; const li = el("li"); li.append(el("i", "kl " + c), document.createTextNode(t(k))); lg.append(li); }); d.append(lg);
    const sc = el("div", "t-scroll"); sc.tabIndex = 0; sc.setAttribute("role", "region"); sc.setAttribute("aria-label", t("vTree")); const g = el("div", "tree"); sc.append(g); d.append(sc);
    if (box.clientWidth >= 760) tree(N, v, g); else branches(N, v, g);
    d.append(el("h3", "", t("vPart"))); const ws = el("div", "t-scroll"), tb = el("table", "parts"), hr = el("tr"), th = (x, s) => { const e = el("th", "", x); e.scope = s; return e; }; hr.append(th(t("vPartC"), "col")); v.vs.forEach((x, i) => { const e = th(n(i + 1), "col"); e.dataset.v = i + 1; e.setAttribute("aria-label", t("vV").replace("%", n(i + 1))); hr.append(e); }); const hd = el("thead"), bd = el("tbody"); hd.append(hr);
    v.pc.forEach((p) => { const r = el("tr"); r.append(th(L2(p[0]), "row")); v.vs.forEach((x, i) => { const td = el("td"), y = p[1].includes(i + 1); td.dataset.v = i + 1; td.append(el("i", y ? "yes" : "no"), el("span", "vh", t(y ? "vYes" : "vNo"))); r.append(td); }); bd.append(r); }); tb.append(hd, bd); ws.append(tb); ws.tabIndex = 0; ws.setAttribute("role", "region"); ws.setAttribute("aria-label", t("vPart")); d.append(ws);
    const see = el("section", "see"); see.append(el("h3", "", t("tSeeH")), el("p", "", L2(v.see))); d.append(see); (v.j || []).forEach((j) => d.append(judged(j, t("tJ"))));
    d.append(el("h3", "", t("vAll"))); const reps = el("div", "reps"); v.vs.forEach((x, i) => {
      const c = el("article", "rep ver"), hh = el("h4"); c.dataset.v = i + 1; hh.append(el("i", "num", n(i + 1)), document.createTextNode(t("vV").replace("%", n(i + 1)))); c.append(hh, arabic(x.ar)); if (lang !== "ar") c.append(mark(el("p", "tr"), x.en)); c.append(el("p", "path", pathText(N, [v.root, ...x.path])));
      const u = el("ul", "ch"); x.b.forEach(([b, p, k]) => { const li = el("li"), full = k === undefined && !x.dot, m = k === undefined ? x.path.length : k; li.append(el("b", "", L2(N.books[b].n)), el("small", "", nPages(p)), el("span", "", full ? t("vFull") : m ? t("vOnly").replace("%", x.path.slice(0, m).map((z) => L2(N.who[z].n)).join(comma())) : t("vNoC"))); u.append(li); }); c.append(u); reps.append(c); }); d.append(reps);
    follow(tr);
  }
  function follow(k) { tr = k; $("life").querySelectorAll(".t-v [data-v]").forEach((e) => { const on = k > 0 && e.dataset.v.split(",").includes(String(k)); e.classList.toggle("on", on); if (e.tagName === "BUTTON") e.setAttribute("aria-pressed", on); if (e.tagName === "path" && on) e.parentNode.append(e); }); const g = $("life").querySelector(".tree"); if (g) g.classList.toggle("sel", k > 0); }
  function leaf(x, i) {
    const b = el("button", "leaf"); b.type = "button"; b.dataset.v = i + 1; b.append(el("i", "num", n(i + 1))); const s = el("span"); const key = lang === "ar" ? x.ar : x.en, bits = key.split(/[{}]/).filter((_, j) => j % 2); bits.slice(0, 2).forEach((q, j) => { if (j) s.append(" … "); const words = q.split(" "); s.append(el("mark", "", words.length > 9 ? words.slice(0, 8).join(" ") + "…" : q)); });
    b.append(s, el("small", "", x.b.map((q) => L2(N_().books[q[0]].n)).join(comma()))); b.onclick = () => follow(tr === i + 1 ? 0 : i + 1); return b;
  }
  const N_ = () => NARR[me];
  function trie(v) { const root = { id: v.root, kids: [], vs: [] }; v.vs.forEach((x, i) => { let c = root; c.vs.push(i + 1); x.path.forEach((p) => { let k = c.kids.find((q) => q.id === p); if (!k) c.kids.push((k = { id: p, kids: [], vs: [] })); k.vs.push(i + 1); c = k; }); c.kids.push({ leaf: i, dot: x.dot, vs: [i + 1], kids: [] }); }); return root; }
  function tree(N, v, g) {
    const R = trie(v), RH = 122, HD = 34, H = v.vs.length * RH + HD, D = Math.max(...v.vs.map((x) => x.path.length)), LW = 300, W = Math.max(g.parentNode.clientWidth - 2, (D + 1) * 144 + LW), cw = (W - LW) / (D + 1), nw = Math.min(cw - 28, 170); g.style.cssText = `width:${W}px;height:${H}px`;
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("width", W); svg.setAttribute("height", H); g.append(svg); const fx = (x) => (rtl ? W - x : x);
    const hd = (x, s, w) => { const e = el("div", "ih", s); e.style.width = w + "px"; e.style.left = fx(x) - (rtl ? w : 0) + "px"; g.append(e); }; hd(0, t("vRoot"), nw); if (cw * D > 0) hd(cw, t("tH2"), nw); hd(W - LW, t("vWords"), LW);
    const place = (c, d) => { c.y = c.leaf !== undefined ? HD + (c.leaf + 0.5) * RH : (c.kids.forEach((k) => place(k, d + 1)), (c.kids[0].y + c.kids[c.kids.length - 1].y) / 2); c.x = c.leaf !== undefined ? W - LW : d * cw; }; place(R, 0);
    const edge = (a, b) => { const e = document.createElementNS(NS, "path"), x1 = fx(a.x + nw), x2 = fx(b.x), s = rtl ? -1 : 1, bend = Math.min(60, Math.abs(x2 - x1) / 2) * s; e.setAttribute("d", `M${x1},${a.y} C${x1 + bend},${a.y} ${x1 + bend * 0.4},${b.y} ${x1 + bend * 1.4},${b.y} L${x2},${b.y}`); e.setAttribute("class", "e" + (b.dot ? " dot" : "")); e.dataset.v = b.vs.join(); svg.append(e); };
    const draw1 = (c, d) => { c.kids.forEach((k) => { edge(c, k); draw1(k, d + 1); });
      if (c.leaf !== undefined) { const b = leaf(v.vs[c.leaf], c.leaf); b.style.cssText = `width:${LW}px;top:${c.y}px;left:${fx(c.x) - (rtl ? LW : 0)}px`; g.append(b); return; }
      const e = el("div", "nd" + (d ? "" : " root")); e.append(tName(N, c.id)); if (c.kids.length > 1) e.append(el("small", "", t("vSplit"))); e.dataset.v = c.vs.join(); e.style.cssText = `width:${nw}px;top:${c.y}px;left:${fx(c.x) - (rtl ? nw : 0)}px`; g.append(e); }; draw1(R, 0);
  }
  function branches(N, v, g) {
    g.className = "tree flat"; const run = (c) => { const box = el("div", "br"), p = el("p", "run"); let k = c, ids = [c]; while (k.kids.length === 1 && k.kids[0].leaf === undefined) ids.push((k = k.kids[0])); ids.forEach((x, i) => { if (i) p.append(lang === "ar" ? " ← " : " → "); p.append(tName(N, x.id, "span")); }); if (k.kids.length > 1) p.append(el("small", "", t("vSplit"))); p.dataset.v = c.vs.join(); box.append(p); const u = el("div", "kids"); k.kids.forEach((x) => { if (x.leaf !== undefined) { const b = leaf(v.vs[x.leaf], x.leaf); if (x.dot) b.classList.add("dot"); u.append(b); } else u.append(run(x)); }); box.append(u); return box; }; g.append(run(trie(v)));
  }

  /* the chains drawn as one picture: first narrator at the start, books at the end; shared narrators join */
  function isnad(N, q, g) {
    const bk = Object.keys(N.books).filter((b) => q.r.some((r) => r.c.some((c) => c.b === b))), rows = []; q.r.forEach((r) => { const w = r.c.filter((c) => c.v); (w.length ? w : [null]).forEach((c) => { const key = c ? c.v.filter((x) => !N.books[x]).join() : ""; if (!rows.some((z) => z.r === r && z.key === key)) rows.push({ r, c, key }); }); });
    const depth = {}; q.r.forEach((r) => { depth[r.w] = 0; r.c.forEach((c) => (c.v || []).filter((x) => !N.books[x]).forEach((x, i) => (depth[x] = Math.max(depth[x] || 0, i + 1)))); });
    const cols = Math.max(...Object.values(depth)) + 2, RH = 90, H = Math.max(rows.length * RH, bk.length * 92) + 34, W = Math.max(g.parentNode.clientWidth - 2, cols * 150), cw = W / cols, nw = Math.min(cw - 30, 178); g.style.cssText = `width:${W}px;height:${H}px`;
    const ys = {}, off = (H - 34 - rows.length * RH) / 2 + 34; rows.forEach((z, i) => { const y = off + (i + 0.5) * RH; [z.r.w, ...(z.c ? z.c.v.filter((x) => !N.books[x]) : [])].forEach((x) => (ys[x] = ys[x] || []).push(y)); });
    const X = (d) => d * cw, pos = {}; Object.keys(ys).forEach((x) => (pos[x] = { x: X(depth[x]), y: ys[x].reduce((a, b) => a + b, 0) / ys[x].length })); bk.forEach((b, i) => (pos[b] = { x: X(cols - 1), y: 34 + ((i + 0.5) * (H - 34)) / bk.length }));
    Object.keys(depth).map((x) => depth[x]).forEach((d) => { const col = Object.keys(pos).filter((x) => !N.books[x] && depth[x] === d).sort((a, b) => pos[a].y - pos[b].y); col.forEach((x, i) => { if (i && pos[x].y - pos[col[i - 1]].y < 62) pos[x].y = pos[col[i - 1]].y + 62; }); });
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("width", W); svg.setAttribute("height", H); g.append(svg);
    const fx = (x) => (rtl ? W - x : x), seen = new Set(), line = (a, b, p, dot) => { const k = [a, b, p, dot].join(); if (seen.has(k)) return; seen.add(k); const A = pos[a], B = pos[b], x1 = fx(A.x + nw), x2 = fx(B.x), e = document.createElementNS(NS, "path"), sh = N.books[b] ? (p.charCodeAt(0) - 66) * 5 : 0;
      if (N.books[a]) { const xx = fx(A.x + nw), s = rtl ? -1 : 1; e.setAttribute("d", `M${xx},${A.y} C${xx + 26 * s},${A.y} ${xx + 26 * s},${B.y} ${xx},${B.y}`); } else { const m = (x2 - x1) * 0.5; e.setAttribute("d", `M${x1},${A.y} C${x1 + m},${A.y} ${x2 - m},${B.y + sh} ${x2},${B.y + sh}`); }
      e.setAttribute("class", "e p" + p + (dot ? " dot" : "")); svg.append(e); };
    q.r.forEach((r) => r.c.forEach((c) => { if (!c.v) return line(r.w, c.b, r.p, true); const path = [r.w, ...c.v, c.b]; path.slice(1).forEach((x, i) => line(path[i], x, r.p, false)); }));
    const hd = (x, s) => { const e = el("div", "ih", s); e.style.width = nw + "px"; e.style.left = fx(x) - (rtl ? nw : 0) + "px"; g.append(e); }; hd(0, t("tH1")); if (cols > 2) hd(X(1), t("tH2")); hd(X(cols - 1), t("tH3"));
    Object.keys(pos).forEach((x) => { const o = N.who[x], b = N.books[x], e = el("div", "nd" + (b ? " bk" : "") + (o && o.x ? " odd" : "")); e.append(el("b", "", L2((o || b).n))); const s = o ? (depth[x] === 0 || o.x) && o.t : 0; if (s) e.append(el("small", "", L2(o.t))); e.style.width = nw + "px"; e.style.left = fx(pos[x].x) - (rtl ? nw : 0) + "px"; e.style.top = pos[x].y + "px"; if (o && depth[x] === 0) [...new Set(q.r.filter((r) => r.w === x).map((r) => r.p))].forEach((k) => e.prepend(badge(k))); g.append(e); });
  }

  /* small preview beside a link */
  const pop = el("div", "pop"); pop.hidden = true; pop.setAttribute("aria-hidden", "true"); document.body.append(pop);
  const hidePop = () => (pop.hidden = true);
  function showPop(a) {
    pop.textContent = ""; const id = a.dataset.p, c = a.dataset.c;
    if (id) { const o = P[id], x = tieOf(me, id)[0]; pop.append(el("b", "", o.name[lang]), el("span", "", fieldOf(o) + comma() + span(o.life[0], o.life[1], o.life[2])), el("p", "", x ? x[3][lang] : o.bio[lang])); }
    else { const k = new Set(staysIn(c).map((x) => x.p.id)).size, own = P[me].stays.filter((s) => s[0] === c); pop.append(el("b", "", CITIES[c][lang]), el("span", "", count(k) + " " + t("here2"))); if (own.length) pop.append(el("p", "", P[me].name[lang] + ": " + own.map((s) => span(s[1], s[2], s[3])).join(comma()))); }
    pop.hidden = false; const r = a.getClientRects()[0], w = pop.offsetWidth, h = pop.offsetHeight; pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, rtl ? r.right - w : r.left)) + "px"; pop.style.top = (r.bottom + h + 16 < innerHeight ? r.bottom + 8 : r.top - h - 8) + "px";
  }
  if (matchMedia("(hover:hover)").matches) { $("life").addEventListener("pointerover", (e) => { const a = e.target.closest("[data-p],[data-c]"); if (a) showPop(a); else hidePop(); }); $("life").addEventListener("pointerleave", hidePop); addEventListener("scroll", hidePop, { passive: true }); }
  function openFinder(q) { if (view === "city" && q) return; $("q").value = q || ""; drawFinder(); $("finder").showModal(); $("q").focus(); }

  function setPin(id) { pin = id; drawKey(); drawChart(); drawNow(); }
  function openLife(id) { view = "person"; pin = null; if (id === me) { save(); drawChrome(); draw(); up(); } else { drawChrome(); go(id); } }
  function goCity(c) { if (!CITIES[c] || !staysIn(c).length || (view === "city" && c === city)) return; view = "city"; city = c; pin = null; if (!inCity(c, year).length) year = peak(c)[0]; save(); drawChrome(); draw(); up(); }
  function save() { try { history.replaceState(null, "", view === "city" ? "#city/" + city : (tell ? "#told/" + me + (NARR[me] ? "/" + ({ q: tq, n: "by-" + tn, s: "said" + (ts ? "-" + ts : ""), v: "ver-" + tv })[tby] : "") : (read ? "#read/" : "#") + me)); } catch (e) {} }
  function up() { if ($("who").getBoundingClientRect().top < -80) scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }

  /* the open section in the menu. Narrations is a view of one person, but it has its own place there */
  const section = () => (view === "city" ? "city" : tell ? "told" : "person");
  function drawMenu() { ["person", "city", "told"].forEach((v) => { const a = $("v-" + v); if (v === section()) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }); if (section() !== "told") was = null; }

  function draw() {
    drawMenu();
    document.querySelector(".map").hidden = isRead(); $("life").className = "life"; hidePop();
    if (isRead()) { drawWho(); if (tell) drawTold(); else drawRead(); document.title = `${P[me].name[lang]} — ${lang === "ar" ? "الأعلام" : "Alalaam"}`; return; }
    $("map-h").textContent = view === "city" ? t("mapC").replace("%", CITIES[city][lang]) : t("mapH");
    if (view === "city") { drawCityWho(); drawKey(); drawChart(); drawNow(); drawCityLife(); document.title = `${CITIES[city][lang]} — ${lang === "ar" ? "الأعلام" : "Alalaam"}`; return; }
    drawWho(); drawKey(); drawChart(); drawNow(); drawLife(); document.title = `${P[me].name[lang]} — ${lang === "ar" ? "الأعلام" : "Alalaam"}`; }
  function go(id) {
    if (!P[id] || id === me) return; if (tell && !NARR[id]) { tell = false; read = true; } me = id; const [a, b] = range(), my = P[id].stays.filter((s) => s[2] >= a && s[1] <= b);
    if (!at(P[id], year)) { const s = my.reduce((x, y) => (Math.min(y[2], b) - Math.max(y[1], a) > Math.min(x[2], b) - Math.max(x[1], a) ? y : x)); year = Math.round((Math.max(s[1], a) + Math.min(s[2], b)) / 2); }
    save(); draw(); up();
  }

  $("lang").onclick = () => { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("kw_lang", lang); } catch (e) {} drawChrome(); draw(); };
  $("find").onclick = () => openFinder();
  $("finder-x").onclick = () => $("finder").close(); $("q").oninput = drawFinder;
  $("finder").addEventListener("click", (e) => { if (e.target === $("finder")) $("finder").close(); });
  $("q").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const b = $("flist").querySelector("button"); if (b) b.click(); } });
  /* The menu is the same links as on the homepage. Here they keep the person and the year. "was" is the person you left for a life that has narrations. */
  let was = null; const back = () => { if (was) [me, year] = was; }, menu = (v, open) => ($("v-" + v).onclick = (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); open(e.currentTarget); });
  menu("city", () => { back(); tell = false; const s = at(P[me], year); goCity(s ? s[0] : "baghdad"); });
  menu("person", () => { if (section() === "person") return; back(); tell = false; if (view === "city") openLife(pin || me); else { read = false; openLife(me); } });
  menu("told", (a) => { if (section() === "told" && NARR[me]) return; const id = NARR[me] ? me : parseTold(a.hash.slice(1)); if (id !== me) was = [me, year]; read = false; tell = true; openLife(id); });
  addEventListener("hashchange", () => { const h = location.hash.slice(1); if (h.startsWith("city/")) goCity(h.slice(5)); else if (h.startsWith("told/")) { const x = parseTold(h); if (P[x]) { me = x; read = false; tell = true; view = "person"; pin = null; drawChrome(); draw(); up(); } } else { const rd = h.startsWith("read/"), id = rd ? h.slice(5) : h; if (P[id]) { read = rd; tell = false; openLife(id); } } });
  function parseTold(h) { const [, id, x] = h.split("/"), N = NARR[id]; if (N && x) { if (x.startsWith("by-") && N.who[x.slice(3)]) { tby = "n"; tn = x.slice(3); } else if (N.said && x.split("-")[0] === "said") { tby = "s"; ts = N.said.some((q) => q.s === x.slice(5)) ? x.slice(5) : ""; } else if (N.vers && N.vers.some((v) => "ver-" + v.id === x)) { tby = "v"; tv = x.slice(4); tr = 0; } else if (N.qs.some((q) => q.id === x)) { tby = "q"; tq = x; } } return id; }
  let h = location.hash.slice(1); if (h.startsWith("told/") && P[h.split("/")[1]]) { tell = true; h = parseTold(h); }
  if (h.startsWith("read/") && P[h.slice(5)]) { read = true; h = h.slice(5); }
  if (P[h] && h !== me) { me = h; const s = P[h].stays, [a, b] = range(); if (!at(P[h], year)) year = Math.round((Math.max(a, s[0][1]) + Math.min(b, s[s.length - 1][2])) / 2); }
  if (h.startsWith("city/") && CITIES[h.slice(5)] && staysIn(h.slice(5)).length) { view = "city"; city = h.slice(5); if (!inCity(city, year).length) year = peak(city)[0]; }
  drawChrome(); draw();
  let rw = innerWidth; addEventListener("resize", () => { if (innerWidth !== rw) { rw = innerWidth; if (!isRead()) drawChart(); else if (tell) drawTold(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => (isRead() ? tell && drawTold() : drawChart()));
})();
