// بيانات سلطنة عُمان الرسمية (11 محافظة و63 ولاية وفق المرسوم السلطاني 36/2022) وبنك الأسئلة
const OMAN = {
  "مسقط": {
    "en": "Muscat",
    "descAr": "العاصمة العُمانية وتضم قلاع الجلالي والميراني وسوق مطرح وميناء السلطان قابوس.",
    "descEn": "The capital of Oman, home to Al Jalali and Al Mirani forts, Muttrah Souq, and Sultan Qaboos Port.",
    "historyAr": "مرفأ بحري وتجاري عريق يربط عُمان بالعالم عبر قرون.",
    "historyEn": "A historic maritime and trading hub connecting Oman to the world for centuries.",
    "landmarksAr": "قصر العلم، دار الأوبرا السلطانية، سوق مطرح، جامع السلطان قابوس الأكبر.",
    "landmarksEn": "Al Alam Palace, Royal Opera House, Muttrah Souq, Sultan Qaboos Grand Mosque.",
    "wilayas": [
      [
        "مسقط",
        "Muscat"
      ],
      [
        "مطرح",
        "Muttrah"
      ],
      [
        "العامرات",
        "Al Amarat"
      ],
      [
        "بوشر",
        "Bawshar"
      ],
      [
        "السيب",
        "Seeb"
      ],
      [
        "قريات",
        "Qurayyat"
      ]
    ]
  },
  "الداخلية": {
    "en": "Ad Dakhiliyah",
    "descAr": "قلب عُمان التاريخي وموطن القلاع والحصون والأفلاج والمدرجات الجبلية.",
    "descEn": "The historic heart of Oman, famed for forts, aflaj irrigation, and mountain terraces.",
    "historyAr": "عاصمة تاريخية لعُمان في فترات متعددة ومهد العلم والفقه.",
    "historyEn": "A historic capital during several eras and a cradle of Omani scholarship.",
    "landmarksAr": "قلعة نزوى، قلعة بهلاء، حصن جبرين، الجبل الأخضر، جبل شمس.",
    "landmarksEn": "Nizwa Fort, Bahla Fort, Jabreen Castle, Jabal Akhdar, Jabal Shams.",
    "wilayas": [
      [
        "نزوى",
        "Nizwa"
      ],
      [
        "بهلاء",
        "Bahla"
      ],
      [
        "منح",
        "Manah"
      ],
      [
        "الحمراء",
        "Al Hamra"
      ],
      [
        "أدم",
        "Adam"
      ],
      [
        "إزكي",
        "Izki"
      ],
      [
        "سمائل",
        "Samail"
      ],
      [
        "بدبد",
        "Bidbid"
      ],
      [
        "الجبل الأخضر",
        "Al Jabal Al Akhdar"
      ]
    ]
  },
  "شمال الشرقية": {
    "en": "Ash Sharqiyah North",
    "descAr": "تجمع بين رمال الشرقية الذهبية والأودية العذبة والواحات الزراعية.",
    "descEn": "Where golden Sharqiyah Sands meet freshwater wadis and historic oases.",
    "historyAr": "تاريخ عريق في الزراعة والتجارة والقوافل الصحراوية.",
    "historyEn": "A rich heritage of agriculture, markets, and desert caravan routes.",
    "landmarksAr": "وادي بني خالد، رمال الشرقية، حصن القابل، سوق إبراء التقليدي.",
    "landmarksEn": "Wadi Bani Khalid, Sharqiyah Sands, Al Qabil forts, traditional Ibra Souq.",
    "wilayas": [
      [
        "إبراء",
        "Ibra"
      ],
      [
        "المضيبي",
        "Al Mudhaibi"
      ],
      [
        "بدية",
        "Bidiya"
      ],
      [
        "القابل",
        "Al Qabil"
      ],
      [
        "وادي بني خالد",
        "Wadi Bani Khalid"
      ],
      [
        "دماء والطائيين",
        "Dima Wa At Taiyin"
      ],
      [
        "سناو",
        "Sinaw"
      ]
    ]
  },
  "جنوب الشرقية": {
    "en": "Ash Sharqiyah South",
    "descAr": "مشهورة بصناعة السفن التقليدية ومحميات السلاحف والشواطئ الساحرة.",
    "descEn": "Famous for traditional dhow building, turtle reserves, and coastal beauty.",
    "historyAr": "مركز بحري وصناعي عريق للسفن الشراعية العُمانية.",
    "historyEn": "A historic maritime center renowned for Omani wooden dhows.",
    "landmarksAr": "رأس الجنز، وادي شاب، قلعة صور، جزيرة مصيرة.",
    "landmarksEn": "Ras Al Jinz, Wadi Shab, Sur Forts, Masirah Island.",
    "wilayas": [
      [
        "صور",
        "Sur"
      ],
      [
        "الكامل والوافي",
        "Al Kamil Wal Wafi"
      ],
      [
        "جعلان بني بو حسن",
        "Jalan Bani Bu Hassan"
      ],
      [
        "جعلان بني بو علي",
        "Jalan Bani Bu Ali"
      ],
      [
        "مصيرة",
        "Masirah"
      ]
    ]
  },
  "ظفار": {
    "en": "Dhofar",
    "descAr": "جنة الخريف الاستوائي في جنوب السلطنة وطبيعتها الخضراء الخلابة.",
    "descEn": "Oman's southern gem famed for its lush Khareef monsoon season.",
    "historyAr": "موطن طريق اللبان التاريخي ومدن أثرية مدرجة ضمن التراث العالمي.",
    "historyEn": "Home of the historic Frankincense Trail and UNESCO archaeological sites.",
    "landmarksAr": "وادي دربات، عين رزات، البليد، خور روري، شاطئ المغسيل.",
    "landmarksEn": "Wadi Darbat, Ain Razat, Al Baleed, Khor Rori, Al Mughsail Beach.",
    "wilayas": [
      [
        "صلالة",
        "Salalah"
      ],
      [
        "طاقة",
        "Taqah"
      ],
      [
        "مرباط",
        "Mirbat"
      ],
      [
        "رخيوت",
        "Rakhyut"
      ],
      [
        "ثمريت",
        "Thumrait"
      ],
      [
        "ضلكوت",
        "Dhalkut"
      ],
      [
        "المزيونة",
        "Al Mazyunah"
      ],
      [
        "مقشن",
        "Muqshin"
      ],
      [
        "شليم وجزر الحلانيات",
        "Shalim & Hallaniyat Islands"
      ],
      [
        "سدح",
        "Sadah"
      ]
    ]
  },
  "مسندم": {
    "en": "Musandam",
    "descAr": "أقصى شمال عُمان وتُعرف بأخوارها الجبلية الباهرة المطلة على البحر.",
    "descEn": "Oman's northernmost peninsula famed for dramatic mountain fjords.",
    "historyAr": "موقع استراتيجي عريق يطل على مضيق هرمز.",
    "historyEn": "A strategic maritime region overlooking the Strait of Hormuz.",
    "landmarksAr": "خور شم، حصن خصب، حصن بخاء، جبل حريم.",
    "landmarksEn": "Khor Ash Sham, Khasab Fort, Bukha Fort, Jabal Harim.",
    "wilayas": [
      [
        "خصب",
        "Khasab"
      ],
      [
        "دبا",
        "Dibba"
      ],
      [
        "بخاء",
        "Bukha"
      ],
      [
        "مدحاء",
        "Madha"
      ]
    ]
  },
  "شمال الباطنة": {
    "en": "Al Batinah North",
    "descAr": "سهل ساحلي خصب وميناء تجاري وصناعي رئيسي على بحر عُمان.",
    "descEn": "A fertile coastal plain and major industrial and commercial hub.",
    "historyAr": "تشتهر صحار بتاريخها البحري العريق وتجارة النحاس.",
    "historyEn": "Sohar is celebrated for its ancient seafaring legacy and copper trade.",
    "landmarksAr": "قلعة صحار، سوق صحار التقليدي، حديقة صحار العامة، حصن لوى.",
    "landmarksEn": "Sohar Fort, Sohar Traditional Souq, Sohar Public Park, Liwa Fort.",
    "wilayas": [
      [
        "صحار",
        "Sohar"
      ],
      [
        "شناص",
        "Shinas"
      ],
      [
        "لوى",
        "Liwa"
      ],
      [
        "صحم",
        "Saham"
      ],
      [
        "الخابورة",
        "Al Khaburah"
      ],
      [
        "السويق",
        "Al Suwayq"
      ]
    ]
  },
  "جنوب الباطنة": {
    "en": "Al Batinah South",
    "descAr": "معروفة بالعيون الكبريتية والحصون التاريخية والواحات الزراعية.",
    "descEn": "Known for natural hot springs, grand forts, and lush date oases.",
    "historyAr": "كانت الرستاق عاصمة تاريخية ومقراً مهماً في عهد اليعاربة.",
    "historyEn": "Rustaq served as a historic capital during the Yaruba era.",
    "landmarksAr": "قلعة الرستاق، عين الكسفة، حصن نخل، حصن الحزم، قلعة بركاء.",
    "landmarksEn": "Rustaq Fort, Ain Al Kasfah, Nakhal Fort, Al Hazm Castle, Barka Fort.",
    "wilayas": [
      [
        "الرستاق",
        "Al Rustaq"
      ],
      [
        "العوابي",
        "Al Awabi"
      ],
      [
        "نخل",
        "Nakhal"
      ],
      [
        "وادي المعاول",
        "Wadi Al Maawil"
      ],
      [
        "بركاء",
        "Barka"
      ],
      [
        "المصنعة",
        "Al Musanaah"
      ]
    ]
  },
  "الظاهرة": {
    "en": "Ad Dhahirah",
    "descAr": "بوابة عُمان الغربية وتضم آثاراً ومقابر حجرية ضاربة في القدم.",
    "descEn": "Oman's western gateway, rich in ancient Bronze Age heritage.",
    "historyAr": "تزخر بمدافن بات والخطم والعين المدرجة في قائمة التراث العالمي.",
    "historyEn": "Home to the UNESCO-listed archaeological sites of Bat, Al Khutm, and Al Ayn.",
    "landmarksAr": "مدافن بات، حصن عبري، قلعة السليف، وادي ضم.",
    "landmarksEn": "Bat Tombs, Ibri Fort, Al Sulaif Castle, Wadi Dham.",
    "wilayas": [
      [
        "عبري",
        "Ibri"
      ],
      [
        "ينقل",
        "Yanqul"
      ],
      [
        "ضنك",
        "Dhank"
      ]
    ]
  },
  "البريمي": {
    "en": "Al Buraimi",
    "descAr": "واحة حدودية تجمع بين الأصالة والأسواق التراثية والحصون.",
    "descEn": "A border oasis blending heritage forts with lively traditional markets.",
    "historyAr": "معبر تجاري تاريخي مهم في شمال غرب السلطنة.",
    "historyEn": "An important historic crossroads in northwestern Oman.",
    "landmarksAr": "حصن الخندق، حصن الحلة، منتزه واحة البريمي.",
    "landmarksEn": "Al Khandaq Fort, Al Hilla Fort, Buraimi Oasis Park.",
    "wilayas": [
      [
        "البريمي",
        "Al Buraimi"
      ],
      [
        "محضة",
        "Mahdah"
      ],
      [
        "السنينة",
        "Al Sunaynah"
      ]
    ]
  },
  "الوسطى": {
    "en": "Al Wusta",
    "descAr": "مساحات ساحلية وصحراوية مفتوحة وتشهد تطوراً اقتصادياً كبيراً.",
    "descEn": "Expansive desert and coastal plains undergoing major economic growth.",
    "historyAr": "تتميز بحياة البادية والغنى البحري والتنوع الحيواني الفريد.",
    "historyEn": "Rich in Bedouin heritage, marine life, and unique desert wildlife.",
    "landmarksAr": "محمية المها العربية، ميناء الدقم، بحر العرب، جزيرة محوت.",
    "landmarksEn": "Arabian Oryx Sanctuary, Port of Duqm, Arabian Sea coast, Mahout Island.",
    "wilayas": [
      [
        "هيماء",
        "Haima"
      ],
      [
        "محوت",
        "Mahout"
      ],
      [
        "الدقم",
        "Duqm"
      ],
      [
        "الجازر",
        "Al Jazer"
      ]
    ]
  }
};

