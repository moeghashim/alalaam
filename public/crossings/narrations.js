/* ALALAAM - a life told by its narrators, after the method of hadith.
   question -> positions (A, B, ...) -> reports. A report = first narrator + text (matn) + chains (isnad).
   chain = { b: book, v: [narrators after the first one, in order to the book] or null when the book gives no chain, p: volume/page }.
   The page never grades a report. It shows what a named scholar said about it, and what the reader can check. */
window.NARR = {
ibnmain: {
 books: {
  k: { n: ["Tarikh Baghdad","تاريخ بغداد"], a: ["al-Khatib al-Baghdadi, d. 463 AH","الخطيب البغدادي، ت ٤٦٣هـ"] },
  m: { n: ["Tahdhib al-Kamal","تهذيب الكمال"], a: ["al-Mizzi, d. 742 AH","المزّي، ت ٧٤٢هـ"] },
  d: { n: ["Siyar A'lam al-Nubala'","سير أعلام النبلاء"], a: ["al-Dhahabi, d. 748 AH","الذهبي، ت ٧٤٨هـ"] },
 },
 who: {
  duri: { n: ["Abbas al-Duri","عبّاس الدوري"], t: ["His student","تلميذه"] },
  ikh: { n: ["Ibn Abi Khaythama","ابن أبي خيثمة"], t: ["His student","تلميذه"] },
  fahm: { n: ["al-Husayn ibn Fahm","الحسين بن فهم"], t: ["Heard it from him","سمعه منه"] },
  zur: { n: ["Abu Zur'a al-Dimashqi","أبو زرعة الدمشقي"], t: ["Was present","كان حاضرًا"] },
  bukhari: { n: ["al-Bukhari","البخاري"], pid: "bukhari", t: ["His student","تلميذه"] },
  hub: { n: ["Hubaysh ibn Mubashshir","حبيش بن مبشّر"], t: ["al-Dhahabi calls him trustworthy","قال الذهبي: ثقة"] },
  tay: { n: ["Ahmad ibn Bishr al-Tayalisi","أحمد بن بشر الطيالسي"] },
  byus: { n: ["Muhammad ibn Yusuf al-Bukhari","محمد بن يوسف البخاري"], t: ["Was on the journey","كان في الرحلة"] },
  shah: { n: ["Ahmad ibn Shah","أحمد بن شاه"], t: ["Was on the journey","كان في الرحلة"] },
  kaz: { n: ["Ja'far ibn Kazal","جعفر بن كزال"], t: ["Was with him in Medina","كان معه في المدينة"] },
  yun: { n: ["Ibn Yunus","ابن يونس"], t: ["Historian of Egypt","مؤرّخ مصر"] },
  ijli: { n: ["al-Ijli","العجلي"] },
  anon: { n: ["An old clerk, not named","شيخ كاتب لم يُسمَّ"], t: ["Said that he was a cousin","ذكر أنه ابن عمّ له"], x: 1 },
  rush: { n: ["Dawud ibn Rushayd","داود بن رشيد"], t: ["Met him","لقيه"] },
  jtay: { n: ["Ja'far al-Tayalisi","جعفر الطيالسي"] },
  bakri: { n: ["Ibrahim al-Bakri","إبراهيم البكري"], t: ["Unknown to al-Dhahabi","لا يعرفه الذهبي"], x: 1 },
  asamm: { n: ["al-Asamm","الأصمّ"] }, hiri: { n: ["al-Hiri and al-Sayrafi","الحيري والصيرفي"] },
  hamza: { n: ["Hamza ibn al-Qasim","حمزة بن القاسم"] }, qaw: { n: ["Yusuf al-Qawwas","يوسف القوّاس"] }, khal: { n: ["al-Hasan al-Khallal","الحسن الخلّال"] },
  zaf: { n: ["al-Za'farani","الزعفراني"] }, razi: { n: ["Ali ibn al-Hasan al-Razi","علي بن الحسن الرازي"] }, saym: { n: ["al-Saymari","الصيمري"] },
  khut: { n: ["al-Khutabi","الخطبي"] }, rizq: { n: ["Ibn Rizq","ابن رزق"] },
  salm: { n: ["Ibn Salm","ابن سلم"] }, barq: { n: ["al-Barqani","البرقاني"] },
  bun: { n: ["Ishaq ibn Bunan","إسحاق بن بنان"] }, shaykh: { n: ["Abu al-Shaykh","أبو الشيخ"] }, nuaym: { n: ["Abu Nu'aym","أبو نعيم"] },
  salih: { n: ["Salih, his son","صالح ابنه"] }, hash: { n: ["Ali al-Hashimi","علي الهاشمي"] }, walid: { n: ["al-Walid ibn Bakr","الوليد بن بكر"] }, ham2: { n: ["Hamza ibn Muhammad","حمزة بن محمد"] },
  adi: { n: ["Ibn Adi","ابن عدي"] }, malini: { n: ["al-Malini","الماليني"] },
  marw: { n: ["Abu al-Abbas al-Marwazi","أبو العبّاس المروزي"] }, marz: { n: ["Ibn al-Marzuban","ابن المرزبان"] },
  tabari: { n: ["al-Tabari","الطبري"] }, muh: { n: ["Muhayb ibn Sulaym","مهيب بن سليم"] },
  bakr: { n: ["Bakr al-Sayrafi","بكر الصيرفي"] }, hakim: { n: ["al-Hakim","الحاكم"] }, munk: { n: ["al-Munkadiri","المنكدري"] },
  zub: { n: ["al-Zubayr al-Hafiz","الزبير الحافظ"] },
 },
 qs: [
 { id: "birth", h: ["158 AH","١٥٨هـ"], q: ["When was he born?","متى وُلد؟"], pos: { A: ["At the end of 158 AH","في آخر سنة ١٥٨هـ"] },
   r: [
    { w: "fahm", p: "A", ar: "سمعت يحيى بن معين يقول: ولدت في خلافة أبي جعفر سنة ثمان وخمسين ومائة في آخرها.", en: "I heard Yahya ibn Ma'in say: I was born in the caliphate of Abu Ja'far, at the end of the year 158.", c: [{b:"k",v:["khut","rizq"],p:"16/264"},{b:"m",v:null,p:"31/565"},{b:"d",v:null,p:"11/95"}] },
    { w: "zur", p: "A", ar: "سمعت أبا مسهر يسأل يحيى بن معين في سنة أربع عشرة ومئتين عن سنّه، فقال: أنا ابن ست وخمسين سنة.", en: "I heard Abu Mushir ask Yahya ibn Ma'in his age in the year 214. He said: I am fifty-six.", c: [{b:"m",v:null,p:"31/565"}] },
    { w: "ikh", p: "A", ar: "ولد يحيى بن معين سنة ثمان وخمسين ومائة.", en: "Yahya ibn Ma'in was born in the year 158.", c: [{b:"k",v:["zaf","razi","saym"],p:"16/276"},{b:"m",v:null,p:"31/565"},{b:"d",v:null,p:"11/76"}] } ],
   see: ["Two of these reports are his own words, heard by two different people. The numbers agree: 158 + 56 = 214.","خبران من هذه الأخبار من كلامه هو، سمعهما رجلان مختلفان. والحساب متّفق: ١٥٨ + ٥٦ = ٢١٤."] },

 { id: "father", h: ["Before 180 AH","قبل ١٨٠هـ"], q: ["What was his father's work?","ما عمل أبيه؟"], pos: { A: ["Clerk to Abdullah ibn Malik","كاتب لعبد الله بن مالك"], B: ["Head of the land tax in Rayy, and rich","على خراج الرَّي، وكان غنيًّا"], C: ["A conjurer from a village","مشعبذ من قرية"] },
   r: [
    { w: "ijli", p: "A", ar: "يحيى بن معين من أهل الأنبار على اثني عشر فرسخا من بغداد، كان أبوه كاتبا لعبد الله بن مالك.", en: "Yahya ibn Ma'in was from al-Anbar, twelve leagues from Baghdad. His father was a clerk to Abdullah ibn Malik.", c: [{b:"k",v:["salih","hash","walid","ham2"],p:"16/264–265"},{b:"m",v:null,p:"31/544"},{b:"d",v:null,p:"11/77"}] },
    { w: "anon", p: "B", ar: "كان معين على خراج الري فمات، فخلف لابنه يحيى ألف ألف درهم وخمسين ألف درهم، فأنفقه كله على الحديث حتى لم يبق له نعل يلبسه.", en: "Ma'in was over the land tax of Rayy. He died and left his son Yahya 1,050,000 dirhams. Yahya spent all of it on hadith, until he had no shoe to wear.", c: [{b:"k",v:["adi","malini"],p:"16/265"},{b:"m",v:["adi"],p:"31/547"},{b:"d",v:["adi"],p:"11/77"}] },
    { w: "rush", p: "C", ar: "أن والد ابن معين كان مشعبذا من قرية نحو الأنبار، يقال لها: نقيا.", en: "The father of Ibn Ma'in was a conjurer from a village near al-Anbar called Naqya.", c: [{b:"d",v:["marw","marz"],p:"11/77"}] } ],
   see: ["The famous story of the fortune and the missing shoe rests on one man, and nobody names him. In Siyar, the sum is one million, without the fifty thousand. Al-Khatib has the village of Naqya from al-Marwazi too, but he does not have the word conjurer.","قصة المال والنعل المشهورة تقوم على رجل واحد لم يُسمَّ. والمبلغ في السير ألف ألف، بلا الخمسين ألفًا. وعند الخطيب خبر قرية نقيا عن المروزي أيضًا، لكن ليس فيه كلمة «مشعبذ»."] },

 { id: "story", h: ["In Baghdad","في بغداد"], q: ["Did a storyteller mock him and Ahmad?","هل سخر قاصّ منه ومن أحمد؟"], pos: { A: ["Yes, in the Rusafa mosque","نعم، في مسجد الرصافة"] },
   r: [
    { w: "jtay", p: "A", ar: "صلى أحمد بن حنبل ويحيى ابن معين في مسجد الرصافة، فقام بين أيديهم قاص، فقال: حدثنا أحمد بن حنبل ويحيى بن معين… فقال: أنا يحيى بن معين وهذا أحمد بن حنبل ما سمعنا بهذا قط… قال: كأنه ليس في الدنيا يحيى بن معين وأحمد بن حنبل غيركما، كتبت عن سبعة عشر، أحمد بن حنبل ويحيى بن معين غيركما!", en: "Ahmad ibn Hanbal and Yahya ibn Ma'in prayed in the Rusafa mosque. A storyteller stood up in front of them and said: Ahmad ibn Hanbal and Yahya ibn Ma'in told us... Yahya said to him: I am Yahya, and this is Ahmad. We never heard this. The man said: As if there were no other Yahya and Ahmad in the world! I have written from seventeen of them.", c: [{b:"m",v:["bakri","zub","hakim"],p:"31/558–559"},{b:"d",v:["bakri","zub","hakim"],p:"11/86"}] } ],
   j: [{ w: ["al-Dhahabi","الذهبي"], ar: "هذه حكاية عجيبة، وراويها البكري لا أعرفه، فأخاف أن يكون وضعها.", en: "This is a strange story. I do not know its narrator al-Bakri, and I fear that he made it up.", p: "11/86" }],
   see: ["Two books tell it, but there is only one chain. The whole story passes through one man. This is why the number of books proves nothing.","يرويها كتابان، لكن السلسلة واحدة، والقصة كلها تمرّ برجل واحد. ولهذا لا يدلّ عدد الكتب على شيء."] },

 { id: "hajj", h: ["233 AH","٢٣٣هـ"], q: ["Did he die before the hajj, or on the way back?","أمات قبل الحجّ أم في رجوعه؟"], pos: { A: ["Before the hajj, on the way to Mecca","قبل الحجّ، وهو ذاهب إلى مكّة"], B: ["After the hajj, when he returned to Medina","بعد الحجّ، لمّا رجع إلى المدينة"] },
   r: [
    { w: "duri", p: "A", ar: "مات يحيى بن معين بالمدينة أيام الحج قبل أن يحج، وهو يريد مكة سنة ثلاث وثلاثين ومائتين.", en: "Yahya ibn Ma'in died in Medina in the days of the hajj, before he made it, when he was on his way to Mecca, in the year 233.", c: [{b:"k",v:["hamza","qaw","khal"],p:"16/274"},{b:"m",v:null,p:"31/565"},{b:"d",v:null,p:"11/91"}] },
    { w: "tay", p: "A", ar: "وهو حاج بالمدينة ذاهبا قبل أن يحج.", en: "He was a pilgrim in Medina, going, before he made the hajj.", c: [{b:"k",v:["salm","barq"],p:"16/275"},{b:"m",v:null,p:"31/565–566"}] },
    { w: "shah", p: "A", ar: "فلما قدموا فيد أهدي إلى يحيى فالوذج لم ينضج… فلم يعبأ بكلامنا، وأكله… إلى أن وصلنا إلى المدينة ولا نهوض به… ولم يكن لنا سبيل إلى المقام عليه لأجل الحج… وبتنا فلم يصبح حتى وصى ومات، فغسلناه ودفناه.", en: "At Fayd someone gave Yahya a sweet that was not cooked. He did not listen to us. He ate it and fell ill. When we reached Medina he could not get up. We could not stay with him because of the hajj. We slept, and before morning he had made his will and died. We washed him and buried him.", c: [{b:"d",v:["tabari"],p:"11/90"}] },
    { w: "hub", p: "B", ar: "فلما كان آخر حجة حجها خرج على المدينة ورجع على المدينة… فرأى في النوم هاتفا يهتف به: يا أبا زكريا، أترغب عن جواري؟ فلما أصبح قال لرفقائه: امضوا فإني راجع إلى المدينة… فأقام بها ثلاثا ثم مات.", en: "On his last hajj he went by Medina and came back by Medina. Then he left it. In a dream a voice called to him: Abu Zakariyya, do you not want to be my neighbour? In the morning he told his companions to go on, and he went back to Medina. He stayed three days and died.", c: [{b:"k",v:["bun","shaykh","nuaym"],p:"16/274"},{b:"d",v:["bun","shaykh","nuaym","k"],p:"11/84"}] } ],
   j: [{ w: ["al-Khatib","الخطيب"], ar: "الصحيح أن يحيى توفي في ذهابه قبل أن يحج.", en: "What is right is that Yahya died on his way there, before he made the hajj.", p: "16/274; Siyar 11/84" }],
   see: ["Every report about the day puts his death in Dhu al-Qa'da. That is the month before the hajj. So the story of the dream cannot be right about the time, even though its narrator is trusted.","كل خبر عن يوم وفاته يجعلها في ذي القعدة، وهو الشهر الذي قبل الحجّ. فلا يصحّ توقيت خبر المنام وإن كان راويه ثقة."] },

 { id: "day", h: ["Dhu al-Qa'da 233 AH","ذو القعدة ٢٣٣هـ"], q: ["On which day did he die?","في أيّ يوم مات؟"], pos: { A: ["Seven nights before the end of the month","لسبع ليال بقين"], B: ["Nine or seven nights before the end","لتسع أو لسبع ليال بقين"], C: ["Saturday, six nights before the end","يوم السبت، لستّ بقين"], D: ["In the night before Friday","ليلة الجمعة"] },
   r: [
    { w: "ikh", p: "A", ar: "ومات بمدينة رسول الله ﷺ لسبع ليال بقين من ذي القعدة سنة ثلاث وثلاثين ومائتين.", en: "He died in the city of the Messenger of God ﷺ, with seven nights left of Dhu al-Qa'da, in the year 233.", c: [{b:"k",v:["zaf","razi","saym"],p:"16/276"},{b:"m",v:null,p:"31/565"},{b:"d",v:null,p:"11/91"}] },
    { w: "tay", p: "B", ar: "لتسع أو لسبع ليال بقين من ذي القعدة سنة ثلاث وثلاثين ومائتين.", en: "With nine or seven nights left of Dhu al-Qa'da, in the year 233.", c: [{b:"k",v:["salm","barq"],p:"16/275"},{b:"m",v:null,p:"31/565–566"}] },
    { w: "yun", p: "C", ar: "وكانت وفاته بها يوم السبت لست إن بقين من ذي القعدة سنة ثلاث وثلاثين ومئتين.", en: "He died there on Saturday, with six nights left of Dhu al-Qa'da, in the year 233.", c: [{b:"m",v:null,p:"31/566"}] },
    { w: "byus", p: "D", ar: "كنت في الصحبة في طريق الحج مع يحيى بن معين، فدخلنا المدينة ليلة الجمعة ومات من ليلته… ودفن يوم الجمعة في شهر ذي القعدة.", en: "I was in the company of Yahya ibn Ma'in on the road to the hajj. We entered Medina in the night before Friday, and he died that same night. He was buried on Friday, in the month of Dhu al-Qa'da.", c: [{b:"m",v:["muh"],p:"31/566"},{b:"d",v:["muh"],p:"11/90–91"}] } ],
   see: ["A calculated calendar puts 23 Dhu al-Qa'da 233 on Friday 29 June 848. Seven nights are then left. So A and D fit together. Six nights left is a Saturday, as C says. The reports are one day apart at most, but a calculated date can also be wrong by a day.","بحسب التقويم المحسوب يوافق ٢٣ ذي القعدة ٢٣٣ يوم الجمعة ٢٩ يونيو ٨٤٨، ويبقى بعده سبع ليال. فيتّفق أ ود. وستّ ليال بقين توافق السبت كما في ج. فالفرق بين الأخبار يوم واحد على الأكثر، لكن الحساب نفسه قد يخطئ بيوم."] },

 { id: "age", h: ["233 AH","٢٣٣هـ"], q: ["How old was he?","كم كان عمره؟"], pos: { A: ["Seventy-five, and into his seventy-sixth year","استوفى خمسًا وسبعين ودخل في الستّ"], B: ["Seventy-seven, less about ten days","سبع وسبعون إلا نحو عشرة أيام"] },
   r: [
    { w: "ikh", p: "A", ar: "ولد يحيى بن معين سنة ثمان وخمسين ومائة، ومات… سنة ثلاث وثلاثين ومائتين، وقد استوفى خمسا وسبعين سنة، ودخل في الست.", en: "Yahya ibn Ma'in was born in the year 158 and died in the year 233. He had completed seventy-five years and entered the next.", c: [{b:"k",v:["zaf","razi","saym"],p:"16/276"},{b:"m",v:null,p:"31/565"},{b:"d",v:null,p:"11/91"}] },
    { w: "duri", p: "B", ar: "مات يحيى بن معين سنة ثلاث وثلاثين ومائتين، وكان قد بلغ سنه سبعا وسبعين إلا عشرة أيام أو نحوه.", en: "Yahya ibn Ma'in died in the year 233. He had reached seventy-seven, less ten days or about that.", c: [{b:"k",v:["asamm","hiri"],p:"16/275–276"},{b:"k",v:["hamza","qaw","khal"],p:"16/274"},{b:"m",v:null,p:"31/565"}] },
    { w: "bukhari", p: "B", ar: "مات بالمدينة سنة ثلاث وثلاثين ومئتين… وله سبع وسبعون سنة إلا نحوا من عشرة أيام.", en: "He died in Medina in the year 233, aged seventy-seven, less about ten days.", c: [{b:"m",v:null,p:"31/565"}] } ],
   j: [{ w: ["al-Khatib","الخطيب"], ar: "هكذا ذكر الدوري مبلغ سنه، والصحيح ما أخبرنا الصيمري…", en: "This is how al-Duri gives his age. What is right is what al-Saymari told us... (he then gives report A)", p: "16/276" }],
   see: ["B has two famous narrators. A has only one. Al-Khatib still chooses A, and the numbers support him: 233 − 158 = 75. He also said himself that he was born at the end of 158.","لجواب «ب» راويان مشهوران، ولجواب «أ» راوٍ واحد. ومع ذلك صحّح الخطيب «أ»، والحساب معه: ٢٣٣ − ١٥٨ = ٧٥. وقد قال هو نفسه إنه وُلد في آخر سنة ١٥٨."] },

 { id: "prayer", h: ["233 AH","٢٣٣هـ"], q: ["Who led the funeral prayer?","من صلّى عليه؟"], pos: { A: ["The governor of Medina","والي المدينة"], B: ["The chief of police","صاحب الشرطة"] },
   r: [
    { w: "duri", p: "A", ar: "وصلى عليه والي المدينة، وكلم الحزامي الوالي فأخرجوا له سرير النبي ﷺ فحمل عليه، فصلى عليه الوالي، ثم صلي عليه مرارا.", en: "The governor of Medina prayed over him. Al-Hizami spoke to the governor, and they brought out the bier of the Prophet ﷺ for him. He was carried on it. The governor prayed over him, and then people prayed over him many times.", c: [{b:"k",v:["hamza","qaw","khal"],p:"16/274"},{b:"m",v:null,p:"31/565"},{b:"d",v:null,p:"11/91"}] },
    { w: "ikh", p: "B", ar: "ودفن بالبقيع، وصلى عليه صاحب الشرطة.", en: "He was buried in al-Baqi', and the chief of police prayed over him.", c: [{b:"k",v:["zaf","razi","saym"],p:"16/276"},{b:"m",v:null,p:"31/565"}] } ],
   see: ["None of the three books chooses between them. Al-Duri says that people prayed over him many times, so both can be true. Al-Dhahabi quotes Ibn Abi Khaythama on the burial but leaves out the chief of police.","لا يرجّح أيّ من الكتب الثلاثة بينهما. ويذكر الدوري أنه صُلّي عليه مرارًا، فقد يصحّ الخبران. ونقل الذهبي خبر الدفن عن ابن أبي خيثمة وترك ذكر صاحب الشرطة."] },

 { id: "bier", h: ["233 AH","٢٣٣هـ"], q: ["Was he carried on the Prophet's bier, or washed on it?","أحُمل على سرير النبي ﷺ أم غُسل عليه؟"], pos: { A: ["Carried on it","حُمل عليه"], B: ["Washed on it","غُسل عليه"] },
   r: [
    { w: "kaz", p: "A", ar: "كنت مع يحيى بن معين بالمدينة، فمرض مرضه الذي مات فيه، وتوفي بالمدينة، فحمل على سرير رسول الله ﷺ ورجل ينادي بين يديه: هذا الذي كان ينفي الكذب عن حديث رسول الله ﷺ.", en: "I was with Yahya ibn Ma'in in Medina. He fell ill with the illness that killed him, and he died there. He was carried on the bier of the Messenger of God ﷺ. A man called out in front of him: This is the man who kept lies away from the hadith of the Messenger of God ﷺ.", c: [{b:"k",v:["bakr","hakim","munk"],p:"16/275"},{b:"m",v:null,p:"31/567"},{b:"d",v:null,p:"11/95"}] },
    { w: "duri", p: "A", ar: "فأخرجوا له سرير النبي ﷺ فحمل عليه.", en: "They brought out the bier of the Prophet ﷺ for him, and he was carried on it.", c: [{b:"k",v:["hamza","qaw","khal"],p:"16/274"},{b:"m",v:null,p:"31/565"},{b:"d",v:null,p:"11/91"}] },
    { w: "hub", p: "A", ar: "فحمل على أعواد النبي ﷺ وصلى عليه الناس، وجعلوا يقولون: هذا الذاب عن رسول الله ﷺ الكذب.", en: "He was carried on the boards of the Prophet ﷺ, and the people prayed over him. They said: This is the man who defended the Messenger of God ﷺ from lies.", c: [{b:"k",v:["bun","shaykh","nuaym"],p:"16/274"},{b:"d",v:["bun","shaykh","nuaym","k"],p:"11/84"}] },
    { w: "byus", p: "B", ar: "وجاءت بنو هاشم فقالوا: نخرج له الأعواد التي غسل عليها النبي ﷺ. فكره العامة ذلك، وكثر الكلام… فأخرج الأعواد، وغسل عليها.", en: "The Banu Hashim came and said: We will bring out for him the boards on which the Prophet ﷺ was washed. The people did not like this, and there was much talk. Then the boards were brought out, and he was washed on them.", c: [{b:"m",v:["muh"],p:"31/566"},{b:"d",v:["muh"],p:"11/90–91"}] },
    { w: "bukhari", p: "B", ar: "وغسل على أعواد النبي ﷺ.", en: "He was washed on the boards of the Prophet ﷺ.", c: [{b:"m",v:null,p:"31/565"}] } ],
   see: ["Both answers have a man who was there. The books do not choose. All five reports agree on the main point: the city gave him an honour that belonged to the Prophet's family.","في كل جواب رجل كان حاضرًا، ولا ترجّح الكتب بينهما. وتتّفق الأخبار الخمسة على الأصل: أن المدينة أكرمته بشيء من آثار النبي ﷺ."] },
 ] },
};
