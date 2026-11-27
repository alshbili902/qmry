import { BESPOKE_PAGES_LIST } from "@/config/qamari-pages-100";
import { toArabicChapterNumber } from "@/lib/format-ar";

export interface StoryChoice {
  id: string;
  label: string;
  response: string;
  subline: string;
}

export interface StoryChapter {
  id: string;
  numberLabel: string;
  title: string;
  lines: string[];
  atmosphere: "cosmos" | "twilight" | "moonrise" | "constellation";
  choicePrompt?: string;
  choices?: StoryChoice[];
}

export interface HeartLetter {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  accent: "gold" | "rose" | "ivory";
}

export interface GardenFlower {
  id: string;
  name: string;
  whisperTitle: string;
  message: string;
  /** Desktop coordinates as percentage inside the garden canvas */
  x: number;
  y: number;
  scale: number;
  hue: "rose" | "champagne" | "moonlight" | "blush" | "amber";
  bloomStyle: "gentle" | "unfurl" | "shimmer" | "sway" | "radiant";
}

export interface MemoryItem {
  id: string;
  numberLabel: string;
  title: string;
  caption: string;
  chapterTag: string;
  /** Path inside /public — replace with personal photograph path whenever ready */
  imageSrc: string;
  alt: string;
  isArtisticPlaceholder: boolean;
}

export type SceneId =
  | "universe"
  | "moon"
  | "story"
  | "letters"
  | "garden"
  | "memories"
  | "gift";

export interface SceneMeta {
  id: number;
  slug: SceneId;
  arabicNumber: string;
  title: string;
  shortLabel: string;
}

export interface QamariConfig {
  identity: {
    projectNameAr: string;
    projectNameEn: string;
    recipientNickname: string;
    taglineAr: string;
    metaDescription: string;
  };
  scenes: SceneMeta[];
  scene01Universe: {
    eyebrow: string;
    lineOne: string;
    lineTwo: string;
    lineThree: string;
    ctaLabel: string;
    audioHint: string;
    backgroundImage: string;
  };
  scene02Moon: {
    eyebrow: string;
    question: string;
    answerLineOne: string;
    answerLineTwo: string;
    ctaLabel: string;
    backgroundImage: string;
  };
  scene03Story: {
    eyebrow: string;
    replayChapterLabel: string;
    nextChapterLabel: string;
    prevChapterLabel: string;
    continueToNextSceneLabel: string;
    chapters: StoryChapter[];
  };
  scene04Letters: {
    eyebrow: string;
    heading: string;
    instruction: string;
    closeLetterLabel: string;
    readStatusLabel: string;
    unreadStatusLabel: string;
    continueLabel: string;
    letters: HeartLetter[];
  };
  scene05Garden: {
    eyebrow: string;
    heading: string;
    instruction: string;
    discoveredCounterPrefix: string;
    closeMessageLabel: string;
    continueLabel: string;
    backgroundImage: string;
    flowers: GardenFlower[];
  };
  scene06Memories: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    placeholderNote: string;
    fullscreenLabel: string;
    closeFullscreenLabel: string;
    swipeHint: string;
    continueLabel: string;
    items: MemoryItem[];
  };
  scene07FinalGift: {
    eyebrow: string;
    openingLineOne: string;
    openingLineTwo: string;
    giftPrompt: string;
    openGiftAriaLabel: string;
    finalSalutation: string;
    finalParagraphs: string[];
    finalClosingLines: string[];
    epilogueLine: string;
    replayLabel: string;
  };
  audio: {
    youtubeUrl: string;
    youtubeVideoId: string;
    defaultVolume: number;
    trackTitleAr: string;
    sfxEnabled: boolean;
  };
  timing: {
    openingLineDelayMs: number;
    typewriterCharMs: number;
    sceneTransitionSeconds: number;
  };
  ui: {
    backLabel: string;
    chaptersMenuLabel: string;
    musicPlayLabel: string;
    musicPauseLabel: string;
    musicMuteLabel: string;
    musicUnmuteLabel: string;
    volumeLabel: string;
    skipRevealLabel: string;
  };
}

