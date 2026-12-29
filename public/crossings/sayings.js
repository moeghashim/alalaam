/* ALALAAM - what people said about a person, and one report in its different versions.
   said:  s = who said it, th = theme, c = chains (as in narrations.js), a = an answer that a scholar in the books gives, v = id of its versions.
   vers:  root = where the report starts; vs = versions. path = narrators after the root, in order to the book (dot: the book gives no full chain). b = [book, page, how many names of the path that book gives (left out = all)].
          Words in {braces} are the words that change from version to version. pc = the parts of the report, and the versions that have each part. */
(function () {
  const N = window.NARR.ibnmain;
  Object.assign(N.who, {
    ahmad: { n: ["Ahmad ibn Hanbal","أحمد بن حنبل"], pid: "hanbal", t: ["Travelled with him","رفيقه في الرحلة"] },
    madini: { n: ["Ali ibn al-Madini","علي بن المديني"], t: ["Fellow scholar","من أقرانه"] },
    qattan: { n: ["Yahya al-Qattan","يحيى القطّان"], t: ["His teacher","شيخه"] },
    adawud: { n: ["Abu Dawud","أبو داود"], t: ["His student","تلميذه"] },
    salihm: { n: ["Salih ibn Muhammad","صالح بن محمد"], t: ["His student","تلميذه"] },
    nasai: { n: ["al-Nasa'i","النسائي"] },
    ahatim: { n: ["Abu Hatim al-Razi","أبو حاتم الرازي"], t: ["His student","تلميذه"] },
    zurazi: { n: ["Abu Zur'a al-Razi","أبو زرعة الرازي"], t: ["His student","تلميذه"] },
    naqid: { n: ["Amr al-Naqid","عمرو الناقد"] },
    haddad: { n: ["Abu Sa'id al-Haddad","أبو سعيد الحدّاد"] },
    rumi: { n: ["Ibn al-Rumi","ابن الرومي"], t: ["Studied beside him","زامله في الطلب"] },
    harunm: { n: ["Harun ibn Ma'ruf","هارون بن معروف"] },
    shayba: { n: ["Ibn Abi Shayba","ابن أبي شيبة"], t: ["Fellow scholar","من أقرانه"] },
    ubayd: { n: ["Abu Ubayd","أبو عبيد"] },
    self: { n: ["Yahya ibn Ma'in","يحيى بن معين"], t: ["His own words","من كلامه"] },
    muqatil: { n: ["Abu Muqatil","أبو مقاتل"] }, farisi: { n: ["al-Husayn al-Farisi","الحسين الفارسي"] }, mbukh: { n: ["Muhammad al-Bukhari","محمد بن أحمد البخاري"] }, idrisi: { n: ["al-Idrisi","الإدريسي"] },
    rafi: { n: ["Muhammad ibn Rafi'","محمد بن رافع"] }, salama: { n: ["Ahmad ibn Salama","أحمد بن سلمة"] }, hurayth: { n: ["Ibn Hurayth","ابن حريث"] }, anasr: { n: ["Abu Nasr al-Bukhari","أبو نصر البخاري"] }, tanukhi: { n: ["al-Tanukhi","التنوخي"] }, talha: { n: ["Ibn Talha","ابن طلحة"] },
    alisahl: { n: ["Ali ibn Sahl","علي بن سهل"] }, salim: { n: ["Ahmad ibn Salim","أحمد بن سالم"] }, waiz1: { n: ["Umar al-Wa'iz","عمر الواعظ"] }, waiz2: { n: ["Ubayd Allah, his son","عبيد الله ابنه"] },
    hanb: { n: ["Hanbal ibn Ishaq","حنبل بن إسحاق"] },
    nadr: { n: ["Ali ibn al-Nadr","علي بن أحمد بن النضر"] }, bundar: { n: ["al-Bundar","البندار"] },
    bara: { n: ["Ibn al-Bara'","ابن البراء"] }, daqqaq: { n: ["al-Daqqaq","الدقّاق"] }, dawraqi: { n: ["al-Hasan al-Dawraqi","الحسن الدورقي"] },
    khaliq: { n: ["Abd al-Khaliq ibn Mansur","عبد الخالق بن منصور"] }, bakrs: { n: ["Bakr ibn Sahl","بكر بن سهل"] }, mfarisi: { n: ["Muhammad al-Farisi","محمد الفارسي"] }, akhallal: { n: ["Abd al-Rahman al-Khallal","عبد الرحمن الخلّال"] }, alih: { n: ["Ali ibn al-Husayn","علي بن الحسين"] },
    qawariri: { n: ["al-Qawariri","القواريري"] }, ajurri: { n: ["al-Ajurri","الآجري"] }, adib: { n: ["Muhammad al-Basri","محمد بن عدي البصري"] }, atiqi: { n: ["al-Atiqi","العتيقي"] },
    nasafi: { n: ["Abd al-Mu'min al-Nasafi","عبد المؤمن النسفي"] }, mihran: { n: ["Ibn Mihran","ابن مهران"] }, muqri: { n: ["Muhammad al-Muqri'","محمد المقرئ"] },
    karim: { n: ["Abd al-Karim, his son","عبد الكريم ابنه"] }, khasibq: { n: ["al-Khasib al-Qadi","الخصيب القاضي"] }, suri: { n: ["al-Suri","الصوري"] },
    hamdan: { n: ["Abd al-Rahman ibn Hamdan","عبد الرحمن بن حمدان"] }, hamad: { n: ["Salih al-Hamadhani","صالح الهمذاني"] }, alit: { n: ["Ali ibn Talha","علي بن طلحة"] },
    hafs: { n: ["Muhammad ibn Hafs","محمد بن حفص"] }, mahzul: { n: ["Ibn Abi Mahzul","ابن أبي مهزول"] },
    abbasi: { n: ["al-Abbas ibn Ishaq","العبّاس بن إسحاق"] }, hayyuya: { n: ["Ibn Hayyuya","ابن حيّويه"] },
    bardhai: { n: ["al-Bardha'i","البرذعي"] }, hani: { n: ["Ibrahim ibn Hani'","إبراهيم بن هانئ"] }, aqil: { n: ["Muhammad ibn Aqil","محمد بن عقيل"] }, imuqri: { n: ["Ibn al-Muqri'","ابن المقرئ"] },
    humayd: { n: ["al-Husayn ibn Humayd","الحسين بن حميد"], t: ["Ibn Adi does not trust him here","لا يثق به ابن عدي هنا"], x: 1 }, abdan: { n: ["Abdan al-Ahwazi","عبدان الأهوازي"] },
    jafar: { n: ["Ja'far al-Tayalisi","جعفر الطيالسي"] }, ziyad: { n: ["Ibn Ziyad al-Qattan","ابن زياد القطّان"] }, azraq: { n: ["Muhammad al-Azraq","محمد الأزرق"] },
    khasib: { n: ["al-Husayn ibn al-Khasib","الحسين بن الخصيب"] }, muhtadi: { n: ["Ibn al-Muhtadi","ابن المهتدي بالله"] }, msayr: { n: ["Muhammad al-Sayrafi","محمد الصيرفي"] }, azhari: { n: ["al-Azhari","الأزهري"] },
    abzari: { n: ["al-Husayn al-Abzari","الحسين الأبزاري"] }, mahmad: { n: ["Muhammad ibn Ahmad","محمد بن أحمد"] }, dunya: { n: ["Ibn Abi al-Dunya","ابن أبي الدنيا"] },
    jarud: { n: ["Ibn al-Jarud","ابن الجارود"] }, rashid: { n: ["Ibn Rashid","ابن راشد"] }, mzuhri: { n: ["Mansur al-Zuhri","منصور الزهري"] },
    khalaf: { n: ["Khalaf ibn Muhammad","خلف بن محمد"] }, ghunjar: { n: ["Muhammad al-Hafiz","محمد بن أحمد الحافظ"] }, darb: { n: ["al-Darbandi","الدربندي"] },
    talut: { n: ["Uthman ibn Talut","عثمان بن طالوت"] },
    uqba: { n: ["Ahmad ibn Uqba","أحمد بن عقبة"] }, hamdun: { n: ["Musa ibn Hamdun","موسى بن حمدون"] }, thabit: { n: ["Muhammad ibn Thabit","محمد بن ثابت"] },
    mnasr: { n: ["Muhammad ibn Nasr al-Tabari","محمد بن نصر الطبري"] }, mrashid: { n: ["Muhammad ibn Rashid","محمد بن علي بن راشد"] },
    qatawani: { n: ["al-Qatawani","القطواني"] }, iazhar: { n: ["Ibn al-Azhar","ابن الأزهر"] }, murabba: { n: ["Ibn al-Murabba'","ابن المربّع"] }, umara: { n: ["Umar ibn Ali","عمر بن علي"] }, katib: { n: ["Muhammad al-Katib","محمد الكاتب"] },
  });

  N.themes = { know: ["His knowledge","علمه"], wrote: ["How much he wrote","كثرة كتابته"], comp: ["Beside the others","بينه وبين أقرانه"], against: ["Against him","ما قيل فيه نقدًا"] };
  const RUMI = ["khaliq","bakrs","mfarisi","akhallal","alih"];
  N.said = [
    { s: "ahmad", th: "know", ar: "هاهنا رجل خلقه الله لهذا الشأن، يظهر كذب الكذابين.", en: "There is a man here whom God made for this work. He shows the lies of the liars.", c: [{b:"k",v:["muqatil","farisi","mbukh","idrisi","malini"],p:"16/268"},{b:"m",v:["muqatil","farisi"],p:"31/556"},{b:"d",v:["muqatil","farisi","mbukh","idrisi","malini","k"],p:"11/79–80"}] },
    { s: "ahmad", th: "know", ver: "every", ar: "كل حديث لا يعرفه يحيى بن معين فليس هو بحديث.", en: "A hadith that Yahya ibn Ma'in does not know is not a hadith.", c: [{b:"k",v:["rafi","salama","hurayth","anasr","tanukhi"],p:"16/268"},{b:"m",v:["rafi"],p:"31/559"},{b:"d",v:["rafi","salama","hurayth","anasr","tanukhi","k"],p:"11/80"}] },
    { s: "ahmad", th: "know", ar: "ليت أبا زكريا قد قدم… فقال له أحمد: اسكت هو يعرف خطأ الحديث.", en: "I wish that Abu Zakariyya were here... (A man asked: what for? Will he repeat what we have heard?) Ahmad said to him: Be quiet. He knows the mistakes in hadith.", c: [{b:"k",v:["alisahl","salim","waiz1","waiz2"],p:"16/267"},{b:"m",v:["alisahl"],p:"31/556"},{b:"d",v:["alisahl"],p:"11/79"}] },
    { s: "madini", th: "know", ver: "end", ar: "انتهى العلم إلى يحيى بن آدم، وبعده إلى يحيى بن معين.", en: "Knowledge came in the end to Yahya ibn Adam, and after him to Yahya ibn Ma'in.", c: [{b:"k",v:["nadr","bundar","rizq"],p:"16/266"},{b:"m",v:["nadr"],p:"31/549"},{b:"d",v:["nadr"],p:"11/79"}] },
    { s: "madini", th: "know", ar: "ما رأيت في الناس مثله.", en: "I have not seen anyone like him.", c: [{b:"k",v:["rumi",...RUMI],p:"16/270"},{b:"m",v:["rumi","khaliq"],p:"31/553"},{b:"d",v:["rumi","khaliq","bakrs"],p:"11/81"}] },
    { s: "nasai", th: "know", ar: "أبو زكريا يحيى بن معين الثقة المأمون أحد الأئمة في الحديث.", en: "Abu Zakariyya Yahya ibn Ma'in is trustworthy and reliable, one of the leaders in hadith.", c: [{b:"k",v:["karim","khasibq","suri"],p:"16/273"},{b:"d",v:null,p:"11/77"}] },
    { s: "haddad", th: "know", ar: "لولا يحيى بن معين ما كتبت الحديث.", en: "Without Yahya ibn Ma'in I would not have written hadith.", c: [{b:"k",v:RUMI,p:"16/266"},{b:"m",v:["khaliq"],p:"31/555"},{b:"d",v:["khaliq"],p:"11/79"}] },
    { s: "harunm", th: "know", ar: "فإذا بآخر يدق الباب فقال الشيخ: من هذا؟ قال: يحيى بن معين. قال: فرأيت الشيخ ارتعدت يده، وسقط الكتاب من يده.", en: "(A teacher from Syria read calmly while Ahmad and others came in.) Then someone else knocked. The teacher said: Who is it? He said: Yahya ibn Ma'in. I saw the teacher's hand shake, and the book fell from his hand.", c: [{b:"k",v:["abbasi","hayyuya","adi","malini"],p:"16/268–269"},{b:"m",v:["abbasi"],p:"31/554"},{b:"d",v:["abbasi","hayyuya","adi"],p:"11/80"}] },
    { s: "rumi", th: "know", ar: "ما رأيت أحدا قط يقول الحق في المشايخ غير يحيى، وغيره كان يتحامل بالقول.", en: "I never saw anyone tell the truth about the teachers except Yahya. The others were unfair in what they said.", c: [{b:"k",v:RUMI,p:"16/272"},{b:"m",v:["khaliq"],p:"31/554"},{b:"d",v:["khaliq"],p:"11/82"}],
      a: { w: ["al-Dhahabi","الذهبي"], ar: "هذا القول من عبد الله بن الرومي غير مقبول، وإنما قاله باجتهاده، ونحن لا ندعي العصمة في أئمة الجرح والتعديل.", en: "We do not accept this from Ibn al-Rumi. It is only his own opinion. We do not claim that the critics of narrators never make mistakes.", p: "Siyar 11/82" } },

    { s: "madini", th: "wrote", ar: "لا نعلم أحدا من لدن آدم كتب من الحديث ما كتب يحيى بن معين.", en: "We know of nobody since Adam who wrote as much hadith as Yahya ibn Ma'in wrote.", c: [{b:"k",v:["bara","daqqaq","dawraqi"],p:"16/270"},{b:"m",v:["bara"],p:"31/547"},{b:"d",v:["bara"],p:"11/81, 11/91"}] },
    { s: "self", th: "wrote", ver: "count", ar: "كتبت بيدي هذه ستمائة ألف حديث.", en: "I wrote six hundred thousand hadiths with this hand of mine.", c: [{b:"k",v:["uqba","hamdun","thabit","adi","malini"],p:"16/270"},{b:"m",v:["uqba","hamdun","thabit","adi"],p:"31/548"},{b:"d",v:["uqba"],p:"11/81"}],
      a: { w: ["al-Dhahabi","الذهبي"], ar: "يعني بالمكرر.", en: "He means with the repeated ones.", p: "Siyar 11/81" } },

    { s: "qattan", th: "comp", ar: "ما قدم علينا مثل هذين الرجلين: أحمد بن حنبل، ويحيى بن معين.", en: "Nobody like these two men has come to us: Ahmad ibn Hanbal and Yahya ibn Ma'in.", c: [{b:"m",v:["qawariri"],p:"31/553"},{b:"d",v:["qawariri"],p:"11/85, 11/92"}] },
    { s: "ahmad", th: "comp", ar: "كان أعلمنا بالرجال يحيى بن معين، وأحفظنا للأبواب سليمان الشاذكوني، وكان علي أحفظنا للطوال.", en: "Yahya ibn Ma'in knew the narrators best among us. Sulayman al-Shadhakuni knew the chapters best by heart, and Ali knew the long hadiths best.", c: [{b:"m",v:["hanb"],p:"31/553"},{b:"d",v:["hanb"],p:"11/86"}] },
    { s: "salihm", th: "comp", ar: "أما أحمد فأعلم بالفقه والاختلاف، وأما يحيى فأعلم بالرجال والكنى.", en: "Ahmad knows more about law and where scholars differ. Yahya knows more about narrators and their names.", c: [{b:"k",v:["nasafi","mihran","muqri"],p:"16/269"},{b:"m",v:["nasafi"],p:"31/552"},{b:"d",v:["nasafi"],p:"11/80–81"}] },
    { s: "adawud", th: "comp", ar: "يحيى عالم بالرجال، وليس عند علي من خبر أهل الشام شيء.", en: "Yahya knows the narrators. Ali has nothing about the people of Syria.", c: [{b:"k",v:["ajurri","adib","atiqi"],p:"16/269"},{b:"m",v:["ajurri"],p:"31/552"},{b:"d",v:["ajurri"],p:"11/80"}] },
    { s: "ubayd", th: "comp", ver: "four", ar: "انتهى العلم إلى أربعة… ويحيى بن معين أكتبهم له.", en: "Knowledge came in the end to four men... and Yahya ibn Ma'in wrote the most of it.", c: [{b:"m",v:["qatawani","iazhar"],p:"31/551"},{b:"d",v:["qatawani"],p:"11/85"}] },
    { s: "naqid", th: "comp", ar: "ولا أعلم بالإسناد من يحيى. ما قدر أحد يقلب عليه إسنادا قط.", en: "...and nobody knew chains better than Yahya. Nobody could ever trick him by mixing up a chain.", c: [{b:"m",v:["hafs","mahzul"],p:"31/552–553"},{b:"d",v:["hafs","mahzul"],p:"11/92"}] },
    { s: "ahatim", th: "comp", ar: "إذا رأيت البغدادي يحب أحمد بن حنبل فاعلم أنه صاحب سنة، وإذا رأيته يبغض يحيى بن معين فاعلم أنه كذاب.", en: "If you see a man of Baghdad who loves Ahmad ibn Hanbal, know that he follows the Sunna. If you see him hate Yahya ibn Ma'in, know that he is a liar.", c: [{b:"k",v:["hamdan","hamad","alit"],p:"16/272"},{b:"m",v:null,p:"31/557"},{b:"d",v:["hamdan","hamad","alit","k"],p:"11/83"}] },

    { s: "zurazi", th: "against", ar: "ولم ينتفع به لأنه كان يتكلم في الناس.", en: "People did not benefit from him, because he spoke about people.", c: [{b:"m",v:null,p:"31/550"},{b:"d",v:null,p:"11/90"}] },
    { s: "zurazi", th: "against", ar: "كان أحمد بن حنبل لا يرى الكتابة عن أبي نصر التمار ولا عن يحيى بن معين ولا عن أحد ممن امتحن فأجاب.", en: "Ahmad ibn Hanbal did not think that one should write from Abu Nasr al-Tammar, or from Yahya ibn Ma'in, or from anyone who was tested in the trial and gave in.", c: [{b:"m",v:["bardhai"],p:"31/563–564"},{b:"d",v:["bardhai"],p:"11/87"}],
      a: { w: ["al-Dhahabi","الذهبي"], ar: "هذا أمر ضيق، ولا حرج على من أجاب في المحنة… وكان يحيى من أئمة السنة، فخاف من سطوة الدولة، وأجاب تقية.", en: "This is too strict. There is no blame on a man who gave in during the trial... Yahya was one of the leaders of the Sunna. He feared the power of the state, and he answered to protect himself.", p: "Siyar 11/87" } },
    { s: "adawud", th: "against", ar: "من جر ذيول الناس جروا ذيله.", en: "(A man asked him: do you speak against someone like Yahya?) He said: If you pull at people's robes, they will pull at yours.", c: [{b:"m",v:["hani","aqil","imuqri"],p:"31/564"},{b:"d",v:["hani","aqil","imuqri"],p:"11/94"}] },
    { s: "shayba", th: "against", ar: "من أين له حديث حفص بن غياث عن الأعمش؟", en: "Where did he get the hadith of Hafs ibn Ghiyath from al-A'mash?", c: [{b:"d",v:["humayd","abdan","adi"],p:"11/76"}],
      a: { w: ["Ibn Adi","ابن عدي"], ar: "الحسين بن حميد لا يعتمد على روايته، هو متهم في هذه الحكاية، ويحيى أوثق وأجل من أن ينسب إليه شيء من ذلك.", en: "You cannot rely on what al-Husayn ibn Humayd narrates. He is under suspicion in this story. Yahya is too trustworthy and too great for anyone to say this of him.", p: "Siyar 11/76" } },
  ];

  N.vers = [
    { id: "dream", root: "hub", t: ["The dream after his death","المنام بعد وفاته"], lead: ["One man, Hubaysh, told of one dream. Four people passed it on from him.","رجل واحد، هو حبيش، حكى منامًا واحدًا، ونقله عنه أربعة."],
      same: ["رأيت يحيى بن معين في النوم فقلت: …","I saw Yahya ibn Ma'in in a dream, and I asked him what God had done with him."],
      vs: [
        { path: ["jafar","ziyad","azraq"], b: [["k","16/276"]], ar: "{ما فعل بك ربك؟} قال: أعطاني وحباني وزوجني ثلاثمائة حوراء، ومهد لي {بين الناس}.", en: "{What did your Lord do with you?} He said: He gave to me, honoured me and married me to three hundred maidens of paradise. He made a place ready for me {among the people}." },
        { path: ["jafar"], dot: 1, b: [["m","31/567"]], ar: "أعطاني وحباني وزوجني ثلاث مئة حوراء، ومهد لي {بين المصراعين}.", en: "He gave to me, honoured me and married me to three hundred maidens of paradise. He made a place ready for me {between the two doors}." },
        { path: ["jafar"], dot: 1, b: [["d","11/91"]], ar: "أعطاني، وحباني، وزوجني ثلاث مائة حوراء، ومهد لي {بين البابين -أو قال: بين الناس-}.", en: "He gave to me, honoured me and married me to three hundred maidens of paradise. He made a place ready for me {between the two gates, or he said: among the people}." },
        { path: ["khasib","muhtadi","msayr","azhari"], b: [["k","16/276"],["d","11/91",1]], ar: "{أدخلني عليه في داره}، وزوجني ثلاثمائة حوراء، {ثم قال للملائكة: انظروا إلى عبدي كيف تطرى وحسن}.", en: "{He let me come in to Him in His house}, and married me to three hundred maidens of paradise. {Then He said to the angels: Look at My servant, how fresh and handsome he has become}." },
        { path: ["abzari"], dot: 1, b: [["m","31/567–568"]], ar: "مهد لي بين المصراعين، يعني ما بين بابي الجنة، قال: {ثم ضرب بيده إلى كمه، فأخرج درجا}، يعني فقال: {إنما نلنا ما نلنا بهذا}، يعني: كتابة الحديث.", en: "He made a place ready for me between the two doors, that is, the doors of paradise. {Then he put his hand in his sleeve and took out a scroll}. He said: {We reached what we reached only by this}. He meant writing hadith." },
        { path: ["mahmad","dunya"], b: [["m","31/568"]], ar: "{غفر لي}، وأعطاني، وحباني، وزوجني ثلاث مئة حوراء، {وأدخلني عليه مرتين}.", en: "{He forgave me}, gave to me, honoured me and married me to three hundred maidens of paradise, {and He let me come in to Him twice}." } ],
      pc: [[["He asks: What did God do with you?","يسأله: ما فعل الله بك؟"],[1,2,3,4,5,6]],[["Three hundred maidens of paradise","ثلاثمائة حوراء"],[1,2,3,4,6]],[["He gave to me and honoured me","أعطاني وحباني"],[1,2,3,6]],[["He made a place ready for me","مهّد لي"],[1,2,3,5]],[["He let me come in to Him","أدخلني عليه"],[4,6]],[["The words to the angels","القول للملائكة"],[4]],[["The scroll of hadith","درج الحديث"],[5]]],
      see: ["Versions 1, 2 and 3 all come from one student, Ja'far. Version 1 asks about \"your Lord\", where the others say \"God\". The last words also differ: people, doors or gates. A copyist may have misread a word, or Ja'far may have told it in more than one way. The books do not say which. Al-Dhahabi calls Hubaysh trustworthy.","الروايات ١ و٢ و٣ كلها من طريق تلميذ واحد هو جعفر، وفي الأولى «ربك» مكان لفظ الجلالة، ثم اختلف آخرها: الناس أو المصراعين أو البابين. وقد يكون ذلك من خطأ ناسخ، أو لأن جعفرًا رواه على أكثر من وجه. ولا تذكر الكتب السبب. وقد وثّق الذهبي حبيشًا."] },

    { id: "end", root: "madini", t: ["Knowledge ended with Yahya","انتهى العلم إلى يحيى"], lead: ["Ali ibn al-Madini traced how knowledge passed from scholar to scholar. Five of the routes from him are here.","بيّن علي بن المديني كيف انتقل العلم من عالم إلى عالم، وهنا خمسة طرق عنه."],
      same: ["…إلى يحيى بن معين.","...to Yahya ibn Ma'in."],
      vs: [
        { path: ["jarud","rashid","mzuhri"], b: [["k","16/265–266"],["m","31/551",1],["d","11/78",0]], ar: "وصار علم هؤلاء {الستة إلى اثني عشر رجلا}… فانتهى علم هؤلاء إلى: {محمد بن إسحاق، وهشيم، ويحيى بن سعيد}… فصار علم هؤلاء جميعا إلى يحيى بن معين.", en: "The knowledge of these {six passed to twelve men}... then it came to {Muhammad ibn Ishaq, Hushaym, Yahya ibn Sa'id}... and the knowledge of all of them came to Yahya ibn Ma'in." },
        { path: ["salihm","nasafi","mihran","muqri"], b: [["k","16/266"],["m","31/550",1],["d","11/78–79"]], ar: "انتهى علم الحجاز إلى {الزهري، وعمرو بن دينار}… {وذكر كلاما}، وقال: ثم وجدت علم هؤلاء انتهى إلى يحيى بن معين.", en: "The knowledge of the Hijaz ended with {al-Zuhri and Amr ibn Dinar}... {and he said more}. Then he said: I found that the knowledge of these men ended with Yahya ibn Ma'in." },
        { path: ["salihm","khalaf","ghunjar","darb"], b: [["k","16/266"]], ar: "{انتهى علم الناس} إلى يحيى بن معين.", en: "{The knowledge of the people} ended with Yahya ibn Ma'in." },
        { path: ["nadr","bundar","rizq"], b: [["k","16/266"],["m","31/549",1],["d","11/79",1]], ar: "انتهى العلم إلى {يحيى بن آدم، وبعده} إلى يحيى بن معين.", en: "Knowledge ended with {Yahya ibn Adam, and after him} with Yahya ibn Ma'in." },
        { path: ["talut"], dot: 1, b: [["m","31/550"]], ar: "انتهى العلم إلى {رجلين: إلى ابن المبارك وبعده} إلى يحيى بن معين.", en: "Knowledge ended with {two men: Ibn al-Mubarak, and after him} Yahya ibn Ma'in." },
        { path: ["zurazi"], dot: 1, b: [["m","31/550–551"]], ar: "دار حديث الثقات على {ستة: رجلان بالبصرة، ورجلان بالكوفة، ورجلان بالحجاز}… ثم صار حديث هؤلاء إلى {اثني عشر}… فصار حديث هؤلاء كلهم إلى يحيى بن معين.", en: "The hadith of the trusted narrators turned on {six: two men in Basra, two in Kufa and two in the Hijaz}... Then it passed to {twelve}... and the hadith of all of them came to Yahya ibn Ma'in." } ],
      pc: [[["It ends with Yahya ibn Ma'in","ينتهي إلى يحيى بن معين"],[1,2,3,4,5,6]],[["It starts with six scholars","يبدأ بستة علماء"],[1,2,6]],[["Then twelve scholars","ثم اثنا عشر عالمًا"],[1,6]],[["Yahya ibn Adam comes just before him","قبله يحيى بن آدم"],[4]],[["Ibn al-Mubarak comes just before him","قبله ابن المبارك"],[5]]],
      see: ["Look at Salih. Two people narrate from him, and one version is long and the other is one line. So the difference appears after Salih. Either he told it in two ways, or someone after him made it shorter. In version 6, the last sentence comes as the words of Abu Zur'a himself in one place, and as Ibn al-Madini's words in another.","انظر إلى صالح: روى عنه اثنان، إحدى الروايتين طويلة والأخرى سطر واحد. فالاختلاف يظهر بعد صالح: إما أنه رواه على وجهين، أو اختصره من بعده. وفي الرواية ٦ جاءت الجملة الأخيرة من كلام أبي زرعة في موضع، ومن كلام ابن المديني في موضع آخر."],
      j: [{ w: ["al-Dhahabi","الذهبي"], ar: "نعم، وإلى: أحمد بن حنبل، وأبي بكر بن أبي شيبة، وعلي، وعدة.", en: "Yes, and also to Ahmad ibn Hanbal, Abu Bakr ibn Abi Shayba, Ali and several others.", p: "Siyar 11/78" }] },

    { id: "every", root: "ahmad", t: ["The hadith that Yahya does not know","الحديث الذي لا يعرفه يحيى"], lead: ["Here the chain is one line until the last step. Then two men tell the same sentence with one different word.","السند هنا واحد حتى الخطوة الأخيرة، ثم يرويه رجلان بكلمة مختلفة."],
      same: ["كل حديث لا يعرفه يحيى بن معين فليس هو…","A hadith that Yahya ibn Ma'in does not know is not..."],
      vs: [
        { path: ["rafi","salama","hurayth","anasr","tanukhi"], b: [["k","16/268"],["m","31/559",1],["d","11/80"]], ar: "كل حديث لا يعرفه يحيى بن معين فليس هو {بحديث}.", en: "A hadith that Yahya ibn Ma'in does not know is not {a hadith}." },
        { path: ["rafi","salama","hurayth","anasr","talha"], b: [["k","16/268"],["m","31/559",0]], ar: "فليس هو {ثابتا}.", en: "...is not {established}." } ],
      pc: [[["A hadith that Yahya does not know","كل حديث لا يعرفه يحيى"],[1,2]],[["is not a hadith","فليس هو بحديث"],[1]],[["is not established","فليس هو ثابتًا"],[2]]],
      see: ["The two words are not equal. \"Not a hadith\" rejects it fully. \"Not established\" says only that it is not proved. Al-Khatib heard both men and wrote down the difference. Al-Mizzi keeps both. Al-Dhahabi keeps only the first.","الكلمتان ليستا سواء. فقوله «ليس بحديث» ردّ كامل، وقوله «ليس ثابتًا» يعني أنه لم يثبت فقط. سمع الخطيب من الرجلين وقيّد الفرق. وأبقى المزي اللفظين، واقتصر الذهبي على الأول."] },

    { id: "count", root: "self", t: ["How many hadiths he wrote","كم حديثًا كتب"], lead: ["Two men heard him speak about what he wrote with his own hand. The numbers differ.","سمعه رجلان يذكر ما كتبه بيده، والعددان مختلفان."],
      same: ["كتبت بيدي…","I wrote with my own hand..."],
      vs: [
        { path: ["uqba","hamdun","thabit","adi","malini"], b: [["k","16/270"],["m","31/548",4],["d","11/81",1]], ar: "كتبت بيدي هذه {ستمائة ألف حديث}.", en: "I wrote with this hand of mine {six hundred thousand hadiths}." },
        { path: ["mnasr","mrashid"], b: [["m","31/547–548"],["d","11/91–92"]], ar: "قد كتبت بيدي {ألف ألف حديث}… {كل حديث لا يوجد ها هنا، وأشار بيده إلى الأسفاط، فهو كذب}.", en: "I wrote with my own hand {a million hadiths}... {Every hadith that is not here (he pointed to the cases) is a lie}." } ],
      pc: [[["I wrote with my own hand","كتبت بيدي"],[1,2]],[["Six hundred thousand","ستمائة ألف"],[1]],[["A million","ألف ألف"],[2]],[["What is not here is a lie","ما ليس هنا فهو كذب"],[2]]],
      j: [{ w: ["al-Dhahabi","الذهبي"], ar: "يعني بالمكرر، ألا تراه يقول: لو لم نكتب الحديث خمسين مرة ما عرفناه.", en: "He means with the repeated ones. Do you not see that he says: If we did not write a hadith fifty times, we would not know it.", p: "Siyar 11/85" }],
      see: ["These may be two talks at two times, so both numbers can be true. Al-Dhahabi explains the size: one hadith with fifty chains counts fifty times.","قد يكونان مجلسين في زمنين، فيصحّ العددان. ويفسّر الذهبي الكثرة: الحديث الواحد من خمسين طريقًا يُعدّ خمسين."] },

    { id: "four", root: "ubayd", t: ["The four men of hadith","أربعة الحديث"], lead: ["Abu Ubayd named the four great men of hadith and said what each did best. The four names do not change. What Yahya did best does.","سمّى أبو عبيد أربعة كبار في الحديث وذكر ما تميّز به كل واحد. الأسماء لا تتغيّر، ويتغيّر ما تميّز به يحيى."],
      same: ["أربعة: … أحمد بن حنبل … علي بن المديني … ابن أبي شيبة … يحيى بن معين","Four: Ahmad ibn Hanbal, Ali ibn al-Madini, Ibn Abi Shayba and Yahya ibn Ma'in"],
      vs: [
        { path: ["qatawani","iazhar"], b: [["m","31/551"],["d","11/85",1]], ar: "{انتهى العلم إلى أربعة}… وأحمد بن حنبل، أفقههم فيه، وعلي بن المديني أعلمهم به، ويحيى بن معين {أكتبهم له}.", en: "{Knowledge ended with four men}... Ahmad ibn Hanbal understands it best, Ali ibn al-Madini knows it best, and Yahya ibn Ma'in {wrote the most of it}." },
        { path: ["murabba","umara","katib"], b: [["m","31/551"],["d","11/85",0]], ar: "{ربانيو الحديث أربعة}: فأعلمهم بالحلال والحرام أحمد بن حنبل… {وأعلمهم بصحيح الحديث وسقيمه} يحيى بن معين.", en: "{The masters of hadith are four}. Ahmad ibn Hanbal knows best what is lawful and unlawful... and Yahya ibn Ma'in {knows best which hadith is sound and which is weak}." } ],
      pc: [[["The same four names","الأسماء الأربعة نفسها"],[1,2]],[["Yahya wrote the most","يحيى أكتبهم"],[1]],[["Yahya knows sound from weak","يحيى أعلمهم بالصحيح والسقيم"],[2]]],
      see: ["The two versions praise different things: his hand, or his judgement. Al-Dhahabi gives the first as the main text and adds the second as \"another version\".","تمدح الروايتان أمرين مختلفين: كثرة كتابته أو حسن نقده. وجعل الذهبي الأولى أصلًا وذكر الثانية بقوله «وفي رواية»."] },
  ];
})();
