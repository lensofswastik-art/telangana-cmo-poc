export type Locale = "en" | "te" | "hi" | "ur";

export interface LocalizedText {
  en: string;
  te: string;
  hi: string;
  ur: string;
}

function t(en: string, te: string, hi: string, ur: string): LocalizedText {
  return { en, te, hi, ur };
}

// Primary nav row (Figma HOME-10) + hamburger "Menu" label.
export const NAV = {
  home: t("Home", "హోమ్", "होम", "ہوم"),
  about: t("About", "గురించి", "परिचय", "تعارف"),
  government: t("Government", "ప్రభుత్వం", "सरकार", "حکومت"),
  citizens: t("Citizens", "పౌరులు", "नागरिक", "شہری"),
  business: t("Business & Investments", "వ్యాపారం & పెట్టుబడులు", "व्यापार और निवेश", "کاروبار اور سرمایہ کاری"),
  legislature: t("Legislature", "శాసనసభ", "विधायिका", "مقننہ"),
  judiciary: t("Judiciary", "న్యాయవ్యవస్థ", "न्यायपालिका", "عدلیہ"),
  departments: t("Departments", "శాఖలు", "विभाग", "محکمے"),
  contacts: t("Contacts", "సంప్రదింపులు", "संपर्क", "رابطے"),
  rti: t("RTI", "సమాచార హక్కు", "सूचना का अधिकार", "حق اطلاعات"),
  menu: t("Menu", "మెనూ", "मेनू", "مینو"),
  search: t("Search", "శోధించండి", "खोजें", "تلاش کریں"),
};

export const SEARCH_PLACEHOLDERS = {
  en: [
    "Search about Govt. schemes",
    "Search about RTIs",
    "Search for a department",
    "Search about citizen services",
  ],
  te: [
    "ప్రభుత్వ పథకాల గురించి శోధించండి",
    "సమాచార హక్కు గురించి శోధించండి",
    "ఒక శాఖ కోసం శోధించండి",
    "పౌర సేవల గురించి శోధించండి",
  ],
  hi: [
    "सरकारी योजनाओं के बारे में खोजें",
    "सूचना के अधिकार के बारे में खोजें",
    "किसी विभाग के लिए खोजें",
    "नागरिक सेवाओं के बारे में खोजें",
  ],
  ur: [
    "سرکاری اسکیموں کے بارے میں تلاش کریں",
    "آر ٹی آئی کے بارے میں تلاش کریں",
    "کسی محکمے کی تلاش کریں",
    "شہری خدمات کے بارے میں تلاش کریں",
  ],
};

// Top marquee ticker.
export const MARQUEE = [
  t(
    "Emergency contact: 2134096745",
    "అత్యవసర సంప్రదింపు: 2134096745",
    "आपातकालीन संपर्क: 2134096745",
    "ایمرجنسی رابطہ: 2134096745",
  ),
  t(
    "Apply for the Aasara pension scheme before 30 September",
    "30 సెప్టెంబర్‌లోపు ఆసరా పింఛను పథకానికి దరఖాస్తు చేసుకోండి",
    "30 सितंबर से पहले आसरा पेंशन योजना के लिए आवेदन करें",
    "آسرا پنشن اسکیم کے لیے 30 ستمبر سے پہلے درخواست دیں",
  ),
];

// Hero section.
export const HERO = {
  headline: t("Telangana", "తెలంగాణ", "तेलंगाना", "تلنگانہ"),
  subtext: t(
    "enables opportunity for every citizen, every business, every visitor.",
    "ప్రతి పౌరుడికి, ప్రతి వ్యాపారానికి, ప్రతి సందర్శకుడికి అవకాశాలను అందిస్తుంది.",
    "हर नागरिक, हर व्यवसाय, हर आगंतुक के लिए अवसर प्रदान करता है।",
    "ہر شہری، ہر کاروبار، ہر آنے والے کے لیے مواقع فراہم کرتا ہے۔",
  ),
  cta: t("Get Citizen Services", "పౌర సేవలను పొందండి", "नागरिक सेवाएं प्राप्त करें", "شہری خدمات حاصل کریں"),
  governorTitle: t("Hon'ble Governor", "గౌరవనీయ గవర్నర్", "माननीय राज्यपाल", "معزز گورنر"),
  cmTitle: t("Hon'ble Chief Minister", "గౌరవనీయ ముఖ్యమంత్రి", "माननीय मुख्यमंत्री", "معزز وزیر اعلیٰ"),
};