const WILAYA_ALIASES = {
  "بخا": "بخاء",
  "هيما": "هيماء",
  "بهلا": "بهلاء",
  "ابرا": "إبراء",
  "ابراء": "إبراء",
  "ادم": "أدم",
  "ازكي": "إزكي",
  "جعلان بني بوحسن": "جعلان بني بو حسن",
  "جعلان بني بوعلي": "جعلان بني بو علي",
  "دما والطائيين": "دماء والطائيين",
  "دماء الطائيين": "دماء والطائيين",
  "شليم": "شليم وجزر الحلانيات",
  "جزر الحلانيات": "شليم وجزر الحلانيات",
  "الجبل الاخضر": "الجبل الأخضر",
  "وادي بني خالد ": "وادي بني خالد"
};

const QUESTIONS = {
  "places": [
    [
      "ما الولاية المعروفة بقلعتها الدائرية التاريخية وسوقها التقليدي؟",
      [
        "نزوى",
        "صور",
        "خصب",
        "صلالة"
      ],
      0
    ],
    [
      "في أي محافظة تقع قلعة بهلاء المدرجة ضمن التراث العالمي؟",
      [
        "الداخلية",
        "ظفار",
        "مسندم",
        "مسقط"
      ],
      0
    ],
    [
      "أي ولاية تشتهر بمحمية السلاحف في رأس الجنز؟",
      [
        "صور",
        "عبري",
        "بدبد",
        "شناص"
      ],
      0
    ],
    [
      "في أي ولاية يقع جبل شمس أعلى قمة في عُمان؟",
      [
        "الحمراء",
        "مرباط",
        "الدقم",
        "مدحاء"
      ],
      0
    ],
    [
      "في أي محافظة تقع ولاية خصب؟",
      [
        "مسندم",
        "ظفار",
        "الوسطى",
        "البريمي"
      ],
      0
    ],
    [
      "ما الولاية التي يقع فيها حصن جبرين الشهير؟",
      [
        "بهلاء",
        "الرستاق",
        "صحار",
        "سمائل"
      ],
      0
    ],
    [
      "في أي ولاية تقع عين رزات وشاطئ المغسيل؟",
      [
        "صلالة",
        "نزوى",
        "إبراء",
        "المضيبي"
      ],
      0
    ],
    [
      "في أي ولاية يقع وادي دربات بمحافظة ظفار؟",
      [
        "طاقة",
        "صلالة",
        "مقشن",
        "ثمريت"
      ],
      0
    ],
    [
      "في أي محافظة تقع رمال الشرقية وولاية القابل؟",
      [
        "شمال الشرقية",
        "جنوب الشرقية",
        "الظاهرة",
        "الداخلية"
      ],
      0
    ],
    [
      "ما الولاية التي تشتهر بسوقها القديم وكورنيشها وميناء السلطان قابوس؟",
      [
        "مطرح",
        "بركاء",
        "العوابي",
        "لوى"
      ],
      0
    ],
    [
      "في أي محافظة يقع وادي بني خالد؟",
      [
        "شمال الشرقية",
        "جنوب الباطنة",
        "مسندم",
        "الوسطى"
      ],
      0
    ],
    [
      "في أي محافظة تقع ولاية سناو؟",
      [
        "شمال الشرقية",
        "الداخلية",
        "الظاهرة",
        "الوسطى"
      ],
      0
    ]
  ],
  "quiz": [
    [
      "ما عاصمة سلطنة عُمان؟",
      [
        "مسقط",
        "نزوى",
        "صلالة",
        "صحار"
      ],
      0
    ],
    [
      "ما العملة الرسمية في سلطنة عُمان؟",
      [
        "الريال العُماني",
        "الدرهم",
        "الدينار",
        "الريال السعودي"
      ],
      0
    ],
    [
      "كم عدد محافظات سلطنة عُمان؟",
      [
        "11",
        "9",
        "10",
        "12"
      ],
      0
    ],
    [
      "كم عدد ولايات سلطنة عُمان؟",
      [
        "63",
        "61",
        "58",
        "65"
      ],
      0
    ],
    [
      "ما البحر الذي تطل عليه محافظة ظفار؟",
      [
        "بحر العرب",
        "البحر الأحمر",
        "الخليج العربي",
        "البحر المتوسط"
      ],
      0
    ],
    [
      "ما أعلى قمة جبلية في عُمان؟",
      [
        "جبل شمس",
        "الجبل الأخضر",
        "جبل سمحان",
        "جبل القمر"
      ],
      0
    ],
    [
      "ما نظام الري التقليدي المدرج في التراث العالمي بعُمان؟",
      [
        "الأفلاج",
        "القنوات الحديثة",
        "السدود الجوفية",
        "الآبار الارتوازية"
      ],
      0
    ],
    [
      "في أي شهر يبلغ موسم خريف صلالة ذروته عادةً؟",
      [
        "أغسطس",
        "يناير",
        "مايو",
        "ديسمبر"
      ],
      0
    ],
    [
      "ما المحافظة التي تضم ولاية الدقم وميناءها الاستراتيجي؟",
      [
        "الوسطى",
        "ظفار",
        "الظاهرة",
        "مسقط"
      ],
      0
    ],
    [
      "ما المركز الإداري لمحافظة شمال الشرقية؟",
      [
        "إبراء",
        "القابل",
        "بدية",
        "سناو"
      ],
      0
    ]
  ],
  "truefalse": [
    [
      "تقع ولاية خصب في محافظة مسندم.",
      [
        "صح",
        "خطأ"
      ],
      0
    ],
    [
      "عدد محافظات سلطنة عُمان 10 محافظات.",
      [
        "صح",
        "خطأ"
      ],
      1
    ],
    [
      "يُعدّ جبل شمس جزءاً من سلسلة جبال الحجر.",
      [
        "صح",
        "خطأ"
      ],
      0
    ],
    [
      "تقع جزيرة مصيرة في محافظة جنوب الشرقية.",
      [
        "صح",
        "خطأ"
      ],
      0
    ],
    [
      "تتبع ولاية بدبد محافظة الداخلية.",
      [
        "صح",
        "خطأ"
      ],
      0
    ],
    [
      "تقع ولاية عبري في محافظة البريمي.",
      [
        "صح",
        "خطأ"
      ],
      1
    ],
    [
      "تقع ولاية الجبل الأخضر في محافظة الداخلية.",
      [
        "صح",
        "خطأ"
      ],
      0
    ],
    [
      "تقع ولاية سناو في محافظة شمال الشرقية.",
      [
        "صح",
        "خطأ"
      ],
      0
    ],
    [
      "تقع ولاية هيماء في محافظة الوسطى.",
      [
        "صح",
        "خطأ"
      ],
      0
    ],
    [
      "تقع ولاية صحار في محافظة شمال الباطنة.",
      [
        "صح",
        "خطأ"
      ],
      0
    ]
  ],
  "riddles": [
    [
      "ما الشيء الذي تراه في الليل ثلاث مرات وفي النهار مرة واحدة؟",
      [
        "حرف اللام",
        "القمر",
        "النجم",
        "الظل"
      ],
      0
    ],
    [
      "ما الشيء الذي له أسنان ولا يعض؟",
      [
        "المشط",
        "السيف",
        "السكين",
        "القلم"
      ],
      0
    ],
    [
      "كلما أخذت منه كبر، ما هو؟",
      [
        "الحفرة",
        "البحر",
        "الجبل",
        "الكتاب"
      ],
      0
    ],
    [
      "شيء يجري بلا أرجل، ما هو؟",
      [
        "الماء",
        "الحجر",
        "الجبل",
        "الباب"
      ],
      0
    ],
    [
      "ما البيت الذي لا يوجد فيه أبواب ولا نوافذ؟",
      [
        "بيت الشعر",
        "القلعة",
        "الكهف",
        "الخيمة"
      ],
      0
    ],
    [
      "يقرصك دون أن تراه، ما هو؟",
      [
        "الجوع",
        "النمل",
        "البرد الخفيف",
        "الضوء"
      ],
      0
    ],
    [
      "له عين واحدة ولكنه لا يرى، ما هو؟",
      [
        "الإبرة",
        "القلم",
        "المرآة",
        "الساعة"
      ],
      0
    ],
    [
      "ما الشيء الذي يكسر بمجرد أن تنطق اسمه؟",
      [
        "الصمت",
        "الزجاج",
        "الورق",
        "الجليد"
      ],
      0
    ]
  ],
  "logic": [
    [
      "ما الرقم التالي في المتسلسلة: 2، 6، 12، 20، ...؟",
      [
        "30",
        "28",
        "24",
        "32"
      ],
      0
    ],
    [
      "إذا كان 3 عمال يبنون جداراً في 6 ساعات، فكم ساعة يحتاج 6 عمال بنفس السرعة؟",
      [
        "3 ساعات",
        "6 ساعات",
        "12 ساعة",
        "ساعتان"
      ],
      0
    ],
    [
      "ما الرقم الناقص: 5، 10، 20، 40، ...؟",
      [
        "80",
        "60",
        "75",
        "100"
      ],
      0
    ],
    [
      "إذا سبقت الشخص الذي في المركز الثاني في سباق، فأنت الآن في المركز:",
      [
        "الثاني",
        "الأول",
        "الثالث",
        "الرابع"
      ],
      0
    ],
    [
      "كم مثلثاً في مربع مقسوم بقطر واحد؟",
      [
        "2",
        "4",
        "3",
        "1"
      ],
      0
    ],
    [
      "عدد إذا ضربته في نفسه وأضفت 5 كان الناتج 30، ما هو؟",
      [
        "5",
        "6",
        "4",
        "7"
      ],
      0
    ],
    [
      "ما الرقم التالي: 1، 1، 2، 3، 5، 8، ...؟",
      [
        "13",
        "11",
        "12",
        "15"
      ],
      0
    ],
    [
      "سعر دفتر وقلم 1.100 ريال، والدفتر أغلى من القلم بريال واحد. كم سعر القلم؟",
      [
        "50 بيسة",
        "100 بيسة",
        "150 بيسة",
        "200 بيسة"
      ],
      0
    ]
  ]
};

function normalizeArabic(s) {
  return String(s || "")
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ");
}

function resolveWilaya(governorate, wilaya) {
  const gov = String(governorate || "").trim();
  let wil = String(wilaya || "").trim();
  if (WILAYA_ALIASES[wil]) wil = WILAYA_ALIASES[wil];
  const entry = Object.hasOwn(OMAN, gov) ? OMAN[gov] : null;
  if (!entry) return null;
  const targetNorm = normalizeArabic(wil);
  const found = entry.wilayas.find(([ar, en]) => ar === wil || normalizeArabic(ar) === targetNorm || en.toLowerCase() === wil.toLowerCase());
  return found ? { governorate: gov, wilaya: found[0] } : null;
}

module.exports = { OMAN, WILAYA_ALIASES, QUESTIONS, normalizeArabic, resolveWilaya };
