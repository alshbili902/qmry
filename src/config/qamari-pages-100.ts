export type PageStyleArchetype =
  | "lunar-phase"
  | "star-constellation"
  | "whisper-envelope"
  | "botanical-bloom"
  | "mirror-water"
  | "lantern-sky"
  | "dual-choice"
  | "archway-window"
  | "hourglass-moment"
  | "poetry-scroll"
  | "aurora-veil"
  | "music-box";

export type PagePaletteId =
  | "midnight-gold"
  | "velvet-rose"
  | "emerald-aurora"
  | "twilight-plum"
  | "amber-lantern"
  | "sapphire-sea"
  | "obsidian-silver"
  | "crimson-velvet"
  | "indigo-mist"
  | "moonlit-ivory";

export interface ActMeta {
  id: number;
  arabicNumber: string;
  title: string;
  subtitle: string;
  startPage: number; // 1-based inclusive
  endPage: number; // 1-based inclusive
}

export interface BespokePageData {
  /** 1-based page number (7..99) */
  pageNumber: number;
  actId: number;
  title: string;
  eyebrow: string;
  mainLine: string;
  secondLine: string;
  whisper: string;
  style: PageStyleArchetype;
  palette: PagePaletteId;
  /** Unique visual variant seed (0..9) for distinct ornament geometry */
  ornamentSeed: number;
  /** Optional choices for dual-choice pages */
  choices?: [
    { label: string; reply: string },
    { label: string; reply: string }
  ];
}

export const QAMARI_ACTS: ActMeta[] = [
  {
    id: 1,
    arabicNumber: "٠١",
    title: "ميلاد الكون",
    subtitle: "الفصول التأسيسية وبداية الرحلة",
    startPage: 1,
    endPage: 10,
  },
  {
    id: 2,
    arabicNumber: "٠٢",
    title: "أطوار القمر",
    subtitle: "حيث يتبدّل الضوء ويبقى الاسم واحداً",
    startPage: 11,
    endPage: 20,
  },
  {
    id: 3,
    arabicNumber: "٠٣",
    title: "أبراج النجوم",
    subtitle: "نقاط مضيئة تتصل حين تلمسينها",
    startPage: 21,
    endPage: 30,
  },
  {
    id: 4,
    arabicNumber: "٠٤",
    title: "همسات الورق",
    subtitle: "مخطوطات وظروف مختومة بالسكينة",
    startPage: 31,
    endPage: 40,
  },
  {
    id: 5,
    arabicNumber: "٠٥",
    title: "بساتين الليل",
    subtitle: "زهور تتفتح على مهل في ضوء القمر",
    startPage: 41,
    endPage: 50,
  },
  {
    id: 6,
    arabicNumber: "٠٦",
    title: "مرايا الماء والفوانيس",
    subtitle: "انعكاسات دافئة فوق سكون البحر",
    startPage: 51,
    endPage: 60,
  },
  {
    id: 7,
    arabicNumber: "٠٧",
    title: "أقواس الأندلس والشفق",
    subtitle: "نوافذ مفتوحة على أفق لا ينتهي",
    startPage: 61,
    endPage: 70,
  },
  {
    id: 8,
    arabicNumber: "٠٨",
    title: "ألحان السكون",
    subtitle: "نغمات ناعمة تكتب نفسها بلمسة",
    startPage: 71,
    endPage: 80,
  },
  {
    id: 9,
    arabicNumber: "٠٩",
    title: "مقامات الامتنان",
    subtitle: "تفاصيل صغيرة تصنع فرقاً كبيراً",
    startPage: 81,
    endPage: 90,
  },
  {
    id: 10,
    arabicNumber: "١٠",
    title: "عتبة السر الأخير",
    subtitle: "الاقتراب من قلب الحكاية والهدية",
    startPage: 91,
    endPage: 100,
  },
];

const STYLE_ROTATION: PageStyleArchetype[] = [
  "lunar-phase",
  "star-constellation",
  "whisper-envelope",
  "botanical-bloom",
  "mirror-water",
  "lantern-sky",
  "dual-choice",
  "archway-window",
  "hourglass-moment",
  "poetry-scroll",
  "aurora-veil",
  "music-box",
];

const PALETTE_ROTATION: PagePaletteId[] = [
  "midnight-gold",
  "velvet-rose",
  "emerald-aurora",
  "twilight-plum",
  "amber-lantern",
  "sapphire-sea",
  "obsidian-silver",
  "crimson-velvet",
  "indigo-mist",
  "moonlit-ivory",
];

interface RawPageSeed {
  title: string;
  mainLine: string;
  secondLine: string;
  whisper: string;
  style?: PageStyleArchetype;
  palette?: PagePaletteId;
  choices?: [
    { label: string; reply: string },
    { label: string; reply: string }
  ];
}

/**
 * 93 individually authored Arabic romantic pages (Pages 07 to 99).
 * Pages 01..06 are the six flagship interactive scenes, and Page 100 is the Grand Final Gift.
 */