export const qamariConfig: QamariConfig = {
  identity: {
    projectNameAr: "إلى قمري",
    projectNameEn: "TO MY MOON",
    recipientNickname: "قمري",
    taglineAr: "عالم صغير صُنع لكِ وحدكِ",
    metaDescription:
      "إلى قمري — تجربة سينمائية تفاعلية وحكاية شاعرية صُنعت بحب وعناية لتكون عالماً خاصاً لكِ.",
  },

  scenes: [
    { id: 0, slug: "universe", arabicNumber: "٠١", title: "ميلاد الكون", shortLabel: "البداية" },
    { id: 1, slug: "moon", arabicNumber: "٠٢", title: "القمر", shortLabel: "القمر" },
    { id: 2, slug: "story", arabicNumber: "٠٣", title: "بداية الحكاية", shortLabel: "الحكاية" },
    { id: 3, slug: "letters", arabicNumber: "٠٤", title: "رسائل من القلب", shortLabel: "الرسائل" },
    { id: 4, slug: "garden", arabicNumber: "٠٥", title: "حديقة الأحلام", shortLabel: "الحديقة" },
    { id: 5, slug: "memories", arabicNumber: "٠٦", title: "كون الذكريات", shortLabel: "الذكريات" },
    ...BESPOKE_PAGES_LIST.map((p) => ({
      id: p.pageNumber - 1,
      slug: (p.style === "botanical-bloom"
        ? "garden"
        : p.style === "lantern-sky"
        ? "gift"
        : "story") as SceneId,
      arabicNumber: toArabicChapterNumber(p.pageNumber - 1),
      title: p.title,
      shortLabel: p.title,
    })),
    { id: 99, slug: "gift", arabicNumber: "١٠٠", title: "السر الأخير", shortLabel: "الهدية" },
  ],

  scene01Universe: {
    eyebrow: "إلى قمري",
    lineOne: "في هذا الكون الواسع...",
    lineTwo: "هناك حكاية واحدة تستحق أن تُروى.",
    lineThree: "وهذه الحكاية... لكِ يا قمري.",
    ctaLabel: "ابدئي رحلتك",
    audioHint: "تبدأ الموسيقى الهادئة عند الضغط",
    backgroundImage: "/images/scene-universe.jpg",
  },

  scene02Moon: {
    eyebrow: "الفصل الثاني · القمر",
    question: "هل تعلمين لماذا اخترت لكِ هذا اللقب؟",
    answerLineOne: "لأن بعض الأشياء تنير عتمة الحياة...",
    answerLineTwo: "وأنتِ قمري.",
    ctaLabel: "احكي لي أكثر",
    backgroundImage: "/images/scene-moon.jpg",
  },

  scene03Story: {
    eyebrow: "الفصل الثالث · حكايتنا",
    replayChapterLabel: "إعادة القراءة",
    nextChapterLabel: "اللحظة التالية",
    prevChapterLabel: "السابق",
    continueToNextSceneLabel: "انتقلي إلى الرسائل",
    chapters: [
      {
        id: "chapter-world",
        numberLabel: "٠١",
        title: "فكرة عالم",
        atmosphere: "cosmos",
        lines: [
          "لم أكن أخطط لبناء عالم كامل...",
          "لكن وجودكِ جعلني أتخيل عالماً أجمل.",
        ],
        choicePrompt: "لو سألتكِ الآن، أي نور يشبه هذه اللحظة أكثر؟",
        choices: [
          {
            id: "quiet-moon",
            label: "هدوء القمر حين يسكن الليل",
            response:
              "هكذا تماماً أشعر بوجودكِ؛ طمأنينة هادئة لا تحتاج إلى ضجيج كي تُثبت حضورها.",
            subline: "سكينة تملأ المسافة دفئاً",
          },
          {
            id: "first-star",
            label: "نجمة تظهر قبل بقية السماء",
            response:
              "لأنكِ ذلك التفصيل الفريد الذي يلفت القلب قبل أن ينتبه لأي شيء آخر في السماء.",
            subline: "تفصيل واحد يغيّر المشهد كله",
          },
        ],
      },
      {
        id: "chapter-meaning",
        numberLabel: "٠٢",
        title: "معنى مختلف",
        atmosphere: "twilight",
        lines: [
          "بعض الأشخاص يمرون في حياتنا...",
          "وبعضهم يجعلون للحياة معنى مختلفاً.",
        ],
        choicePrompt: "ما الذي يجعل اللحظات الجميلة تبقى في الذاكرة؟",
        choices: [
          {
            id: "small-details",
            label: "التفاصيل الصغيرة الصادقة",
            response:
              "كلمة عابرة، التفاتة دافئة، أو ابتسامة بسيطة... هذه الأشياء الصغيرة هي التي تبني أجمل العوالم.",
            subline: "الصدق يسكن في أبسط الأشياء",
          },
          {
            id: "shared-silence",
            label: "الراحة حتى في لحظات الصمت",
            response:
              "حين يكون القرب حقيقياً، يصبح الصمت نفسه لغة واضحة لا تحتاج إلى تفسير.",
            subline: "لغة يفهمها القلب وحده",
          },
        ],
      },
      {
        id: "chapter-thousand-moons",
        numberLabel: "٠٣",
        title: "لقبي المفضل",
        atmosphere: "moonrise",
        lines: [
          "ولو كان للسماء ألف قمر...",
          "سيبقى لقبي المفضل لكِ هو قمري.",
        ],
      },
    ],
  },

  scene04Letters: {
    eyebrow: "الفصل الرابع · رسائل من القلب",
    heading: "خمس رسائل محفوظة في ضوء القمر",
    instruction: "اختاري أي ظرف لتفتحي ما بداخله، ويمكنكِ العودة إليها متى شئتِ.",
    closeLetterLabel: "العودة إلى الرسائل",
    readStatusLabel: "قُرئت",
    unreadStatusLabel: "افتحي الرسالة",
    continueLabel: "ادخلي حديقة الأحلام",
    letters: [
      {
        id: "small-letter",
        numberLabel: "٠١",
        title: "رسالة صغيرة لكِ",
        subtitle: "كلمات قصيرة بحجم ابتسامة",
        salutation: "يا قمري،",
        paragraphs: [
          "لا تحتاج الرسائل الصادقة أن تكون طويلة كي تصل؛ يكفي أنها كُتبت وأنتِ في البال.",
          "أردت فقط أن أذكّركِ اليوم أن وجودكِ يجعل الأيام العادية أخفّ، وأهدأ، وأكثر إشراقاً مما تتخيلين.",
        ],
        closing: "لكِ دائماً، بكل هدوء وصدق.",
        accent: "gold",
      },
      {
        id: "want-you-to-know",
        numberLabel: "٠٢",
        title: "شيء أحب أن تعرفيه",
        subtitle: "حقيقة هادئة لا تتغير",
        salutation: "إلى من تشبهين الضوء،",
        paragraphs: [
          "في عالم يمضي بسرعة ويمتلئ بالتفاصيل المزدحمة، هناك شيء واحد يظل واضحاً في قلبي دون تردد.",
          "أنكِ لستِ مجرد حضور جميل في أيامي، بل أنتِ السبب الذي يجعلني أرى الجمال في التفاصيل التي كنت أمرّ بها سابقاً دون انتباه.",
        ],
        closing: "تذكّري هذا كلما احتجتِ إلى طمأنينة.",
        accent: "ivory",
      },
      {
        id: "if-beside-me",
        numberLabel: "٠٣",
        title: "لو كنتِ بجانبي الآن",
        subtitle: "لحظة متخيلة تحت سماء ساكنة",
        salutation: "لو جمعتنا هذه اللحظة،",
        paragraphs: [
          "لكنتُ اخترت مكاناً هادئاً تطلّ عليه السماء بلا ضجيج، وتركت للوقت أن يمضي ببطء شديد.",
          "ولم أكن سأقول كلاماً كثيراً؛ يكفي أن أراكِ بخير ومطمئنة، فذلك وحده يختصر كل ما أتمنى قوله.",
        ],
        closing: "حتى تصبح المسافات أقصر.",
        accent: "rose",
      },
      {
        id: "a-wish",
        numberLabel: "٠٤",
        title: "أمنية أتمنى تحقيقها",
        subtitle: "دعاء دافئ للأيام القادمة",
        salutation: "يا أجمل أمنياتي،",
        paragraphs: [
          "أتمنى لكِ أياماً تشبه نقاء قلبكِ؛ أياماً لا تعرف القلق، وتُفتح فيها أمامكِ أبواب السعادة والسكينة واحدة تلو الأخرى.",
          "وأتمنى أن أبقى دائماً سبباً ولو بسيطاً في ابتسامة تطمئن بها روحكِ.",
        ],
        closing: "أمنية تتجدد مع كل مساء.",
        accent: "gold",
      },
      {
        id: "unsaid-words",
        numberLabel: "٠٥",
        title: "كلام لم أقله لكِ بعد",
        subtitle: "ما بقي محفوظاً بين السطور",
        salutation: "قمري العزيزة،",
        paragraphs: [
          "أحياناً تعجز الكلمات العادية عن شرح حجم الامتنان الذي يشعر به الإنسان تجاه شخص واحد غيّر نظرته للعالم.",
          "لذلك صمّمت هذا المكان الصغير؛ ليبقى شاهداً صامتاً على أن هناك من فكّر بكِ بكل هذا الحب، وأراد لكِ شيئاً لا يشبه إلاكِ.",
        ],
        closing: "هذا العالم كله كُتب لأجلكِ.",
        accent: "rose",
      },
    ],
  },

  scene05Garden: {
    eyebrow: "الفصل الخامس · حديقة الأحلام",
    heading: "حديقة تتفتح في ضوء القمر",
    instruction: "المسي الوردات المضيئة في الحديقة؛ لكل وردة همسة خاصة بكِ.",
    discoveredCounterPrefix: "اكتشفتِ",
    closeMessageLabel: "العودة للحديقة",
    continueLabel: "تقدّمي إلى كون الذكريات",
    backgroundImage: "/images/scene-garden.jpg",
    flowers: [
      {
        id: "rose-serenity",
        name: "وردة السكينة",
        whisperTitle: "حين تهدأ الدنيا",
        message: "حضوركِ يشبه نسيم الليل بعد يوم طويل؛ يبدّل التعب راحة دون أن يطلب شيئاً.",
        x: 24,
        y: 62,
        scale: 1.05,
        hue: "rose",
        bloomStyle: "unfurl",
      },
      {
        id: "rose-light",
        name: "وردة الضياء",
        whisperTitle: "نور لا يخفت",
        message: "بعض الأرواح تترك أثراً لطيفاً أينما مرّت، وأنتِ تتركين ضوءاً يبقى طويلاً.",
        x: 42,
        y: 48,
        scale: 0.96,
        hue: "champagne",
        bloomStyle: "radiant",
      },
      {
        id: "rose-smile",
        name: "وردة البسمة",
        whisperTitle: "أجمل ما في المساء",
        message: "ابتسامتكِ هي التفاصيل التي تستحق أن يُصنع لها بستان كامل من الضوء والورد.",
        x: 57,
        y: 68,
        scale: 1.12,
        hue: "blush",
        bloomStyle: "gentle",
      },
      {
        id: "rose-promise",
        name: "وردة الأمل",
        whisperTitle: "للأيام القادمة",
        message: "كل زهرة هنا تحمل دعوة صادقة بأن تكون أيامكِ القادمة أجمل وأرحب مما حلمتِ به.",
        x: 74,
        y: 53,
        scale: 1.0,
        hue: "moonlight",
        bloomStyle: "shimmer",
      },
      {
        id: "rose-moon",
        name: "وردة القمر",
        whisperTitle: "السر الصغير",
        message: "لو سألتِ هذه الحديقة لمن تزهر في منتصف الليل، لأشارت كلها نحو اسمكِ يا قمري.",
        x: 84,
        y: 72,
        scale: 0.94,
        hue: "amber",
        bloomStyle: "sway",
      },
    ],
  },

  scene06Memories: {
    eyebrow: "الفصل السادس · كون الذكريات",
    heading: "إطارات محفوظة للحظات القادمة",
    subtitle: "مساحة شاعرية مهيأة لتحتضن أجمل الصور واللحظات حين تُضاف إليها.",
    placeholderNote: "لوحات فنية مؤقتة — يمكن استبدالها بسهولة بصوركِ الخاصة من ملف الإعدادات.",
    fullscreenLabel: "عرض بالحجم الكامل",
    closeFullscreenLabel: "إغلاق العرض",
    swipeHint: "اسحبي أو استخدمي الأسهم للتنقل بين الإطارات",
    continueLabel: "أكملي رحلة المئة صفحة",
    items: [
      {
        id: "memory-frame-1",
        numberLabel: "٠١",
        title: "نافذة على السماء",
        caption: "مكان هادئ مخصص لأول لحظة جميلة تحبين أن تبدأ بها هذه المجموعة.",
        chapterTag: "الإطار الأول",
        imageSrc: "/images/memory-1.svg",
        alt: "لوحة ليلية لنافذة تطل على السماء المليئة بالنجوم ووردة مضيئة في إناء زجاجي",
        isArtisticPlaceholder: true,
      },
      {
        id: "memory-frame-2",
        numberLabel: "٠٢",
        title: "أضواء فوق الماء",
        caption: "مساحة دافئة للحظة مضيئة تشبه انعكاس النور على صفحة ماء ساكن.",
        chapterTag: "الإطار الثاني",
        imageSrc: "/images/memory-2.svg",
        alt: "لوحة ليلية لفانوسين مضيئين يطفوان فوق بحيرة هادئة تعكس ضوء القمر",
        isArtisticPlaceholder: true,
      },
      {
        id: "memory-frame-3",
        numberLabel: "٠٣",
        title: "شرفة القمر",
        caption: "إطار ينتظر صورة تحمل ذكرى لطيفة تستحق أن تبقى مضيئة دائماً.",
        chapterTag: "الإطار الثالث",
        imageSrc: "/images/memory-3.svg",
        alt: "لوحة ليلية لشرفة حجرية محاطة بالورود تطل على قمر مكتمل وسحب فضية",
        isArtisticPlaceholder: true,
      },
      {
        id: "memory-frame-4",
        numberLabel: "٠٤",
        title: "صفحة لم تُكتب بعد",
        caption: "أجمل الذكريات لا يزال أمامنا وقت طويل لنصنعها ونحفظها هنا.",
        chapterTag: "الإطار الرابع",
        imageSrc: "/images/memory-4.svg",
        alt: "لوحة ليلية لدفتر مفتوح وقلم ووردة مجففة يغمرها ضوء القمر الفضي",
        isArtisticPlaceholder: true,
      },
    ],
  },

  scene07FinalGift: {
    eyebrow: "الفصل الأخير · الهدية",
    openingLineOne: "وصلنا إلى نهاية الحكاية...",
    openingLineTwo: "لكن أجمل الأشياء لا تنتهي.",
    giftPrompt: "افتحي الهدية",
    openGiftAriaLabel: "افتحي صندوق الهدية السحري لكشف الرسالة الأخيرة",
    finalSalutation: "إلى قمري...",
    finalParagraphs: [
      "ربما لا أستطيع أن أهديكِ نجمة من السماء،\nلكنني أردت أن أصنع لكِ عالماً صغيراً\nتجدين فيه شيئاً من الحب الذي أحمله لكِ.",
      "كلما شعرتِ أن العالم أصبح مزدحماً،\nتذكري أن هناك مكاناً صُنع لكِ وحدكِ.",
    ],
    finalClosingLines: ["أنتِ قمري...", "وهذه الحكاية لكِ."],
    epilogueLine: "أحببت أن يكون لكِ عالم يشبهكِ.",
    replayLabel: "عيشي الحكاية من جديد",
  },

  audio: {
    youtubeUrl: "https://youtu.be/jNrsUF6t-X8?si=NgBJxFMAdxWR6tJZ",
    youtubeVideoId: "jNrsUF6t-X8",
    defaultVolume: 0.55,
    trackTitleAr: "موسيقى إلى قمري",
    sfxEnabled: true,
  },

  timing: {
    openingLineDelayMs: 1150,
    typewriterCharMs: 28,
    sceneTransitionSeconds: 0.85,
  },

  ui: {
    backLabel: "المشهد السابق",
    chaptersMenuLabel: "فصول الرحلة",
    musicPlayLabel: "تشغيل الموسيقى",
    musicPauseLabel: "إيقاف الموسيقى مؤقتاً",
    musicMuteLabel: "كتم الصوت",
    musicUnmuteLabel: "إلغاء كتم الصوت",
    volumeLabel: "مستوى الصوت",
    skipRevealLabel: "إظهار النص كاملاً",
  },
};