// StatBand (HOME-06).
export const STAT_BAND = [
  t(
    "Aadhar linked services delivered digitally",
    "డిజిటల్‌గా అందించిన ఆధార్-అనుసంధాన సేవలు",
    "डिजिटल रूप से प्रदान की गई आधार-लिंक्ड सेवाएं",
    "آدھار سے منسلک ڈیجیٹل طور پر فراہم کردہ خدمات",
  ),
  t(
    "Gross state domestic product (FY24)",
    "రాష్ట్ర స్థూల దేశీయోత్పత్తి (FY24)",
    "सकल राज्य घरेलू उत्पाद (वित्त वर्ष 24)",
    "مجموعی ریاستی گھریلو پیداوار (مالی سال 24)",
  ),
  t(
    "Citizen services online through MEE SEVA",
    "మీ సేవ ద్వారా ఆన్‌లైన్‌లో పౌర సేవలు",
    "मी सेवा के माध्यम से ऑनलाइन नागरिक सेवाएं",
    "می سیوا کے ذریعے آن لائن شہری خدمات",
  ),
];

// AudiencePathways (HOME-04) — section heading + per-tab nav labels, ghost
// word, body copy, and CTA label. Object keys mirror pathwayData.ts ids.
export const PATHWAYS = {
  title: t("Telangana", "తెలంగాణ", "तेलंगाना", "تلنگانہ"),
  subtitle: t(
    "Rooted in grit, rich in heart, and rising as one.",
    "పట్టుదలలో పాతుకుపోయి, హృదయంలో సంపన్నమై, ఏకమై ఎదుగుతోంది.",
    "दृढ़ता में निहित, हृदय में समृद्ध, और एक साथ आगे बढ़ता हुआ।",
    "عزم میں جڑا، دل میں مالا مال، اور ایک ساتھ ترقی کرتا ہوا۔",
  ),
  readMore: t("Read more", "మరింత చదవండి", "और पढ़ें", "مزید پڑھیں"),
  exploreTourism: t("Explore tourism", "పర్యాటకాన్ని అన్వేషించండి", "पर्यटन का अन्वेषण करें", "سیاحت دریافت کریں"),
  panels: {
    about: {
      navLabel: t("About Telangana", "తెలంగాణ గురించి", "तेलंगाना के बारे में", "تلنگانہ کے بارے میں"),
      ghostWord: t("Telangana", "తెలంగాణ", "तेलंगाना", "تلنگانہ"),
      body: t(
        "as a geographical and political entity was born on June 2, 2014 as the 29th and the youngest state in Union of India. As an economic, social, cultural and historical entity it has a glorious history of at least two thousand five hundred years or more.",
        "భౌగోళిక మరియు రాజకీయ అస్తిత్వంగా జూన్ 2, 2014న భారత సమాఖ్యలో 29వ మరియు అత్యంత చిన్న రాష్ట్రంగా ఆవిర్భవించింది. ఆర్థిక, సామాజిక, సాంస్కృతిక మరియు చారిత్రక అస్తిత్వంగా చూస్తే కనీసం రెండు వేల ఐదు వందల సంవత్సరాలకు పైగా వైభవోపేతమైన చరిత్ర దీనికి ఉంది.",
        "एक भौगोलिक और राजनीतिक इकाई के रूप में 2 जून, 2014 को भारत संघ के 29वें और सबसे नए राज्य के रूप में अस्तित्व में आया। एक आर्थिक, सामाजिक, सांस्कृतिक और ऐतिहासिक इकाई के रूप में इसका कम से कम ढाई हज़ार वर्षों से भी अधिक का गौरवशाली इतिहास है।",
        "بطور جغرافیائی و سیاسی وجود 2 جون 2014 کو بھارتی وفاق کی 29ویں اور سب سے نئی ریاست کے طور پر معرض وجود میں آیا۔ ایک معاشی، سماجی، ثقافتی اور تاریخی وجود کے طور پر اس کی کم از کم ڈھائی ہزار سال یا اس سے زیادہ کی شاندار تاریخ ہے۔",
      ),
    },
    citizenServices: {
      navLabel: t("Citizen Services", "పౌర సేవలు", "नागरिक सेवाएं", "شہری خدمات"),
      ghostWord: t("Services", "సేవలు", "सेवाएं", "خدمات"),
      body: t(
        "Explore all the citizen benefits through administrations",
        "పరిపాలన ద్వారా అందించే అన్ని పౌర ప్రయోజనాలను అన్వేషించండి",
        "प्रशासन के माध्यम से सभी नागरिक लाभों का अन्वेषण करें",
        "انتظامیہ کے ذریعے تمام شہری فوائد دریافت کریں",
      ),
      serviceGetCitizen: t("Get Citizen Services", "పౌర సేవలను పొందండి", "नागरिक सेवाएं प्राप्त करें", "شہری خدمات حاصل کریں"),
      serviceGetState: t("Get State Services", "రాష్ట్ర సేవలను పొందండి", "राज्य सेवाएं प्राप्त करें", "ریاستی خدمات حاصل کریں"),
      serviceGetCentral: t("Get Central Services", "కేంద్ర సేవలను పొందండి", "केंद्रीय सेवाएं प्राप्त करें", "مرکزی خدمات حاصل کریں"),
      servicePublicUtility: t("Public Utility Forms", "ప్రజా ఉపయోగ ఫారాలు", "सार्वजनिक उपयोगिता प्रपत्र", "پبلک یوٹیلیٹی فارمز"),
    },
    invest: {
      navLabel: t("Invest in Telangana", "తెలంగాణలో పెట్టుబడి", "तेलंगाना में निवेश करें", "تلنگانہ میں سرمایہ کاری کریں"),
      ghostWord: t("Investment", "పెట్టుబడి", "निवेश", "سرمایہ کاری"),
      body: t(
        "Invest in the fastest growing State in India. Telangana has been at the forefront of development with innovative policy initiatives to encourage the establishment of business ventures and investment.",
        "భారతదేశంలో అత్యంత వేగంగా అభివృద్ధి చెందుతున్న రాష్ట్రంలో పెట్టుబడి పెట్టండి. వ్యాపార సంస్థల స్థాపనను, పెట్టుబడులను ప్రోత్సహించే వినూత్న విధాన కార్యక్రమాలతో తెలంగాణ అభివృద్ధిలో ముందంజలో ఉంది.",
        "भारत के सबसे तेज़ी से बढ़ते राज्य में निवेश करें। व्यावसायिक उपक्रमों की स्थापना और निवेश को प्रोत्साहित करने वाली नवीन नीतिगत पहलों के साथ तेलंगाना विकास में सबसे आगे रहा है।",
        "بھارت کی تیزی سے ترقی کرتی ریاست میں سرمایہ کاری کریں۔ کاروباری منصوبوں کے قیام اور سرمایہ کاری کی حوصلہ افزائی کے لیے جدید پالیسی اقدامات کے ساتھ تلنگانہ ترقی میں سب سے آگے رہا ہے۔",
      ),
      statTop3: t("TOP 3", "టాప్ 3", "टॉप 3", "ٹاپ 3"),
      statTop3Line2: t("STATES", "రాష్ట్రాలు", "राज्य", "ریاستیں"),
      statTop3Label: t("for ", "కోసం ", "के लिए ", "کے لیے "),
      statTop3Accent: t(
        "'Ease of Doing Business.'",
        "'వ్యాపార సౌలభ్యం.'",
        "'व्यापार करने में सुगमता।'",
        "'کاروبار کرنے میں آسانی۔'",
      ),
      statGsdp: t("14.9%", "14.9%", "14.9%", "14.9%"),
      statGsdpLine2: t("GSDP Growth", "GSDP వృద్ధి", "GSDP वृद्धि", "GSDP نمو"),
      statGsdpLabel: t("(2018-19)", "(2018-19)", "(2018-19)", "(2018-19)"),
    },
    working: {
      navLabel: t("Working in Telangana", "తెలంగాణలో ఉద్యోగం", "तेलंगाना में कार्य करना", "تلنگانہ میں کام کرنا"),
      ghostWord: t("Work", "పని", "कार्य", "کام"),
      body: t(
        "With the employment rate being on the surge and unemployment on a declining trajectory, the state with its promising work culture, affordable travel and connectivity is haven to people looking for work opportunities.",
        "ఉపాధి రేటు పెరుగుతూ, నిరుద్యోగం తగ్గుతున్న నేపథ్యంలో, ఆశాజనకమైన పని సంస్కృతి, సరసమైన ప్రయాణం మరియు కనెక్టివిటీతో ఈ రాష్ట్రం ఉద్యోగ అవకాశాలు వెతుకుతున్న వారికి స్వర్గధామంగా మారింది.",
        "रोज़गार दर में वृद्धि और बेरोज़गारी में गिरावट के साथ, अपनी आशाजनक कार्य संस्कृति, किफायती यात्रा और कनेक्टिविटी वाला यह राज्य कार्य अवसरों की तलाश करने वालों के लिए स्वर्ग है।",
        "روزگار کی شرح میں اضافے اور بے روزگاری میں کمی کے ساتھ، اپنی امید افزا کام کی ثقافت، سستے سفر اور رابطے کے ساتھ یہ ریاست کام کے مواقع تلاش کرنے والوں کے لیے جنت ہے۔",
      ),
      statJobs: t("22.5L+", "22.5L+", "22.5L+", "22.5L+"),
      statJobsLabel: t("Jobs created", "ఉద్యోగాలు సృష్టించబడ్డాయి", "नौकरियां सृजित", "پیدا شدہ ملازمتیں"),
      statSectors: t("14", "14", "14", "14"),
      statSectorsLabel: t("Priority sectors", "ప్రాధాన్య రంగాలు", "प्राथमिकता क्षेत्र", "ترجیحی شعبے"),
      statParticipation: t(">52.43%", ">52.43%", ">52.43%", ">52.43%"),
      statParticipationLabel: t(
        "Labour Participation Rate",
        "శ్రామిక భాగస్వామ్య రేటు",
        "श्रम भागीदारी दर",
        "لیبر شراکت کی شرح",
      ),
    },
    living: {
      navLabel: t("Living in Telangana", "తెలంగాణలో జీవనం", "तेलंगाना में जीवन", "تلنگانہ میں زندگی"),
      ghostWord: t("Living", "జీవనం", "जीवन", "زندگی"),
      body: t(
        "Telangana is a rapidly developing state and economy. It ranks first in the country in terms of per capita income which is 3.08 lakhs that is 1.8 times higher than the national average. With quality infrastructure in Transportation, Energy, Communications, Water supply, and Sanitation, affordable living, increasing green cover (7.7% increase in 5 years), pleasant climate, and ever-expanding work opportunities, Telangana is rapidly becoming the most accessible and sought after state to live in.",
        "తెలంగాణ వేగంగా అభివృద్ధి చెందుతున్న రాష్ట్రం మరియు ఆర్థిక వ్యవస్థ. తలసరి ఆదాయం రూ. 3.08 లక్షలతో దేశంలో మొదటి స్థానంలో ఉంది, ఇది జాతీయ సగటు కంటే 1.8 రెట్లు ఎక్కువ. రవాణా, ఇంధనం, కమ్యూనికేషన్స్, నీటి సరఫరా మరియు పారిశుద్ధ్యంలో నాణ్యమైన మౌలిక సదుపాయాలు, సరసమైన జీవన వ్యయం, పెరుగుతున్న పచ్చదనం (5 సంవత్సరాల్లో 7.7% పెరుగుదల), ఆహ్లాదకరమైన వాతావరణం మరియు నిరంతరం విస్తరిస్తున్న ఉద్యోగ అవకాశాలతో, తెలంగాణ నివసించడానికి అత్యంత అనువైన మరియు కోరుకోదగిన రాష్ట్రంగా వేగంగా మారుతోంది.",
        "तेलंगाना तेज़ी से विकसित होता राज्य और अर्थव्यवस्था है। प्रति व्यक्ति आय के मामले में यह देश में पहले स्थान पर है, जो 3.08 लाख है और राष्ट्रीय औसत से 1.8 गुना अधिक है। परिवहन, ऊर्जा, संचार, जल आपूर्ति और स्वच्छता में गुणवत्तापूर्ण बुनियादी ढांचे, किफायती जीवन-यापन, बढ़ते हरित आवरण (5 वर्षों में 7.7% वृद्धि), सुहावने मौसम और लगातार बढ़ते कार्य अवसरों के साथ, तेलंगाना तेज़ी से रहने के लिए सबसे सुलभ और पसंदीदा राज्य बनता जा रहा है।",
        "تلنگانہ تیزی سے ترقی کرتی ریاست اور معیشت ہے۔ فی کس آمدنی کے لحاظ سے یہ ملک میں پہلے نمبر پر ہے جو 3.08 لاکھ روپے ہے، یعنی قومی اوسط سے 1.8 گنا زیادہ۔ نقل و حمل، توانائی، مواصلات، پانی کی فراہمی اور صفائی میں معیاری بنیادی ڈھانچے، سستی زندگی، بڑھتے ہوئے سبزہ زار (5 سالوں میں 7.7% اضافہ)، خوشگوار موسم اور مسلسل بڑھتے ہوئے کام کے مواقع کے ساتھ، تلنگانہ تیزی سے رہنے کے لیے سب سے قابل رسائی اور مطلوب ریاست بنتی جا رہی ہے۔",
      ),
    },
    visiting: {
      navLabel: t("Visiting Telangana", "తెలంగాణ సందర్శన", "तेलंगाना की यात्रा", "تلنگانہ کی سیاحت"),
      ghostWord: t("Visiting", "సందర్శన", "यात्रा", "سیاحت"),
      body: t(
        "Telangana's rich cultural heritage, history and topography have endowed the state with a variety of tourist destinations, from waterfalls and hills to temples and forts. With affordable travel and stay, a unique albeit delicious blend of South-indian and Nizami cuisines, amusement and adventure parks, hospitality, lakes, historical attractions and medical tourism, Telangana has a little something for every visitor.",
        "తెలంగాణ యొక్క సుసంపన్నమైన సాంస్కృతిక వారసత్వం, చరిత్ర మరియు భౌగోళిక స్వరూపం రాష్ట్రానికి జలపాతాలు, కొండల నుండి దేవాలయాలు, కోటల వరకు వైవిధ్యమైన పర్యాటక ప్రదేశాలను అందించాయి. సరసమైన ప్రయాణం, బస, దక్షిణ భారత మరియు నిజామీ వంటకాల ప్రత్యేకమైన అపురూప మిశ్రమం, వినోద మరియు సాహస పార్కులు, ఆతిథ్యం, సరస్సులు, చారిత్రక ఆకర్షణలు మరియు వైద్య పర్యాటకంతో, తెలంగాణ ప్రతి సందర్శకుడికి ఏదో ఒకటి అందిస్తుంది.",
        "तेलंगाना की समृद्ध सांस्कृतिक विरासत, इतिहास और भौगोलिक बनावट ने राज्य को झरनों और पहाड़ियों से लेकर मंदिरों और किलों तक विविध पर्यटन स्थल प्रदान किए हैं। किफायती यात्रा और ठहराव, दक्षिण भारतीय और निज़ामी व्यंजनों के अनूठे स्वादिष्ट मिश्रण, मनोरंजन और साहसिक पार्कों, आतिथ्य, झीलों, ऐतिहासिक आकर्षणों और चिकित्सा पर्यटन के साथ, तेलंगाना में हर आगंतुक के लिए कुछ न कुछ है।",
        "تلنگانہ کا بھرپور ثقافتی ورثہ، تاریخ اور جغرافیہ ریاست کو آبشاروں اور پہاڑیوں سے لے کر مندروں اور قلعوں تک متنوع سیاحتی مقامات فراہم کرتا ہے۔ سستے سفر اور قیام، جنوبی ہندوستانی اور نظامی کھانوں کے منفرد اور لذیذ امتزاج، تفریحی اور مہماتی پارکوں، مہمان نوازی، جھیلوں، تاریخی مقامات اور طبی سیاحت کے ساتھ، تلنگانہ میں ہر آنے والے کے لیے کچھ نہ کچھ موجود ہے۔",
      ),
    },
    learning: {
      navLabel: t("Learning in Telangana", "తెలంగాణలో విద్య", "तेलंगाना में शिक्षा", "تلنگانہ میں تعلیم"),
      ghostWord: t("Learning", "విద్య", "शिक्षा", "تعلیم"),
      body: t(
        "Telangana has world class educational institutions that provide quality education in a variety of disciplines and has opportunities in different sectors that one can enter after their education. Students after receiving quality education, are equipped with all the skills required to get into any field of their choice. Telangana has seen an exponential increase in the number of students from the state receiving admissions in numerous reputed institutions across the globe and various other international opportunities is indicative of the quality of education in Telangana.",
        "తెలంగాణలో వివిధ విభాగాలలో నాణ్యమైన విద్యను అందించే ప్రపంచస్థాయి విద్యా సంస్థలు ఉన్నాయి మరియు విద్య తర్వాత ప్రవేశించగల వివిధ రంగాలలో అవకాశాలు ఉన్నాయి. నాణ్యమైన విద్యను పొందిన తర్వాత విద్యార్థులు తమకు నచ్చిన ఏ రంగంలోనైనా ప్రవేశించడానికి అవసరమైన అన్ని నైపుణ్యాలతో సన్నద్ధమవుతారు. ప్రపంచవ్యాప్తంగా పేరుపొందిన అనేక సంస్థలలో రాష్ట్రం నుండి విద్యార్థుల ప్రవేశాల సంఖ్య గణనీయంగా పెరగడం మరియు అనేక ఇతర అంతర్జాతీయ అవకాశాలు తెలంగాణలో విద్యా నాణ్యతకు నిదర్శనం.",
        "तेलंगाना में विश्वस्तरीय शैक्षणिक संस्थान हैं जो विभिन्न विषयों में गुणवत्तापूर्ण शिक्षा प्रदान करते हैं और शिक्षा के बाद विभिन्न क्षेत्रों में अवसर उपलब्ध हैं। गुणवत्तापूर्ण शिक्षा प्राप्त करने के बाद विद्यार्थी अपनी पसंद के किसी भी क्षेत्र में प्रवेश के लिए आवश्यक सभी कौशलों से लैस होते हैं। दुनिया भर के प्रतिष्ठित संस्थानों में राज्य के विद्यार्थियों के प्रवेश की संख्या में तेज़ वृद्धि और अन्य कई अंतरराष्ट्रीय अवसर तेलंगाना में शिक्षा की गुणवत्ता को दर्शाते हैं।",
        "تلنگانہ میں عالمی معیار کے تعلیمی ادارے ہیں جو مختلف مضامین میں معیاری تعلیم فراہم کرتے ہیں اور تعلیم کے بعد داخل ہونے کے لیے مختلف شعبوں میں مواقع موجود ہیں۔ معیاری تعلیم حاصل کرنے کے بعد طلبہ اپنی پسند کے کسی بھی شعبے میں داخل ہونے کے لیے درکار تمام مہارتوں سے لیس ہوتے ہیں۔ دنیا بھر کے معتبر اداروں میں ریاست کے طلبہ کے داخلوں کی تعداد میں تیزی سے اضافہ اور دیگر بین الاقوامی مواقع تلنگانہ میں تعلیم کے معیار کی عکاسی کرتے ہیں۔",
      ),
    },
  },
};

