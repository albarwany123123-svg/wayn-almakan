const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { QUESTIONS: questions, resolveWilaya } = (() => {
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

  return { OMAN, WILAYA_ALIASES, QUESTIONS, normalizeArabic, resolveWilaya };
})();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 1e4 });

const PORT = process.env.PORT || 3000;
const DB = process.env.DATA_FILE || path.join(__dirname, "data.json");
const GRACE = +process.env.GRACE_MS || 60000;

const PUBLIC_DIR = path.join(__dirname, "public");
const INDEX_FILE = fs.existsSync(path.join(PUBLIC_DIR, "index.html"))
  ? path.join(PUBLIC_DIR, "index.html")
  : path.join(__dirname, "index.html");
if (fs.existsSync(PUBLIC_DIR)) {
  app.use(express.static(PUBLIC_DIR));
}
app.get(["/", "/index.html"], (req, res) => {
  if (fs.existsSync(INDEX_FILE)) return res.sendFile(INDEX_FILE);
  res.status(404).send("index.html not found");
});
app.use(express.json({ limit: "10kb" }));

app.get("/health", (req, res) =>
  res.json({
    ok: true,
    service: "wayn-almakan",
    version: "1.3.0",
    online: io.sockets.sockets.size,
    rooms: rooms.size,
    redisConfigured: Boolean(process.env.REDIS_URL),
    postgresConfigured: Boolean(process.env.DATABASE_URL),
  })
);

// --- Optional Redis Adapter for horizontal scaling (1000+ concurrent users) ---
if (process.env.REDIS_URL) {
  (async () => {
    try {
      const { createClient } = require("redis");
      const { createAdapter } = require("@socket.io/redis-adapter");
      const pubClient = createClient({ url: process.env.REDIS_URL });
      const subClient = pubClient.duplicate();
      await Promise.all([pubClient.connect(), subClient.connect()]);
      io.adapter(createAdapter(pubClient, subClient));
      console.log("Redis adapter enabled.");
    } catch (e) {
      console.warn("Redis adapter skipped:", e.message);
    }
  })();
}

