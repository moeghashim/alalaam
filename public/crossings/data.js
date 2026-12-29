/* ALALAAM - Crossings data.
   The unit is the STAY: one person, one city, a first year and a last year.
   stay = [city, from, to, approx]   approx: "a" first year estimated, "b" last year estimated, "ab" both, "" both from a source.
   gap  = years where the place is not known for certain.
   tie  = a relationship that a source records. Shared time alone never creates a tie. */
(function () {
  const T = (en, ar) => ({ en, ar });

  const CITIES = { // ordered west to east
    cordoba: T("Cordoba", "قرطبة"), toledo: T("Toledo", "طليطلة"), kairouan: T("Kairouan", "القيروان"), constantinople: T("Constantinople", "القسطنطينية"),
    fustat: T("Fustat (Cairo)", "الفسطاط (القاهرة)"), damascus: T("Damascus", "دمشق"), homs: T("Homs", "حمص"), manbij: T("Manbij", "منبج"),
    raqqa: T("Raqqa", "الرقّة"), medina: T("Medina", "المدينة"), mecca: T("Mecca", "مكّة"), sanaa: T("Sanaa", "صنعاء"), yemen: T("Yemen", "اليمن"),
    mosul: T("Mosul", "الموصل"), samarra: T("Samarra", "سامرّاء"), baghdad: T("Baghdad", "بغداد"), kufa: T("Kufa", "الكوفة"), hira: T("al-Hira", "الحيرة"),
    basra: T("Basra", "البصرة"), gondeshapur: T("Gondeshapur", "جنديسابور"), rayy: T("Rayy", "الرَّي"), persia: T("Persia", "فارس"),
    nishapur: T("Nishapur", "نيسابور"), merv: T("Merv", "مرو"), bukhara: T("Bukhara", "بخارى"), samarkand: T("near Samarkand", "قرب سمرقند"),
  };

  const FIELDS = {
    poet: T("Poet", "شاعر"), writer: T("Prose writer", "أديب"), philosopher: T("Philosopher", "فيلسوف"), theologian: T("Theologian", "متكلّم"),
    scientist: T("Scientist", "رياضي وفلكي"), physician: T("Physician", "طبيب"), jurist: T("Jurist", "فقيه"), hadith: T("Hadith scholar", "محدّث"),
    grammarian: T("Language scholar", "لغوي"), musician: T("Musician", "موسيقي"), ruler: T("Caliph", "خليفة"),
  };

  const W = (p) => "https://en.wikipedia.org/wiki/" + p;
  const SRC = {
    nuwas1: ["The Diwan of Abu Nuwas, Encyclopedia.com", "https://encyclopedia.com/arts/culture-magazines/diwan-abu-nuwas"],
    nuwas3: ["Abu Nuwas, Wikipedia", W("Abu_Nuwas")],
    nuwas2: ["Abu Nawwas, Arab World Books", "https://www.arabworldbooks.com/public/en/authors/abu-nawwas"],
    tammam1: ["Abu Tammam, Wikipedia", W("Abu_Tammam")],
    tammam2: ["Ode on the Conquest of Amorium, Encyclopedia.com", "https://www.encyclopedia.com/arts/culture-magazines/ode-conquest-amorium"],
    tammam3: ["Abū Tammām, Encyclopædia Universalis", "https://www.universalis.fr/encyclopedie/abu-tammam/"],
    buhturi1: ["Buhturi, Wikipedia", W("Buhturi")],
    buhturi2: ["Chapter on al-Buhturi and al-Mutanabbi, Project MUSE", "https://muse.jhu.edu/books/9780815650959/9780815650959-15.pdf"],
    ghazal1: ["Al-Ghazal, Wikipedia", W("Al-Ghazal")],
    ghazal2: ["Travelers of Al-Andalus IV: al-Ghazal, AramcoWorld", "https://www.aramcoworld.com/Articles/July-2015/Travelers-of-Al-Andalus-Part-IV-al-Ghazal-From"],
    fadl: ["Fadl al-Sha'irah, Wikipedia", W("Fadl_al-Sha%27irah")],
    jahiz1: ["Al-Jahiz, Wikipedia", W("Al-Jahiz")],
    jahiz2: ["Al-Jahiz and The Book of Animals, MOHA", "https://moha.center/?p=2869"],
    jahiz3: ["Abu Uthman al-Jahiz, Encyclopedia.com", "https://www.encyclopedia.com/history/news-wires-white-papers-and-books/abu-uthman-al-jahiz"],
    jahiz4: ["Al Jahiz, Gulf News", "https://gulfnews.com/general/the-father-of-the-theory-of-evolution-1.1079209"],
    kindi1: ["Kindī, Biographical Encyclopedia of Astronomers", "https://islamsci.mcgill.ca/RASI/BEA/Kindi_BEA.pdf"],
    kindi2: ["Al-Kindi, MacTutor", "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Kindi"],
    kindi3: ["Al-Kindi, Dictionary of Scientific Biography", "https://mathshistory.st-andrews.ac.uk/DSB/Al-Kindi.pdf"],
    nazzam1: ["Al-Nazzam, Encyclopedia.com", "https://encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/nazzam-al-782-c-840"],
    nazzam2: ["Abū Esḥāq Naẓẓām, Encyclopædia Iranica", "https://www.iranicaonline.org/?p=4694"],
    musa1: ["Banū Mūsā, Wikipedia", W("Ban%C5%AB_M%C5%ABs%C4%81_brothers")],
    musa2: ["Banū Mūsā, Encyclopædia Iranica", "https://www.iranicaonline.org/?p=6701"],
    farghani: ["Al-Farghani, Encyclopedia.com", "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/al-farghan"],
    farghani2: ["Farghānī, Biographical Encyclopedia of Astronomers", "https://islamsci.mcgill.ca/RASI/BEA/Farghani_BEA.htm"],
    hunayn1: ["Hunayn ibn Ishaq, Dictionary of Scientific Biography", "https://mathshistory.st-andrews.ac.uk/DSB/Hunayn.pdf"],
    hunayn2: ["Hunayn ibn Ishaq, HITRADE, Ca' Foscari", "https://open.unive.it/hitrade/books/AprimHunayn.pdf"],
    masawayh: ["Masawaiyh, Wikipedia", W("Masawaiyh")],
    jibril: ["Jabril ibn Bukhtishu, Wikipedia", W("Jabril_ibn_Bukhtishu")],
    shafii1: ["Al-Shafi'i, Wikipedia", W("Al-Shafi%27i")],
    shafii2: ["Al-Shafi'i, Encyclopedia.com", "https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/shafii-al"],
    shaybani: ["Muhammad al-Shaybani, Wikipedia", W("Muhammad_al-Shaybani")],
    laythi1: ["Yahya ibn Yahya al-Laythi, Wikipedia", W("Yahya_ibn_Yahya_al-Laythi")],
    laythi2: ["Yahya ibn Yahya, Tartib al-Madarik (translation)", "https://aishabewley.org/mad9"],
    hanbal1: ["A brief biography of Imam Ahmad, IslamQA", "https://islamqa.info/en/answers/153333"],
    hanbal3: ["Ahmad ibn Hanbal, Wikipedia", W("Ahmad_ibn_Hanbal")],
    hanbal2: ["Ahmad ibn Hanbal, IslamOnline", "https://islamonline.net/en/ahmad-ibn-hanbal-imam-of-ahl-as-sunnah/"],
    main2: ["al-Khatib al-Baghdadi, Tarikh Baghdad, vol. 16, pp. 263–276", ""],
    main3: ["al-Mizzi, Tahdhib al-Kamal, vol. 31, pp. 543–568", ""],
    main: ["al-Dhahabi, Siyar A'lam al-Nubala', vol. 11, pp. 71–95", ""],
    bukhari1: ["The life and travels of Imam Bukhārī (map project)", "https://map-bukhari-project.netlify.app"],
    bukhari2: ["Muhammad al-Bukhari, Wikipedia", W("Muhammad_al-Bukhari")],
    sibawayh1: ["Sibawayh, Wikipedia", W("Sibawayh")],
    sibawayh2: ["The Greek death of Sībawayhi, Cambridge", "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/C8835A0E868FCC1CC496978766678CF2/S0041977X22000593a.pdf/the-greek-death-of-sibawayhi-and-the-origins-of-arabic-grammar.pdf"],
    kisai: ["Al-Kisa'i, Wikipedia", W("Al-Kisa%27i")],
    asmai: ["Al-Asma'i, Wikipedia", W("Al-Asma%27i")],
    ishaq: ["Ishaq al-Mawsili, Wikipedia", W("Ishaq_al-Mawsili")],
    ziryab1: ["Ziryab, Wikipedia", W("Ziryab")],
    ziryab2: ["Ziryab, Real Academia de la Historia", "https://dbe.rah.es/biografias/97975/ziryab"],
    arib: ["Arib al-Ma'muniyya, Wikipedia", W("Arib_al-Ma%27muniyya")],
  };

  const P = {};
  const add = (id, field, name, life, bio, stays, src, more) => (P[id] = Object.assign({ id, field, name, life, bio, stays, src, gaps: [], out: {} }, more || {}));

  add("abutammam", "poet", T("Abu Tammam", "أبو تمّام"), [804, 845, "a"],
    T("He grew up near Damascus, tried his luck in Egypt, and became the great praise poet of the caliph al-Mu'tasim.", "نشأ قرب دمشق، وجرّب حظّه في مصر، ثم صار شاعر المديح الأكبر عند الخليفة المعتصم."),
    [["damascus", 804, 820, "ab"], ["fustat", 820, 829, "ab"], ["baghdad", 833, 838, "b"], ["samarra", 838, 842, "b"], ["homs", 842, 843, "ab"], ["mosul", 843, 845, "a"]],
    ["tammam1", "tammam2", "tammam3"],
    { gaps: [[829, 833, T("Back in Syria, then Mosul. The cities and years are not certain.", "عاد إلى الشام ثم الموصل. المدن والسنوات غير مؤكّدة.")]], out: { teacher: [T("Dik al-Jinn", "ديك الجن")] } });

  add("abunuwas", "poet", T("Abu Nuwas", "أبو نواس"), [756, 814, "ab"],
    T("He learned poetry in Basra and Kufa. Then he became the most famous voice of Baghdad.", "تعلّم الشعر في البصرة والكوفة، ثم صار أشهر أصوات بغداد."),
    [["basra", 762, 776, "ab"], ["kufa", 776, 786, "a"], ["baghdad", 786, 805, "b"], ["fustat", 805, 806, "ab"], ["baghdad", 806, 814, "a"]],
    ["nuwas1", "nuwas2", "nuwas3"], { out: { teacher: [T("Waliba ibn al-Hubab", "والبة بن الحباب"), T("Khalaf al-Ahmar", "خلف الأحمر")] } });

  add("buhturi", "poet", T("al-Buhturi", "البحتري"), [821, 897, ""],
    T("A poet from northern Syria. Abu Tammam helped him to start. He then praised six caliphs.", "شاعر من شمال الشام، أعانه أبو تمّام في بدايته، ثم مدح ستة خلفاء."),
    [["manbij", 821, 842, "b"], ["homs", 842, 843, "ab"], ["samarra", 848, 892, "ab"]],
    ["buhturi1", "buhturi2"], { gaps: [[843, 848, T("On the road in search of a patron. The places are not recorded here.", "في الطريق بحثًا عن راعٍ. الأماكن غير مسجّلة هنا.")]] });

  add("ghazal", "poet", T("al-Ghazal", "يحيى الغزال"), [770, 864, "ab"],
    T("Poet and diplomat of Cordoba. The emir sent him to the Byzantine emperor in Constantinople.", "شاعر قرطبة ودبلوماسيّها. أرسله الأمير إلى إمبراطور الروم في القسطنطينية."),
    [["cordoba", 800, 832, "ab"], ["constantinople", 839, 840, "a"], ["cordoba", 840, 864, "b"]],
    ["ghazal1", "ghazal2"], { gaps: [[832, 839, T("After his satire on Ziryab. One account sends him to Iraq for a short exile.", "بعد هجائه لزرياب. تقول رواية إنه نُفي مدة قصيرة إلى العراق.")]] });

  add("fadl", "poet", T("Fadl al-Sha'ira", "فضل الشاعرة"), [825, 871, "ab"],
    T("Poet at the court of al-Mutawakkil in Samarra. Her collected poems filled twenty pages.", "شاعرة بلاط المتوكّل في سامرّاء. بلغ ديوانها عشرين ورقة."),
    [["samarra", 847, 871, "ab"]], ["fadl"], { out: { student: [T("Farida", "فريدة")] } });

  add("jahiz", "writer", T("al-Jahiz", "الجاحظ"), [776, 868, ""],
    T("The master of Arabic prose. He wrote on animals, rhetoric, misers and theology.", "إمام النثر العربي. كتب في الحيوان والبيان والبخلاء والكلام."),
    [["basra", 776, 816, ""], ["baghdad", 816, 836, "b"], ["samarra", 836, 861, "a"], ["basra", 861, 868, ""]],
    ["jahiz1", "jahiz2", "jahiz3", "jahiz4"], { out: { teacher: [T("Abu Ubayda", "أبو عبيدة"), T("Abu Zayd al-Ansari", "أبو زيد الأنصاري")] } });

  add("kindi", "philosopher", T("al-Kindi", "الكندي"), [801, 873, "ab"],
    T("The first philosopher of the Arabs. He also wrote on music, medicine and secret codes.", "فيلسوف العرب الأول. كتب أيضًا في الموسيقى والطب واستخراج المعمّى."),
    [["kufa", 801, 818, "ab"], ["baghdad", 818, 836, "ab"], ["samarra", 836, 842, "ab"], ["baghdad", 842, 873, "ab"]],
    ["kindi1", "kindi2", "kindi3"], { out: { student: [T("Abu Ma'shar", "أبو معشر"), T("al-Sarakhsi", "السرخسي")] } });

  add("nazzam", "theologian", T("al-Nazzam", "النظّام"), [782, 836, "ab"],
    T("A bold theologian of the Mu'tazila, and a poet. He taught al-Jahiz.", "متكلّم معتزلي جريء، وشاعر. علّم الجاحظ."),
    [["basra", 782, 820, "ab"], ["baghdad", 820, 836, "ab"]], ["nazzam1", "nazzam2"], { out: { teacher: [T("Abu al-Hudhayl al-Allaf", "أبو الهذيل العلّاف")] } });

  add("kw", "scientist", T("al-Khwarizmi", "الخوارزمي"), [780, 850, "ab"],
    T("He gave algebra its name. He worked in Baghdad for al-Ma'mun.", "أعطى علم الجبر اسمه. عمل في بغداد للمأمون."),
    [["baghdad", 819, 850, "ab"]], ["kindi2", "musa1"], { gaps: [[780, 819, T("No source tells us where he was before Baghdad.", "لا يذكر مصدر أين كان قبل بغداد.")]] });

  add("banumusa", "scientist", T("The Banu Musa", "بنو موسى"), [803, 873, "a"],
    T("Three brothers: engineers, geometers and patrons of translation. The years here follow the eldest, Muhammad.", "ثلاثة إخوة: مهندسون ورياضيون ورعاة للترجمة. السنوات هنا لأكبرهم محمد."),
    [["baghdad", 819, 850, "ab"], ["samarra", 850, 861, "ab"], ["baghdad", 861, 873, "a"]],
    ["musa1", "musa2", "farghani"], { gaps: [[803, 819, T("Children at al-Ma'mun's court. The place is not certain.", "أطفال في كنف المأمون. المكان غير مؤكّد.")]], out: { student: [T("Thabit ibn Qurra", "ثابت بن قرّة")] } });

  add("farghani", "scientist", T("al-Farghani", "الفرغاني"), [800, 870, "ab"],
    T("Astronomer. He explained Ptolemy to Arabic readers, and he built the Nilometer near Cairo.", "فلكي. شرح بطليموس لقرّاء العربية، وبنى مقياس النيل."),
    [["baghdad", 819, 856, "ab"], ["fustat", 856, 870, "ab"]], ["farghani", "farghani2"], {});

  add("ibnfirnas", "scientist", T("Abbas ibn Firnas", "عبّاس بن فرناس"), [810, 887, "a"],
    T("Inventor and poet of Cordoba. He is remembered for an attempt to fly.", "مخترع وشاعر من قرطبة. يُذكر بمحاولته الطيران."),
    [["cordoba", 825, 887, "a"]], ["ziryab2"], {});

  add("hunayn", "physician", T("Hunayn ibn Ishaq", "حنين بن إسحاق"), [808, 873, ""],
    T("Physician and the best translator of his time, from Greek to Syriac and Arabic.", "طبيب وأبرع مترجمي عصره من اليونانية إلى السريانية والعربية."),
    [["hira", 808, 823, "b"], ["baghdad", 823, 824, "ab"], ["baghdad", 826, 847, "b"], ["samarra", 847, 861, "ab"], ["baghdad", 861, 873, "a"]],
    ["hunayn1", "hunayn2"], { gaps: [[824, 826, T("Two years away to learn Greek, in Alexandria or in Byzantium.", "سنتان بعيدًا لتعلّم اليونانية، في الإسكندرية أو بلاد الروم.")]], out: { student: [T("Hubaysh", "حبيش"), T("Isa ibn Yahya", "عيسى بن يحيى"), T("Ishaq ibn Hunayn", "إسحاق بن حنين")] } });

  add("masawayh", "physician", T("Ibn Masawayh", "ابن ماسويه"), [777, 857, ""],
    T("Physician to four caliphs and director of a hospital in Baghdad.", "طبيب أربعة خلفاء ومدير بيمارستان في بغداد."),
    [["gondeshapur", 777, 795, "b"], ["baghdad", 795, 836, "ab"], ["samarra", 836, 857, "a"]], ["masawayh"], {});

  add("jibril", "physician", T("Jibril ibn Bukhtishu", "جبريل بن بختيشوع"), [760, 828, "a"],
    T("From a family of court physicians. He treated Harun al-Rashid and then al-Ma'mun.", "من أسرة أطباء البلاط. عالج هارون الرشيد ثم المأمون."),
    [["baghdad", 791, 828, ""]], ["jibril"], { out: { teacher: [T("Bukhtishu II, his father", "بختيشوع، والده")] } });

  add("malik", "jurist", T("Malik ibn Anas", "مالك بن أنس"), [711, 795, "a"],
    T("The great jurist of Medina. Students came to him from Cordoba to Khurasan.", "فقيه المدينة الأكبر. رحل إليه الطلاب من قرطبة إلى خراسان."),
    [["medina", 711, 795, "a"]], ["shafii2", "laythi2"], {});

  add("shaybani", "jurist", T("al-Shaybani", "محمد بن الحسن الشيباني"), [749, 805, ""],
    T("He wrote down the law of the school of Abu Hanifa. He was judge in Raqqa.", "دوّن فقه مدرسة أبي حنيفة، وتولّى قضاء الرقّة."),
    [["baghdad", 775, 796, "ab"], ["raqqa", 796, 803, "a"], ["baghdad", 803, 804, "b"], ["rayy", 804, 805, "a"]], ["shaybani"], { out: { teacher: [T("Abu Hanifa", "أبو حنيفة"), T("Abu Yusuf", "أبو يوسف")] } });

  add("shafii", "jurist", T("al-Shafi'i", "الشافعي"), [767, 820, ""],
    T("Founder of a school of law. He moved between Medina, Baghdad, Mecca and Egypt.", "مؤسّس مذهب فقهي. تنقّل بين المدينة وبغداد ومكّة ومصر."),
    [["mecca", 769, 787, "b"], ["medina", 787, 795, "a"], ["yemen", 796, 803, "a"], ["raqqa", 803, 803, ""], ["baghdad", 803, 804, ""], ["mecca", 804, 810, ""], ["baghdad", 810, 814, ""], ["fustat", 814, 820, ""]],
    ["shafii1", "shafii2"], { out: { teacher: [T("Muslim al-Zanji", "مسلم الزنجي")] } });

  add("laythi", "jurist", T("Yahya al-Laythi", "يحيى الليثي"), [769, 848, "a"],
    T("He took Malik's book, the Muwatta', from Medina to al-Andalus.", "حمل موطّأ مالك من المدينة إلى الأندلس."),
    [["medina", 795, 795, ""], ["cordoba", 796, 818, "a"], ["toledo", 818, 821, "b"], ["cordoba", 821, 848, "a"]], ["laythi1", "laythi2"], { out: { teacher: [T("Ziyad Shabtun", "زياد شبطون"), T("al-Layth ibn Sa'd", "الليث بن سعد")] } });

  add("hanbal", "hadith", T("Ahmad ibn Hanbal", "أحمد بن حنبل"), [780, 855, ""],
    T("The scholar of hadith who refused the caliph's doctrine and was flogged for it.", "المحدّث الذي رفض عقيدة الخليفة فجُلد لأجلها."),
    [["baghdad", 780, 802, ""], ["basra", 802, 803, "b"], ["mecca", 805, 806, "ab"], ["baghdad", 806, 814, "a"], ["mecca", 814, 814, ""], ["sanaa", 814, 815, "b"], ["baghdad", 816, 855, "a"]],
    ["hanbal1", "hanbal2", "hanbal3"], { gaps: [[803, 805, T("Study journeys to Kufa and the Hijaz. The order is not certain.", "رحلات علم إلى الكوفة والحجاز. ترتيبها غير مؤكّد.")]], out: { teacher: [T("Sufyan ibn Uyayna", "سفيان بن عيينة"), T("Abd al-Razzaq al-San'ani", "عبد الرزّاق الصنعاني")] } });

  add("ibnmain", "hadith", T("Yahya ibn Ma'in", "يحيى بن معين"), [775, 848, ""],
    T("The critic who judged which hadith narrators could be trusted.", "الناقد الذي حكم على ثقة رواة الحديث."),
    [["baghdad", 775, 814, "b"], ["mecca", 814, 814, ""], ["sanaa", 814, 815, "b"], ["baghdad", 816, 848, "a"], ["medina", 848, 848, ""]], ["main2", "main3", "main", "hanbal1"], { out: { teacher: [T("Abd al-Razzaq al-San'ani", "عبد الرزّاق الصنعاني")] } });

  add("bukhari", "hadith", T("al-Bukhari", "البخاري"), [810, 870, ""],
    T("Compiler of the most trusted hadith collection. He travelled for about forty years.", "جامع أصحّ كتب الحديث. رحل نحو أربعين سنة."),
    [["bukhara", 810, 825, ""], ["baghdad", 825, 825, ""], ["mecca", 825, 826, "b"], ["medina", 827, 827, "b"], ["basra", 834, 837, "ab"], ["nishapur", 837, 840, "ab"], ["bukhara", 840, 841, "b"], ["nishapur", 848, 851, "ab"], ["basra", 858, 862, "a"], ["baghdad", 862, 862, ""], ["rayy", 863, 863, "a"], ["nishapur", 864, 867, ""], ["samarkand", 870, 870, ""]],
    ["bukhari1", "bukhari2"], { gaps: [[827, 834, T("Syria, Palestine and Egypt. He visited Baghdad at least eight times, but most visits have no date.", "الشام وفلسطين ومصر. زار بغداد ثماني مرات على الأقل، وأكثرها بلا تاريخ.")], [841, 848, T("The places are not certain.", "الأماكن غير مؤكّدة.")], [851, 858, T("Khurasan. In Baghlan, al-Tirmidhi studied with him.", "خراسان. وفي بغلان درس عليه الترمذي.")], [867, 870, T("He finished his great book in Farabr.", "أتمّ كتابه الكبير في فربر.")]], out: { teacher: [T("Ali ibn al-Madini", "علي بن المديني"), T("Ishaq ibn Rahwayh", "إسحاق بن راهويه")], student: [T("Muslim ibn al-Hajjaj", "مسلم بن الحجّاج"), T("al-Tirmidhi", "الترمذي")] } });

  add("sibawayh", "grammarian", T("Sibawayh", "سيبويه"), [760, 796, "ab"],
    T("He wrote the first great book of Arabic grammar. He lost one famous debate in Baghdad.", "كتب أول كتاب جامع في النحو. خسر مناظرة شهيرة في بغداد."),
    [["basra", 775, 793, "ab"], ["baghdad", 793, 793, "ab"], ["persia", 794, 796, "ab"]], ["sibawayh1", "sibawayh2"], { out: { teacher: [T("al-Khalil ibn Ahmad", "الخليل بن أحمد"), T("Yunus ibn Habib", "يونس بن حبيب")], student: [T("al-Akhfash", "الأخفش")] } });

  add("kisai", "grammarian", T("al-Kisa'i", "الكسائي"), [737, 805, "a"],
    T("Leader of the Kufa school of grammar and tutor to the caliph's sons.", "إمام نحو الكوفة ومؤدّب أبناء الخليفة."),
    [["baghdad", 780, 804, "ab"], ["rayy", 804, 805, "a"]], ["kisai", "sibawayh2", "shaybani"], { out: { student: [T("al-Farra'", "الفرّاء")] } });

  add("asmai", "grammarian", T("al-Asma'i", "الأصمعي"), [740, 828, ""],
    T("He knew the poetry of the desert by heart. He taught the caliph's sons.", "حفظ شعر البادية عن ظهر قلب، وأدّب أبناء الخليفة."),
    [["basra", 740, 790, "b"], ["baghdad", 790, 809, "ab"], ["basra", 809, 828, "a"]], ["asmai"], {});

  add("ishaq", "musician", T("Ishaq al-Mawsili", "إسحاق الموصلي"), [767, 850, ""],
    T("The leading musician of Baghdad. He served six caliphs.", "كبير موسيقيي بغداد. خدم ستة خلفاء."),
    [["baghdad", 770, 850, "a"]], ["ishaq"], { out: { teacher: [T("Ibrahim al-Mawsili, his father", "إبراهيم الموصلي، والده"), T("Zalzal", "زلزل")] } });

  add("ziryab", "musician", T("Ziryab", "زرياب"), [789, 857, "ab"],
    T("He took the music and manners of Baghdad to Cordoba.", "حمل موسيقى بغداد وآدابها إلى قرطبة."),
    [["baghdad", 789, 813, "ab"], ["kairouan", 816, 821, "ab"], ["cordoba", 822, 857, "b"]], ["ziryab1", "ziryab2"], { gaps: [[813, 816, T("He crossed Syria on the way west. The cities are not named.", "عبر الشام في طريقه غربًا. المدن غير مسمّاة.")]] });

  add("arib", "musician", T("Arib al-Ma'muniyya", "عريب المأمونية"), [797, 890, ""],
    T("Singer, composer and poet. She worked at the courts of five caliphs and lived past ninety.", "مغنّية وملحّنة وشاعرة. عملت في بلاط خمسة خلفاء وتجاوزت التسعين."),
    [["baghdad", 797, 836, "b"], ["samarra", 836, 890, "a"]], ["arib"], {});

  add("harun", "ruler", T("Harun al-Rashid", "هارون الرشيد"), [763, 809, ""],
    T("Caliph from 786. After 796 he ruled mostly from Raqqa, not Baghdad.", "خليفة منذ ٧٨٦. بعد ٧٩٦ حكم غالبًا من الرقّة لا من بغداد."),
    [["baghdad", 786, 796, "b"], ["raqqa", 796, 808, "ab"]], ["shaybani", "jibril"], {});

  add("mamun", "ruler", T("al-Ma'mun", "المأمون"), [786, 833, ""],
    T("Caliph from 813. He ruled from Merv first, then brought scholars together in Baghdad.", "خليفة منذ ٨١٣. حكم من مرو أولًا، ثم جمع العلماء في بغداد."),
    [["baghdad", 786, 808, "b"], ["merv", 809, 818, "a"], ["baghdad", 819, 832, "b"]], ["musa1", "kindi2"], {});

  add("mutasim", "ruler", T("al-Mu'tasim", "المعتصم"), [796, 842, "a"],
    T("Caliph from 833. He moved the capital to Samarra in 836.", "خليفة منذ ٨٣٣. نقل العاصمة إلى سامرّاء سنة ٨٣٦."),
    [["baghdad", 819, 836, "a"], ["samarra", 836, 842, ""]], ["kindi1", "tammam2"], {});

  add("mutawakkil", "ruler", T("al-Mutawakkil", "المتوكّل"), [822, 861, ""],
    T("Caliph from 847 in Samarra. He was generous to poets and hard on philosophers.", "خليفة منذ ٨٤٧ في سامرّاء. كان كريمًا مع الشعراء وشديدًا على الفلاسفة."),
    [["samarra", 847, 861, ""]], ["kindi1", "buhturi2", "farghani"], {});

  /* ties: [a, b, kind, note, source, city?, year?]   city and year: where and about when the recorded event belongs
     teacher: a taught b. patron: a supported b. peer: worked together. rival: a dispute that a source records. */
  const TIES = [
    ["harun", "abunuwas", "patron", T("Abu Nuwas won the caliph's favour with his poems.", "نال أبو نواس حظوة الخليفة بشعره."), "nuwas3"],
    ["mutasim", "masawayh", "patron", T("The caliph sent him apes, so that he could study the body.", "أهدى إليه الخليفة قرودًا ليدرس الجسم بتشريحها."), "masawayh"],
    ["mutawakkil", "banumusa", "patron", T("He put the brothers in charge of the canal for his new city.", "أوكل إلى الإخوة حفر قناة مدينته الجديدة."), "musa1"],
    ["harun", "mamun", "family", T("Father and son.", "أب وابنه."), "musa1"],
    ["harun", "mutasim", "family", T("Father and son.", "أب وابنه."), "kindi2"],
    ["mamun", "mutasim", "family", T("Brothers. Al-Mu'tasim followed him as caliph in 833.", "أخوان. خلفه المعتصم سنة ٨٣٣."), "kindi2"],
    ["mutasim", "hanbal", "rival", T("Al-Mu'tasim had him flogged because he refused the official doctrine on the Qur'an.", "أمر المعتصم بجلده لأنه أبى القول الرسمي في القرآن."), "hanbal3", "baghdad", 834],
    ["malik", "shafii", "teacher", T("Al-Shafi'i studied law with Malik in Medina.", "درس الشافعي الفقه على مالك في المدينة."), "shafii2"],
    ["malik", "laythi", "teacher", T("They met in 795, the year Malik died.", "التقيا سنة ٧٩٥، وهي سنة وفاة مالك."), "laythi2"],
    ["malik", "shaybani", "teacher", T("Al-Shaybani studied with Malik in Medina for two to three years, before 780.", "درس الشيباني على مالك في المدينة سنتين إلى ثلاث، قبل ٧٨٠."), "shaybani"],
    ["shaybani", "shafii", "teacher", T("Al-Shafi'i came to Baghdad to study with him, and debated him.", "قدم الشافعي بغداد ليدرس عليه، وناظره."), "shafii1", "baghdad"],
    ["shaybani", "kisai", "peer", T("Both travelled with Harun al-Rashid, and both died at Rayy in 805.", "رافقا هارون الرشيد، وماتا كلاهما في الرَّي سنة ٨٠٥."), "shaybani", "rayy"],
    ["shafii", "hanbal", "teacher", T("They met first in Mecca and then in Baghdad.", "التقيا أولًا في مكّة ثم في بغداد."), "hanbal1"],
    ["hanbal", "ibnmain", "peer", T("They went on pilgrimage together, then to Sanaa to hear Abd al-Razzaq.", "حجّا معًا، ثم رحلا إلى صنعاء للسماع من عبد الرزّاق."), "hanbal1", "mecca"],
    ["hanbal", "bukhari", "teacher", T("His most important teacher in Baghdad.", "أبرز شيوخه في بغداد."), "bukhari1", "baghdad"],
    ["ibnmain", "bukhari", "teacher", T("Named among al-Bukhari's teachers.", "معدود في شيوخ البخاري."), "bukhari2"],
    ["sibawayh", "kisai", "rival", T("The debate of the hornet question, before the vizier Yahya ibn Khalid.", "مناظرة المسألة الزنبورية أمام الوزير يحيى بن خالد."), "sibawayh2", "baghdad"],
    ["asmai", "ishaq", "teacher", T("Ishaq studied literature with al-Asma'i.", "درس إسحاق الأدب على الأصمعي."), "ishaq"],
    ["asmai", "jahiz", "teacher", T("Al-Jahiz learned from his talks in Basra.", "أفاد الجاحظ من مجالسه في البصرة."), "jahiz4", "basra"],
    ["asmai", "mamun", "teacher", T("Tutor to the young al-Ma'mun.", "مؤدّب المأمون في صغره."), "asmai"],
    ["harun", "asmai", "patron", T("The caliph once kept him talking about old poetry all night.", "سامره الخليفة ليلة كاملة في الشعر القديم."), "asmai"],
    ["kisai", "mamun", "teacher", T("Tutor to two future caliphs.", "مؤدّب خليفتين قبل خلافتهما."), "kisai"],
    ["harun", "kisai", "patron", T("Court tutor of Harun al-Rashid.", "مؤدّب بلاط هارون الرشيد."), "kisai"],
    ["ishaq", "ziryab", "teacher", T("Most accounts say that Ishaq taught him, then forced him to leave. Some name Ishaq's father.", "تقول أكثر الروايات إن إسحاق علّمه ثم أجبره على الرحيل. وبعضها يذكر والد إسحاق."), "ziryab2"],
    ["harun", "ishaq", "patron", T("Ishaq served at his court.", "خدم إسحاق في بلاطه."), "ishaq"],
    ["mamun", "ishaq", "patron", T("Ishaq served at his court.", "خدم إسحاق في بلاطه."), "ishaq", "baghdad", 819],
    ["mutasim", "ishaq", "patron", T("Ishaq served at his court.", "خدم إسحاق في بلاطه."), "ishaq", "baghdad", 833],
    ["ziryab", "ghazal", "rival", T("Al-Ghazal wrote a sharp satire on Ziryab at the Cordoba court.", "هجا الغزال زرياب هجاءً لاذعًا في بلاط قرطبة."), "ghazal2", "cordoba"],
    ["ziryab", "ibnfirnas", "peer", T("Both served the emir Abd al-Rahman II.", "خدما كلاهما الأمير عبد الرحمن الثاني."), "ziryab2"],
    ["nazzam", "jahiz", "teacher", T("Al-Jahiz followed him in theology.", "تبعه الجاحظ في علم الكلام."), "nazzam1"],
    ["mamun", "nazzam", "patron", T("Al-Ma'mun brought him to the court in Baghdad.", "استقدمه المأمون إلى بلاطه في بغداد."), "nazzam2"],
    ["mamun", "jahiz", "patron", T("Al-Jahiz took a post in the caliph's secretariat and left after three days.", "تولّى الجاحظ ديوان الرسائل للمأمون وتركه بعد ثلاثة أيام."), "jahiz1"],
    ["mamun", "kw", "patron", T("Al-Ma'mun appointed him to the House of Wisdom.", "عيّنه المأمون في بيت الحكمة."), "kindi2"],
    ["mamun", "kindi", "patron", T("Al-Ma'mun appointed him to the House of Wisdom.", "عيّنه المأمون في بيت الحكمة."), "kindi2"],
    ["mamun", "banumusa", "patron", T("He raised them after their father died.", "كفلهم بعد وفاة أبيهم."), "musa1"],
    ["mamun", "farghani", "patron", T("One of al-Ma'mun's astronomers.", "أحد فلكيي المأمون."), "farghani"],
    ["mamun", "arib", "patron", T("She took her name from him.", "إليه نُسبت."), "arib", "baghdad", 819],
    ["mamun", "jibril", "patron", T("Jibril was his physician.", "كان جبريل طبيبه."), "jibril", "baghdad", 819],
    ["harun", "jibril", "patron", T("Physician to the caliph from 805.", "طبيب الخليفة منذ ٨٠٥."), "jibril", "raqqa", 805],
    ["kw", "kindi", "peer", T("Both worked in the House of Wisdom.", "عملا كلاهما في بيت الحكمة."), "kindi2"],
    ["kw", "banumusa", "peer", T("They worked together under al-Ma'mun.", "عملوا معًا في كنف المأمون."), "musa1"],
    ["kindi", "banumusa", "rival", T("It is said that they turned the caliph against him and took his library.", "يُقال إنهم أوغروا عليه الخليفة وأخذوا مكتبته."), "kindi2", "baghdad", 850],
    ["mutasim", "kindi", "patron", T("Al-Kindi was tutor to the caliph's son Ahmad.", "كان الكندي مؤدّب أحمد ابن الخليفة."), "kindi1", "samarra"],
    ["mutawakkil", "kindi", "rival", T("Al-Kindi fell from favour. He was beaten, and his books were seized.", "سقطت حظوة الكندي، فضُرب وصودرت كتبه."), "kindi1"],
    ["masawayh", "hunayn", "teacher", T("Ibn Masawayh lost patience with his questions and sent him away.", "ضاق ابن ماسويه بأسئلته فطرده."), "hunayn1", "baghdad"],
    ["jibril", "hunayn", "peer", T("Jibril saw his skill in 826 and introduced him to others.", "أدرك جبريل براعته سنة ٨٢٦ وقدّمه إلى غيره."), "hunayn2", "baghdad", 826],
    ["jibril", "masawayh", "teacher", T("Ibn Masawayh trained with him in Baghdad.", "تدرّب عليه ابن ماسويه في بغداد."), "masawayh"],
    ["banumusa", "hunayn", "peer", T("They worked with him in the House of Wisdom.", "عملوا معه في بيت الحكمة."), "kindi2", "baghdad", 826],
    ["mutawakkil", "hunayn", "patron", T("Hunayn served him. A rival physician then set a trap for Hunayn before the caliph.", "خدمه حنين، ثم أوقع به طبيب منافس أمام الخليفة."), "hunayn1"],
    ["banumusa", "farghani", "peer", T("They gave him the work on the canal for al-Mutawakkil.", "أوكلوا إليه حفر قناة المتوكّل."), "farghani", "baghdad", 850],
    ["mutawakkil", "farghani", "patron", T("The caliph ordered the Nilometer, which was finished in 861.", "أمر الخليفة بمقياس النيل الذي اكتمل سنة ٨٦١."), "farghani"],
    ["mutasim", "abutammam", "patron", T("In 838 he presented his ode on the conquest of Amorium to the caliph.", "سنة ٨٣٨ أنشده قصيدته في فتح عمّورية."), "tammam2", "samarra"],
    ["abutammam", "buhturi", "teacher", T("They met in Homs. Abu Tammam recommended the young poet to patrons.", "التقيا في حمص، وأوصى أبو تمّام الوجهاء بالشاعر الشاب."), "buhturi1", "homs"],
    ["mutawakkil", "buhturi", "patron", T("This meeting began a long career at court.", "بهذا اللقاء بدأت مسيرته الطويلة في البلاط."), "buhturi2"],
    ["mutasim", "arib", "patron", T("Al-Mu'tasim freed her.", "أعتقها المعتصم."), "arib", "baghdad", 833],
    ["mutawakkil", "fadl", "patron", T("He tested her with a line of verse on the first day.", "اختبرها ببيت من الشعر في اليوم الأول."), "fadl"],
    ["harun", "shaybani", "patron", T("Harun made him judge of Raqqa.", "ولّاه هارون قضاء الرقّة."), "shaybani", "raqqa"],
    ["harun", "shafii", "rival", T("Al-Shafi'i was brought to Raqqa in chains in 803 and defended himself.", "أُحضر الشافعي إلى الرقّة مقيّدًا سنة ٨٠٣ ودافع عن نفسه."), "shafii1", "raqqa"],
  ];

  window.CX = { P, CITIES, FIELDS, TIES, SRC, MIN: 780, MAX: 870, cityOrder: Object.keys(CITIES) };
})();