// PartnerMarquee.
export const PARTNER_MARQUEE = {
  title: t(
    "Connected to India's digital infrastructure",
    "భారతదేశ డిజిటల్ మౌలిక సదుపాయాలకు అనుసంధానించబడింది",
    "भारत के डिजिटल बुनियादी ढांचे से जुड़ा हुआ",
    "بھارت کے ڈیجیٹل بنیادی ڈھانچے سے منسلک",
  ),
};

// GrowthHighlights.
export const GROWTH = {
  title: t(
    "Where Telangana is growing",
    "తెలంగాణ ఎక్కడ అభివృద్ధి చెందుతోంది",
    "तेलंगाना कहां बढ़ रहा है",
    "تلنگانہ کہاں ترقی کر رہا ہے",
  ),
  subtitle: t(
    "Jobs, industry, healthcare, education, and tourism — see what's driving the state forward.",
    "ఉద్యోగాలు, పరిశ్రమ, ఆరోగ్య సంరక్షణ, విద్య మరియు పర్యాటకం — రాష్ట్రాన్ని ముందుకు నడిపిస్తున్నది చూడండి.",
    "रोज़गार, उद्योग, स्वास्थ्य सेवा, शिक्षा और पर्यटन — देखें राज्य को आगे क्या बढ़ा रहा है।",
    "ملازمتیں، صنعت، صحت کی دیکھ بھال، تعلیم اور سیاحت — دیکھیں ریاست کو کیا آگے بڑھا رہا ہے۔",
  ),
  cards: {
    budget: {
      title: t(
        "Telangana Budget 2026-27",
        "తెలంగాణ బడ్జెట్ 2026-27",
        "तेलंगाना बजट 2026-27",
        "تلنگانہ بجٹ 2026-27",
      ),
      description: t(
        "View the Annual budget documents for the financial year 2026-27 to the State Legislature.",
        "రాష్ట్ర శాసనసభకు 2026-27 ఆర్థిక సంవత్సరానికి సంబంధించిన వార్షిక బడ్జెట్ పత్రాలను వీక్షించండి.",
        "राज्य विधानमंडल के लिए वित्तीय वर्ष 2026-27 के वार्षिक बजट दस्तावेज़ देखें।",
        "ریاستی مقننہ کے لیے مالی سال 2026-27 کے سالانہ بجٹ دستاویزات دیکھیں۔",
      ),
      ctaLabel: t("View documents", "పత్రాలను చూడండి", "दस्तावेज़ देखें", "دستاویزات دیکھیں"),
    },
    industry: {
      title: t(
        "State Industrial Policy",
        "రాష్ట్ర పారిశ్రామిక విధానం",
        "राज्य औद्योगिक नीति",
        "ریاستی صنعتی پالیسی",
      ),
      description: t(
        "The policy framework intends to provide a business regulatory environment where doing business would be as easy as shaking hands.",
        "వ్యాపారం చేయడం చేతులు కలపడమంత సులభంగా ఉండే వ్యాపార నియంత్రణ వాతావరణాన్ని అందించాలని ఈ విధాన చట్రం ఉద్దేశించింది.",
        "यह नीतिगत ढांचा एक ऐसा व्यावसायिक नियामक वातावरण प्रदान करने का इरादा रखता है जहां व्यापार करना हाथ मिलाने जितना आसान हो।",
        "اس پالیسی فریم ورک کا مقصد ایک ایسا کاروباری ریگولیٹری ماحول فراہم کرنا ہے جہاں کاروبار کرنا ہاتھ ملانے جتنا آسان ہو۔",
      ),
      ctaLabel: t("Read more", "మరింత చదవండి", "और पढ़ें", "مزید پڑھیں"),
    },
    tourism: {
      title: t("Telangana Tourism", "తెలంగాణ పర్యాటకం", "तेलंगाना पर्यटन", "تلنگانہ سیاحت"),
      description: t(
        "Telangana has a variety of tourist attractions including historical places, monuments, forts, waterfalls, forests and temples.",
        "తెలంగాణలో చారిత్రక ప్రదేశాలు, స్మారక చిహ్నాలు, కోటలు, జలపాతాలు, అడవులు మరియు దేవాలయాలతో సహా వైవిధ్యమైన పర్యాటక ఆకర్షణలు ఉన్నాయి.",
        "तेलंगाना में ऐतिहासिक स्थल, स्मारक, किले, झरने, वन और मंदिरों सहित विविध पर्यटन आकर्षण हैं।",
        "تلنگانہ میں تاریخی مقامات، یادگاریں، قلعے، آبشاریں، جنگلات اور مندروں سمیت متنوع سیاحتی مقامات ہیں۔",
      ),
      ctaLabel: t("Read more", "మరింత చదవండి", "और पढ़ें", "مزید پڑھیں"),
    },
    employment: {
      title: t(
        "Employment & Skilling",
        "ఉపాధి & నైపుణ్యాభివృద్ధి",
        "रोज़गार और कौशल विकास",
        "روزگار اور ہنر مندی",
      ),
      description: t(
        "Telangana added over 22.5 lakh jobs in the past 9 years across IT, Pharma, and public sector roles",
        "గత 9 సంవత్సరాలలో ఐటీ, ఫార్మా మరియు ప్రభుత్వ రంగ ఉద్యోగాలలో తెలంగాణ 22.5 లక్షలకు పైగా ఉద్యోగాలను జోడించింది",
        "तेलंगाना ने पिछले 9 वर्षों में आईटी, फार्मा और सार्वजनिक क्षेत्र में 22.5 लाख से अधिक नौकरियां जोड़ीं",
        "تلنگانہ نے گزشتہ 9 برسوں میں آئی ٹی، فارما اور پبلک سیکٹر میں 22.5 لاکھ سے زائد ملازمتیں پیدا کیں",
      ),
      ctaLabel: t("Explore Opportunities", "అవకాశాలను అన్వేషించండి", "अवसर देखें", "مواقع دریافت کریں"),
    },
    healthcare: {
      title: t(
        "Healthcare & Life Sciences",
        "ఆరోగ్య సంరక్షణ & జీవశాస్త్రాలు",
        "स्वास्थ्य सेवा और जीवन विज्ञान",
        "صحت کی دیکھ بھال اور لائف سائنسز",
      ),
      description: t(
        "Home to Genome Valley and one of India's fastest-growing pharma and life sciences ecosystems.",
        "జీనోమ్ వ్యాలీకి నిలయం మరియు భారతదేశంలో వేగంగా అభివృద్ధి చెందుతున్న ఫార్మా, జీవశాస్త్ర పర్యావరణ వ్యవస్థలలో ఒకటి.",
        "जीनोम वैली का घर और भारत के सबसे तेज़ी से बढ़ते फार्मा और जीवन विज्ञान पारिस्थितिकी तंत्रों में से एक।",
        "جینوم ویلی کا مسکن اور بھارت کے تیزی سے بڑھتے ہوئے فارما اور لائف سائنسز ماحولیاتی نظاموں میں سے ایک۔",
      ),
      ctaLabel: t("Learn more", "మరింత తెలుసుకోండి", "और जानें", "مزید جانیں"),
    },
    education: {
      title: t("Education", "విద్య", "शिक्षा", "تعلیم"),
      description: t(
        "Universities, scholarships, and skilling programs building Telangana's future workforce",
        "తెలంగాణ భవిష్యత్ శ్రామిక శక్తిని నిర్మిస్తున్న విశ్వవిద్యాలయాలు, స్కాలర్‌షిప్‌లు మరియు నైపుణ్య కార్యక్రమాలు",
        "विश्वविद्यालय, छात्रवृत्तियां और कौशल कार्यक्रम तेलंगाना के भविष्य के कार्यबल का निर्माण कर रहे हैं",
        "یونیورسٹیاں، وظائف اور ہنر مندی کے پروگرام تلنگانہ کی مستقبل کی افرادی قوت تشکیل دے رہے ہیں",
      ),
      ctaLabel: t("Learn more", "మరింత తెలుసుకోండి", "और जानें", "مزید جانیں"),
    },
  },
};

