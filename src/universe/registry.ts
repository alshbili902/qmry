import {
  ExperienceDefinition,
  ExperienceEngineType,
  ExperienceInteractionData,
  WorldDefinition,
} from "@/universe/types";
import { UNIVERSE_WORLDS, WORLDS_BY_SLUG } from "@/universe/worlds";
import { WORLD_TITLES_PART_1 } from "@/universe/world-titles-part1";
import { WORLD_TITLES_PART_2 } from "@/universe/world-titles-part2";
import {
  CLOSING_WHISPERS,
  FUTURE_ERAS,
  MUSIC_SCALES_HZ,
  POEM_STUDIO_BANKS,
  POETIC_OPENINGS,
  POETIC_SECOND_LINES,
  VERIFIED_BACKDROP_ASSETS,
  VERSE_PUZZLES,
} from "@/universe/content-banks";
import { toArabicDigits } from "@/lib/format-ar";

const ALL_WORLD_TITLES: Record<string, readonly string[]> = {
  ...WORLD_TITLES_PART_1,
  ...WORLD_TITLES_PART_2,
};

function padTwo(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function chooseEngineForIndex(
  world: WorldDefinition,
  idxInWorld: number
): ExperienceEngineType {
  // 55% world's signature engine + 45% curated complementary engines so every world feels distinct yet never monotonous
  if (idxInWorld % 5 === 0 || idxInWorld % 5 === 1 || idxInWorld % 5 === 3) {
    return world.primaryEngine;
  }
  const sec = world.secondaryEngines;
  return sec[idxInWorld % sec.length] ?? world.primaryEngine;
}

function buildInteractionPayload(
  engine: ExperienceEngineType,
  world: WorldDefinition,
  titleAr: string,
  subcategory: string,
  globalNumber: number,
  idxInWorld: number
): ExperienceInteractionData {
  const seed = (globalNumber * 13 + idxInWorld * 7 + world.index * 5) % 97;
  const hiddenMessageAr =
    CLOSING_WHISPERS[(globalNumber + world.index) % CLOSING_WHISPERS.length];

  const base: ExperienceInteractionData = {
    promptAr: `تفاعلي مع «${titleAr}» لكشف الهمسة المخبأة في هذا المشهد.`,
    revealLabelAr: "اكشفي الرسالة",
    hiddenMessageAr,
    seed,
  };

  switch (engine) {
    case "envelope-letter":
      return {
        ...base,
        promptAr: "المسي الختم الذهبي لفتح الظرف وقراءة الرسالة المكتوبة لكِ.",
        revealLabelAr: "افتحي الظرف المختوم",
      };

    case "moon-revelation":
      return {
        ...base,
        promptAr: "مرّري عبر أطوار القمر من الهلال إلى البدر لتنكشف العبارة المضيئة.",
        revealLabelAr: "أضيئي البدر",
      };

    case "constellation-puzzle":
      return {
        ...base,
        promptAr: "المسي النجوم المتناثرة لتتصل خطوط الكوكبة وتظهر الرسالة الخفية.",
        revealLabelAr: "ارسمي الكوكبة",
      };

    case "blooming-garden":
      return {
        ...base,
        promptAr: "المسي كل زهرة في هذا الركن الليلي؛ لكل زهرة فكرة مختلفة لكِ.",
        revealLabelAr: "افتحي الزهور",
        items: [
          {
            title: "الزهرة الأولى · السكينة",
            detail: `في ركن «${subcategory}» تنبت همسةٌ تذكّركِ بأن الهدوء يليق بكِ دائماً.`,
          },
          {
            title: "الزهرة الثانية · اللطف",
            detail: "أثر الكلمة الطيبة يشبه عطر الياسمين؛ يبقى في المكان حتى بعد الصمت.",
          },
          {
            title: "الزهرة الثالثة · النور",
            detail: `تفتّحت هذه الوردة خصيصاً في «${titleAr}» لتبتسمي ولو لثانية.`,
          },
        ],
      };

    case "mysterious-door":
      return {
        ...base,
        promptAr: "أديري المفتاح القمري لفتح هذا الباب والعبور إلى ما خلفه.",
        revealLabelAr: "افتحي الباب السري",
      };

    case "memory-frame":
      return {
        ...base,
        promptAr: "بدّلي إضاءة الإطار بين ضوء القمر، والغسق، والدفء الذهبي.",
        revealLabelAr: "تأمل الإطار",
      };

    case "romantic-quiz":
    case "question-mirror":
    case "story-library":
      return {
        ...base,
        promptAr:
          engine === "story-library"
            ? "اختاري المسار الذي تشعرين أنه يشبه هذا الفصل من الحكاية:"
            : "اختاري الإجابة الأقرب لإحساسكِ في هذه اللحظة:",
        revealLabelAr: "اختاري المسار",
        options: [
          {
            label: "هدوء القمر حين يسكن كل ما حولنا",
            response: `في «${titleAr}»، هذا الاختيار يعكس روحاً تحب السكينة والعمق والجمال الصامت.`,
            moodTag: "سكينة قمرية",
          },
          {
            label: "بريق نجمة دافئة تلمع في أول المساء",
            response: `اختياركِ في «${titleAr}» يشبه الضوء الذي يلفت القلب بلطفٍ دون أن يصخب.`,
            moodTag: "إشراقة دافئة",
          },
          {
            label: "نسيمٌ خفيف يحمل رائحة الورد بعد المطر",
            response: `لأن التفاصيل الرقيقة هي التي تبقى طويلاً في الذاكرة وتصنع المعنى الحقيقي.`,
            moodTag: "رقة وندى",
          },
        ],
      };

    case "surprise-gift":
      return {
        ...base,
        promptAr: "فكّي شريط المفاجأة المضيئة لاكتشاف الهدية المخبأة بالداخل.",
        revealLabelAr: "افتحي المفاجأة",
      };

    case "poem-studio":
      return {
        ...base,
        promptAr: "اختاري شطراً من كل مجموعة لتتألف قصيدة خاصة بهذه الصفحة.",
        revealLabelAr: "اكتبي القصيدة",
        stanzaChoices: POEM_STUDIO_BANKS,
      };

    case "future-letter":
      return {
        ...base,
        promptAr: "هذا الظرف مختومٌ للغد؛ اضغطي لفك الختم الزمني وقراءته الآن.",
        revealLabelAr: "فكّي ختم المستقبل",
        futureEraLabel: FUTURE_ERAS[(globalNumber + idxInWorld) % FUTURE_ERAS.length],
      };

    case "interactive-sky":
      return {
        ...base,
        promptAr: "المسي السماء لإطلاق الشهب المضيئة وتبديل حالة الليل.",
        revealLabelAr: "أطلقي شهاباً",
      };

    case "music-room":
      return {
        ...base,
        promptAr: "اعزفي النغمات الخمس المضيئة وغيري الجوّ الصوتي للحجرة.",
        revealLabelAr: "اعزفي اللحن",
        notesHz: MUSIC_SCALES_HZ[(globalNumber + world.index) % MUSIC_SCALES_HZ.length],
      };

    case "poetic-timeline":
      return {
        ...base,
        promptAr: "تنقّلي بين المحطات الثلاث لتكتمل القصة الشعورية لهذا المشهد.",
        revealLabelAr: "استعرضي المحطات",
        items: [
          {
            title: "المحطة الأولى · البداية الهادئة",
            detail: `تبدأ لحظة «${titleAr}» بسكونٍ لطيف يهيّئ القلب للجمال.`,
          },
          {
            title: "المحطة الثانية · عمق الشعور",
            detail: POETIC_OPENINGS[(globalNumber + 2) % POETIC_OPENINGS.length],
          },
          {
            title: "المحطة الثالثة · الأثر الباقي",
            detail: POETIC_SECOND_LINES[(globalNumber + 4) % POETIC_SECOND_LINES.length],
          },
        ],
      };

    case "secret-vault":
      return {
        ...base,
        promptAr: "اكتشفي النقاط المضيئة الثلاث المخبأة داخل هذه الغرفة.",
        revealLabelAr: "افتحي الأسرار",
        items: [
          {
            title: "السرّ الأول",
            detail: "كلما مرّ طيفكِ، بدا هذا العالم أهدأ وأكثر اتساعاً.",
          },
          {
            title: "السرّ الثاني",
            detail: `خُصصت صفحة «${titleAr}» لتكون تذكيراً لطيفاً بأنكِ محلّ تقدير دائم.`,
          },
          {
            title: "السرّ الثالث",
            detail: hiddenMessageAr,
          },
        ],
      };

    case "wish-lantern":
      return {
        ...base,
        promptAr: "اختاري أمنيةً أو اكتبي أمنيتكِ الخاصة وأطلقي الفانوس إلى السماء.",
        revealLabelAr: "أطلقي الفانوس",
      };

    case "love-reason-card":
      return {
        ...base,
        promptAr: "اقلبي البطاقة المخطوطة لكشف السبب العميق والهمسة المرافقة له.",
        revealLabelAr: "اقلبي البطاقة",
        reasonNumber: idxInWorld + 1 + (world.index === 13 ? 0 : (world.index - 1) * 50),
      };

    case "romantic-game": {
      const variants: ("star-catch" | "moon-memory" | "verse-complete")[] = [
        "star-catch",
        "moon-memory",
        "verse-complete",
      ];
      const gameVariant = variants[idxInWorld % variants.length];
      return {
        ...base,
        promptAr:
          gameVariant === "star-catch"
            ? "اصطادي النجوم المضيئة الثلاث لتكشفي الرسالة السرية."
            : gameVariant === "moon-memory"
            ? "طابقي أزواج الرموز القمرية الثلاثة لفتح الهمسة."
            : "اختاري الكلمة الصحيحة لإكمال البيت الشعري.",
        revealLabelAr: "ابدئي اللعب",
        gameVariant,
        gameVerse: VERSE_PUZZLES[(globalNumber + idxInWorld) % VERSE_PUZZLES.length],
      };
    }

    case "eternal-finale":
      return {
        ...base,
        promptAr: "المسي كوكبة القلب المضيئة لتكتمل وقفة الخاتمة الأبدية.",
        revealLabelAr: "أضيئي الخاتمة",
      };
  }
}

function buildAllExperiences(): ExperienceDefinition[] {
  const list: ExperienceDefinition[] = [];
  let globalNumber = 0;

  for (const world of UNIVERSE_WORLDS) {
    const titles = ALL_WORLD_TITLES[world.id];
    for (let i = 0; i < world.experienceCount; i++) {
      globalNumber += 1;
      const indexInWorld = i + 1;
      const id = `${world.id}-e${padTwo(indexInWorld)}`;
      const titleAr = titles[i];
      const subcategory = world.subcategories[Math.floor(i / 10) % world.subcategories.length];
      const engine = chooseEngineForIndex(world, i);

      const opening =
        POETIC_OPENINGS[(globalNumber + world.index) % POETIC_OPENINGS.length];
      const second =
        POETIC_SECOND_LINES[(globalNumber * 3 + i) % POETIC_SECOND_LINES.length];
      const whisper =
        CLOSING_WHISPERS[(globalNumber + i) % CLOSING_WHISPERS.length];

      const backgroundAsset =
        world.theme.backdropAsset ??
        VERIFIED_BACKDROP_ASSETS[globalNumber % VERIFIED_BACKDROP_ASSETS.length];

      const entrances: ExperienceDefinition["animation"]["entrance"][] = [
        "fade-rise",
        "iris-soft",
        "curtain-calm",
        "moon-drift",
      ];
      const moods: ExperienceDefinition["animation"]["particleMood"][] = [
        "stars",
        "gold-dust",
        "petals",
        "fireflies",
      ];

      list.push({
        globalNumber,
        id,
        route: `/experience/${id}`,
        worldId: world.id,
        worldSlug: world.slug,
        worldNameAr: world.nameAr,
        worldIndex: world.index,
        indexInWorld,
        subcategory,
        titleAr,
        descriptionAr: `تجربة رقم ${toArabicDigits(globalNumber)} ضمن «${world.nameAr}» — ${subcategory}: ${opening}`,
        conceptAr: `${world.taglineAr} · ${subcategory}`,
        engine,
        theme: world.theme,
        backgroundAsset,
        content: {
          eyebrow: `${world.nameAr} · ${subcategory}`,
          headline: titleAr,
          subline: opening,
          paragraphs: [second],
          closingWhisper: whisper,
        },
        interaction: buildInteractionPayload(
          engine,
          world,
          titleAr,
          subcategory,
          globalNumber,
          i
        ),
        animation: {
          entrance: entrances[globalNumber % entrances.length],
          particleMood:
            world.slug === "dream-garden"
              ? "fireflies"
              : world.slug === "qamari-surprises" || world.slug === "eternal-finale"
              ? "petals"
              : moods[globalNumber % moods.length],
        },
        navigation: {
          prevId: null,
          nextId: null,
          worldRoute: `/world/${world.slug}`,
        },
      });
    }
  }

  // Link continuous prev/next across all 1,000 experiences (zero dead ends)
  for (let i = 0; i < list.length; i++) {
    list[i].navigation.prevId = i > 0 ? list[i - 1].id : null;
    list[i].navigation.nextId = i < list.length - 1 ? list[i + 1].id : null;
  }

  return list;
}

export const ALL_EXPERIENCES: ExperienceDefinition[] = buildAllExperiences();

export const EXPERIENCES_BY_ID: Record<string, ExperienceDefinition> =
  Object.fromEntries(ALL_EXPERIENCES.map((e) => [e.id, e]));

export const EXPERIENCES_BY_WORLD: Record<string, ExperienceDefinition[]> = {};
for (const world of UNIVERSE_WORLDS) {
  EXPERIENCES_BY_WORLD[world.slug] = ALL_EXPERIENCES.filter(
    (e) => e.worldSlug === world.slug
  );
}

export function getExperienceById(id: string): ExperienceDefinition | undefined {
  return EXPERIENCES_BY_ID[id];
}

export function getWorldExperiences(worldSlug: string): ExperienceDefinition[] {
  return EXPERIENCES_BY_WORLD[worldSlug] ?? [];
}

export function getWorldBySlug(worldSlug: string): WorldDefinition | undefined {
  return WORLDS_BY_SLUG[worldSlug];
}

/**
 * Arabic-aware normalization for smooth, forgiving search across all 1,000 titles & descriptions.
 */
export function normalizeArabic(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

export function searchExperiences(params: {
  query?: string;
  worldSlug?: string;
  subcategory?: string;
  engine?: ExperienceEngineType | "all";
}): ExperienceDefinition[] {
  const q = params.query ? normalizeArabic(params.query) : "";
  return ALL_EXPERIENCES.filter((exp) => {
    if (params.worldSlug && params.worldSlug !== "all" && exp.worldSlug !== params.worldSlug) {
      return false;
    }
    if (params.subcategory && params.subcategory !== "all" && exp.subcategory !== params.subcategory) {
      return false;
    }
    if (params.engine && params.engine !== "all" && exp.engine !== params.engine) {
      return false;
    }
    if (!q) return true;
    const haystack = normalizeArabic(
      `${exp.titleAr} ${exp.worldNameAr} ${exp.subcategory} ${exp.descriptionAr} ${exp.globalNumber} ${exp.id}`
    );
    return haystack.includes(q);
  });
}

export function getRandomExperience(excludeId?: string): ExperienceDefinition {
  const total = ALL_EXPERIENCES.length;
  let idx = Math.floor(Math.random() * total);
  if (excludeId && ALL_EXPERIENCES[idx]?.id === excludeId) {
    idx = (idx + 1) % total;
  }
  return ALL_EXPERIENCES[idx];
}
