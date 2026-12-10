import { ChildProfile, Lang, PersonalizedReport } from '../types';
import { calculateExactAge, formatNum } from './digits';
import { evaluateGrowthIndicators } from './growthStandards';

interface FoodCatalogEntry {
  key: string;
  en: string;
  ar: string;
  allergens: string[];
  avoidConditions?: string[];
  category: 'iron' | 'calcium' | 'protein' | 'produce' | 'grains_fats';
  minAgeMonths: number;
}

const SAFE_FOOD_CATALOG: FoodCatalogEntry[] = [
  { key: 'beef', en: 'Tender finely minced lean beef/lamb', ar: 'لحم أحمر طري مفروم جيداً', allergens: [], avoidConditions: ['vegetarian'], category: 'iron', minAgeMonths: 6 },
  { key: 'chicken', en: 'Soft shredded chicken or turkey', ar: 'دجاج أو ديك رومي مفتت طري', allergens: [], avoidConditions: ['vegetarian'], category: 'iron', minAgeMonths: 6 },
  { key: 'lentils', en: 'Red lentils & mashed chickpeas with Vitamin C', ar: 'عدس أحمر وحمص مهروس مع فيتامين سي', allergens: [], category: 'iron', minAgeMonths: 6 },
  { key: 'oats', en: 'Iron-fortified oat cereal / cooked oats', ar: 'شوفان مدعم بالحديد مطهو جيداً', allergens: [], avoidConditions: ['celiac'], category: 'iron', minAgeMonths: 6 },
  { key: 'quinoa', en: 'Soft cooked quinoa & brown rice', ar: 'كينوا وأرز بني مطهو طري', allergens: [], category: 'grains_fats', minAgeMonths: 6 },
  { key: 'salmon', en: 'Boneless flaked salmon (rich in Omega-3 & Vitamin D)', ar: 'سمك سلمون مفتت خالٍ من الشوك (أوميغا ٣ وفيتامين د)', allergens: ['fish'], avoidConditions: ['vegetarian'], category: 'protein', minAgeMonths: 6 },
  { key: 'eggs', en: 'Well-cooked scrambled egg or omelet strips', ar: 'بيض مطهو جيداً (مخفوق أو شرائح عجة)', allergens: ['egg'], avoidConditions: ['vegan'], category: 'protein', minAgeMonths: 6 },
  { key: 'tofu', en: 'Calcium-set soft tofu cubes', ar: 'مكعبات توفو طري مدعم بالكالسيوم', allergens: ['soy'], category: 'protein', minAgeMonths: 6 },
  { key: 'yogurt', en: 'Plain full-fat unsweetened yogurt / labneh', ar: 'زبادي كامل الدسم سادة / لبنة', allergens: ['dairy'], avoidConditions: ['dairy_free'], category: 'calcium', minAgeMonths: 6 },
  { key: 'soy_milk', en: 'Unsweetened calcium- & Vitamin D-fortified soy milk', ar: 'حليب صويا غير محلى مدعم بالكالسيوم وفيتامين د', allergens: ['soy'], category: 'calcium', minAgeMonths: 12 },
  { key: 'tahini', en: 'Thinned sesame tahini (calcium & iron boost)', ar: 'طحينة سمسم مخففة (غنية بالكالسيوم والحديد)', allergens: ['sesame'], category: 'calcium', minAgeMonths: 6 },
  { key: 'broccoli', en: 'Soft steamed broccoli florets', ar: 'زهرات بروكلي مطهوة على البخار', allergens: [], category: 'produce', minAgeMonths: 6 },
  { key: 'sweet_potato', en: 'Mashed or roasted soft sweet potato cubes', ar: 'بطاطا حلوة مهروسة أو مكعبات طرية', allergens: [], category: 'produce', minAgeMonths: 6 },
  { key: 'berries', en: 'Mashed or quartered strawberries & blueberries', ar: 'فراولة وتوت مهروس أو مقطع أرباعاً', allergens: [], category: 'produce', minAgeMonths: 6 },
  { key: 'avocado', en: 'Ripe mashed or sliced avocado', ar: 'أفوكادو ناضج مهروس أو شرائح', allergens: [], category: 'grains_fats', minAgeMonths: 6 },
  { key: 'peanut', en: 'Thinned smooth peanut paste (if not allergic)', ar: 'زبدة فول سوداني ناعمة ومخففة (عند عدم وجود حساسية)', allergens: ['peanut'], category: 'protein', minAgeMonths: 6 },
  { key: 'almond', en: 'Thinned smooth almond butter (if not allergic)', ar: 'زبدة لوز ناعمة ومخففة (عند عدم وجود حساسية)', allergens: ['tree_nuts'], category: 'protein', minAgeMonths: 6 },
];