// CM Relief Fund.
export const CM_RELIEF = {
  titleLine1: t("Chief Minister", "ముఖ్యమంత్రి", "मुख्यमंत्री", "وزیر اعلیٰ"),
  titleLine2: t("Relief Fund", "సహాయనిధి", "राहत कोष", "امدادی فنڈ"),
  subtitle: t(
    "Extending a helping hand to citizens facing hardship and distress..",
    "కష్టాలు, ఇబ్బందులు ఎదుర్కొంటున్న పౌరులకు సహాయ హస్తం అందిస్తోంది..",
    "कठिनाई और संकट का सामना कर रहे नागरिकों की सहायता के लिए हाथ बढ़ाना..",
    "مشکلات اور پریشانی کا سامنا کرنے والے شہریوں کی مدد کے لیے ہاتھ بڑھانا۔۔",
  ),
  cta: t("Donate Now", "ఇప్పుడే విరాళం ఇవ్వండి", "अभी दान करें", "ابھی عطیہ کریں"),
};

// News & Press Releases carousel (chrome only — article content stays in
// its originally published language, matching real newsroom practice).
export const NEWS = {
  heading: t("News & Press Releases", "వార్తలు & పత్రికా ప్రకటనలు", "समाचार और प्रेस विज्ञप्तियां", "خبریں اور پریس ریلیز"),
  readMore: t("Read More", "మరింత చదవండి", "और पढ़ें", "مزید پڑھیں"),
  prevAria: t("Previous news", "మునుపటి వార్త", "पिछला समाचार", "پچھلی خبر"),
  nextAria: t("Next news", "తదుపరి వార్త", "अगला समाचार", "اگلی خبر"),
};

