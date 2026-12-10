import { AgeStageGuide } from '../types';

export const AGE_FEEDING_GUIDES: AgeStageGuide[] = [
  {
    id: '0-6m',
    label: { en: 'Birth – 6 Months', ar: 'من الولادة – ٦ أشهر' },
    ageSub: { en: 'Exclusive Milk Stage', ar: 'مرحلة الحليب الحصرية' },
    accentColor: '#e2efd6',
    priorities: {
      en: [
        'Exclusive breastfeeding on demand (8–12 feeds/24h) when possible.',
        'If formula-fed, use iron-fortified infant formula prepared safely with clean water.',
        'Vitamin D supplementation (400 IU/day) for breastfed or partially breastfed infants per AAP.',
        'Zero solid foods, honey, water, or juices before developmental readiness around 6 months.',
      ],
      ar: [
        'الرضاعة الطبيعية الحصرية عند الطلب (٨–١٢ رضعة/٢٤ ساعة) متى أمكن ذلك.',
        'في حال الرضاعة الصناعية، استخدام حليب أطفال مدعم بالحديد ومحضر بطريقة آمنة.',
        'مكمل فيتامين د (٤٠٠ وحدة دولية يومياً) للأطفال المعتمدين كلياً أو جزئياً على الرضاعة الطبيعية.',
        'يُمنع تقديم الأطعمة الصلبة أو العسل أو الماء أو العصائر قبل علامات الاستعداد حول عمر ٦ أشهر.',
      ],
    },
    recommendedFoods: {
      en: [
        'Breast milk (complete nutrition & immune protection)',
        'Standard iron-fortified infant formula (when breastfeeding is not possible or supplemented)',
      ],
      ar: [
        'حليب الأم (تغذية متكاملة وحماية مناعية)',
        'حليب الأطفال القياسي المدعم بالحديد (عند تعذر الرضاعة الطبيعية أو كدعم لها)',
      ],
    },
    foodsToAvoid: {
      en: [
        'Honey (strictly unsafe before 12 months — botulism risk)',
        'Cow’s milk, goat’s milk, or plant-based milks as main drink',
        'Solid foods, purees, or baby cereal in bottles',
        'Plain water, herbal teas, or fruit juices',
      ],
      ar: [
        'العسل (ممنوع تماماً قبل عمر ١٢ شهراً لخطر التسمم السجقي)',
        'حليب البقر أو الماعز أو الحليب النباتي كمشروب أساسي',
        'الأطعمة الصلبة أو المهروسة أو الحبوب داخل الرضاعة',
        'الماء العادي أو شاي الأعشاب أو عصائر الفاكهة',
      ],
    },
    foodsToLimit: {
      en: [
        'Avoid adding sugar, salt, or cereal to infant formula bottles.',
      ],
      ar: [
        'تجنب إضافة السكر أو الملح أو السيريلاك إلى زجاجة الرضاعة.',
      ],
    },
    textures: {
      en: 'Liquid only (breast milk or properly mixed infant formula). No thickened bottles unless medically prescribed for diagnosed reflux.',
      ar: 'سائل فقط (حليب الأم أو الحليب الصناعي المحضر بالتركيز الصحيح). عدم تكثيف الحليب إلا بتوجيه طبي لحالات الارتجاع المشخصة.',
    },
    mealFrequency: {
      en: '8–12 responsive feeds per 24 hours (every 2–3 hours in early weeks, gradually spacing as stomach capacity grows).',
      ar: '٨–١٢ رضعة استجابة لطلب الطفل خلال ٢٤ ساعة (كل ٢–٣ ساعات في الأسابيع الأولى وتنتظم تدريجياً).',
    },
    importantNutrients: {
      en: ['Bioavailable Iron (from maternal stores + breast milk/formula)', 'Vitamin D (400 IU/day)', 'DHA & ARA fatty acids for brain & retinal growth', 'Protein & Lactose'],
      ar: ['الحديد الحيوي (من مخزون الولادة وحليب الأم/الصناعي)', 'فيتامين د (٤٠٠ وحدة دولية يومياً)', 'أحماض DHA و ARA لنمو الدماغ والشبكية', 'البروتين واللاكتوز'],
    },
    ironSources: {
      en: ['Prenatal iron stores (first 4–6 months)', 'Iron-fortified infant formula', 'Breastfed babies may need iron drops at 4 months if advised by pediatrician (especially preterm infants)'],
      ar: ['مخزون الحديد منذ الولادة (يكفي غالباً ٤–٦ أشهر)', 'الحليب الصناعي المدعم بالحديد', 'قد يحتاج الرضيع المبتسر أو معتمد الرضاعة الطبيعية قطرات حديد عند ٤ أشهر باستشارة الطبيب'],
    },
    calciumVitaminD: {
      en: ['Breast milk / infant formula supplies calcium', '400 IU/day Vitamin D drops starting shortly after birth for breastfed infants (AAP)'],
      ar: ['حليب الأم أو الصناعي يمد الطفل بالكالسيوم', '٤٠٠ وحدة دولية يومياً من قطرات فيتامين د للرضع المعتمدين على حليب الأم'],
    },
    proteinSources: {
      en: ['Whey and casein proteins naturally balanced in breast milk or infant formula'],
      ar: ['بروتينات مصل اللبن والكازين المتوازنة طبيعياً في حليب الأم أو الحليب الصناعي'],
    },
    fruitsVegetables: {
      en: ['Not yet introduced — wait until ~6 months when baby sits with support and loses the tongue-thrust reflex.'],
      ar: ['لا تُقدم بعد — يُنتظر حتى عمر ~٦ أشهر عند جلوس الطفل بدعم واختفاء منعكس دفع اللسان.'],
    },
    breastfeedingGuidance: {
      en: 'WHO & AAP recommend exclusive breastfeeding for approximately the first 6 months. Watch hunger cues (rooting, sucking hands) rather than waiting for crying.',
      ar: 'توصي منظمة الصحة العالمية والأكاديمية الأمريكية لطب الأطفال بالرضاعة الطبيعية الحصرية خلال الأشهر الستة الأولى، ومراقبة علامات الجوع المبكرة.',
    },
    hydration: {
      en: 'No extra water needed under 6 months; breast milk (~88% water) and properly prepared formula provide full hydration even in warm weather.',
      ar: 'لا يحتاج الرضيع لماء إضافي قبل ٦ أشهر؛ فحليب الأم (~٨٨٪ ماء) والحليب المحضر بدقة يغطيان كامل الاحتياج.',
    },
    foodSafety: {
      en: ['Sterilize bottles and nipples thoroughly for newborns', 'Use safe boiled-then-cooled water when preparing powdered formula', 'Discard leftover warmed formula after 1 hour'],
      ar: ['تعقيم الرضاعات والحلمات جيداً لحديثي الولادة', 'استخدام ماء آمن مغلي ومبرد لتحضير الحليب البودرة', 'التخلص من بقايا الحليب المتبقية بعد ساعة من تحضيرها'],
    },
    chokingPrevention: {
      en: ['Always hold baby upright or semi-upright for feeds — never prop bottles', 'Keep feeding calm and unhurried'],
      ar: ['إرضاع الطفل بوضعية مائلة ومحمولة دائماً وعدم تثبيت الزجاجة أبداً', 'الحرص على هدوء الطفل أثناء الرضاعة'],
    },
    sampleDailyMeals: [
      { slot: { en: 'Day & Night', ar: 'ليلاً ونهاراً' }, meal: { en: '8–12 responsive breastfeeds or 60–150 mL formula per feed depending on age in months', ar: '٨–١٢ رضعة طبيعية عند الطلب أو ٦٠–١٥٠ مل حليب صناعي للرضعة حسب العمر بالأشهر' } },
      { slot: { en: 'Daily Supplement', ar: 'المكمل اليومي' }, meal: { en: '400 IU Vitamin D3 drops (unless drinking ≥ 950 mL fortified formula daily)', ar: '٤٠٠ وحدة دولية قطرات فيتامين د٣ (ما لم يتناول ≥ ٩٥٠ مل حليب مدعم يومياً)' } },
    ],
    warnings: {
      en: ['Never give honey before 12 months.', 'Never dilute infant formula with extra water (risk of dangerous electrolyte imbalance).', 'Seek urgent care if < 6 wet diapers/day or poor feeding/lethargy.'],
      ar: ['ممنوع تماماً إعطاء العسل قبل عمر ١٢ شهراً.', 'يُحذر تخفيف الحليب الصناعي بماء إضافي لتجنب اضطراب الأملاح.', 'راجع الطوارئ إذا قل عدد الحفاضات المبللة عن ٦ يومياً أو ظهر خمول شديد.'],
    },
  },
  {
    id: '6-8m',
    label: { en: '6–8 Months', ar: '٦–٨ أشهر' },
    ageSub: { en: 'First Complementary Foods', ar: 'بداية الأطعمة التكميلية' },
    accentColor: '#fef3c7',
    priorities: {
      en: [
        'Introduce iron-rich complementary foods around 6 months while continuing breastfeeding/formula.',
        'Offer single and combined nutrient-dense purees and soft mashed textures.',
        'Early evidence-based allergen introduction (smooth peanut paste, well-cooked egg) around 6 months.',
        'No added salt, sugar, or honey.',
      ],
      ar: [
        'إدخال الأطعمة التكميلية الغنية بالحديد حول عمر ٦ أشهر مع استمرار الرضاعة الطبيعية أو الصناعية.',
        'تقديم أطعمة مهروسة ناعمة إلى متوسطة القوام غنية بالعناصر الغذائية.',
        'إدخال مسببات الحساسية الشائعة مبكراً وبأمان (مثل زبدة الفول السوداني المخففة والبيض المطهو جيداً).',
        'عدم إضافة الملح أو السكر أو العسل إطلاقاً.',
      ],
    },
    recommendedFoods: {
      en: [
        'Pureed or finely minced meats, poultry, and boneless fish',
        'Iron-fortified infant oat/rice cereal mixed with breast milk or formula',
        'Mashed lentils, chickpeas, and well-cooked beans',
        'Soft mashed avocado, sweet potato, pumpkin, broccoli, zucchini',
        'Well-cooked mashed egg yolk & white; thinned smooth peanut/sesame paste',
        'Plain full-fat yogurt (after 6 months as food, not as main milk drink)',
      ],
      ar: [
        'اللحوم والدواجن والأسماك الخالية من الشوك مهروسة ناعماً',
        'حبوب الشوفان أو الأرز المخصصة للرضع المدعمة بالحديد',
        'العدس والحمص والفاصوليا المهروسة جيداً',
        'الأفوكادو والبطاطا الحلوة والقرع والكوسا والبروكلي المهروسة',
        'البيض المطهو جيداً، وزبدة الفول السوداني أو الطحينة المخففة بالماء أو المهروس',
        'الزبادي كامل الدسم السادة (كطعام بعد ٦ أشهر وليس بديلاً عن الحليب)',
      ],
    },
    foodsToAvoid: {
      en: [
        'Honey (until 12 months)',
        'Cow’s milk or plant milks as main beverage (wait until 12 months)',
        'Whole nuts, raw hard vegetables, whole grapes, popcorn',
        'Added salt, sugar, honey, or fruit juice',
      ],
      ar: [
        'العسل حتى إتمام ١٢ شهراً',
        'حليب البقر أو النباتي كمشروب أساسي قبل ١٢ شهراً',
        'المكسرات الكاملة، الخضار النيئة القاسية، العنب الكامل، الفشار',
        'الملح المضاف، السكر، والعصائر',
      ],
    },
    foodsToLimit: {
      en: ['Low-nutrient rice puffs or sweet biscuits (limit so they do not displace iron-rich meals).'],
      ar: ['البسكويت أو المقرمشات قليلة القيمة الغذائية حتى لا تحل محل الوجبات الغنية بالحديد.'],
    },
    textures: {
      en: 'Start with smooth, spoonable purees and rapidly progress to thicker lumpy mashes and soft fork-mashed textures to build oral-motor chewing skills.',
      ar: 'البدء بمهروس ناعم ثم الانتقال تدريجياً خلال أسابيع إلى قوام أكثر سماكة ومهروس بالشوكة لتدريب عضلات المضغ.',
    },
    mealFrequency: {
      en: 'Start with 1–2 meals/day at 6 months, increasing to 2–3 meals/day by 8 months (2–4 tbsp gradually building to ½ cup/meal) alongside milk feeds.',
      ar: 'البدء بوجبة إلى وجبتين يومياً عند ٦ أشهر، وتزداد إلى ٢–٣ وجبات بعمر ٨ أشهر (من ٢–٤ ملاعق وصولاً إلى نصف كوب تدريجياً) مع الرضاعة.',
    },
    importantNutrients: {
      en: ['Iron (critical — birth stores deplete at 6 months)', 'Zinc', 'Healthy fats (Omega-3, olive oil, avocado)', 'Vitamin C (boosts plant-iron absorption)', 'Vitamin D'],
      ar: ['الحديد (أولوية قصوى لتناقص مخزون الولادة)', 'الزنك', 'الدهون الصحية (أوميغا ٣ وزيت الزيتون والأفوكادو)', 'فيتامين سي لتعزيز امتصاص الحديد', 'فيتامين د'],
    },
    ironSources: {
      en: ['Pureed red meat, chicken thigh, liver (small occasional portion)', 'Red lentils & chickpeas paired with tomato/orange puree', 'Iron-fortified infant cereals'],
      ar: ['اللحم الأحمر والدجاج المهروس', 'العدس الأحمر والحمص مع مهروس الطماطم أو البرتقال لزيادة الامتصاص', 'حبوب الرضع المدعمة بالحديد'],
    },
    calciumVitaminD: {
      en: ['Breast milk or formula remains primary calcium source', 'Plain yogurt/ricotta as complementary foods', 'Continue 400 IU Vitamin D daily if breastfed'],
      ar: ['حليب الأم أو الصناعي المصدر الأساسي للكالسيوم', 'الزبادي السادة ضمن الوجبات', 'استمرار ٤٠٠ وحدة دولية من فيتامين د للرضع على الرضاعة الطبيعية'],
    },
    proteinSources: {
      en: ['Soft minced poultry/meat', 'Flaked low-mercury fish (salmon, cod)', 'Well-cooked egg', 'Lentils & smooth hummus'],
      ar: ['الدجاج أو اللحم المفروم ناعماً', 'السمك قليل الزئبق مثل السلمون والقد', 'البيض المطهو جيداً', 'العدس والحمص الناعم'],
    },
    fruitsVegetables: {
      en: ['Steamed mashed carrots, squash, sweet potato, peas, spinach', 'Mashed banana, ripe pear, steamed apple, mashed berries'],
      ar: ['جزر وقرع وبطاطا حلوة وبازلاء وسبانخ مطهوة ومهروسة', 'موز وإجاص ناضج وتفاح مطهو وتوت مهروس'],
    },
    breastfeedingGuidance: {
      en: 'Continue breastfeeding on demand; offer milk feeds before or slightly apart from solids at 6–7 months so milk intake stays strong.',
      ar: 'تستمر الرضاعة الطبيعية عند الطلب؛ يُفضل تقديم الرضعة قبل الطعام أو بفاصل بسيط في ٦–٧ أشهر للحفاظ على كفاية الحليب.',
    },
    hydration: {
      en: 'Offer small sips of plain water (60–120 mL/day total) in an open cup or free-flow straw cup with meals to practice drinking.',
      ar: 'تقديم رشفات صغيرة من الماء العادي (٦٠–١٢٠ مل يومياً إجمالاً) في كوب مفتوح أو بشفاط مع الوجبات للتدريب.',
    },
    foodSafety: {
      en: ['Wash hands and prep surfaces carefully', 'Cook meats, poultry, fish, and eggs thoroughly', 'Test food temperature before feeding; refrigerate leftovers promptly (< 48h)'],
      ar: ['غسل اليدين والأسطح جيداً', 'طهي اللحوم والبيض والأسماك طهياً كاملاً', 'التأكد من حرارة الطعام وحفظ الباقي في الثلاجة لأقل من ٤٨ ساعة'],
    },
    chokingPrevention: {
      en: ['Baby must sit upright at 90° during every bite', 'Test softness: food should squish easily between thumb and forefinger', 'Avoid sticky globs of nut butter — always thin with water, milk, or puree'],
      ar: ['جلوس الطفل مستقيماً بزاوية ٩٠ درجة أثناء الأكل', 'اختبار الليونة بالضغط بين الإبهام والسبابة', 'تخفيف زبدة المكسرات بالماء أو المهروس وعدم تقديمها سميكة أبداً'],
    },
    sampleDailyMeals: [
      { slot: { en: 'Morning', ar: 'الصباح' }, meal: { en: 'Iron-fortified oat cereal mixed with breast milk/formula + mashed ripe banana', ar: 'شوفان أطفال مدعم بالحديد مع حليب الأم أو الصناعي + موز ناضج مهروس' } },
      { slot: { en: 'Midday', ar: 'الظهيرة' }, meal: { en: 'Mashed red lentils with steamed sweet potato and a drizzle of olive oil', ar: 'عدس أحمر مهروس مع بطاطا حلوة مطهوة وقطرات زيت زيتون' } },
      { slot: { en: 'Afternoon/Dinner', ar: 'المساء' }, meal: { en: 'Finely minced chicken & mashed zucchini + plain yogurt with mashed berries', ar: 'دجاج مفروم ناعماً مع كوسا مهروسة + زبادي سادة مع توت مهروس' } },
    ],
    warnings: {
      en: ['Introduce common allergens one at a time in the morning/early afternoon and watch for reactions.', 'No honey before 12 months.'],
      ar: ['قدّم مسببات الحساسية الشائعة واحداً تلو الآخر في وقت مبكر من النهار للمراقبة.', 'يُمنع العسل قبل عمر السنة.'],
    },
  },
  {
    id: '9-11m',
    label: { en: '9–11 Months', ar: '٩–١١ شهراً' },
    ageSub: { en: 'Finger Foods & Transition', ar: 'أطعمة الأصابع والانتقال' },
    accentColor: '#fce7f3',
    priorities: {
      en: [
        'Transition from smooth purees to finely chopped, minced, and soft finger foods.',
        'Encourage self-feeding with pincer grasp to build independence and sensory acceptance.',
        'Maintain iron-rich foods at least twice daily alongside continued breast milk/formula.',
      ],
      ar: [
        'الانتقال من المهروس الناعم إلى الطعام المقطع صغيراً وأطعمة الأصابع اللينة.',
        'تشجيع الطفل على إطعام نفسه بأصابعه لتعزيز الاستقلالية وتقبل القوام.',
        'التركيز على مصدرين يومياً للحديد مع استمرار الرضاعة الطبيعية أو الصناعية.',
      ],
    },
    recommendedFoods: {
      en: [
        'Soft shredded chicken, meatballs, flaked salmon, omelet strips',
        'Soft cooked pasta, rice, couscous, soft whole-wheat toast strips',
        'Quartered blueberries, soft diced pear/peach, steamed broccoli florets',
        'Plain yogurt, soft pasteurized cheese cubes, hummus, tahini',
      ],
      ar: [
        'دجاج مفتت لين، كرات لحم طرية، سلمون، شرائح عجة بيض',
        'معكرونة أو أرز مطهو جيداً، شرائح توست طري',
        'توت أزرق مقطع أرباعاً، إجاص وخوخ ناضج مقطع صغيراً، زهرات بروكلي مطهوة',
        'زبادي سادة، مكعبات جبن مبستر طري، حمص، طحينة',
      ],
    },
    foodsToAvoid: {
      en: [
        'Honey (still strictly prohibited under 12 months)',
        'Cow’s milk as main drink',
        'Choking hazards: whole grapes, cherry tomatoes (must be quartered lengthwise), whole nuts, popcorn, hard apple chunks',
        'Added salt, sugary snacks, caffeinated drinks',
      ],
      ar: [
        'العسل (ما زال ممنوعاً تماماً دون ١٢ شهراً)',
        'حليب البقر كمشروب رئيسي',
        'مخاطر الاختناق: العنب والطماطم الكرزية كاملة (يجب تقطيعها طولياً لأرباع)، المكسرات الكاملة، الفشار، التفاح القاسي',
        'الملح المضاف والحلويات والمشروبات المحتوية على كافيين',
      ],
    },
    foodsToLimit: {
      en: ['Processed baby snacks, fruit pouches (prefer real spoon/finger foods), commercial savory snacks with sodium.'],
      ar: ['الأكياس الجاهزة المهروسة والوجبات المملحة المصنعة؛ يفضل الطعام الطازج لتنمية مهارات المضغ.'],
    },
    textures: {
      en: 'Finely chopped, minced, shredded, and pea-sized soft finger foods that dissolve or mash easily with gums.',
      ar: 'مقطع ناعماً أو مفتتاً أو مكعبات صغيرة بحجم حبة البازلاء تذوب أو تنهرس بسهولة باللثة.',
    },
    mealFrequency: {
      en: '3 structured meals + 1 nutritious snack per day (~½ cup per meal), plus breast milk or formula.',
      ar: '٣ وجبات رئيسية + وجبة خفيفة مغذية يومياً (نحو نصف كوب للوجبة) مع استمرار الرضاعة.',
    },
    importantNutrients: {
      en: ['Iron', 'Zinc', 'Calcium & Vitamin D', 'Vitamin C', 'Healthy Fats for myelination'],
      ar: ['الحديد', 'الزنك', 'الكالسيوم وفيتامين د', 'فيتامين سي', 'الدهون الصحية لنمو الجهاز العصبي'],
    },
    ironSources: {
      en: ['Beef/lamb meatballs, dark poultry meat, sardines/salmon', 'Cooked black beans, red lentils, iron-fortified oats', 'Pair with strawberries, bell pepper strips, or tomato'],
      ar: ['كرات اللحم أو الدجاج، السردين/السلمون', 'الفاصوليا والعدس والشوفان المدعم', 'تقديمها مع الفراولة أو الطماطم أو الفلفل المطهو لرفع الامتصاص'],
    },
    calciumVitaminD: {
      en: ['Breast milk/formula (500–700 mL/day)', 'Plain yogurt, shredded mild cheddar/mozzarella', 'Vitamin D 400 IU/day if breastfed'],
      ar: ['حليب الأم أو الصناعي (٥٠٠–٧٠٠ مل/يوم)', 'الزبادي والجبن المبشور قليل الملح', '٤٠٠ وحدة دولية فيتامين د للرضاعة الطبيعية'],
    },
    proteinSources: {
      en: ['Egg strips', 'Soft shredded poultry/meat', 'Flaked fish', 'Mashed beans & tofu cubes'],
      ar: ['شرائح البيض', 'دجاج ولحم طري', 'سمك مفتت', 'بقوليات وتوفو طري'],
    },
    fruitsVegetables: {
      en: ['Steamed carrot sticks (fork-tender), avocado slices, soft mango, kiwi, quartered grapes/berries'],
      ar: ['أصابع جزر مطهوة جيداً، شرائح أفوكادو، مانجو ناضجة، كيوي، عنب وتوت مقطع أرباعاً'],
    },
    breastfeedingGuidance: {
      en: 'Continue breastfeeding/formula; solids now contribute nearly half of daily energy, so begin offering meals before or balanced with milk feeds.',
      ar: 'يستمر الحليب كدعامة أساسية بينما يوفر الطعام قرابة نصف الطاقة اليومية، مع تنظيم أوقات الوجبات والرضعات.',
    },
    hydration: {
      en: '120–240 mL/day of plain water in an open or straw cup across meals.',
      ar: '١٢٠–٢٤٠ مل يومياً من الماء العادي في كوب مفتوح أو كوب بشفاط خلال اليوم.',
    },
    foodSafety: {
      en: ['Avoid unpasteurized dairy or juices', 'Keep hot foods cool enough before serving', 'Never share spoons with raw meat prep'],
      ar: ['تجنب الألبان والعصائر غير المبسترة', 'تبريد الطعام جيداً قبل التقديم', 'الالتزام بنظافة التقطيع وفصل اللحوم النيئة'],
    },
    chokingPrevention: {
      en: ['Quarter all round foods lengthwise (grapes, blueberries, cherry tomatoes)', 'No running/crawling while eating', 'Spread nut butter thinly on soft toast'],
      ar: ['تقطيع الأطعمة الدائرية طولياً إلى أرباع (العنب والتوت والطماطم الكرزية)', 'الجلوس دائماً أثناء الأكل دون زحف أو حركة', 'دهن زبدة المكسرات بطبقة رقيقة على الخبز الطري'],
    },
    sampleDailyMeals: [
      { slot: { en: 'Breakfast', ar: 'الإفطار' }, meal: { en: 'Scrambled egg strips + soft whole-wheat toast fingers + quartered strawberries', ar: 'شرائح بيض مخفوق + أصابع توست قمح كامل طري + فراولة مقطعة صغيراً' } },
      { slot: { en: 'Lunch', ar: 'الغداء' }, meal: { en: 'Soft shredded chicken, steamed broccoli florets & mashed potato with olive oil', ar: 'دجاج مفتت طري وزهرات بروكلي مطهوة وبطاطس مهروسة بزيت الزيتون' } },
      { slot: { en: 'Snack', ar: 'سناك' }, meal: { en: 'Plain full-fat yogurt with finely mashed peach', ar: 'زبادي سادة كامل الدسم مع خوخ مهروس' } },
      { slot: { en: 'Dinner', ar: 'العشاء' }, meal: { en: 'Red lentil & vegetable stew over soft rice', ar: 'يخنة عدس أحمر وخضار طرية مع أرز ناعم' } },
    ],
    warnings: {
      en: ['Delaying lumpy textures beyond 9–10 months can increase later picky eating.', 'Still NO honey before 12 months.'],
      ar: ['تأخير تقديم الأطعمة ذات القوام المقطع لما بعد ١٠ أشهر قد يزيد انتقائية الأكل لاحقاً.', 'يستمر منع العسل قبل إتمام ١٢ شهراً.'],
    },
  },
  {
    id: '12-23m',
    label: { en: '12–23 Months', ar: '١٢–٢٣ شهراً' },
    ageSub: { en: 'Family Table & Toddler', ar: 'طعام الأسرة وبداية المشي' },
    accentColor: '#e0f2fe',
    priorities: {
      en: [
        'Solid family foods become the primary nutrition source; transition off infant formula to whole cow’s milk (or fortified soy milk) if not breastfeeding.',
        'Continued breastfeeding up to 2 years or beyond is encouraged by WHO/UNICEF.',
        'Limit milk to ≤ 480–500 mL/day so milk does not displace iron-rich meals (prevents toddler iron-deficiency anemia).',
        'Establish regular sit-down family meal & snack routines (3 meals + 2 snacks).',
      ],
      ar: [
        'تصبح الأطعمة العائلية المصدر الأساسي للتغذية؛ الانتقال من الحليب الصناعي إلى حليب البقر كامل الدسم (أو الصويا المدعم) عند الفطام.',
        'تشجع منظمة الصحة العالمية واليونيسف على استمرار الرضاعة الطبيعية حتى عمر سنتين أو أكثر.',
        'تحديد الحليب بحد أقصى ٤٨٠–٥٠٠ مل يومياً حتى لا يزاحم الأطعمة الغنية بالحديد.',
        'تثبيت روتين منتظم للجلوس على المائدة (٣ وجبات + وجبتين خفيفتين).',
      ],
    },
    recommendedFoods: {
      en: [
        'Modified family meals (low salt, tender cuts): stews, grilled fish, chicken, rice, whole-grain pasta',
        'Whole cow’s milk or unsweetened fortified soy milk (max 2 cups/day), plain yogurt, cheese',
        'Eggs, beans, lentils, smooth nut/seed butters',
        'Colorful vegetables & whole soft fruits',
      ],
      ar: [
        'وجبات الأسرة الصحية قليلة الملح: اليخنات، السمك، الدجاج، الأرز، المعكرونة',
        'حليب البقر كامل الدسم أو حليب الصويا المدعم غير المحلى (بحد أقصى كوبان يومياً)، زبادي، أجبان',
        'البيض، البقوليات، زبدة المكسرات الناعمة',
        'خضار وفواكه ملونة كاملة ومقطعة بأمان',
      ],
    },
    foodsToAvoid: {
      en: [
        'Whole nuts, popcorn, hard candies, whole grapes, raw carrot rounds (choking risk until age 4)',
        'Added sugars, sodas, sweetened iced teas, caffeinated drinks',
        'Unpasteurized milk/cheese',
      ],
      ar: [
        'المكسرات الكاملة، الفشار، الحلوى الصلبة، العنب الكامل، حلقات الجزر النيء (خطر الاختناق حتى عمر ٤ سنوات)',
        'السكريات المضافة والمشروبات الغازية والشاي المحلى والكافيين',
        'الألبان والأجبان غير المبسترة',
      ],
    },
    foodsToLimit: {
      en: ['100% fruit juice (≤ 120 mL/day max, or avoid altogether in favor of whole fruit)', 'Excess cow’s milk (> 500 mL/day)', 'Salty snacks and ultra-processed meats'],
      ar: ['عصائر الفاكهة ١٠٠٪ (بحد أقصى ١٢٠ مل/يوم ويفضل الفاكهة الكاملة)', 'الإفراط في الحليب (> ٥٠٠ مل/يوم)', 'الوجبات المالحة واللحوم المصنعة'],
    },
    textures: {
      en: 'Chopped, bite-sized family foods; children use spoons and open/straw cups (transition away from bottles by 12–18 months).',
      ar: 'طعام عائلي مقطع لقيمات مناسبة؛ استخدام الملعقة والكوب المفتوح أو بالشفاط مع الفطام التدريجي عن زجاجة الرضاعة.',
    },
    mealFrequency: {
      en: '3 meals + 2–3 planned healthy snacks every 2.5–3 hours; avoid continuous grazing.',
      ar: '٣ وجبات رئيسية + ٢–٣ وجبات خفيفة منتظمة كل ٢.٥–٣ ساعات دون نقر عشوائي مستمر.',
    },
    importantNutrients: {
      en: ['Iron (watch for milk-related anemia)', 'Calcium (700 mg/day)', 'Vitamin D (600 IU/day)', 'Fiber & Potassium', 'Healthy fats (do not restrict fat under age 2)'],
      ar: ['الحديد (الوقاية من فقر الدم)', 'الكالسيوم (٧٠٠ ملغ/يوم)', 'فيتامين د (٦٠٠ وحدة دولية/يوم)', 'الألياف والبوتاسيوم', 'الدهون الصحية (لا تُقيد الدهون قبل عمر السنتين)'],
    },
    ironSources: {
      en: ['Lean beef/lamb, poultry, tuna/salmon', 'Lentils, chickpeas, fortified whole grains', 'Serve alongside vitamin C-rich produce (oranges, bell peppers, tomatoes)'],
      ar: ['اللحوم الحمراء الطرية، الدواجن، السلمون', 'العدس والحمص والحبوب المدعمة', 'تقديمها مع مصادر فيتامين سي كالبرتقال والطماطم'],
    },
    calciumVitaminD: {
      en: ['2 cups whole milk/fortified soy milk or yogurt/cheese equivalents', 'Vitamin D-fortified foods/milk + 600 IU daily total intake'],
      ar: ['كوبان من الحليب الكامل الدسم أو ما يعادله من الزبادي والجبن', 'أغذية مدعمة بفيتامين د لتحقيق ٦٠٠ وحدة دولية يومياً'],
    },
    proteinSources: {
      en: ['Eggs, poultry, fish, lean meats, beans, hummus, Greek yogurt, cottage cheese'],
      ar: ['البيض، الدجاج، السمك، اللحوم، البقوليات، الحمص، الزبادي اليوناني'],
    },
    fruitsVegetables: {
      en: ['Offer 2–3 colorful varieties daily; repeated gentle exposure (10–15 tries) helps acceptance without pressure.'],
      ar: ['تقديم ٢–٣ أنواع ملونة يومياً؛ التكرار الهادئ دون إجبار يعزز تقبل الطفل مع الوقت.'],
    },
    breastfeedingGuidance: {
      en: 'WHO recommends continuing breastfeeding up to 2 years and beyond alongside varied family meals.',
      ar: 'توصي منظمة الصحة العالمية بمواصلة الرضاعة الطبيعية حتى عمر السنتين وما بعدهما مع طعام الأسرة.',
    },
    hydration: {
      en: 'Plain water (around 1–4 cups / 250–950 mL total fluids including milk) in open cups throughout the day.',
      ar: 'الماء العادي هو المشروب الأساسي إلى جانب الحليب (إجمالي السوائل ١–٤ أكواب يومياً في كوب مفتوح).',
    },
    foodSafety: {
      en: ['Refrigerate perishable leftovers within 2 hours', 'Avoid high-mercury fish (shark, swordfish, king mackerel)'],
      ar: ['حفظ بقايا الطعام في الثلاجة خلال ساعتين', 'تجنب الأسماك عالية الزئبق مثل سمك القرش وأبو سيف'],
    },
    chokingPrevention: {
      en: ['Seat toddler securely at table during meals and snacks', 'Quarter grapes/cherry tomatoes, shred tough meats, dice apples finely or steam slightly'],
      ar: ['الجلوس الثابت على الطاولة في كل وجبة وسناك', 'تقطيع العنب والطماطم الكرزية لأرباع وتنعيم اللحوم وتقطيع التفاح رقيقاً'],
    },
    sampleDailyMeals: [
      { slot: { en: 'Breakfast', ar: 'الإفطار' }, meal: { en: 'Oatmeal cooked with whole milk, chia/flax, and diced soft banana + 1/2 cup milk', ar: 'شوفان مطهو بالحليب كامل الدسم مع موز ناضج + نصف كوب حليب' } },
      { slot: { en: 'Morning Snack', ar: 'سناك صباحي' }, meal: { en: 'Full-fat yogurt + quartered blueberries', ar: 'زبادي كامل الدسم + توت مقطع أرباعاً' } },
      { slot: { en: 'Lunch', ar: 'الغداء' }, meal: { en: 'Baked salmon flakes, brown rice, and steamed sweet carrots', ar: 'سمك سلمون مطهو مع أرز وجزر مطهو طري' } },
      { slot: { en: 'Afternoon Snack', ar: 'سناك مسائي' }, meal: { en: 'Whole-wheat pita triangles with smooth hummus & soft cucumber strips', ar: 'خبز قمح كامل مع حمص ناعم وشرائح خيار مقشرة رفيعة' } },
      { slot: { en: 'Dinner', ar: 'العشاء' }, meal: { en: 'Vegetable & chicken soup with soft pasta + small orange segments', ar: 'شوربة دجاج وخضار مع معكرونة طرية + شرائح برتقال صغيرة' } },
    ],
    warnings: {
      en: ['Normal appetite dips happen around 15–24 months as growth rate slows — trust child hunger cues (Division of Responsibility).', 'Honey is now safe after 12 months if desired, though added sugars should remain minimal.'],
      ar: ['تباطؤ الشهية طبيعي بين ١٥–٢٤ شهراً لتباطؤ سرعة النمو؛ تجنب الإجبار على إنهاء الطبق.', 'يصبح العسل مسموحاً بعد عمر ١٢ شهراً مع تقليل السكريات المضافة عموماً.'],
    },
  },
  {
    id: '2-3y',
    label: { en: '2–3 Years', ar: '٢–٣ سنوات' },
    ageSub: { en: 'Preschool Explorers', ar: 'مرحلة الروضة المبكرة' },
    accentColor: '#e2efd6',
    priorities: {
      en: [
        'Build balanced "MyPlate" habits: half plate colorful produce, quarter protein, quarter whole grains.',
        'Transition from whole milk to low-fat (1%) or skim milk if growth is tracking well (per AAP at age 2).',
        'Navigate normal toddler food neophobia with calm exposure and family role modeling.',
      ],
      ar: [
        'بناء طبق متوازن: نصفه خضار وفواكه، وربعه بروتين، وربعه حبوب كاملة.',
        'يمكن الانتقال بعد عمر السنتين إلى حليب قليل الدسم (١٪) إذا كان النمو يسير بشكل طبيعي.',
        'التعامل الهادئ مع رفض الأطعمة الجديدة وتقديم القدوة الغذائية على المائدة العائلية.',
      ],
    },
    recommendedFoods: {
      en: [
        'Whole grains: oats, brown rice, quinoa, whole-wheat bread',
        'Lean meats, poultry, fish (2x/week), eggs, lentils, beans, tofu',
        'Dairy or calcium-fortified soy milk (2 cups/day)',
        'Crisp steamed or thinly sliced colorful veggies & whole fresh fruits',
      ],
      ar: [
        'الحبوب الكاملة: الشوفان، الأرز البني، الكينوا، خبز القمح الكامل',
        'اللحوم الخالية من الدهون، الدواجن، السمك مرتين أسبوعياً، البيض، البقوليات',
        'الألبان أو حليب الصويا المدعم بالكالسيوم (كوبان يومياً)',
        'خضار وفواكه طازجة ملونة مقطعة بأمان',
      ],
    },
    foodsToAvoid: {
      en: [
        'Whole nuts, popcorn, hard/sticky candies, whole grapes (still high choking risk under age 4)',
        'Sugar-sweetened beverages, energy drinks, artificial sweeteners',
      ],
      ar: [
        'المكسرات الكاملة، الفشار، الحلوى القاسية، العنب الكامل (ما زالت خطرة حتى ٤ سنوات)',
        'المشروبات السكرية والغازية والمحليات الصناعية',
      ],
    },
    foodsToLimit: {
      en: ['100% juice (≤ 120 mL/day)', 'Ultra-processed snacks, fried fast foods, high-sodium deli meats', 'Added sugars (< 25g/day, ideally minimal)'],
      ar: ['العصائر ١٠٠٪ (بحد أقصى ١٢٠ مل/يوم)', 'الأطعمة فائقة المعالجة والمقليات واللحوم المصنعة', 'السكريات المضافة إلى أقل حد ممكن'],
    },
    textures: {
      en: 'Regular family food textures cut into safe bite-sized pieces; thin nut/seed spreads rather than whole nuts.',
      ar: 'قوام طعام الأسرة العادي مقطعاً بأحجام آمنة، مع استخدام زبدة المكسرات بدلاً من الحبوب الكاملة.',
    },
    mealFrequency: {
      en: '3 meals + 2 structured nutritious snacks daily (~1,000–1,400 kcal/day depending on activity).',
      ar: '٣ وجبات رئيسية + وجبتين خفيفتين صحيتين يومياً (نحو ١٠٠٠–١٤٠٠ سعرة حسب النشاط).',
    },
    importantNutrients: {
      en: ['Iron & Vitamin C', 'Calcium (700 mg) & Vitamin D (600 IU)', 'Dietary Fiber (14–19 g/day)', 'Omega-3 fatty acids', 'Potassium'],
      ar: ['الحديد وفيتامين سي', 'الكالسيوم (٧٠٠ ملغ) وفيتامين د (٦٠٠ وحدة)', 'الألياف الغذائية', 'أوميغا ٣', 'البوتاسيوم'],
    },
    ironSources: {
      en: ['Lean beef, chicken, fish, eggs, lentils, spinach, iron-fortified breakfast cereals'],
      ar: ['اللحوم والدجاج والأسماك والبيض والعدس والسبانخ والحبوب المدعمة بالحديد'],
    },
    calciumVitaminD: {
      en: ['2 servings dairy/fortified soy (milk, yogurt, labneh, cheese)', 'Fortified foods + safe sun exposure or Vitamin D supplement if insufficient'],
      ar: ['حصتان من الألبان أو البدائل المدعمة (حليب، زبادي، لبنة، جبن)', 'مصادر مدعمة بفيتامين د أو مكمل عند الحاجة'],
    },
    proteinSources: {
      en: ['Eggs, chicken, turkey, fish, lentils, chickpeas, smooth nut/seed butter, yogurt'],
      ar: ['البيض، الدجاج، السمك، العدس، الحمص، زبدة المكسرات، الزبادي'],
    },
    fruitsVegetables: {
      en: ['1–1.5 cups fruit + 1–1.5 cups vegetables daily; involve child in washing/picking produce to spark curiosity!'],
      ar: ['١–١.٥ كوب فاكهة + ١–١.٥ كوب خضار يومياً؛ إشراك الطفل في اختيارها يرفع الحماس لتناولها.'],
    },
    breastfeedingGuidance: {
      en: 'If still breastfeeding, continue comfortably alongside full meals; otherwise offer 2 cups of milk/fortified soy milk daily.',
      ar: 'إذا استمرت الرضاعة الطبيعية فذلك مفيد مع الوجبات الكاملة؛ وإلا يُقدم كوبان من الحليب يومياً.',
    },
    hydration: {
      en: 'Water & milk only as routine drinks (~4 cups / 950 mL total fluids per day, increasing in heat/play).',
      ar: 'الماء والحليب هما المشروبان الأساسيان (~٤ أكواب سوائل يومياً تزيد مع اللعب والطقس الحار).',
    },
    foodSafety: {
      en: ['Teach handwashing before every meal', 'Keep packed preschool snacks cool with ice packs'],
      ar: ['تعليم الطفل غسل اليدين قبل الأكل', 'حفظ وجبات الحضانة مبردة بعبوات التبريد'],
    },
    chokingPrevention: {
      en: ['Avoid popcorn, whole nuts, whole cherry tomatoes, and thick spoonfuls of nut butter until age 4', 'Sit down to eat'],
      ar: ['تجنب الفشار والمكسرات الكاملة والطماطم الكرزية الكاملة حتى سن ٤ سنوات', 'الجلوس دائماً أثناء الطعام'],
    },
    sampleDailyMeals: [
      { slot: { en: 'Breakfast', ar: 'الإفطار' }, meal: { en: 'Whole-grain pancake with mashed berries + scrambled egg + milk', ar: 'فطيرة حبوب كاملة مع توت + بيض مخفوق + كوب حليب' } },
      { slot: { en: 'Morning Snack', ar: 'سناك صباحي' }, meal: { en: 'Thinly sliced apple with smooth sunflower/almond butter', ar: 'شرائح تفاح رقيقة مع زبدة بذور أو لوز ناعمة' } },
      { slot: { en: 'Lunch', ar: 'الغداء' }, meal: { en: 'Grilled chicken & vegetable kebabs, quinoa/rice, and yogurt cucumber dip', ar: 'أسياخ دجاج وخضار مشوية، أرز أو كينوا، وسلطة لبن بالخيار' } },
      { slot: { en: 'Afternoon Snack', ar: 'سناك مسائي' }, meal: { en: 'Steamed edamame or chickpea hummus with soft bell pepper strips', ar: 'حمص بالطحينة مع شرائح فلفل حلو وخيار' } },
      { slot: { en: 'Dinner', ar: 'العشاء' }, meal: { en: 'Whole-wheat pasta with lentil-tomato bolognese & steamed broccoli', ar: 'معكرونة قمح كامل بصلصة العدس والطماطم وبروكلي مطهو' } },
    ],
    warnings: {
      en: ['Avoid using dessert as a bribe for eating vegetables; offer balanced choices without mealtime power struggles.'],
      ar: ['تجنب استخدام الحلويات كمكافأة لإكمال الخضار؛ قدّم خيارات متوازنة بهدوء دون ضغط.'],
    },
  },
  {
    id: '4-6y',
    label: { en: '4–6 Years', ar: '٤–٦ سنوات' },
    ageSub: { en: 'School-Ready Growth', ar: 'الاستعداد المدرسي' },
    accentColor: '#fef3c7',
    priorities: {
      en: [
        'Support steady physical growth, focus, and immunity with nutrient-dense school lunches and breakfasts.',
        'Teach children hunger/fullness awareness and rainbow-eating habits without labeling foods "good" or "bad".',
        'Prevent childhood obesity by pairing wholesome portions with ≥ 60 minutes of active play daily.',
      ],
      ar: [
        'دعم النمو المتواصل والتركيز والمناعة بوجبات إفطار ومدرسة غنية بالعناصر الغذائية.',
        'تعليم الطفل الإنصات لإشارات الجوع والشبع وتنويع الألوان في الطبق.',
        'الوقاية من سمنة الطفولة عبر توازن الحصص مع ساعة لعب حركي يومياً على الأقل.',
      ],
    },
    recommendedFoods: {
      en: [
        'Whole grains (oats, whole-wheat pita, brown rice, bulgur)',
        'Variety of proteins: fish, poultry, lean meat, eggs, beans, nuts/seeds (now safer when chewed attentively)',
        '2.5 cups/day of dairy or fortified soy equivalents',
        'Whole fruits and crisp raw or cooked vegetables',
      ],
      ar: [
        'الحبوب الكاملة (الشوفان، الخبز الأسمر، البرغل، الأرز البني)',
        'بروتينات متنوعة: أسماك، دواجن، لحوم، بيض، بقوليات، مكسرات وبذور (بأمان أكبر عند الجلوس والمضغ الجيد)',
        '٢.٥ كوب يومياً من الألبان أو البدائل المدعمة',
        'فواكه كاملة وخضار طازجة ومطهوة متنوعة الألوان',
      ],
    },
    foodsToAvoid: {
      en: ['Sugary sodas, energy/caffeinated beverages, heavily fried fast food as a habit'],
      ar: ['المشروبات الغازية والسكرية، مشروبات الطاقة والكافيين، والوجبات السريعة المتكررة'],
    },
    foodsToLimit: {
      en: ['100% fruit juice (≤ 120–180 mL/day)', 'Added sugars (< 25 g/day per AAP/AHA)', 'Packaged pastries, chips, and sugary breakfast cereals'],
      ar: ['العصائر ١٠٠٪ (١٢٠–١٨٠ مل كحد أقصى)', 'السكريات المضافة (< ٢٥ غرام/يوم)', 'المعجنات المعلبة ورقائق البطاطس وحبوب الإفطار السكرية'],
    },
    textures: {
      en: 'Full family textures; children can safely enjoy crunchy raw vegetables, sliced fruits, and toasted seeds while seated.',
      ar: 'جميع قوامات طعام الأسرة؛ يمكن تناول الخضار المقرمشة والمكسرات والبذور أثناء الجلوس والمضغ الجيد.',
    },
    mealFrequency: {
      en: '3 balanced meals + 1–2 nutrient-dense snacks (~1,200–1,600 kcal/day based on age, sex, and activity).',
      ar: '٣ وجبات متوازنة + ١–٢ سناك مغذي (نحو ١٢٠٠–١٦٠٠ سعرة حسب العمر والنشاط).',
    },
    importantNutrients: {
      en: ['Calcium (1,000 mg/day at ages 4–8)', 'Vitamin D (600 IU/day)', 'Iron (10 mg/day)', 'Omega-3 DHA/EPA', 'Dietary Fiber (17–25 g/day)'],
      ar: ['الكالسيوم (١٠٠٠ ملغ/يوم)', 'فيتامين د (٦٠٠ وحدة دولية)', 'الحديد (١٠ ملغ/يوم)', 'أوميغا ٣', 'الألياف الغذائية'],
    },
    ironSources: {
      en: ['Lean meats, fish, poultry, lentils, white beans, fortified whole grains, pumpkin seeds'],
      ar: ['اللحوم الخالية من الدهون، الأسماك، العدس، الفاصوليا البيضاء، بذور اليقطين والحبوب المدعمة'],
    },
    calciumVitaminD: {
      en: ['2.5 cups milk/yogurt/fortified soy milk + calcium-set tofu, tahini, broccoli, leafy greens'],
      ar: ['٢.٥ كوب حليب أو زبادي/لبن مدعم + الطحينة والبروكلي والخضار الورقية'],
    },
    proteinSources: {
      en: ['Eggs, chicken, fish, Greek yogurt, labneh, chickpeas, beans, nuts & seeds'],
      ar: ['البيض، الدجاج، السمك، الزبادي اليوناني، اللبنة، الحمص، الفاصوليا، المكسرات والبذور'],
    },
    fruitsVegetables: {
      en: ['Aim for 5 colorful servings of fruits & vegetables combined daily; pack bite-sized crunchy veggies in lunchboxes.'],
      ar: ['استهداف ٥ حصص ملونة من الخضار والفواكه يومياً مع تنويعها في حقيبة المدرسة.'],
    },
    breastfeedingGuidance: {
      en: 'Solid whole foods supply complete nutrition; prioritize plain water and 2–2.5 cups of low-fat dairy or fortified soy milk daily.',
      ar: 'تعتمد التغذية كلياً على الطعام المتوازن مع شرب الماء وكوبين إلى كوبين ونصف من الحليب أو بدائله المدعمة.',
    },
    hydration: {
      en: 'Encourage ~5 cups (1.2 L) of plain water/fluids daily; pack a reusable water bottle for kindergarten/school.',
      ar: 'نحو ٥ أكواب (١.٢ لتر) سوائل يومياً مع زجاجة ماء خاصة للحضانة أو المدرسة.',
    },
    foodSafety: {
      en: ['Use insulated lunchboxes with ice packs for yogurt, cheese, meat, or egg sandwiches', 'Wash all fresh fruits/veggies thoroughly'],
      ar: ['استخدام حافظات طعام مبردة لوجبات الروضة المحتوية على ألبان أو بيض أو لحوم', 'غسل الخضار والفواكه جيداً'],
    },
    chokingPrevention: {
      en: ['Remind child not to talk excessively, laugh hard, or run while chewing dense foods'],
      ar: ['تذكير الطفل بالجلوس الهادئ وعدم الجري أو الضحك الشديد أثناء مضغ الطعام'],
    },
    sampleDailyMeals: [
      { slot: { en: 'Breakfast', ar: 'الإفطار' }, meal: { en: 'Labneh & zaatar or scrambled eggs on whole-wheat pita + cucumber & berries + milk', ar: 'لبنة أو بيض على خبز قمح كامل + خيار وتوت + كوب حليب' } },
      { slot: { en: 'School Lunchbox', ar: 'صندوق الغداء' }, meal: { en: 'Turkey or hummus wrap, cherry tomatoes, carrot sticks, and sliced kiwi', ar: 'ساندويتش ديك رومي أو حمص، طماطم كرزية، أصابع جزر وكيوي' } },
      { slot: { en: 'Afternoon Snack', ar: 'سناك مسائي' }, meal: { en: 'Greek yogurt parfait with oats and walnuts/pumpkin seeds', ar: 'زبادي يوناني مع شوفان وبذور اليقطين' } },
      { slot: { en: 'Dinner', ar: 'العشاء' }, meal: { en: 'Grilled fish or chicken, roasted sweet potatoes, steamed green beans, and side salad', ar: 'سمك أو دجاج مشوي مع بطاطا حلوة وفاصوليا خضراء وسلطة' } },
    ],
    warnings: {
      en: ['Watch screen-time eating — eating in front of screens weakens fullness awareness and increases mindless snacking.'],
      ar: ['تجنب الأكل أمام الشاشات لأنه يقلل الانتباه لإشارات الشبع ويزيد تناول السعرات غير الواعي.'],
    },
  },
];
