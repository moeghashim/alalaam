/* The book list. read: true = we already took reports from it. c = the Hijri centuries it covers, roughly. */
window.BOOKS = [
  { read: true, c: [2, 5], ar: "تاريخ بغداد", en: "Tarikh Baghdad", by: ["al-Khatib al-Baghdadi", "الخطيب البغدادي"], d: 463, on: ["People who lived in Baghdad or came to it", "أهل بغداد ومن وردها"] },
  { read: true, c: [1, 3], ar: "تهذيب الكمال في أسماء الرجال", en: "Tahdhib al-Kamal fi Asma' al-Rijal", by: ["al-Mizzi", "المزّي"], d: 742, on: ["Narrators in the six hadith books", "رواة الكتب الستة"] },
  { read: true, first: true, c: [1, 7], ar: "سير أعلام النبلاء", en: "Siyar A'lam al-Nubala'", by: ["al-Dhahabi", "الذهبي"], d: 748, on: ["Great figures of about seven centuries. We take all its names first.", "أعلام نحو سبعة قرون. ونبدأ بجمع أسمائه كلها."] },
  { c: [1, 1], ar: "الإصابة في تمييز الصحابة", en: "al-Isaba fi Tamyiz al-Sahaba", by: ["Ibn Hajar al-Asqalani", "ابن حجر العسقلاني"], d: 852, on: ["The Companions of the Prophet", "الصحابة"] },
  { c: [1, 7], ar: "عيون الأنباء في طبقات الأطباء", en: "'Uyun al-Anba' fi Tabaqat al-Atibba'", by: ["Ibn Abi Usaybi'a", "ابن أبي أصيبعة"], d: 668, on: ["Physicians", "الأطباء"] },
  { c: [1, 7], ar: "معجم الأدباء", en: "Mu'jam al-Udaba'", by: ["Yaqut al-Hamawi", "ياقوت الحموي"], d: 626, on: ["Writers, poets and language scholars", "الأدباء والشعراء واللغويون"] },
  { c: [8, 8], ar: "الدرر الكامنة في أعيان المائة الثامنة", en: "al-Durar al-Kamina fi A'yan al-Mi'a al-Thamina", by: ["Ibn Hajar al-Asqalani", "ابن حجر العسقلاني"], d: 852, on: ["The 8th century", "القرن الثامن"] },
  { c: [9, 9], ar: "الضوء اللامع لأهل القرن التاسع", en: "al-Daw' al-Lami' li-Ahl al-Qarn al-Tasi'", by: ["al-Sakhawi", "السخاوي"], d: 902, on: ["The 9th century", "القرن التاسع"] },
  { c: [10, 10], ar: "الكواكب السائرة بأعيان المئة العاشرة", en: "al-Kawakib al-Sa'ira bi-A'yan al-Mi'a al-Ashira", by: ["Najm al-Din al-Ghazzi", "نجم الدين الغزّي"], d: 1061, on: ["The 10th century", "القرن العاشر"] },
  { c: [11, 11], ar: "خلاصة الأثر في أعيان القرن الحادي عشر", en: "Khulasat al-Athar fi A'yan al-Qarn al-Hadi Ashar", by: ["al-Muhibbi", "المحبّي"], d: 1111, on: ["The 11th century", "القرن الحادي عشر"] },
  { c: [12, 12], ar: "سلك الدرر في أعيان القرن الثاني عشر", en: "Silk al-Durar fi A'yan al-Qarn al-Thani Ashar", by: ["al-Muradi", "المرادي"], d: 1206, on: ["The 12th century", "القرن الثاني عشر"] },
  { c: [13, 13], ar: "حلية البشر في تاريخ القرن الثالث عشر", en: "Hilyat al-Bashar fi Tarikh al-Qarn al-Thalith Ashar", by: ["Abd al-Razzaq al-Baytar", "عبد الرزّاق البيطار"], d: 1335, on: ["The 13th century", "القرن الثالث عشر"] },
];
