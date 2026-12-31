/* The words of the "not found" page, in the visitor's language. */
(function () {
  const UI = {
    brand: ["Alalaam", "الأعلام"], brandSub: ["Who lived beside whom", "من عاصر من"], people: ["People", "الأشخاص"], cities: ["Cities", "المدن"], told: ["Narrations", "الروايات"], about: ["About", "عن الموقع"], plan: ["The plan", "الخطة"],
    h1: ["This page is not here", "هذه الصفحة غير موجودة"], p: ["The address may be old, or it may have a typing mistake.", "ربما كان العنوان قديمًا، أو فيه خطأ في الكتابة."], go: ["Go to the homepage", "إلى الصفحة الرئيسية"], title: ["Page not found", "الصفحة غير موجودة"],
  };
  let ar = false; try { ar = localStorage.getItem("kw_lang") === "ar"; } catch (e) {}
  const t = (k) => UI[k][ar ? 1 : 0], b = document.getElementById("lang");
  function all() { const r = document.documentElement; r.lang = ar ? "ar" : "en"; r.dir = ar ? "rtl" : "ltr"; document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t))); document.title = t("title") + " | " + t("brand"); b.textContent = ar ? "English" : "العربية"; b.lang = ar ? "en" : "ar"; }
  b.onclick = () => { ar = !ar; try { localStorage.setItem("kw_lang", ar ? "ar" : "en"); } catch (e) {} all(); }; all();
})();