// Site-wide footer.
export const FOOTER = {
  directoryLinksTitle: t("Directory Links", "డైరెక్టరీ లింక్‌లు", "निर्देशिका लिंक", "ڈائریکٹری روابط"),
  directoryLinks: [
    t("State Web Directory", "రాష్ట్ర వెబ్ డైరెక్టరీ", "राज्य वेब निर्देशिका", "ریاستی ویب ڈائریکٹری"),
    t("District Web Directory", "జిల్లా వెబ్ డైరెక్టరీ", "जिला वेब निर्देशिका", "ضلعی ویب ڈائریکٹری"),
    t("Other State Web Directory", "ఇతర రాష్ట్రాల వెబ్ డైరెక్టరీ", "अन्य राज्य वेब निर्देशिका", "دیگر ریاستی ویب ڈائریکٹری"),
    t("Other Important Links", "ఇతర ముఖ్యమైన లింక్‌లు", "अन्य महत्वपूर्ण लिंक", "دیگر اہم روابط"),
    t("Contact Directory", "సంప్రదింపు డైరెక్టరీ", "संपर्क निर्देशिका", "رابطہ ڈائریکٹری"),
  ],
  emergencyContactsTitle: t("Emergency Contacts", "అత్యవసర సంప్రదింపులు", "आपातकालीन संपर्क", "ہنگامی رابطے"),
  emergencyContacts: [
    t("Police : 100", "పోలీసు : 100", "पुलिस : 100", "پولیس : 100"),
    t("Fire : 101", "అగ్నిమాపక : 101", "फायर : 101", "فائر : 101"),
    t("Ambulance : 108", "అంబులెన్స్ : 108", "एंबुलेंस : 108", "ایمبولینس : 108"),
    t("Blood Bank : 040-24745243", "బ్లడ్ బ్యాంక్ : 040-24745243", "ब्लड बैंक : 040-24745243", "بلڈ بینک : 040-24745243"),
  ],
  mediaTitle: t("Media", "మీడియా", "मीडिया", "میڈیا"),
  media: [
    t("Photo Gallery", "ఫోటో గ్యాలరీ", "फोटो गैलरी", "فوٹو گیلری"),
    t("Video Gallery", "వీడియో గ్యాలరీ", "वीडियो गैलरी", "ویڈیو گیلری"),
    t("News & Press Releases", "వార్తలు & పత్రికా ప్రకటనలు", "समाचार और प्रेस विज्ञप्तियां", "خبریں اور پریس ریلیز"),
  ],
  cta: t("Get Citizen Services", "పౌర సేవలను పొందండి", "नागरिक सेवाएं प्राप्त करें", "شہری خدمات حاصل کریں"),
  governorTitle: t("Hon'ble Governor", "గౌరవనీయ గవర్నర్", "माननीय राज्यपाल", "معزز گورنر"),
  cmTitle: t("Hon'ble Chief Minister", "గౌరవనీయ ముఖ్యమంత్రి", "माननीय मुख्यमंत्री", "معزز وزیر اعلیٰ"),
  copyright: t(
    "Copyright © 2026 Government of Telangana.",
    "కాపీరైట్ © 2026 తెలంగాణ ప్రభుత్వం.",
    "कॉपीराइट © 2026 तेलंगाना सरकार।",
    "کاپی رائٹ © 2026 حکومتِ تلنگانہ۔",
  ),
  backToTop: t("Back to top", "పైకి వెళ్ళు", "ऊपर जाएं", "اوپر جائیں"),
};

// Hamburger off-canvas secondary menu.
export const SECONDARY_MENU = {
  governmentStructureTitle: t(
    "Government structure",
    "ప్రభుత్వ నిర్మాణం",
    "सरकारी संरचना",
    "حکومتی ڈھانچہ",
  ),
  languageTitle: t("Language", "భాష", "भाषा", "زبان"),
  accessibilityTitle: t("Accessibility", "ప్రాప్యత", "पहुंच-योग्यता", "رسائی"),
  accessibilityStatement: t(
    "Accessibility statement",
    "ప్రాప్యత ప్రకటన",
    "पहुंच-योग्यता विवरण",
    "رسائی کا بیان",
  ),
  emergency: t("Emergency: 100", "అత్యవసరం: 100", "आपातकाल: 100", "ہنگامی صورتحال: 100"),
};