// --- Persistent Storage (JSON file with atomic write; PostgreSQL schema ready) ---
let db = { players: {}, matches: 0, reports: [], weekKey: currentWeekKey() };
function currentWeekKey() {
  const d = new Date();
  const oneJan = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil(((d - oneJan) / 86400000 + oneJan.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${week}`;
}
function todayKey() {
  return new Date().toISOString().slice(0, 10);
}
function ensureWeek() {
  const wk = currentWeekKey();
  if (db.weekKey !== wk) {
    db.weekKey = wk;
    Object.values(db.players).forEach((p) => { p.weeklyPoints = 0; });
    save();
  }
}
try {
  if (fs.existsSync(DB)) db = { ...db, ...JSON.parse(fs.readFileSync(DB, "utf8")) };
} catch (e) {
  console.error("DB read:", e.message);
}
if (!db.players || typeof db.players !== "object") db.players = {};
if (!Array.isArray(db.reports)) db.reports = [];
if (typeof db.matches !== "number") db.matches = 0;
ensureWeek();

let saveTimer;
function flush() {
  try {
    const dir = path.dirname(DB);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(DB + ".tmp", JSON.stringify(db));
    fs.renameSync(DB + ".tmp", DB);
  } catch (e) {
    console.error("DB save:", e.message);
  }
}
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 250);
}
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    flush();
    process.exit(0);
  });
}

const hash = (t) => crypto.createHash("sha256").update(String(t)).digest("hex");
const TYPES = ["xo", "places", "quiz", "truefalse", "riddles", "logic"];
const queues = new Map();
const rooms = new Map();
const lastSoloAt = new Map();

const safeProfile = (p) => ({
  id: String(p.id || ""),
  name: String(p.name || "").trim().slice(0, 24),
  governorate: String(p.governorate || "").trim().slice(0, 40),
  wilaya: String(p.wilaya || "").trim().slice(0, 40),
});

function player(id) {
  return id && Object.hasOwn(db.players, id) ? db.players[id] : null;
}

function ensurePlayerFields(p) {
  if (typeof p.points !== "number") p.points = 0;
  if (typeof p.weeklyPoints !== "number") p.weeklyPoints = 0;
  if (typeof p.wins !== "number") p.wins = 0;
  if (typeof p.losses !== "number") p.losses = 0;
  if (typeof p.games !== "number") p.games = 0;
  if (!Array.isArray(p.badges)) p.badges = [];
  if (!Array.isArray(p.friends)) p.friends = [];
  if (!Array.isArray(p.blocked)) p.blocked = [];
  if (!Array.isArray(p.history)) p.history = [];
}

function awardBadges(p) {
  ensurePlayerFields(p);
  const add = (code) => {
    if (!p.badges.includes(code)) p.badges.push(code);
  };
  if (p.wins >= 1) add("first_win");
  if (p.wins >= 5) add("five_wins");
  if (p.games >= 10) add("veteran");
  if (p.points >= 50) add("points_50");
  if (p.points >= 150) add("oman_explorer");
}

function addPoints(p, amount) {
  ensureWeek();
  ensurePlayerFields(p);
  p.points += amount;
  p.weeklyPoints += amount;
  awardBadges(p);
}

function register(p, token) {
  if (p.name.length < 2) {
    return { error: "اكتب اسماً من حرفين على الأقل." };
  }
  const resolved = resolveWilaya(p.governorate, p.wilaya);
  if (!resolved) {
    return { error: "اختر محافظة وولاية صحيحة من قائمة ولايات سلطنة عُمان (63 ولاية)." };
  }
  let old = Object.hasOwn(db.players, p.id) ? db.players[p.id] : null;
  if (old && old.tokenHash && old.tokenHash !== hash(token)) old = null;
  const id = old ? old.id : crypto.randomUUID();
  if (
    Object.values(db.players).some(
      (x) => x.id !== id && String(x.name || "").toLowerCase() === p.name.toLowerCase()
    )
  ) {
    return { error: "هذا الاسم مستخدم بالفعل، اختر اسماً آخر." };
  }
  if (!old) {
    old = {
      id,
      points: 0,
      weeklyPoints: 0,
      wins: 0,
      losses: 0,
      games: 0,
      badges: [],
      friends: [],
      blocked: [],
      history: [],
    };
    token = null;
  }
  ensurePlayerFields(old);
  if (!old.tokenHash) {
    token = crypto.randomBytes(24).toString("hex");
    old.tokenHash = hash(token);
  }
  Object.assign(old, {
    name: p.name,
    wilaya: resolved.wilaya,
    governorate: resolved.governorate,
    lastSeen: Date.now(),
  });
  db.players[id] = old;
  save();
  return { player: old, token };
}

const sock = (r, id) => io.sockets.sockets.get(r.sockets[id]);
const socketByPlayerId = (pid) => {
  for (const s of io.sockets.sockets.values()) {
    if (s.data.playerId === pid) return s;
  }
  return null;
};
const roomOf = (id) => [...rooms.values()].find((r) => r.players.includes(id));
function removeFromQueues(...socketIds) {
  const drop = new Set(socketIds.filter(Boolean));
  for (const [type, q] of queues) {
    queues.set(type, q.filter((x) => !drop.has(x)));
  }
}

function stateFor(r, id) {
  const st = r.state;
  const myAnswer = r.answers[id];
  return {
    board: st.board,
    winLine: st.winLine || null,
    index: st.index,
    total: st.total,
    done: st.done,
    question: st.question ? { q: st.question[0], a: st.question[1] } : null,
    turnId: st.turn || "",
    turnName: st.turn ? player(st.turn)?.name || "" : "",
    you: r.players.indexOf(id),
    myId: id,
    myScore: st.roundScores[id] || 0,
    oppScore: r.players.filter((x) => x !== id).reduce((acc, oid) => acc + (st.roundScores[oid] || 0), 0),
    answered: myAnswer !== undefined,
    waitingForOpponent: myAnswer !== undefined && !st.done,
    myPickedIndex: myAnswer?.index ?? -1,
    lastFeedback: st.lastFeedback ? st.lastFeedback[id] || null : null,
  };
}

function tell(r, id, message) {
  const oppId = r.players.find((x) => x !== id);
  sock(r, id)?.emit("room", {
    room: r.code,
    gameType: r.type,
    message,
    opponent: oppId ? player(oppId)?.name || "" : "",
    state: stateFor(r, id),
  });
}

function leave(id, notifyOpponent = true) {
  const r = roomOf(id);
  if (!r) return;
  const wasActive = r.players.length === 2 && !r.state.done;
  const oppId = r.players.find((x) => x !== id);
  if (wasActive) {
    finish(r, oppId);
  }
  if (notifyOpponent && oppId) {
    sock(r, oppId)?.emit("closed", {
      message: wasActive ? "غادر المنافس المباراة — تم احتساب الفوز لك!" : "غادر المنافس الغرفة.",
      wasDone: r.state.done,
    });
  }
  rooms.delete(r.code);
}

const freshState = (ids) => ({
  board: Array(9).fill(""),
  winLine: null,
  turn: ids[0],
  index: 0,
  total: 5,
  question: null,
  done: false,
  roundScores: {},
  lastFeedback: {},
});

function deal(r) {
  const pool = [...(questions[r.type] || questions.quiz)].sort(() => Math.random() - 0.5);
  r.pool = pool.map(([q, a, c]) => {
    if (r.type === "truefalse") return [q, [...a], c];
    const o = [...a].sort(() => Math.random() - 0.5);
    return [q, o, o.indexOf(a[c])];
  });
  r.state.total = Math.min(5, r.pool.length || 5);
}

function emitRoom(r) {
  for (const id of r.players) {
    const s = io.sockets.sockets.get(r.sockets[id]);
    if (s) s.emit("game", stateFor(r, id));
  }
}

function createRoom(type, ids, invite = false) {
  const code = crypto.randomBytes(4).toString("hex").toUpperCase();
  const r = {
    code,
    type,
    players: [...ids],
    sockets: {},
    invite,
    answers: {},
    rematch: new Set(),
    state: freshState(ids),
  };
  rooms.set(code, r);
  for (const s of io.sockets.sockets.values()) {
    if (ids.includes(s.data.playerId)) r.sockets[s.data.playerId] = s.id;
  }
  if (type !== "xo") {
    deal(r);
    if (!invite || ids.length === 2) {
      r.state.question = r.pool[0];
    }
  }
  return r;
}

function sendStart(r, msg) {
  r.players.forEach((id) => tell(r, id, msg));
}

function nextQuestion(r) {
  if (r.state.index >= r.state.total) {
    finish(r);
    return;
  }
  r.state.question = r.pool[r.state.index];
  r.answers = {};
  emitRoom(r);
}

function finish(r, winnerId = null) {
  if (r.state.done) return;
  r.state.done = true;
  db.matches++;
  for (const id of r.players) {
    const p = player(id);
    if (!p) continue;
    ensurePlayerFields(p);
    p.games++;
    const oppId = r.players.find((x) => x !== id);
    const oppName = oppId ? player(oppId)?.name || "لاعب" : "منافس";
    let outcome = "draw";
    let delta = 5;
    if (winnerId === id) {
      p.wins++;
      delta = 10;
      outcome = "win";
    } else if (winnerId && winnerId !== id) {
      p.losses++;
      delta = 2;
      outcome = "loss";
    }
    addPoints(p, delta);
    p.history.unshift({
      at: Date.now(),
      gameType: r.type,
      opponent: oppName,
      outcome,
      points: delta,
    });
    if (p.history.length > 25) p.history.length = 25;
  }
  save();
  emitRoom(r);
  for (const id of r.players) {
    const s = io.sockets.sockets.get(r.sockets[id]);
    if (s) {
      s.emit("result", {
        outcome: !winnerId ? "draw" : winnerId === id ? "win" : "loss",
        message: winnerId
          ? winnerId === id
            ? "مبروك! فزت بالمباراة (+10 نقاط)"
            : "انتهت المباراة. حاول مرة أخرى! (+2 نقاط)"
          : "انتهت المباراة بالتعادل (+5 نقاط)",
      });
      s.emit("profileSync", profileSummary(player(id)));
    }
  }
  io.emit("leaderboard", sendLeaderboard());
}

function profileSummary(p) {
  if (!p) return null;
  ensurePlayerFields(p);
  return {
    id: p.id,
    name: p.name,
    governorate: p.governorate,
    wilaya: p.wilaya,
    points: p.points,
    weeklyPoints: p.weeklyPoints,
    wins: p.wins,
    losses: p.losses,
    games: p.games,
    badges: p.badges,
    friends: p.friends,
    blocked: p.blocked,
    history: p.history.slice(0, 12),
    dailyDone: p.lastDaily === todayKey(),
  };
}

function sendLeaderboard() {
  ensureWeek();
  const all = Object.values(db.players);
  const sum = (key, field = "points") => {
    const m = {};
    all.forEach((p) => {
      const n = p[key] || "غير محدد";
      m[n] = (m[n] || 0) + (p[field] || 0);
    });
    return Object.entries(m)
      .map(([name, points]) => ({ name, points }))
      .sort((a, b) => b.points - a.points);
  };
  const players = [...all]
    .sort((a, b) => b.points - a.points)
    .slice(0, 50)
    .map((p) => ({
      id: p.id,
      name: p.name,
      wilaya: p.wilaya,
      governorate: p.governorate,
      points: p.points,
      wins: p.wins,
      games: p.games,
    }));
  const weeklyWilayas = sum("wilaya", "weeklyPoints");
  return {
    players,
    wilayas: sum("wilaya"),
    governorates: sum("governorate"),
    weeklyCup: weeklyWilayas[0] || null,
    weeklyWilayas: weeklyWilayas.slice(0, 15),
    matches: db.matches,
    onlineCount: io.sockets.sockets.size,
  };
}

function broadcastOnlinePlayers() {
  const seen = new Set();
  const list = [];
  for (const s of io.sockets.sockets.values()) {
    const pid = s.data.playerId;
    if (!pid || seen.has(pid)) continue;
    const p = player(pid);
    if (!p) continue;
    seen.add(pid);
    list.push({ id: p.id, name: p.name, wilaya: p.wilaya, points: p.points });
  }
  io.emit("onlinePlayers", list);
}

let lbTimer;
function broadcastStatsSoon() {
  clearTimeout(lbTimer);
  lbTimer = setTimeout(() => {
    io.emit("leaderboard", sendLeaderboard());
  }, 150);
}

io.on("connection", (s) => {
  broadcastStatsSoon();
  let hits = 0;
  let since = Date.now();
  s.use((packet, next) => {
    if (Date.now() - since > 5000) {
      hits = 0;
      since = Date.now();
    }
    if (++hits > 40) return;
    if (!packet[1] || typeof packet[1] !== "object") packet[1] = {};
    if (typeof packet[2] === "function") packet.length = 2;
    next();
  });

  s.on("register", (raw) => {
    const res = register(safeProfile(raw), raw.token);
    if (res.error) return s.emit("errorMessage", { message: res.error });
    const id = res.player.id;
    for (const o of io.sockets.sockets.values()) {
      if (o !== s && o.data.playerId === id) o.disconnect(true);
    }
    s.data.playerId = id;
    const r = roomOf(id);
    if (r) r.sockets[id] = s.id;
    s.emit("registered", { id, token: res.token, profile: profileSummary(res.player) });
    if (r) tell(r, id, "عدت إلى مباراتك بنجاح.");
    s.emit("leaderboard", sendLeaderboard());
    broadcastOnlinePlayers();
  });

  s.on("getLeaderboard", () => s.emit("leaderboard", sendLeaderboard()));
  s.on("getOnlinePlayers", () => broadcastOnlinePlayers());

  // --- Solo Play & Daily Challenge ---
  s.on("soloResult", ({ gameType, correctCount, totalCount, isDaily }) => {
    const id = s.data.playerId;
    const p = id && player(id);
    if (!p || !TYPES.includes(gameType)) return;
    const now = Date.now();
    if (!isDaily && now - (lastSoloAt.get(id) || 0) < 2500) return;
    lastSoloAt.set(id, now);
    const maxTotal = Math.max(1, Math.min(12, Number(totalCount) || 5));
    const safeCorrect = Math.max(0, Math.min(maxTotal, Number(correctCount) || 0));
    let earned = safeCorrect * 2;
    if (isDaily) {
      if (p.lastDaily === todayKey()) {
        return s.emit("errorMessage", { message: "أكملت التحدي اليومي بالفعل اليوم!" });
      }
      p.lastDaily = todayKey();
      earned += 10;
    }
    ensurePlayerFields(p);
    p.games++;
    const won = safeCorrect >= Math.ceil(maxTotal * 0.6);
    if (won) p.wins++;
    addPoints(p, earned);
    p.history.unshift({
      at: now,
      gameType: isDaily ? "daily" : gameType,
      opponent: isDaily ? "التحدي اليومي" : "فردي",
      outcome: won ? "win" : "draw",
      points: earned,
    });
    if (p.history.length > 25) p.history.length = 25;
    save();
    s.emit("profileSync", profileSummary(p));
    io.emit("leaderboard", sendLeaderboard());
  });

  // --- Matchmaking & Private Invites ---
  s.on("matchmake", ({ gameType }) => {
    const id = s.data.playerId;
    if (!id || !player(id)) return s.emit("errorMessage", { message: "سجّل اسمك أولاً." });
    if (!TYPES.includes(gameType)) return;
    removeFromQueues(s.id);
    leave(id);
    let q = (queues.get(gameType) || []).filter((x) => io.sockets.sockets.has(x) && x !== s.id);
    let matchedSocket = null;
    while (q.length > 0) {
      const candidateId = q.shift();
      const os = io.sockets.sockets.get(candidateId);
      const oid = os?.data.playerId;
      if (os && oid && oid !== id && player(oid)) {
        matchedSocket = os;
        break;
      }
    }
    queues.set(gameType, q);
    if (matchedSocket) {
      removeFromQueues(s.id, matchedSocket.id);
      const oid = matchedSocket.data.playerId;
      const r = createRoom(gameType, [oid, id]);
      sendStart(r, "تم العثور على منافس! بدأت المباراة.");
    } else {
      q.push(s.id);
      queues.set(gameType, q);
      s.emit("queue", { message: "نبحث عن منافس… سنبدأ تلقائياً عند العثور على لاعب." });
    }
  });

  s.on("createInvite", ({ gameType }) => {
    if (!s.data.playerId || !player(s.data.playerId) || !TYPES.includes(gameType)) {
      return s.emit("errorMessage", { message: "سجّل اسمك أولاً." });
    }
    removeFromQueues(s.id);
    leave(s.data.playerId);
    const r = createRoom(gameType, [s.data.playerId], true);
    r.sockets[s.data.playerId] = s.id;
    s.join(r.code);
    s.emit("room", {
      room: r.code,
      gameType: r.type,
      message: "تم إنشاء غرفة خاصة. أرسل الرابط لصديقك عبر واتساب أو انسخه.",
      state: stateFor(r, s.data.playerId),
    });
  });

  s.on("joinInvite", ({ room }) => {
    const r = rooms.get(String(room || "").toUpperCase());
    const id = s.data.playerId;
    if (!r || !id || !player(id)) return s.emit("errorMessage", { message: "رابط الدعوة غير صالح أو انتهت صلاحيته." });
    if (r.players.includes(id)) return s.emit("errorMessage", { message: "أنت داخل هذه الغرفة بالفعل." });
    if (r.players.length >= 2) return s.emit("errorMessage", { message: "هذه الغرفة مكتملة." });
    removeFromQueues(s.id);
    leave(id);
    r.players.push(id);
    r.sockets[id] = s.id;
    s.join(r.code);
    if (r.type !== "xo" && !r.state.question) {
      r.state.question = r.pool[0];
    }
    sendStart(r, "انضم صديقك! بدأت المباراة.");
  });

  // --- Friends, Challenges, Block & Report ---
  s.on("toggleFriend", ({ targetId }) => {
    const id = s.data.playerId;
    const p = id && player(id);
    if (!p || !targetId || targetId === id || !player(targetId)) return;
    ensurePlayerFields(p);
    if (p.friends.includes(targetId)) {
      p.friends = p.friends.filter((x) => x !== targetId);
    } else {
      p.friends.push(targetId);
    }
    save();
    s.emit("profileSync", profileSummary(p));
  });

  s.on("blockPlayer", ({ targetId }) => {
    const id = s.data.playerId;
    const p = id && player(id);
    if (!p || !targetId || targetId === id) return;
    ensurePlayerFields(p);
    if (!p.blocked.includes(targetId)) p.blocked.push(targetId);
    p.friends = p.friends.filter((x) => x !== targetId);
    save();
    s.emit("profileSync", profileSummary(p));
    s.emit("notice", { message: "تم حظر اللاعب ولن تصلك منه تحديات." });
  });

  s.on("reportPlayer", ({ targetId, reason }) => {
    const id = s.data.playerId;
    if (!id || !targetId) return;
    db.reports.push({
      at: Date.now(),
      reporterId: id,
      targetId: String(targetId),
      reason: String(reason || "سلوك غير لائق").slice(0, 200),
    });
    if (db.reports.length > 500) db.reports.shift();
    save();
    s.emit("notice", { message: "تم إرسال البلاغ بنجاح للمراجعة." });
  });

  s.on("challengePlayer", ({ targetId, gameType }) => {
    const id = s.data.playerId;
    const p = id && player(id);
    const target = targetId && player(targetId);
    if (!p || !target || !TYPES.includes(gameType)) return;
    ensurePlayerFields(target);
    if (target.blocked.includes(id)) return s.emit("errorMessage", { message: "لا يمكن إرسال تحدٍّ لهذا اللاعب." });
    const ts = socketByPlayerId(targetId);
    if (!ts) return s.emit("errorMessage", { message: "اللاعب غير متصل حالياً." });
    ts.emit("challengeReceived", { fromId: id, fromName: p.name, gameType });
    s.emit("notice", { message: `تم إرسال التحدي إلى ${target.name}.` });
  });

  s.on("respondChallenge", ({ fromId, accept, gameType }) => {
    const id = s.data.playerId;
    if (!id || !fromId) return;
    const fsock = socketByPlayerId(fromId);
    if (!accept) {
      fsock?.emit("notice", { message: `${player(id)?.name || "اللاعب"} رفض التحدي.` });
      return;
    }
    if (!fsock || !player(fromId)) return s.emit("errorMessage", { message: "غادر اللاعب قبل بدء المباراة." });
    removeFromQueues(s.id, fsock.id);
    leave(id);
    leave(fromId);
    const r = createRoom(TYPES.includes(gameType) ? gameType : "places", [fromId, id]);
    sendStart(r, "قُبل التحدي! بدأت المباراة.");
  });

  // --- Gameplay Events ---
  s.on("rematch", () => {
    const id = s.data.playerId;
    const r = id && roomOf(id);
    if (!r || !r.state.done || r.players.length !== 2) return;
    r.rematch.add(id);
    if (r.rematch.size < 2) {
      sock(r, r.players.find((x) => x !== id))?.emit("opponent", { message: "منافسك يطلب إعادة المباراة." });
      s.emit("notice", { message: "بانتظار موافقة المنافس على إعادة المباراة…" });
      return;
    }
    r.rematch.clear();
    r.players.reverse();
    r.answers = {};
    r.state = freshState(r.players);
    if (r.type !== "xo") {
      deal(r);
      r.state.question = r.pool[0];
    }
    sendStart(r, "بدأت مباراة جديدة!");
  });

  s.on("move", ({ room, index }) => {
    const r = rooms.get(String(room || "").toUpperCase());
    const id = s.data.playerId;
    if (!r || r.type !== "xo" || r.state.done || r.players.length !== 2 || !Number.isInteger(index) || index < 0 || index > 8) return;
    if (r.state.turn !== id || r.state.board[index]) return;
    const mark = r.players.indexOf(id) === 0 ? "X" : "O";
    r.state.board[index] = mark;
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    const winLine = lines.find((l) => l.every((i) => r.state.board[i] === mark));
    if (winLine) {
      r.state.winLine = winLine;
      emitRoom(r);
      finish(r, id);
      return;
    }
    if (r.state.board.every(Boolean)) {
      emitRoom(r);
      finish(r);
      return;
    }
    r.state.turn = r.players.find((x) => x !== id);
    emitRoom(r);
  });

  s.on("answer", ({ room, index }) => {
    const r = rooms.get(String(room || "").toUpperCase());
    const id = s.data.playerId;
    const q = r?.state?.question;
    if (!r || !q || r.type === "xo" || r.state.done || r.players.length !== 2 || r.answers[id] !== undefined) return;
    if (!Number.isInteger(index) || index < 0 || index >= q[1].length) return;
    const correct = index === q[2];
    r.answers[id] = { correct, index };
    const p = player(id);
    if (correct && p) {
      addPoints(p, 1);
      r.state.roundScores[id] = (r.state.roundScores[id] || 0) + 1;
    }
    emitRoom(r);
    const count = Object.keys(r.answers).length;
    if (count === 2) {
      const fb = {};
      for (const pid of r.players) {
        fb[pid] = {
          wasCorrect: Boolean(r.answers[pid]?.correct),
          correctText: q[1][q[2]],
        };
      }
      r.state.lastFeedback = fb;
      r.state.index++;
      if (r.state.index >= r.state.total) {
        const a = r.state.roundScores[r.players[0]] || 0;
        const b = r.state.roundScores[r.players[1]] || 0;
        finish(r, a === b ? null : a > b ? r.players[0] : r.players[1]);
        return;
      }
      nextQuestion(r);
    } else {
      sock(r, id)?.emit("opponent", { message: "تم تسجيل إجابتك. بانتظار المنافس…" });
    }
    save();
  });

  s.on("leaveRoom", () => {
    for (const [type, q] of queues) queues.set(type, q.filter((x) => x !== s.id));
    if (s.data.playerId) leave(s.data.playerId, true);
  });

  s.on("disconnect", () => {
    for (const [type, q] of queues) queues.set(type, q.filter((x) => x !== s.id));
    const id = s.data.playerId;
    const r = id && roomOf(id);
    if (r && r.sockets[id] === s.id) {
      sock(r, r.players.find((x) => x !== id))?.emit("opponent", {
        message: "انقطع اتصال المنافس، ننتظر عودته…",
      });
      setTimeout(() => {
        if (rooms.get(r.code) === r && r.sockets[id] === s.id) leave(id, true);
      }, GRACE).unref();
    }
    broadcastOnlinePlayers();
    broadcastStatsSoon();
  });
});

server.listen(PORT, () => console.log("Wayn Al Makan v1.3 listening on http://localhost:" + PORT));