const DISLIKED_ALTERNATIVES_MAP: {
  keywords: string[];
  altEn: string[];
  altAr: string[];
  allergenTag?: string;
}[] = [
  {
    keywords: ['milk', 'dairy', 'yogurt', 'cheese', 'حليب', 'لبن', 'زبادي', 'جبن'],
    altEn: ['Calcium- & Vitamin D-fortified soy milk', 'Thinned tahini (sesame paste) in purees', 'Steamed broccoli & calcium-set tofu'],
    altAr: ['حليب صويا مدعم بالكالسيوم وفيتامين د', 'طحينة السمسم المخففة مع الوجبات', 'البروكلي المطهو والتوفو المدعم بالكالسيوم'],
  },
  {
    keywords: ['egg', 'eggs', 'بيض'],
    altEn: ['Soft flaked salmon or chicken', 'Mashed lentils & hummus', 'Avocado on soft whole-wheat toast'],
    altAr: ['سمك سلمون مفتت أو دجاج طري', 'عدس مهروس وحمص بالطحينة', 'أفوكادو على خبز قمح كامل'],
  },
  {
    keywords: ['meat', 'chicken', 'beef', 'لحم', 'دجاج'],
    altEn: ['Red lentils paired with tomato/orange (iron + Vit C)', 'Boneless flaked fish or sardines', 'Iron-fortified oat cereal with mashed berries'],
    altAr: ['عدس أحمر مع طماطم أو برتقال (حديد + فيتامين سي)', 'سمك مفتت خالٍ من الشوك', 'شوفان مدعم بالحديد مع توت مهروس'],
  },
  {
    keywords: ['fish', 'salmon', 'سمك', 'تونة', 'سلمون'],
    altEn: ['Ground flaxseed or chia soaked in yogurt/oats (plant Omega-3)', 'Eggs enriched with Omega-3', 'Soft walnut paste (if no tree-nut allergy)'],
    altAr: ['بذور الكتان أو الشيا المطحونة والمنقوعة في الزبادي أو الشوفان', 'بيض مدعم بأوميغا ٣', 'معجون الجوز الناعم (عند عدم وجود حساسية مكسرات)'],
  },
  {
    keywords: ['vegetable', 'veggies', 'broccoli', 'spinach', 'carrot', 'خضار', 'بروكلي', 'سبانخ', 'جزر'],
    altEn: ['Sweet potato or butternut squash puree', 'Finely grated zucchini/carrot blended into pasta sauce', 'Soft peas or sweet corn puree (mashed well)'],
    altAr: ['مهروس البطاطا الحلوة أو القرع العسلي', 'كوسا وجزر مبشور ناعماً داخل صلصة المعكرونة', 'بازلاء طرية مهروسة مع البطاطس'],
  },
  {
    keywords: ['fruit', 'apple', 'banana', 'فاكهة', 'فواكه', 'موز', 'تفاح'],
    altEn: ['Steamed cinnamon pear or soft mango cubes', 'Plain yogurt swirled with mashed berries', 'Sweet bell pepper strips & cherry tomatoes (quartered)'],
    altAr: ['إجاص مطهو بالقرفة أو مكعبات مانجو ناضجة', 'زبادي سادة ممزوج بالتوت المهروس', 'شرائح فلفل حلو ملون أو طماطم كرزية مقطعة أرباعاً'],
  },
];

function extractAllergyTokens(profile: ChildProfile): Set<string> {
  const tokens = new Set<string>(profile.medical.allergies.map((a) => a.toLowerCase()));
  const custom = profile.medical.customAllergies.toLowerCase();
  const checks: [string, string[]][] = [
    ['dairy', ['milk', 'dairy', 'lactose', 'casein', 'whey', 'حليب', 'ألبان', 'لاكتوز']],
    ['egg', ['egg', 'بيض']],
    ['peanut', ['peanut', 'فول سوداني']],
    ['tree_nuts', ['nut', 'almond', 'walnut', 'cashew', 'pistachio', 'hazelnut', 'مكسرات', 'لوز', 'جوز', 'فستق']],
    ['sesame', ['sesame', 'tahini', 'سمسم', 'طحينة']],
    ['fish', ['fish', 'salmon', 'tuna', 'سمك', 'سلمون', 'تونة']],
    ['shellfish', ['shrimp', 'shellfish', 'crab', 'روبيان', 'جمبري', 'محار']],
    ['wheat', ['wheat', 'gluten', 'celiac', 'قمح', 'جلوتين', 'سيلياك']],
    ['soy', ['soy', 'tofu', 'صويا', 'توفو']],
  ];
  for (const [key, kws] of checks) {
    if (kws.some((k) => custom.includes(k))) {
      tokens.add(key);
    }
  }
  // Check conditions/dietary reqs for celiac or dairy-free
  const allCond = `${profile.medical.chronicConditions.join(' ')} ${profile.medical.customConditions} ${profile.medical.dietaryRequirements.join(' ')}`.toLowerCase();
  if (allCond.includes('celiac') || allCond.includes('gluten') || allCond.includes('سيلياك') || allCond.includes('جلوتين')) {
    tokens.add('wheat');
  }
  if (allCond.includes('dairy') || allCond.includes('cmpa') || allCond.includes('ألبان') || allCond.includes('حساسية حليب')) {
    tokens.add('dairy');
  }
  return tokens;
}

