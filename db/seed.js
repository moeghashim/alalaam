/* The 12 books that the site already had (public/about/books.js), for the first start of the database. After that, the admin area is the only place to change them.
   Nobody has compared any of them with the books yet, so checked stays 0. */
const READ = `'We took reports from this book for the life of Yahya ibn Ma''in. The centuries are approximate.'`;
const GUESS = `'From the AI assistant''s own knowledge. Never compared with Shamela.'`;
export const SEED = [
  `insert into work (id, title_ar, title_en, author_ar, author_en, author_died_ah, about_ar, about_en, status, names_first, on_site, details_from) values
    (1, 'تاريخ بغداد', 'Tarikh Baghdad', 'الخطيب البغدادي', 'al-Khatib al-Baghdadi', 463, 'أهل بغداد ومن وردها', 'People who lived in Baghdad or came to it', 'used', 0, 1, ${READ}),
    (2, 'تهذيب الكمال في أسماء الرجال', 'Tahdhib al-Kamal fi Asma'' al-Rijal', 'المزّي', 'al-Mizzi', 742, 'رواة الكتب الستة', 'Narrators in the six hadith books', 'used', 0, 1, ${READ}),
    (3, 'سير أعلام النبلاء', 'Siyar A''lam al-Nubala''', 'الذهبي', 'al-Dhahabi', 748, 'أعلام نحو سبعة قرون. ونبدأ بجمع أسمائه كلها.', 'Great figures of about seven centuries. We take all its names first.', 'used', 1, 1, ${READ}),
    (4, 'الإصابة في تمييز الصحابة', 'al-Isaba fi Tamyiz al-Sahaba', 'ابن حجر العسقلاني', 'Ibn Hajar al-Asqalani', 852, 'الصحابة', 'The Companions of the Prophet', 'planned', 0, 1, ${GUESS}),
    (5, 'عيون الأنباء في طبقات الأطباء', '''Uyun al-Anba'' fi Tabaqat al-Atibba''', 'ابن أبي أصيبعة', 'Ibn Abi Usaybi''a', 668, 'الأطباء', 'Physicians', 'planned', 0, 1, ${GUESS}),
    (6, 'معجم الأدباء', 'Mu''jam al-Udaba''', 'ياقوت الحموي', 'Yaqut al-Hamawi', 626, 'الأدباء والشعراء واللغويون', 'Writers, poets and language scholars', 'planned', 0, 1, ${GUESS}),
    (7, 'الدرر الكامنة في أعيان المائة الثامنة', 'al-Durar al-Kamina fi A''yan al-Mi''a al-Thamina', 'ابن حجر العسقلاني', 'Ibn Hajar al-Asqalani', 852, 'القرن الثامن', 'The 8th century', 'planned', 0, 1, ${GUESS}),
    (8, 'الضوء اللامع لأهل القرن التاسع', 'al-Daw'' al-Lami'' li-Ahl al-Qarn al-Tasi''', 'السخاوي', 'al-Sakhawi', 902, 'القرن التاسع', 'The 9th century', 'planned', 0, 1, ${GUESS}),
    (9, 'الكواكب السائرة بأعيان المئة العاشرة', 'al-Kawakib al-Sa''ira bi-A''yan al-Mi''a al-Ashira', 'نجم الدين الغزّي', 'Najm al-Din al-Ghazzi', 1061, 'القرن العاشر', 'The 10th century', 'planned', 0, 1, ${GUESS}),
    (10, 'خلاصة الأثر في أعيان القرن الحادي عشر', 'Khulasat al-Athar fi A''yan al-Qarn al-Hadi Ashar', 'المحبّي', 'al-Muhibbi', 1111, 'القرن الحادي عشر', 'The 11th century', 'planned', 0, 1, ${GUESS}),
    (11, 'سلك الدرر في أعيان القرن الثاني عشر', 'Silk al-Durar fi A''yan al-Qarn al-Thani Ashar', 'المرادي', 'al-Muradi', 1206, 'القرن الثاني عشر', 'The 12th century', 'planned', 0, 1, ${GUESS}),
    (12, 'حلية البشر في تاريخ القرن الثالث عشر', 'Hilyat al-Bashar fi Tarikh al-Qarn al-Thalith Ashar', 'عبد الرزّاق البيطار', 'Abd al-Razzaq al-Baytar', 1335, 'القرن الثالث عشر', 'The 13th century', 'planned', 0, 1, ${GUESS})`,
  // the centuries that each book covers, first to last. Not rated yet
  `insert into work_century (work_id, century) with recursive n(c) as (select 1 union all select c + 1 from n where c < 15), span(id, a, b) as (values (1, 2, 5), (2, 1, 3), (3, 1, 7), (4, 1, 1), (5, 1, 7), (6, 1, 7), (7, 8, 8), (8, 9, 9), (9, 10, 10), (10, 11, 11), (11, 12, 12), (12, 13, 13))
    select id, c from span join n on c between a and b`,
  // Shamela number of Siyar A'lam al-Nubala': from the earlier plan. The other numbers are not known yet
  `insert into edition (work_id, origin_key) select id, case when names_first = 1 then '10906' else '' end from work`,
];