const RAW_PAGES_7_TO_99: RawPageSeed[] = [
  // Act 1 tail (Pages 7..10)
  {
    title: "شرارة البداية",
    mainLine: "أجمل القصص لا تبدأ بضجيج...",
    secondLine: "بل بنظرة هادئة تغيّر شكل العالم.",
    whisper: "منذ تلك اللحظة، صار للمساء معنى ألطف بكثير.",
    style: "lunar-phase",
    palette: "midnight-gold",
  },
  {
    title: "صمتٌ دافئ",
    mainLine: "ليس كل صمتٍ فراغاً...",
    secondLine: "بعض الصمت يمتلئ بحضوركِ حتى يطمئن القلب.",
    whisper: "الطمأنينة الحقيقية لا تحتاج إلى تفسير طويل.",
    style: "mirror-water",
    palette: "sapphire-sea",
  },
  {
    title: "نجمة أولى",
    mainLine: "حين تلمع نجمة وحيدة قبل بقية السماء...",
    secondLine: "أعرف أن الليل يستعد ليصبح جميلاً.",
    whisper: "المسي النجوم لتري كيف تتصل حكايتكِ.",
    style: "star-constellation",
    palette: "indigo-mist",
  },
  {
    title: "بوابة المئة ليلة",
    mainLine: "صفحة واحدة لا تكفي لوصفكِ...",
    secondLine: "لذلك فتحتُ لكِ مئة نافذة على هذا العالم.",
    whisper: "خذي وقتكِ في كل صفحة؛ كل تفصيل هنا صُنع لكِ.",
    style: "archway-window",
    palette: "twilight-plum",
  },

  // Act 2: أطوار القمر (Pages 11..20)
  {
    title: "الهلال الأول",
    mainLine: "حتى حين يكون النور خافتاً في أوله...",
    secondLine: "يكفي أنه يبشّر بليلة مضيئة.",
    whisper: "أحب البدايات الهادئة التي تنمو بثقة.",
    style: "lunar-phase",
    palette: "obsidian-silver",
  },
  {
    title: "خيط الفضة",
    mainLine: "للضوء طريقة لطيفة في الوصول...",
    secondLine: "لا يطرق الباب بقوة، بل يتسلل برقة إلى القلب.",
    whisper: "هكذا تماماً يترك حضوركِ أثره في أيامي.",
    style: "poetry-scroll",
    palette: "moonlit-ivory",
  },
  {
    title: "التربيع الهادئ",
    mainLine: "نصفٌ ظاهر ونصفٌ يسكن الخيال...",
    secondLine: "وفي كليهما جمال لا يشبه أحداً.",
    whisper: "كل جانب فيكِ يستحق أن يُحبّ كما هو.",
    style: "dual-choice",
    palette: "midnight-gold",
    choices: [
      {
        label: "هدوء القمر في منتصف الليل",
        reply: "لأن السكينة التي تحملينها تجعل كل شيء حولكِ يهدأ تلقائياً.",
      },
      {
        label: "بريق القمر حين يلامس الغيم",
        reply: "لأن حضوركِ يضيف دفئاً خفياً حتى فوق أكثر الأيام غيوماً.",
      },
    ],
  },
  {
    title: "سحابٌ عابر",
    mainLine: "قد تمر الغيوم أمام القمر لحظة...",
    secondLine: "لكنها لا تستطيع أبداً أن تُطفئ نوره.",
    whisper: "الأشياء الثابتة في القلب لا تهزّها العواصف العابرة.",
    style: "aurora-veil",
    palette: "indigo-mist",
  },
  {
    title: "ليلة البدر",
    mainLine: "حين يكتمل القمر في كبد السماء...",
    secondLine: "تنحني كل الظلال احتراماً للضوء.",
    whisper: "أنتِ اكتمال الصورة حين تبدو الأيام ناقصة.",
    style: "lunar-phase",
    palette: "amber-lantern",
  },
  {
    title: "ظلٌّ ناعم",
    mainLine: "أجمل ما في ضوء القمر أنه لا يُؤذي العين...",
    secondLine: "يضيء الطريق ويحفظ للقلب راحته.",
    whisper: "الحب الحقيقي راحة قبل أن يكون دهشة.",
    style: "whisper-envelope",
    palette: "velvet-rose",
  },
  {
    title: "مدارٌ واحد",
    mainLine: "تدور الكواكب في مدارات واسعة...",
    secondLine: "وتدور أفكاري الجميلة كلها حول ابتسامتكِ.",
    whisper: "نقطة ارتكاز لطيفة في عالم سريع.",
    style: "hourglass-moment",
    palette: "obsidian-silver",
  },
  {
    title: "سكون الفجر",
    mainLine: "قبيل الصباح بلحظات يهدأ كل شيء...",
    secondLine: "وكأن السماء تصغي لدعاء صادق يُرفع لأجلكِ.",
    whisper: "دائماً في البال، حتى في أهدأ ساعات الفجر.",
    style: "mirror-water",
    palette: "emerald-aurora",
  },
  {
    title: "قمر الشتاء",
    mainLine: "في الليالي الباردة يبدو القمر أقرب...",
    secondLine: "ويبدو الدفء في الكلمات الصادقة أثمن.",
    whisper: "كلمات قليلة صادقة تدفئ موسماً كاملاً.",
    style: "lantern-sky",
    palette: "amber-lantern",
  },
  {
    title: "ختام الطور",
    mainLine: "يتغير شكل القمر كل ليلة...",
    secondLine: "لكنه يظل القمر ذاته الذي أختاره دائماً.",
    whisper: "الثبات في المشاعر هو أجمل أنواع الجمال.",
    style: "music-box",
    palette: "twilight-plum",
  },

  // Act 3: أبراج النجوم (Pages 21..30)
  {
    title: "كوكبة السكينة",
    mainLine: "لو رسمنا خريطة لكل لحظة أطمئن فيها...",
    secondLine: "لكانت كلها تشير إلى جهة قلبكِ.",
    whisper: "المسي النجوم لتضيء الخريطة كاملة.",
    style: "star-constellation",
    palette: "midnight-gold",
  },
  {
    title: "شهابٌ عابر",
    mainLine: "يقولون تمنّ أمنية عند رؤية شهاب...",
    secondLine: "لكنني أتمنى لكِ الخير في كل ليلة بلا انتظار.",
    whisper: "أمنية تتكرر بهدوء كل مساء.",
    style: "aurora-veil",
    palette: "sapphire-sea",
  },
  {
    title: "غبار النجوم",
    mainLine: "تقول الفيزياء إننا خُلقنا من غبار النجوم...",
    secondLine: "ويبدو أن نصيبكِ منه كان النور الخالص.",
    whisper: "تفاصيل صغيرة تضيء دون أن تحاول.",
    style: "poetry-scroll",
    palette: "twilight-plum",
  },
  {
    title: "بُعد المسافة",
    mainLine: "لا تُقاس المسافات بالكيلومترات دائماً...",
    secondLine: "بعض القلوب قريبة مهما اتسعت السماء.",
    whisper: "القرب الحقيقي شعور يسكن الروح.",
    style: "hourglass-moment",
    palette: "indigo-mist",
  },
  {
    title: "نجمة الشمال",
    mainLine: "احتاج البحارة قديماً نجمةً لا تضيع...",
    secondLine: "كي يعودوا دائماً إلى برّ الأمان.",
    whisper: "أنتِ الجهة التي يرتاح إليها القلب.",
    style: "star-constellation",
    palette: "obsidian-silver",
  },
  {
    title: "حوار المجرة",
    mainLine: "لو نطقت هذه السماء بما تحفظه من أسرار...",
    secondLine: "لهمست باسمكِ بين كل نجمتين.",
    whisper: "سرّ لطيف محفوظ بين السطور.",
    style: "whisper-envelope",
    palette: "crimson-velvet",
  },
  {
    title: "اختيار السماء",
    mainLine: "كل سماء لها لون يناسب مزاجها...",
    secondLine: "فأي سماء تشبهين اليوم يا قمري؟",
    whisper: "لكل اختيار همسة مختلفة بانتظاركِ.",
    style: "dual-choice",
    palette: "emerald-aurora",
    choices: [
      {
        label: "سماء صافية تلمع فيها كل النجوم",
        reply: "وضوحكِ وصدقكِ يجعلان العالم يبدو أكثر صفاءً واتساعاً.",
      },
      {
        label: "سماء مخملية يغمرها ضوء القمر",
        reply: "في هدوئكِ عمقٌ شاعري يجعل اللحظات العادية كأنها لوحة فنية.",
      },
    ],
  },
  {
    title: "إيقاع الكون",
    mainLine: "لكل نجمة تردد خفي في هذا الفضاء...",
    secondLine: "المسي النغمات لتسمعي لحن هذه اللحظة.",
    whisper: "ثلاث نغمات تكفي لصنع ذكرى سمعية ناعمة.",
    style: "music-box",
    palette: "midnight-gold",
  },
  {
    title: "ضوءٌ قديم",
    mainLine: "يصلنا ضوء النجوم بعد سنوات طويلة...",
    secondLine: "أما دفء كلماتكِ فيصل إلى القلب في اللحظة نفسها.",
    whisper: "أسرع من الضوء وألطف من النسيم.",
    style: "archway-window",
    palette: "amber-lantern",
  },
  {
    title: "قبة الليل",
    mainLine: "تحت هذه القبة الواسعة من النجوم...",
    secondLine: "أشعر بالامتنان لأنكِ جزء من هذا الكون.",
    whisper: "نهاية الباب الثالث، وما زال في الحكاية الكثير.",
    style: "lunar-phase",
    palette: "velvet-rose",
  },

  // Act 4: همسات الورق (Pages 31..40)
  {
    title: "حبرٌ من فضة",
    mainLine: "بعض الكلمات لا تليق بها الرسائل السريعة...",
    secondLine: "تستحق ورقاً هادئاً يُفتح على مهل.",
    whisper: "افتحي الختم لتقرئي ما بين السطور.",
    style: "whisper-envelope",
    palette: "moonlit-ivory",
  },
  {
    title: "سطرٌ في الهامش",
    mainLine: "في كل كتاب أحبه أضع خطاً تحت جملة واحدة...",
    secondLine: "وفي حياتي، أنتِ الجملة التي أعود إليها دائماً.",
    whisper: "أجمل السطور هي التي لا نملّ من قراءتها.",
    style: "poetry-scroll",
    palette: "midnight-gold",
  },
  {
    title: "رسالة بلا تاريخ",
    mainLine: "هذه الكلمات ليست لمناسبة عابرة...",
    secondLine: "هي صالحة لكل يوم تحتاجين فيه إلى ابتسامة.",
    whisper: "احفظي هذا المكان متى شئتِ.",
    style: "whisper-envelope",
    palette: "velvet-rose",
  },
  {
    title: "بلاغة البساطة",
    mainLine: "لا أبحث عن عبارات مبالغ فيها...",
    secondLine: "يكفي أن أقول لكِ بصدق: وجودكِ نعمة جميلة.",
    whisper: "الصدق أبلغ من كل الزخارف.",
    style: "archway-window",
    palette: "obsidian-silver",
  },
  {
    title: "وردة بين الصفحات",
    mainLine: "كوردةٍ حُفظت بعناية بين صفحتين قديمتين...",
    secondLine: "تبقى بعض المشاعر نضرة مهما مرّ الوقت.",
    whisper: "المسي الوردة لتتفتح همستها.",
    style: "botanical-bloom",
    palette: "crimson-velvet",
  },
  {
    title: "ملاحظة صباحية",
    mainLine: "أتمنى أن يبدأ يومكِ بلطف...",
    secondLine: "وأن يحمل لكِ من الأخبار ما يسرّ قلبكِ.",
    whisper: "أمنية بسيطة ولكنها من أعماق القلب.",
    style: "lantern-sky",
    palette: "amber-lantern",
  },
  {
    title: "دفتر الأماني",
    mainLine: "لو فتحتِ دفتري الصغير الآن...",
    secondLine: "لوجدتِ اسمكِ يسبق أجمل الأماني كلها.",
    whisper: "أشياء لا تُقال كثيراً ولكنها حقيقية جداً.",
    style: "poetry-scroll",
    palette: "twilight-plum",
  },
  {
    title: "ختم الشمع",
    mainLine: "أغلقتُ هذه الرسالة بختمٍ من ضوء...",
    secondLine: "كي لا يقرأها أحد سواكِ يا قمري.",
    whisper: "اضغطي على الختم لكشف الكلمات.",
    style: "whisper-envelope",
    palette: "midnight-gold",
  },
  {
    title: "نغمة الحروف",
    mainLine: "حين تُكتب الكلمات بحب...",
    secondLine: "يصبح لها موسيقى خفية تشبه العزف الهادئ.",
    whisper: "جرّبي لمس الأوتار المضيئة.",
    style: "music-box",
    palette: "sapphire-sea",
  },
  {
    title: "صفحة بيضاء",
    mainLine: "أجمل ما في القصص الصادقة...",
    secondLine: "أن صفحاتها القادمة دائماً أرحب وأجمل.",
    whisper: "إلى الباب الخامس: بساتين الليل.",
    style: "mirror-water",
    palette: "indigo-mist",
  },

  // Act 5: بساتين الليل (Pages 41..50)
  {
    title: "زهرة الياسمين",
    mainLine: "الياسمين لا ينتظر ضوء النهار ليعطر المكان...",
    secondLine: "يبثّ جماله في قلب الليل بكل سخاء.",
    whisper: "المسي الزهرة لتتفتح بتلاتها.",
    style: "botanical-bloom",
    palette: "moonlit-ivory",
  },
  {
    title: "ندى الفجر",
    mainLine: "قطرة ندى واحدة فوق ورقة خضراء...",
    secondLine: "تعكس السماء كلها في صمتٍ مدهش.",
    whisper: "الجمال يسكن في أدق التفاصيل.",
    style: "mirror-water",
    palette: "emerald-aurora",
  },
  {
    title: "وردة دمشقية",
    mainLine: "لونٌ مخمليٌّ عميق لا يشبه الألوان العابرة...",
    secondLine: "يشبه التقدير الذي يزداد عمقاً مع الأيام.",
    whisper: "تفتحي على همسة دافئة.",
    style: "botanical-bloom",
    palette: "crimson-velvet",
  },
  {
    title: "طريق الورد",
    mainLine: "في هذه الحديقة المتخيلة لا توجد أشواك...",
    secondLine: "فقط ممرّات مضيئة ونسيم لطيف.",
    whisper: "مكان آمن لاستراحة الروح.",
    style: "archway-window",
    palette: "velvet-rose",
  },
  {
    title: "زهرة القمر",
    mainLine: "هناك زهرة حقيقية لا تتفتح إلا ليلاً...",
    secondLine: "وكأنها تنتظر طلوع القمر وحده.",
    whisper: "المسيها لترى نورها الهادئ.",
    style: "botanical-bloom",
    palette: "midnight-gold",
  },
  {
    title: "أوراق الخزامى",
    mainLine: "رائحة الخزامى تذكّر القلب بالهدوء...",
    secondLine: "وبأن كل قلقٍ سيمضي بسلام.",
    whisper: "تنفّسي بعمق؛ كل شيء سيكون بخير.",
    style: "aurora-veil",
    palette: "twilight-plum",
  },
  {
    title: "نسيم البستان",
    mainLine: "أي عطرٍ تفضلين أن يملأ هذا المساء؟",
    secondLine: "اختاري لتتبدل همسة البستان لكِ.",
    whisper: "حديقة تستجيب لذوقكِ.",
    style: "dual-choice",
    palette: "emerald-aurora",
    choices: [
      {
        label: "عطر المطر على أوراق الورد",
        reply: "انتعاش نقي يغسل تعب الأيام ويجدد الأمل في الصدر.",
      },
      {
        label: "دفء الياسمين تحت ضوء القمر",
        reply: "سكينة مخملية تشبه الجلوس في شرفة هادئة بلا استعجال.",
      },
    ],
  },
  {
    title: "يرعات الضوء",
    mainLine: "تطير النقاط المضيئة بين الأغصان...",
    secondLine: "كأنها أمنيات صغيرة تبحث عنكِ.",
    whisper: "اضغطي لإطلاق الفوانيس المضيئة.",
    style: "lantern-sky",
    palette: "amber-lantern",
  },
  {
    title: "تفتح اللوتس",
    mainLine: "فوق صفحة الماء الساكن تنبت زهرة اللوتس...",
    secondLine: "نقية، هادئة، ولا تشبه إلا نفسها.",
    whisper: "فرادة لطيفة لا تحتاج إلى مقارنة.",
    style: "botanical-bloom",
    palette: "sapphire-sea",
  },
  {
    title: "مفتاح الحديقة",
    mainLine: "هذه الحديقة مفتوحة لكِ دائماً...",
    secondLine: "كلما أردتِ الهروب من صخب العالم قليلاً.",
    whisper: "إلى الباب السادس: مرايا الماء والفوانيس.",
    style: "poetry-scroll",
    palette: "velvet-rose",
  },

  // Act 6: مرايا الماء والفوانيس (Pages 51..60)
  {
    title: "بحيرة السكون",
    mainLine: "حين يسكن الماء تماماً يصبح مرآة للسماء...",
    secondLine: "وحين يسكن القلب يرى ما هو جميل بوضوح.",
    whisper: "المسي صفحة الماء لترين تموّج الضوء.",
    style: "mirror-water",
    palette: "sapphire-sea",
  },
  {
    title: "الفانوس الأول",
    mainLine: "أطلقتُ فانوساً واحداً في سماء الليل...",
    secondLine: "حاملاً دعوة صغيرة بأن تظلي بخير دائماً.",
    whisper: "المسي الفوانيس لترتفع في السماء.",
    style: "lantern-sky",
    palette: "amber-lantern",
  },
  {
    title: "موجٌ خفيف",
    mainLine: "لا يهم كم تعلو الأمواج أحياناً...",
    secondLine: "الشاطئ الهادئ موجود دائماً في انتظاركِ.",
    whisper: "مكان دافئ يعيد لكِ توازنكِ.",
    style: "mirror-water",
    palette: "indigo-mist",
  },
  {
    title: "نورٌ مزدوج",
    mainLine: "قمرٌ في الأعلى وقمرٌ ينعكس على الماء...",
    secondLine: "لكن القمر الأجمل يقرأ هذه السطور الآن.",
    whisper: "ابتسامة صغيرة تكفي لإضاءة المكان.",
    style: "lunar-phase",
    palette: "midnight-gold",
  },
  {
    title: "فوانيس الأمنيات",
    mainLine: "كل فانوس هنا يمثل يوماً جميلاً قادماً...",
    secondLine: "أياماً لم نعشها بعد، لكنها تنتظرنا بلطف.",
    whisper: "أطلقي أمنيتكِ في سماء هذه الصفحة.",
    style: "lantern-sky",
    palette: "crimson-velvet",
  },
  {
    title: "زورقٌ صغير",
    mainLine: "لو أبحرنا بعيداً عن الضجيج لساعة واحدة...",
    secondLine: "لكانت النجوم وحدها هي الدليل.",
    whisper: "المسي نجوم الطريق.",
    style: "star-constellation",
    palette: "sapphire-sea",
  },
  {
    title: "رصيف المساء",
    mainLine: "على طرف الرصيف الخشبي الهادئ...",
    secondLine: "تبدو الحياة أبسط وأحنّ مما نظن.",
    whisper: "افتحي همسة هذه اللحظة.",
    style: "whisper-envelope",
    palette: "obsidian-silver",
  },
  {
    title: "صدى الماء",
    mainLine: "كل قطرة تلامس السطح تصنع نغمة...",
    secondLine: "وكل ذكرى طيبة تصنع أثراً لا يزول.",
    whisper: "اعزفي النغمات المائية الهادئة.",
    style: "music-box",
    palette: "emerald-aurora",
  },
  {
    title: "مصباحٌ دافئ",
    mainLine: "ضوء شمعة صغيرة في غرفة معتمة...",
    secondLine: "يغيّر إحساس المكان كله في ثانية.",
    whisper: "هكذا هو اللطف الحقيقي.",
    style: "lantern-sky",
    palette: "amber-lantern",
  },
  {
    title: "أفق البحر",
    mainLine: "حيث يلتقي الليل بالبحر دون خط فاصل...",
    secondLine: "تبدأ أحلام جديدة تتسع لكل ما تتمنين.",
    whisper: "إلى الباب السابع: أقواس الأندلس والشفق.",
    style: "mirror-water",
    palette: "twilight-plum",
  },

  // Act 7: أقواس الأندلس والشفق (Pages 61..70)
  {
    title: "القوس الأول",
    mainLine: "خلف كل قوس حجري قديم حكاية صبر وجمال...",
    secondLine: "صُنعت بتأنٍّ لتبقى عبر الزمن.",
    whisper: "الأشياء التي تُبنى بالحب تدوم طويلاً.",
    style: "archway-window",
    palette: "midnight-gold",
  },
  {
    title: "شفق الزمرد",
    mainLine: "في أقصى الشمال ترقص ألوان السماء في صمت...",
    secondLine: "كأن الكون يحتفل بلحظة نادرة.",
    whisper: "جمال غير متوقع يظهر حين نرفع أعيننا للسماء.",
    style: "aurora-veil",
    palette: "emerald-aurora",
  },
  {
    title: "شرفة النجوم",
    mainLine: "نافذة عالية تطلّ على سماء لا تحجبها المباني...",
    secondLine: "حيث يبدو الحلم قريباً بمتناول اليد.",
    whisper: "انظري للأفق؛ القادم أجمل.",
    style: "archway-window",
    palette: "velvet-rose",
  },
  {
    title: "إسطرلاب الليل",
    mainLine: "رسم الفلكيون دوائر من ذهب لقياس السماء...",
    secondLine: "لكن لا أداة تقيس سعة القلب حين يحب بصدق.",
    whisper: "دقة في التصميم وصدق في الشعور.",
    style: "hourglass-moment",
    palette: "amber-lantern",
  },
  {
    title: "شفق الورد",
    mainLine: "بين البنفسجي العميق والوردي الخافت...",
    secondLine: "تولد لحظة الغروب الأجمل في اليوم.",
    whisper: "لحظة انتقالية تشبه الطمأنينة.",
    style: "aurora-veil",
    palette: "velvet-rose",
  },
  {
    title: "فناء القمر",
    mainLine: "فناء هادئ تتوسطه نافورة صغيرة وضوء قمر...",
    secondLine: "يجعل الوقت يتباطأ قليلاً لأجلكِ.",
    whisper: "لا شيء يستحق العجلة الآن.",
    style: "archway-window",
    palette: "sapphire-sea",
  },
  {
    title: "اتجاه الريح",
    mainLine: "لو استطعتِ السفر الآن إلى مشهدٍ واحد...",
    secondLine: "أين تودّين أن تجلسي هذه الليلة؟",
    whisper: "اختاري مكانكِ المفضل.",
    style: "dual-choice",
    palette: "twilight-plum",
    choices: [
      {
        label: "شرفة حجرية مطلّة على البحر والقمر",
        reply: "صوت الموج الخافت وضوء القمر هما الرفقة الأهدأ لروحكِ.",
      },
      {
        label: "تلة عالية تحت شفقٍ مليء بالنجوم",
        reply: "اتساع السماء يليق بقلبٍ يحب الأشياء العميقة والصادقة.",
      },
    ],
  },
  {
    title: "فسيفساء الضوء",
    mainLine: "مئات التفاصيل الصغيرة المتناسقة...",
    secondLine: "تشكل معاً لوحة لا يمكن تقليدها.",
    whisper: "كل تفصيل صغير فيكِ يصنع هذا الجمال.",
    style: "poetry-scroll",
    palette: "midnight-gold",
  },
  {
    title: "أفقٌ مفتوح",
    mainLine: "أجمل النوافذ هي تلك التي تذكّركِ...",
    secondLine: "بأن العالم ما زال مليئاً بالدهشة.",
    whisper: "افتحي الرسالة المحفوظة عند النافذة.",
    style: "whisper-envelope",
    palette: "moonlit-ivory",
  },
  {
    title: "بوابة الألحان",
    mainLine: "حين تلتقي العمارة الهادئة بسكون الليل...",
    secondLine: "تبدأ الموسيقى الداخلية بالظهور.",
    whisper: "إلى الباب الثامن: ألحان السكون.",
    style: "aurora-veil",
    palette: "indigo-mist",
  },

  // Act 8: ألحان السكون (Pages 71..80)
  {
    title: "النغمة الأولى",
    mainLine: "ضغطة ناعمة على مفتاح البيانو...",
    secondLine: "تفتح باباً كاملاً من المشاعر الهادئة.",
    whisper: "المسي النجوم الموسيقية للاستماع.",
    style: "music-box",
    palette: "midnight-gold",
  },
  {
    title: "وترٌ دافئ",
    mainLine: "الأوتار الخافتة لا تملأ الأذن فقط...",
    secondLine: "بل ترتّب الأفكار المبعثرة في الصدر.",
    whisper: "استراحة صغيرة وسط اليوم.",
    style: "poetry-scroll",
    palette: "obsidian-silver",
  },
  {
    title: "صندوق الموسيقى",
    mainLine: "أحب الأشياء التي تعمل ببطء وعناية...",
    secondLine: "مثل صندوق موسيقى قديم يحفظ لحناً واحداً وفياً.",
    whisper: "اعزفي النغمات الأربع لكشف الهمسة.",
    style: "music-box",
    palette: "velvet-rose",
  },
  {
    title: "إيقاع المطر",
    mainLine: "للأمطار الخفيفة على الزجاج إيقاع مريح...",
    secondLine: "يشبه الشعور بأنكِ في المكان الصحيح.",
    whisper: "تأمّلي السكون لحظة.",
    style: "mirror-water",
    palette: "sapphire-sea",
  },
  {
    title: "لحن الغيم",
    mainLine: "بعض الألحان لا تحتاج إلى كلمات...",
    secondLine: "لأن القلب يفهمها قبل العقل.",
    whisper: "همسة مخبأة داخل هذا اللحن.",
    style: "aurora-veil",
    palette: "twilight-plum",
  },
  {
    title: "فواصل الصمت",
    mainLine: "في الموسيقى، الصمت بين النغمات...",
    secondLine: "مهم تماماً بقدر أهمية النغمة نفسها.",
    whisper: "خذِي نفساً هادئاً هنا.",
    style: "hourglass-moment",
    palette: "moonlit-ivory",
  },
  {
    title: "ترنيمة القمر",
    mainLine: "لو كان لاسمكِ لحن يُعزف ليلاً...",
    secondLine: "لكان مزيجاً من البيانو الهادئ ونسيم الربيع.",
    whisper: "جرّبي لمس النغمات المضيئة.",
    style: "music-box",
    palette: "amber-lantern",
  },
  {
    title: "صدى الكلمات",
    mainLine: "تبقى الكلمة الطيبة تتردد طويلاً...",
    secondLine: "حتى بعد أن ينتهي الحديث بوقت طويل.",
    whisper: "اخترت لكِ أرقّ الكلمات وأصدقها.",
    style: "whisper-envelope",
    palette: "crimson-velvet",
  },
  {
    title: "توافق الأوتار",
    mainLine: "حين تلتقي نغمتان متناغمتان...",
    secondLine: "تولد مساحة جديدة لم تكن موجودة من قبل.",
    whisper: "تناغم يشبه التفاهم الصامت.",
    style: "star-constellation",
    palette: "emerald-aurora",
  },
  {
    title: "سكون الختام",
    mainLine: "تهدأ النغمة الأخيرة ببطء...",
    secondLine: "لتترك في الروح أثراً دافئاً لا يختفي.",
    whisper: "إلى الباب التاسع: مقامات الامتنان.",
    style: "lunar-phase",
    palette: "indigo-mist",
  },

  // Act 9: مقامات الامتنان (Pages 81..90)
  {
    title: "امتنان لوجودكِ",
    mainLine: "أشعر بالامتنان لتفاصيل كثيرة في الحياة...",
    secondLine: "ويأتي وجودكِ في مقدمتها بلا منازع.",
    whisper: "شكراً لأنكِ بهذا اللطف والنقاء.",
    style: "poetry-scroll",
    palette: "midnight-gold",
  },
  {
    title: "لطفكِ العفوي",
    mainLine: "أجمل ما فيكِ ليس شيئاً متكلّفاً...",
    secondLine: "بل تلك العفوية الصادقة التي تجعل من حولكِ يبتسم.",
    whisper: "كوني دائماً كما أنتِ.",
    style: "botanical-bloom",
    palette: "velvet-rose",
  },
  {
    title: "أثر الابتسامة",
    mainLine: "قد لا تنتبهين كم تغيّر ابتسامتكِ في اليوم...",
    secondLine: "لكنها تكفي لتجعل كل شيء أثقل يبدو سهلاً.",
    whisper: "أدعو الله أن لا تفارق وجهكِ أبداً.",
    style: "lantern-sky",
    palette: "amber-lantern",
  },
  {
    title: "مساحة الأمان",
    mainLine: "العالم واسع ومزدحم بالتوقعات...",
    secondLine: "وهنا لا يُطلب منكِ شيء سوى أن تكوني مرتاحة.",
    whisper: "ركن صغير للراحة والطمأنينة.",
    style: "archway-window",
    palette: "obsidian-silver",
  },
  {
    title: "قيمة التفاصيل",
    mainLine: "بعض الناس يبحثون عن الأحداث الضخمة...",
    secondLine: "أما أنا فأحتفظ بأبسط اللحظات الصادقة معكِ.",
    whisper: "التفاصيل الصغيرة هي الكنز الحقيقي.",
    style: "whisper-envelope",
    palette: "twilight-plum",
  },
  {
    title: "صبر الزمن",
    mainLine: "الأشياء الثمينة تنمو على مهل...",
    secondLine: "ولا تستعجل إثبات قيمتها لأحد.",
    whisper: "الوقت يثبت دائماً ما هو حقيقي.",
    style: "hourglass-moment",
    palette: "midnight-gold",
  },
  {
    title: "مرآة الجمال",
    mainLine: "حين ترين الجمال في الأشياء الصغيرة...",
    secondLine: "فهذا لأن قلبكِ نفسه ممتلئ بالجمال.",
    whisper: "أنتِ ترين العالم بنقاء روحكِ.",
    style: "mirror-water",
    palette: "emerald-aurora",
  },
  {
    title: "اختيار القلب",
    mainLine: "ما الذي يمنحكِ الشعور الأجمل حين يتعب يومكِ؟",
    secondLine: "اختاري لتقرئي رسالة مخصصة لهذه اللحظة.",
    whisper: "دائماً هنا لأجلكِ.",
    style: "dual-choice",
    palette: "crimson-velvet",
    choices: [
      {
        label: "كلمة صادقة تذكّرني بقيمتي",
        reply: "أنتِ أغلى وأجمل مما تظنين في لحظات التعب، وحضوركِ لا يُعوّض.",
      },
      {
        label: "لحظة هدوء بعيدة عن كل ضغط",
        reply: "اتركي كل ما يشغلكِ خلف الباب الآن؛ هذه المساحة خُلقت لراحتكِ وحدكِ.",
      },
    ],
  },
  {
    title: "نورٌ مستمر",
    mainLine: "لا ينطفئ الضوء الذي يُصنع بالمحبة الصادقة...",
    secondLine: "بل يزداد صفاءً كلما مرّت الأيام.",
    whisper: "المسي النجوم لتتألق من جديد.",
    style: "star-constellation",
    palette: "sapphire-sea",
  },
  {
    title: "شكرٌ هادئ",
    mainLine: "شكراً لكل لحظة جعلتِ فيها هذا العالم ألطف...",
    secondLine: "ولكل سبب جعلني أبتسم وأنا أصنع هذا المكان لكِ.",
    whisper: "وصلنا الآن إلى الباب العاشر والأخير.",
    style: "poetry-scroll",
    palette: "moonlit-ivory",
  },

  // Act 10: عتبة السر الأخير (Pages 91..99 — leading directly into Page 100 Final Gift!)
  {
    title: "تسعون ليلة وأكثر",
    mainLine: "عبرنا معاً أكثر من تسعين نافذة من الضوء...",
    secondLine: "وكل واحدة منها كانت تقول شيئاً واحداً بطريقة مختلفة.",
    whisper: "أنكِ تستحقين كل هذا الاهتمام وأكثر.",
    style: "lunar-phase",
    palette: "midnight-gold",
  },
  {
    title: "زهرة الختام",
    mainLine: "هذه آخر زهرة قبل أن نصل إلى السر الأخير...",
    secondLine: "تفتحت خصيصاً لترافقكِ إلى الصفحة المئة.",
    whisper: "المسيها لآخر همسة من الحديقة.",
    style: "botanical-bloom",
    palette: "velvet-rose",
  },
  {
    title: "ساعة الاقتراب",
    mainLine: "تتباطأ العقارب قليلاً حين نقترب من أجمل اللحظات...",
    secondLine: "وكأن الوقت يريدنا أن نحفظ الشعور كاملاً.",
    whisper: "سبع صفحات فقط تفصلنا عن الهدية.",
    style: "hourglass-moment",
    palette: "obsidian-silver",
  },
  {
    title: "فانوس السماء العالية",
    mainLine: "أرفع فانوسٍ في هذه الرحلة كلها...",
    secondLine: "يضيء الطريق نحو الخاتمة التي أعددتها لكِ.",
    whisper: "أطلقي آخر الفوانيس في السماء.",
    style: "lantern-sky",
    palette: "amber-lantern",
  },
  {
    title: "شفق الوعد",
    mainLine: "تلتقي كل ألوان الرحلة في سماء واحدة...",
    secondLine: "الأزرق الليلي، والذهبي الدافئ، والوردي الهادئ.",
    whisper: "لوحة واحدة تجمع كل ما مررنا به.",
    style: "aurora-veil",
    palette: "twilight-plum",
  },
  {
    title: "رسالة ما قبل الهدية",
    mainLine: "قبل أن تفتحي الصندوق في الصفحة المئة...",
    secondLine: "تذكري أن كل كلمة هنا كُتبت بصدقٍ كامل لكِ.",
    whisper: "افتحي الظرف الأخير قبل الختام.",
    style: "whisper-envelope",
    palette: "crimson-velvet",
  },
  {
    title: "النغمة المئة",
    mainLine: "آخر أوتار اللحن قبل أن يكتمل المشهد...",
    secondLine: "المسيها لترافق خطوتكِ نحو النهاية الجميلة.",
    whisper: "موسيقى ناعمة تمهّد للسر الأخير.",
    style: "music-box",
    palette: "emerald-aurora",
  },
  {
    title: "كوكبة الاسم",
    mainLine: "في السماء آلاف النجوم اللامعة...",
    secondLine: "لكنها تجتمع هنا لترسم حكاية واحدة: قمري.",
    whisper: "المسي نجوم الكوكبة الأخيرة.",
    style: "star-constellation",
    palette: "sapphire-sea",
  },
  {
    title: "على عتبة المئة",
    mainLine: "خطوة واحدة فقط تفصلنا عن الصفحة المئة...",
    secondLine: "حيث تنتظركِ الهدية الأخيرة والسر الذي صُنع لأجلكِ.",
    whisper: "اضغطي «التالي» لفتح الفصل المئة.",
    style: "archway-window",
    palette: "midnight-gold",
  },
];

export const BESPOKE_PAGES_MAP: Record<number, BespokePageData> = {};

export const BESPOKE_PAGES_LIST: BespokePageData[] = RAW_PAGES_7_TO_99.map(
  (seed, idx) => {
    const pageNumber = idx + 7; // 7..99
    const act =
      QAMARI_ACTS.find(
        (a) => pageNumber >= a.startPage && pageNumber <= a.endPage
      ) ?? QAMARI_ACTS[QAMARI_ACTS.length - 1];

    const page: BespokePageData = {
      pageNumber,
      actId: act.id,
      title: seed.title,
      eyebrow: `الباب ${act.arabicNumber} · ${act.title}`,
      mainLine: seed.mainLine,
      secondLine: seed.secondLine,
      whisper: seed.whisper,
      style: seed.style ?? STYLE_ROTATION[idx % STYLE_ROTATION.length],
      palette: seed.palette ?? PALETTE_ROTATION[idx % PALETTE_ROTATION.length],
      ornamentSeed: (pageNumber * 7 + idx * 3) % 10,
      choices: seed.choices,
    };

    BESPOKE_PAGES_MAP[pageNumber] = page;
    return page;
  }
);