export function generatePersonalizedReport(profile: ChildProfile, lang: Lang): PersonalizedReport {
  const age = calculateExactAge(profile.dob, profile.isPremature, profile.gestationalAgeWeeks);
  const totalMonths = age ? age.totalMonths : 12;
  const effectiveMonths = age?.isUsingCorrectedAge && age.correctedMonths !== null ? age.correctedMonths : totalMonths;

  const allergyTokens = extractAllergyTokens(profile);
  const dietarySet = new Set(profile.medical.dietaryRequirements.map((d) => d.toLowerCase()));
  const condText = `${profile.medical.chronicConditions.join(' ')} ${profile.medical.customConditions}`.toLowerCase();
  const medsText = profile.medical.medications.toLowerCase();
  const defSet = new Set(profile.medical.previousDeficiencies.map((d) => d.toLowerCase()));
  const diffSet = new Set(profile.medical.feedingDifficulties.map((d) => d.toLowerCase()));

  const isVegetarian = dietarySet.has('vegetarian') || dietarySet.has('vegan');
  const isCeliac = allergyTokens.has('wheat') || condText.includes('celiac') || condText.includes('سيلياك');

  // Filter food catalog strictly by allergies, dietary prefs, and age
  const safeFoods = SAFE_FOOD_CATALOG.filter((f) => {
    if (effectiveMonths < f.minAgeMonths) return false;
    if (f.allergens.some((a) => allergyTokens.has(a))) return false;
    if (isVegetarian && f.avoidConditions?.includes('vegetarian')) return false;
    if (isCeliac && f.avoidConditions?.includes('celiac')) return false;
    if (allergyTokens.has('dairy') && f.avoidConditions?.includes('dairy_free')) return false;
    return true;
  });

  // Growth screening indicators
  const growthIndicators = evaluateGrowthIndicators({
    ageMonths: effectiveMonths,
    sex: profile.sex,
    weightKg: profile.weightKg,
    heightCm: profile.heightCm,
    headCircumferenceCm: profile.headCircumferenceCm,
  });

  const hasGrowthOutlier = growthIndicators.some((g) => g.band !== 'typical');
  const hasSevereGrowthOutlier = growthIndicators.some((g) => g.band === 'severely_low' || g.band === 'high');

  const ageLabelEn = age
    ? `${age.years}y ${age.months}m ${age.days}d (${age.totalMonths} months${
        age.isUsingCorrectedAge && age.correctedMonths !== null
          ? ` · Corrected age: ${age.correctedMonths} months`
          : ''
      })`
    : 'Age unavailable';

  const ageLabelAr = age
    ? `${formatNum(age.years, 'ar')} سنة، ${formatNum(age.months, 'ar')} شهر، ${formatNum(age.days, 'ar')} يوم (${formatNum(age.totalMonths, 'ar')} شهراً${
        age.isUsingCorrectedAge && age.correctedMonths !== null
          ? ` · العمر المصحح: ${formatNum(age.correctedMonths, 'ar')} شهراً`
          : ''
      })`
    : 'العمر غير محدد';

  // 1. Profile Summary
  const profileSummary =
    lang === 'en'
      ? `${profile.name} (${profile.sex === 'male' ? 'Boy' : 'Girl'}) · Age: ${ageLabelEn}${
          profile.weightKg ? ` · Weight: ${profile.weightKg} kg` : ''
        }${profile.heightCm ? ` · Height: ${profile.heightCm} cm` : ''}${
          allergyTokens.size > 0 ? ` · Recorded Allergies: ${Array.from(allergyTokens).join(', ')}` : ' · No recorded food allergies'
        }.`
      : `${profile.name} (${profile.sex === 'male' ? 'ذكر' : 'أنثى'}) · العمر: ${ageLabelAr}${
          profile.weightKg ? ` · الوزن: ${formatNum(profile.weightKg, 'ar')} كغ` : ''
        }${profile.heightCm ? ` · الطول: ${formatNum(profile.heightCm, 'ar')} سم` : ''}${
          allergyTokens.size > 0 ? ` · الحساسية المسجلة: ${Array.from(allergyTokens).join('، ')}` : ' · لا توجد حساسية غذائية مسجلة'
        }.`;

  // 3. Nutritional Priorities
  const priorities: string[] = [];
  if (effectiveMonths < 6) {
    priorities.push(
      lang === 'en'
        ? 'Exclusive breast milk or iron-fortified infant formula on demand; delay solid foods until ~6 months corrected age.'
        : 'الاعتماد الحصري على حليب الأم أو الحليب الصناعي المدعم بالحديد وتأجيل الطعام الصلب حتى ~٦ أشهر من العمر المصحح.'
    );
    priorities.push(
      lang === 'en'
        ? 'Daily 400 IU Vitamin D3 supplementation if breastfed or consuming < 950 mL formula.'
        : 'إعطاء ٤٠٠ وحدة دولية يومياً من فيتامين د٣ عند الرضاعة الطبيعية أو أقل من ٩٥٠ مل حليب صناعي.'
    );
  } else if (effectiveMonths < 12) {
    priorities.push(
      lang === 'en'
        ? 'Prioritize bioavailable iron-rich complementary foods twice daily alongside breast milk/formula.'
        : 'تقديم وجبتين يومياً غنيتين بالحديد بالتوازي مع استمرار الرضاعة الطبيعية أو الصناعية.'
    );
    priorities.push(
      lang === 'en'
        ? 'Progress smoothly from purees to minced/soft finger foods while strictly avoiding recorded allergens.'
        : 'التدرج السلس من المهروس إلى المقطع الطري مع التجنب التام لمسببات الحساسية المسجلة.'
    );
  } else if (effectiveMonths < 24) {
    priorities.push(
      lang === 'en'
        ? 'Make family meals the primary nutrition source and keep milk ≤ 480–500 mL/day to protect iron absorption.'
        : 'جعل وجبات الأسرة الأساس الغذائي وتحديد الحليب بحد أقصى ٤٨٠–٥٠٠ مل يومياً لحماية امتصاص الحديد.'
    );
  } else {
    priorities.push(
      lang === 'en'
        ? 'Build balanced plates (half colorful produce, quarter protein, quarter whole grains) across 3 meals and 1–2 structured snacks.'
        : 'تطبيق الطبق المتوازن (نصفه خضار وفواكه ملونة، ربعه بروتين، ربعه حبوب كاملة) عبر ٣ وجبات و١–٢ سناك منتظم.'
    );
  }

  if (profile.isPremature && age?.isUsingCorrectedAge) {
    priorities.push(
      lang === 'en'
        ? `Prematurity Support (${profile.gestationalAgeWeeks || '< 37'} weeks): Use corrected age (${age.correctedMonths}m) for feeding readiness and growth tracking; monitor iron and Vitamin D closely with your pediatrician.`
        : `دعم الخداجة (${formatNum(profile.gestationalAgeWeeks || 36, 'ar')} أسبوعاً): يُعتمد العمر المصحح (${formatNum(age.correctedMonths || 0, 'ar')} شهراً) لتقييم الجاهزية والنمو مع متابعة الحديد وفيتامين د مع الطبيب.`
    );
  }
  if (defSet.has('iron') || condText.includes('anemia') || condText.includes('فقر دم')) {
    priorities.push(
      lang === 'en'
        ? 'Iron-Recovery Priority: Pair every iron-rich meal with Vitamin C (citrus, berries, tomato) and avoid milk immediately with iron supplements.'
        : 'أولوية تعويض الحديد: دمج مصادر الحديد مع فيتامين سي في كل وجبة وتجنب الحليب مباشرة مع قطرات الحديد.'
    );
  }
  if (defSet.has('vitd') || defSet.has('calcium')) {
    priorities.push(
      lang === 'en'
        ? 'Bone & Vitamin D Priority: Maintain daily Vitamin D target (400–600 IU) and safe calcium sources tailored to allergy profile.'
        : 'أولوية العظام وفيتامين د: تأمين الاحتياج اليومي من فيتامين د (٤٠٠–٦٠٠ وحدة) ومصادر الكالسيوم الآمنة للحساسية.'
    );
  }

  // 4. Recommended Foods (grouped)
  const recommendedFoods =
    effectiveMonths < 6
      ? [
          {
            category: lang === 'en' ? 'Primary Nutrition (0–6 Months)' : 'التغذية الأساسية (٠–٦ أشهر)',
            items:
              lang === 'en'
                ? [
                    'Breast milk on demand (8–12 feeds/24 hours)',
                    'Iron-fortified infant formula if supplementing or formula-feeding',
                    'Vitamin D3 drops (400 IU/day) if breastfed',
                  ]
                : [
                    'حليب الأم عند الطلب (٨–١٢ رضعة يومياً)',
                    'حليب الأطفال المدعم بالحديد عند الحاجة إليه',
                    'قطرات فيتامين د٣ (٤٠٠ وحدة دولية يومياً) للرضاعة الطبيعية',
                  ],
          },
        ]
      : [
          {
            category: lang === 'en' ? 'Iron & Energy Sources (Allergy-Safe)' : 'مصادر الحديد والطاقة (آمنة من الحساسية)',
            items: safeFoods.filter((f) => f.category === 'iron').map((f) => (lang === 'en' ? f.en : f.ar)),
          },
          {
            category: lang === 'en' ? 'Calcium & Protein Building Blocks' : 'الكالسيوم والبروتينات الآمنة',
            items: safeFoods
              .filter((f) => f.category === 'calcium' || f.category === 'protein')
              .map((f) => (lang === 'en' ? f.en : f.ar)),
          },
          {
            category: lang === 'en' ? 'Vegetables, Fruits & Healthy Fats' : 'الخضار والفواكه والدهون الصحية',
            items: safeFoods
              .filter((f) => f.category === 'produce' || f.category === 'grains_fats')
              .map((f) => (lang === 'en' ? f.en : f.ar)),
          },
        ].filter((g) => g.items.length > 0);

  // 5. Foods to Avoid (Safety + Allergies + Medical)
  const foodsToAvoid: { reason: string; items: string[] }[] = [];
  if (effectiveMonths < 12) {
    foodsToAvoid.push({
      reason: lang === 'en' ? 'Infant Safety (< 12 Months)' : 'سلامة الرضيع (أقل من ١٢ شهراً)',
      items:
        lang === 'en'
          ? ['Honey (raw or cooked — botulism risk)', 'Cow’s milk or plant milk as main drink', 'Added salt or sugar']
          : ['العسل بكل أنواعه (خطر التسمم السجقي)', 'حليب البقر أو النباتي كمشروب أساسي', 'الملح أو السكر المضاف'],
    });
  }
  if (effectiveMonths < 48) {
    foodsToAvoid.push({
      reason: lang === 'en' ? 'Choking Prevention (< 4 Years)' : 'الوقاية من الاختناق (أقل من ٤ سنوات)',
      items:
        lang === 'en'
          ? ['Whole nuts, popcorn, hard candies', 'Whole grapes & uncut cherry tomatoes (quarter lengthwise)', 'Thick globs of nut butter or raw hard carrot chunks']
          : ['المكسرات الكاملة، الفشار، الحلوى القاسية', 'العنب والطماطم الكرزية كاملة (تُقطع طولياً لأرباع)', 'زبدة المكسرات السميكة أو الجزر النيء القاسي'],
    });
  }
  if (allergyTokens.size > 0) {
    const allergyAvoidList: string[] = [];
    if (allergyTokens.has('dairy')) allergyAvoidList.push(lang === 'en' ? 'All cow’s milk, yogurt, butter, cheese, whey & casein ingredients' : 'جميع منتجات حليب البقر والزبادي والزبدة والأجبان ومصل اللبن');
    if (allergyTokens.has('egg')) allergyAvoidList.push(lang === 'en' ? 'Whole eggs, egg whites/yolks, mayonnaise & baked goods containing egg' : 'البيض بكل أشكاله والمايونيز والمخبوزات المحتوية على بيض');
    if (allergyTokens.has('peanut')) allergyAvoidList.push(lang === 'en' ? 'Peanuts, peanut butter, peanut flour & mixed nut snacks' : 'الفول السوداني وزبدة الفول السوداني والمنتجات الملامسة له');
    if (allergyTokens.has('tree_nuts')) allergyAvoidList.push(lang === 'en' ? 'Almonds, walnuts, cashews, pistachios, hazelnuts & nut oils' : 'اللوز والجوز والكاجو والفستق والبندق وزيوتها');
    if (allergyTokens.has('sesame')) allergyAvoidList.push(lang === 'en' ? 'Sesame seeds, tahini, halva & hummus containing tahini' : 'السمسم والطحينة والحلاوة الطحينية والحمص بالطحينة');
    if (allergyTokens.has('fish')) allergyAvoidList.push(lang === 'en' ? 'All finfish (salmon, tuna, cod, etc.) and fish sauces' : 'جميع الأسماك وصلصاتها');
    if (allergyTokens.has('shellfish')) allergyAvoidList.push(lang === 'en' ? 'Shrimp, crab, lobster, and shellfish extracts' : 'الجمبري والسلطعون والمحار ومشتقاتها');
    if (allergyTokens.has('wheat')) allergyAvoidList.push(lang === 'en' ? 'Wheat, barley, rye, regular bread/pasta, and hidden gluten sauces' : 'القمح والشعير والجاودار والخبز والمعكرونة العادية والجلوتين');
    if (allergyTokens.has('soy')) allergyAvoidList.push(lang === 'en' ? 'Soybeans, soy milk, tofu, edamame & soy lecithin/sauce' : 'فول الصويا وحليب الصويا والتوفو وصلصة الصويا');
    if (profile.medical.customAllergies.trim()) {
      allergyAvoidList.push(
        lang === 'en'
          ? `Recorded allergen(s): ${profile.medical.customAllergies.trim()}`
          : `مسببات حساسية أخرى مسجلة: ${profile.medical.customAllergies.trim()}`
      );
    }
    foodsToAvoid.push({
      reason: lang === 'en' ? 'Recorded Food Allergies & Conditions' : 'الحساسية والحالات الصحية المسجلة',
      items: allergyAvoidList,
    });
  }

  // 6. Foods to Limit
  const foodsToLimit =
    lang === 'en'
      ? [
          effectiveMonths < 12 ? 'Avoid all fruit juice before 12 months.' : 'Limit 100% fruit juice to ≤ 120 mL/day (prefer whole fruit).',
          'Ultra-processed packaged snacks, sugary cereals, pastries, and high-sodium deli meats.',
          'Caffeine and tea with meals (interferes with iron absorption and sleep).',
          effectiveMonths >= 12 ? 'Cap cow’s milk at ≤ 480–500 mL/day so iron-rich foods stay central.' : 'Avoid cereal inside baby bottles.',
        ]
      : [
          effectiveMonths < 12 ? 'تجنب عصائر الفاكهة تماماً قبل ١٢ شهراً.' : 'تحديد عصير الفاكهة ١٠٠٪ بحد أقصى ١٢٠ مل يومياً وتفضيل الفاكهة الكاملة.',
          'المقرمشات المصنعة والحلويات وحبوب الإفطار السكرية واللحوم المصنعة.',
          'الشاي والمشروبات المحتوية على كافيين خصوصاً مع الوجبات (تعوق امتصاص الحديد).',
          effectiveMonths >= 12 ? 'عدم تجاوز ٤٨٠–٥٠٠ مل يومياً من حليب البقر.' : 'عدم وضع الحبوب داخل زجاجة الرضاعة.',
        ];

  // 7. Suggested Daily Meal Plan (Allergy-Safe & Favorite-Aware)
  const proteinPick = safeFoods.find((f) => f.category === 'protein') || safeFoods.find((f) => f.category === 'iron');
  const ironPick = safeFoods.find((f) => f.category === 'iron');
  const calciumPick = safeFoods.find((f) => f.category === 'calcium');
  const producePick = safeFoods.find((f) => f.category === 'produce');

  const dailyMealPlan: { slot: string; suggestion: string }[] =
    effectiveMonths < 6
      ? [
          {
            slot: lang === 'en' ? 'Every 2–3 Hours (8–12x/day)' : 'كل ٢–٣ ساعات (٨–١٢ مرة/يوم)',
            suggestion:
              lang === 'en'
                ? `${profile.habits.milkType === 'formula' ? 'Iron-fortified infant formula' : 'Breast milk on demand'}${
                    profile.habits.milkType !== 'formula' ? ' + 400 IU Vitamin D drops daily' : ''
                  }. No solids or extra water needed.`
                : `${profile.habits.milkType === 'formula' ? 'حليب أطفال مدعم بالحديد' : 'رضاعة طبيعية عند الطلب'}${
                    profile.habits.milkType !== 'formula' ? ' + قطرات فيتامين د ٤٠٠ وحدة يومياً' : ''
                  }. دون أطعمة صلبة أو ماء إضافي.`,
          },
        ]
      : effectiveMonths < 12
      ? [
          {
            slot: lang === 'en' ? 'Morning Feed + Breakfast' : 'رضعة الصباح + الإفطار',
            suggestion:
              lang === 'en'
                ? `${ironPick ? ironPick.en : 'Mashed soft quinoa'} paired with mashed ripe banana or berries.`
                : `${ironPick ? ironPick.ar : 'كينوا مطهوة طرية'} مع موز ناضج أو توت مهروس.`,
          },
          {
            slot: lang === 'en' ? 'Midday Meal' : 'وجبة الغداء',
            suggestion:
              lang === 'en'
                ? `${proteinPick ? proteinPick.en : 'Mashed lentils'} + ${producePick ? producePick.en : 'mashed sweet potato'} with ½ tsp olive oil.`
                : `${proteinPick ? proteinPick.ar : 'عدس مهروس'} + ${producePick ? producePick.ar : 'بطاطا حلوة مهروسة'} مع نصف ملعقة زيت زيتون.`,
          },
          {
            slot: lang === 'en' ? 'Afternoon / Dinner' : 'المساء / العشاء',
            suggestion:
              lang === 'en'
                ? `${calciumPick ? calciumPick.en : 'Mashed avocado & soft oats'} + sips of water in an open cup alongside breast milk/formula.`
                : `${calciumPick ? calciumPick.ar : 'أفوكادو وشوفان طري'} + رشفات ماء بكوب مفتوح مع استمرار الرضاعة.`,
          },
        ]
      : [
          {
            slot: lang === 'en' ? 'Breakfast' : 'الإفطار',
            suggestion:
              lang === 'en'
                ? `${isCeliac ? 'Warm oats or quinoa porridge' : 'Whole-grain toast or cooked oats'} + ${
                    proteinPick ? proteinPick.en : 'mashed chickpeas'
                  } + soft berries.`
                : `${isCeliac ? 'عصيدة شوفان أو كينوا خالية من الجلوتين' : 'خبز قمح كامل أو شوفان مطهو'} + ${
                    proteinPick ? proteinPick.ar : 'حمص ناعم'
                  } + توت طازج.`,
          },
          {
            slot: lang === 'en' ? 'Morning Snack' : 'سناك صباحي',
            suggestion:
              lang === 'en'
                ? `${calciumPick ? calciumPick.en : 'Steamed broccoli & avocado slices'} + sliced soft fruit.`
                : `${calciumPick ? calciumPick.ar : 'شرائح أفوكادو وبروكلي طري'} + فاكهة مقطعة بأمان.`,
          },
          {
            slot: lang === 'en' ? 'Lunch' : 'الغداء',
            suggestion:
              lang === 'en'
                ? `${ironPick ? ironPick.en : 'Lentil stew'} with brown rice/quinoa + colorful steamed vegetables.`
                : `${ironPick ? ironPick.ar : 'يخنة عدس'} مع أرز أو كينوا + خضار مطهوة ملونة.`,
          },
          {
            slot: lang === 'en' ? 'Afternoon Snack' : 'سناك مسائي',
            suggestion:
              lang === 'en'
                ? `Hummus or avocado mash with soft cucumber strips + plain water.`
                : `حمص أو مهروس أفوكادو مع شرائح خيار + ماء عادي.`,
          },
          {
            slot: lang === 'en' ? 'Dinner' : 'العشاء',
            suggestion:
              lang === 'en'
                ? `${proteinPick ? proteinPick.en : 'Bean & veggie soup'} + soft sweet potato cubes${
                    profile.habits.favoriteFoods.trim() ? ` (incorporate safe favorites like ${profile.habits.favoriteFoods.trim().slice(0, 40)})` : ''
                  }.`
                : `${proteinPick ? proteinPick.ar : 'شوربة خضار وبقوليات'} + مكعبات بطاطا حلوة${
                    profile.habits.favoriteFoods.trim() ? ` (مع دمج الأطعمة المفضلة الآمنة مثل ${profile.habits.favoriteFoods.trim().slice(0, 40)})` : ''
                  }.`,
          },
        ];

  // 8. Healthy Alternatives for Disliked Foods
  const dislikedAlternatives: { disliked: string; alternatives: string[] }[] = [];
  if (profile.habits.dislikedFoods.trim()) {
    const rawItems = profile.habits.dislikedFoods
      .split(/[,،;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    for (const item of rawItems.slice(0, 5)) {
      const lower = item.toLowerCase();
      const match = DISLIKED_ALTERNATIVES_MAP.find((m) => m.keywords.some((k) => lower.includes(k)));
      const safeAlts = (match ? (lang === 'en' ? match.altEn : match.altAr) : [
        lang === 'en' ? 'Offer alongside a favorite "bridge food" in a different texture (roasted, blended into sauce, or finger-food)' : 'تقديمه بجانب طعام مفضل وبقوام مختلف (مشوي أو ممزوج في صلصة)',
        lang === 'en' ? 'Pair with similar nutrients from our allergy-safe list (e.g. lentils, avocado, sweet potato)' : 'استبداله بمصدر مغذٍ مشابه وآمن من الحساسية مثل العدس أو الأفوكادو أو البطاطا الحلوة',
      ]).filter((alt) => {
        const aLower = alt.toLowerCase();
        if (allergyTokens.has('dairy') && (aLower.includes('yogurt') || aLower.includes('زبادي'))) return false;
        if (allergyTokens.has('egg') && (aLower.includes('egg') || aLower.includes('بيض'))) return false;
        if (allergyTokens.has('fish') && (aLower.includes('salmon') || aLower.includes('fish') || aLower.includes('سمك'))) return false;
        if (allergyTokens.has('sesame') && (aLower.includes('tahini') || aLower.includes('طحينة'))) return false;
        if (allergyTokens.has('soy') && (aLower.includes('soy') || aLower.includes('tofu') || aLower.includes('صويا') || aLower.includes('توفو'))) return false;
        return true;
      });
      dislikedAlternatives.push({
        disliked: item,
        alternatives: safeAlts.length > 0 ? safeAlts : [lang === 'en' ? 'Soft steamed sweet potato or lentil-based puree' : 'مهروس البطاطا الحلوة أو العدس الطري'],
      });
    }
  }

  // 9. Nutritional Concerns (medications, feeding difficulties, habits, growth)
  const nutritionalConcerns: string[] = [];
  if (medsText.includes('iron') || medsText.includes('حديد')) {
    nutritionalConcerns.push(
      lang === 'en'
        ? 'Medication Interaction (Iron): Give iron drops 1–2 hours apart from dairy/calcium foods and pair with Vitamin C for better absorption.'
        : 'تداخل دوائي (الحديد): يُعطى مكمل الحديد بفاصل ١–٢ ساعة عن الحليب والألبان ومع مصدر فيتامين سي.'
    );
  }
  if (medsText.includes('ppi') || medsText.includes('omeprazole') || medsText.includes('reflux') || medsText.includes('أوميبرازول')) {
    nutritionalConcerns.push(
      lang === 'en'
        ? 'Medication Note (Acid Reducer): Long-term acid suppression can modestly reduce Vitamin B12, iron, and calcium absorption—ensure rich food sources and periodic pediatric review.'
        : 'ملاحظة دوائية (أدوية الحموضة): الاستخدام الطويل قد يقلل امتصاص فيتامين ب١٢ والحديد والكالسيوم، لذا يُنصح بمتابعة المصادر الغذائية مع الطبيب.'
    );
  }
  if (condText.includes('constipation') || condText.includes('إمساك')) {
    nutritionalConcerns.push(
      lang === 'en'
        ? 'Constipation Support: Focus on "P-fruits" (pears, prunes, peaches, plums), legumes, oats, and adequate plain water; limit excess cow’s milk.'
        : 'دعم حالات الإمساك: التركيز على الإجاص والبرقوق والخوخ والبقوليات والشوفان وشرب الماء الكافي مع تقليل الإفراط في الحليب.'
    );
  }
  if (profile.habits.feedingPattern === 'forced_or_distracted') {
    nutritionalConcerns.push(
      lang === 'en'
        ? 'Feeding Dynamic: Pressuring a child or relying on screens during meals can disrupt fullness cues; transition gradually to calm, screen-free responsive feeding.'
        : 'نمط التغذية: الإجبار أو استخدام الشاشات أثناء الأكل يضعف إدراك الشبع؛ يُنصح بالانتقال الهادئ لتغذية استجابية دون شاشات.'
    );
  }
  if (profile.habits.feedingPattern === 'grazing') {
    nutritionalConcerns.push(
      lang === 'en'
        ? 'Grazing Pattern: Continuous snacking dulls mealtime hunger; space meals and snacks every 2.5–3 hours with only water in between.'
        : 'نمط النقر المستمر: الأكل المتواصل يضعف الشهية وقت الوجبات؛ نظّم الوجبات كل ٢.٥–٣ ساعات مع الماء فقط بينها.'
    );
  }
  if (diffSet.has('swallowing') || diffSet.has('picky') || profile.habits.appetiteLevel === 'low') {
    nutritionalConcerns.push(
      lang === 'en'
        ? 'Feeding & Appetite Note: Offer small, calorie- & nutrient-dense portions (avocado, olive oil, smooth nut/seed pastes if safe) without mealtime pressure.'
        : 'ملاحظة الشهية وصعوبات الأكل: قدّم حصصاً صغيرة مركزة بالعناصر (أفوكادو، زيت زيتون، مهروس البقوليات) دون ضغط.'
    );
  }
  if (profile.habits.parentConcerns.trim()) {
    nutritionalConcerns.push(
      lang === 'en'
        ? `Parent Note Reviewed: "${profile.habits.parentConcerns.trim()}" — discuss specific persistent symptoms with your pediatrician alongside this feeding plan.`
        : `ملاحظة الأهل المسجلة: "${profile.habits.parentConcerns.trim()}" — يُنصح بمناقشة أي أعراض مستمرة مع طبيب الأطفال.`
    );
  }
  if (nutritionalConcerns.length === 0) {
    nutritionalConcerns.push(
      lang === 'en'
        ? 'No acute medication or feeding-pattern red flags identified from current entries; continue monitoring growth trends periodically.'
        : 'لم تُرصد مؤشرات قلق حادة من البيانات الحالية؛ استمر في متابعة منحنيات النمو دورياً.'
    );
  }

  // 10. Hydration Guidance
  let targetWaterMl = 0;
  if (effectiveMonths >= 6 && effectiveMonths < 12) targetWaterMl = 180;
  else if (effectiveMonths >= 12 && effectiveMonths < 24) targetWaterMl = 450;
  else if (effectiveMonths >= 24 && effectiveMonths < 48) targetWaterMl = 700;
  else if (effectiveMonths >= 48) targetWaterMl = 1000;

  const currentWater = profile.habits.waterIntakeMl || 0;
  let hydrationGuidance = '';
  if (effectiveMonths < 6) {
    hydrationGuidance =
      lang === 'en'
        ? 'Under 6 months, no extra plain water is needed; breast milk or properly prepared infant formula supplies complete hydration.'
        : 'أقل من ٦ أشهر لا يحتاج الرضيع لماء إضافي؛ فحليب الأم أو الحليب الصناعي المحضر بدقة يغطي كامل الاحتياج.';
  } else {
    const gapNoteEn =
      currentWater < targetWaterMl * 0.65
        ? `Current reported water intake (${currentWater} mL/day) appears lower than typical plain-water targets (~${targetWaterMl} mL/day alongside milk); offer small water sips more often in an open or straw cup.`
        : `Current reported water intake (${currentWater} mL/day) aligns well with typical hydration needs (~${targetWaterMl} mL/day alongside milk).`;
    const gapNoteAr =
      currentWater < targetWaterMl * 0.65
        ? `كمية الماء المدخلة (${formatNum(currentWater, 'ar')} مل/يوم) أقل من المعتاد لعمره (~${formatNum(targetWaterMl, 'ar')} مل/يوم مع الحليب)؛ قدّم رشفات ماء متكررة في كوب مفتوح.`
        : `كمية الماء المدخلة (${formatNum(currentWater, 'ar')} مل/يوم) متوافقة بشكل جيد مع احتياج الطفل (~${formatNum(targetWaterMl, 'ar')} مل/يوم مع الحليب).`;
    hydrationGuidance = lang === 'en' ? gapNoteEn : gapNoteAr;
  }

  // 11. Practical Recommendations
  const practicalRecommendations =
    lang === 'en'
      ? [
          'Keep mealtimes predictable (20–30 minutes), calm, and free from screens.',
          'Always supervise seated eating and cut round foods lengthwise to prevent choking.',
          'This report provides educational nutrition and WHO growth-screening guidance—it is not a medical diagnosis.',
        ]
      : [
          'الحفاظ على أوقات وجبات منتظمة (٢٠–٣٠ دقيقة) هادئة وخالية من الشاشات.',
          'مراقبة الطفل جالساً أثناء الأكل وتقطيع الأطعمة الدائرية طولياً للوقاية من الاختناق.',
          'هذا التقرير يقدم إرشاداً غذائياً وفحصاً أولياً للنمو ولا يُغني عن التشخيص الطبي.',
        ];

  // 12. When to Seek Professional Assessment
  const whenToSeekAssessment: string[] = [];
  if (hasGrowthOutlier) {
    whenToSeekAssessment.push(
      lang === 'en'
        ? 'Growth screening shows a measurement outside the typical -2 to +2 SD band — schedule a pediatric growth-chart review.'
        : 'أظهر فحص النمو قياساً خارج النطاق المعتاد (-٢ إلى +٢ انحراف معياري) — يُنصح بمراجعة طبيب الأطفال لقراءة المنحنى.'
    );
  }
  if (allergyTokens.size >= 2 || condText.trim().length > 0 || diffSet.has('swallowing')) {
    whenToSeekAssessment.push(
      lang === 'en'
        ? 'Because multiple allergies, chronic conditions, or swallowing difficulties were noted, consult a pediatrician or pediatric registered dietitian for an individualized medical nutrition plan.'
        : 'نظراً لوجود حساسية متعددة أو حالة صحية مزمنة أو صعوبة بلع، يُوصى باستشارة طبيب الأطفال أو أخصائي تغذية علاجية لخطة طبية مخصصة.'
    );
  }
  whenToSeekAssessment.push(
    lang === 'en'
      ? 'Seek urgent medical care immediately for breathing trouble, facial/lip swelling after eating, persistent vomiting, blood in stool, or signs of dehydration (very few wet diapers, lethargy).'
      : 'توجه للطوارئ فوراً عند ظهور صعوبة تنفس أو تورم بعد الأكل أو قيء مستمر أو دم في البراز أو علامات جفاف شديدة (قلة الحفاضات المبللة أو خمول).'
  );

  return {
    generatedAt: new Date().toISOString(),
    childName: profile.name,
    ageSummary: {
      years: age?.years ?? 0,
      months: age?.months ?? 0,
      days: age?.days ?? 0,
      totalMonths,
      correctedMonths: age?.correctedMonths ?? null,
      isUsingCorrectedAge: age?.isUsingCorrectedAge ?? false,
    },
    profileSummary,
    growthIndicators,
    nutritionalPriorities: priorities,
    recommendedFoods,
    foodsToAvoid,
    foodsToLimit,
    dailyMealPlan,
    dislikedAlternatives,
    nutritionalConcerns,
    hydrationGuidance,
    practicalRecommendations,
    whenToSeekAssessment,
    requiresUrgentReview: hasSevereGrowthOutlier || diffSet.has('swallowing'),
  };
}
