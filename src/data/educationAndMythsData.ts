import { EducationTopic, HealthyRecipe, MythFactItem, NursingRoleItem } from '../types';

export const NURSING_ROLES: NursingRoleItem[] = [
  {
    id: 'assessment',
    title: { en: 'Nutritional Assessment', ar: 'التقييم الغذائي' },
    summary: {
      en: 'Gathering thorough dietary histories, allergy profiles, and feeding practices to identify nutritional gaps early.',
      ar: 'جمع التاريخ الغذائي وتقييم الحساسية وعادات التغذية لاكتشاف الفجوات الغذائية مبكراً.',
    },
    responsibilities: {
      en: [
        'Review 24-hour dietary intake, breastfeeding/formula volumes, and meal diversity.',
        'Screen for food allergies, swallowing challenges, and socioeconomic food barriers.',
        'Document feeding milestones and vitamin/mineral supplementation adherence.',
      ],
      ar: [
        'مراجعة السجل الغذائي لـ ٢٤ ساعة وكميات الحليب وتنوع الوجبات.',
        'فحص مسببات الحساسية وصعوبات البلع والعوائق الأسرية أو المادية.',
        'توثيق مراحل التغذية والالتزام بالمكملات مثل فيتامين د والحديد.',
      ],
    },
    color: '#e2efd6',
  },
  {
    id: 'growth',
    title: { en: 'Growth Monitoring', ar: 'مراقبة النمو' },
    summary: {
      en: 'Accurately measuring and plotting weight, length/height, and head circumference on WHO Child Growth Standards.',
      ar: 'قياس ورصد الوزن والطول ومحيط الرأس بدقة على منحنيات النمو لمنظمة الصحة العالمية.',
    },
    responsibilities: {
      en: [
        'Perform standardized anthropometric measurements using calibrated scales and stadiometers.',
        'Calculate corrected age for preterm infants up to 24 months.',
        'Interpret growth velocity trends over time rather than isolated single data points.',
      ],
      ar: [
        'إجراء القياسات الجسمية المعيارية بأدوات معايرة بدقة.',
        'حساب العمر المصحح للأطفال الخدج حتى عمر ٢٤ شهراً.',
        'تفسير اتجاه النمو عبر الزمن بدلاً من الاعتماد على قراءة منفردة.',
      ],
    },
    color: '#fef3c7',
  },
  {
    id: 'breastfeeding',
    title: { en: 'Breastfeeding Education & Support', ar: 'تثقيف ودعم الرضاعة الطبيعية' },
    summary: {
      en: 'Empowering mothers with practical latch, positioning, and milk-supply guidance from birth through toddlerhood.',
      ar: 'تمكين الأمهات بمهارات الالتقام الصحيح ووضعيات الرضاعة ودعم إدرار الحليب من الولادة.',
    },
    responsibilities: {
      en: [
        'Support skin-to-skin initiation within the first hour after birth.',
        'Troubleshoot latch discomfort, engorgement, and perceived low milk supply.',
        'Educate families on safe breast milk expression and storage for working mothers.',
      ],
      ar: [
        'دعم التلامس الجلدي والبدء المبكر خلال الساعة الأولى بعد الولادة.',
        'معالجة تحديات الالتقام والاحتقان وتطمين الأم حول كفاية الحليب.',
        'تثقيف الأمهات العاملات حول شفط حليب الأم وحفظه بأمان.',
      ],
    },
    color: '#fce7f3',
  },
  {
    id: 'complementary',
    title: { en: 'Complementary Feeding Education', ar: 'تثقيف التغذية التكميلية' },
    summary: {
      en: 'Guiding parents on readiness signs around 6 months, iron-rich first foods, safe textures, and allergen timing.',
      ar: 'إرشاد الأهل حول علامات الجاهزية بعمر ٦ أشهر والأطعمة الغنية بالحديد وتدرج القوام.',
    },
    responsibilities: {
      en: [
        'Teach developmental readiness cues (head control, supported sitting, loss of tongue thrust).',
        'Demonstrate safe texture progression from purees to minced and soft finger foods.',
        'Coach parents on early, safe introduction of common allergens and choking prevention.',
      ],
      ar: [
        'توضيح علامات الاستعداد النمائي كالجلوس بدعم والتحكم بالرأس.',
        'شرح التدرج الآمن من المهروس إلى المقطع وأطعمة الأصابع.',
        'توجيه الأهل لإدخال مسببات الحساسية بأمان والوقاية من الاختناق.',
      ],
    },
    color: '#e0f2fe',
  },
  {
    id: 'malnutrition',
    title: { en: 'Identification of Malnutrition', ar: 'اكتشاف سوء التغذية' },
    summary: {
      en: 'Recognizing early warning signs of stunting, wasting, micronutrient deficiencies, and faltering growth.',
      ar: 'رصد العلامات المبكرة للتقزم والهزال ونقص المغذيات الدقيقة وتباطؤ النمو.',
    },
    responsibilities: {
      en: [
        'Screen for pallor, fatigue, edema, hair/skin changes, and crossing major percentile lines downward.',
        'Identify hidden hunger risks such as iron-deficiency anemia and vitamin D deficiency.',
        'Initiate timely nutritional care plans and escalate severe cases immediately.',
      ],
      ar: [
        'فحص علامات الشحوب والتعب والوذمة أو هبوط الطفل عبر خطوط المئين.',
        'اكتشاف الجوع الخفي مثل فقر الدم بعوز الحديد ونقص فيتامين د.',
        'البدء بخطة رعاية غذائية مبكرة وتصعيد الحالات الشديدة فوراً.',
      ],
    },
    color: '#ffedd5',
  },
  {
    id: 'counseling',
    title: { en: 'Nutrition Counseling for Parents', ar: 'الإرشاد الغذائي للوالدين' },
    summary: {
      en: 'Delivering empathetic, culturally respectful counseling tailored to each family’s routines and resources.',
      ar: 'تقديم استشارات غذائية متعاطفة تراعي ثقافة الأسرة وإمكاناتها وظروفها اليومية.',
    },
    responsibilities: {
      en: [
        'Listen without judgment to feeding frustrations, picky eating stress, and cultural beliefs.',
        'Collaborate with caregivers to design realistic, affordable meal swaps.',
        'Debunk harmful nutrition myths using gentle, evidence-based reassurance.',
      ],
      ar: [
        'الاستماع دون أحكام لمخاوف الأهل حول انتقائية الطعام والمعتقدات الشائعة.',
        'التعاون مع الأسرة لوضع بدائل غذائية عملية ومناسبة للميزانية.',
        'تصحيح الخرافات الغذائية الشائعة بأسلوب مبسط وموثق.',
      ],
    },
    color: '#e2efd6',
  },
  {
    id: 'obesity',
    title: { en: 'Prevention of Childhood Obesity', ar: 'الوقاية من سمنة الأطفال' },
    summary: {
      en: 'Promoting healthy weight trajectories through responsive feeding, whole foods, water, and active play.',
      ar: 'تعزيز النمو المتوازن عبر التغذية الاستجابية والأغذية الكاملة والماء واللعب النشط.',
    },
    responsibilities: {
      en: [
        'Encourage responsive feeding rather than pressuring children to finish bottles or plates.',
        'Guide families to replace sugary beverages and ultra-processed snacks with whole foods.',
        'Promote screen-free mealtimes and age-appropriate daily physical activity.',
      ],
      ar: [
        'تشجيع التغذية الاستجابية وتجنب إجبار الطفل على إنهاء الطبق.',
        'استبدال العصائر المحلاة والمقرمشات بالفواكه والخضار والماء.',
        'تخصيص أوقات طعام خالية من الشاشات وتشجيع النشاط البدني.',
      ],
    },
    color: '#e0f2fe',
  },
  {
    id: 'promotion',
    title: { en: 'Health Promotion', ar: 'تعزيز الصحة العامة' },
    summary: {
      en: 'Leading community outreach, well-child clinic campaigns, and preventive nutrition education.',
      ar: 'قيادة المبادرات المجتمعية وحملات العيادات الصحية للوقاية قبل حدوث المشكلات.',
    },
    responsibilities: {
      en: [
        'Organize parent workshops on safe infant feeding and school lunchbox planning.',
        'Support public health campaigns on micronutrient fortification and food hygiene.',
        'Integrate nutrition check-ins into every routine immunization and well-child visit.',
      ],
      ar: [
        'تنظيم ورش عمل للأهل حول تغذية الرضع وتجهيز وجبات الروضة.',
        'دعم برامج التوعية بسلامة الغذاء وتدعيم المغذيات الأساسية.',
        'دمج المتابعة الغذائية في كل زيارة تطعيم وفحص دوري.',
      ],
    },
    color: '#fef3c7',
  },
  {
    id: 'family',
    title: { en: 'Family Education', ar: 'تثقيف الأسرة والمحيطين' },
    summary: {
      en: 'Aligning parents, grandparents, and caregivers around safe, consistent feeding habits.',
      ar: 'توحيد المعرفة بين الأم والأب والأجداد ومقدمي الرعاية حول التغذية الآمنة.',
    },
    responsibilities: {
      en: [
        'Share clear visual food-safety checklists (e.g., no honey < 12 months, choking prevention).',
        'Educate all household members on recognizing food allergy symptoms and anaphylaxis signs.',
        'Empower families with simple, repeatable daily meal routines.',
      ],
      ar: [
        'توفير قوائم واضحة لسلامة الغذاء (منع العسل قبل السنة والوقاية من الاختناق).',
        'تدريب جميع أفراد الأسرة على تمييز أعراض التحسس الغذائي.',
        'تمكين الأسرة من بناء روتين وجبات يومي مريح ومتناغم.',
      ],
    },
    color: '#fce7f3',
  },
  {
    id: 'referral',
    title: { en: 'Referral When Needed', ar: 'التحويل للمختصين عند الحاجة' },
    summary: {
      en: 'Coordinating timely referrals to pediatricians, registered dietitians, or feeding therapists when red flags appear.',
      ar: 'تنسيق الإحالة المبكرة لطبيب الأطفال أو أخصائي التغذية العلاجية عند ظهور علامات تستدعي التخصص.',
    },
    responsibilities: {
      en: [
        'Refer promptly for severe growth faltering (< -2 SD / -3 SD), chronic GI symptoms, or dysphagia.',
        'Connect children with complex food allergies or chronic illnesses to pediatric dietitians.',
        'Collaborate across the multidisciplinary healthcare team for seamless follow-up.',
      ],
      ar: [
        'الإحالة الفورية عند تعثر النمو الشديد أو صعوبات البلع أو الأعراض الهضمية المزمنة.',
        'ربط حالات الحساسية المتعددة أو الأمراض المزمنة بأخصائي تغذية أطفال.',
        'المتابعة المستمرة مع الفريق الطبي لضمان استمرارية الرعاية.',
      ],
    },
    color: '#ffedd5',
  },
];

export const EDUCATION_TOPICS: EducationTopic[] = [
  {
    id: 'importance-bf',
    category: 'breastfeeding',
    ageRange: { en: 'Birth – 2+ Years', ar: 'الولادة – سنتان فأكثر' },
    title: { en: 'Importance of Breastfeeding', ar: 'أهمية الرضاعة الطبيعية' },
    summary: {
      en: 'Living nutrition uniquely tailored to your baby’s immune, brain, and digestive development.',
      ar: 'تغذية حيوية متكاملة تتكيف تلقائياً مع احتياجات مناعة الطفل ودماغه وهضمه.',
    },
    explanation: {
      en: 'Breast milk provides ideal proportions of proteins, fats, lactose, antibodies, and prebiotics that evolve with your baby. It lowers risks of respiratory infections, ear infections, diarrhea, and supports healthy maternal recovery.',
      ar: 'يوفر حليب الأم توازناً مثالياً من البروتينات والدهون والأجسام المضادة والبريبايوتكس التي تتغير حسب عمر الطفل، مما يقلل التهابات الجهاز التنفسي والأذن والإسهال ويدعم صحة الأم.',
    },
    practicalTips: {
      en: [
        'Start skin-to-skin contact right after birth whenever possible.',
        'Feed on demand by watching early cues (lip smacking, rooting) rather than waiting for crying.',
        'Seek lactation nurse support early if latching feels painful.',
      ],
      ar: [
        'البدء بالتلامس الجلدي والرضاعة في الساعة الأولى بعد الولادة متى أمكن.',
        'إرضاع الطفل عند ظهور علامات الجوع المبكرة دون انتظار البكاء.',
        'طلب مساعدة ممرضة الرضاعة مبكراً عند وجود ألم في الالتقام.',
      ],
    },
    evidenceNote: { en: 'Grounded in WHO & AAP Infant Feeding Policy.', ar: 'مبني على توصيات منظمة الصحة العالمية والأكاديمية الأمريكية لطب الأطفال.' },
    accentBg: '#e2efd6',
  },
  {
    id: 'exclusive-bf',
    category: 'breastfeeding',
    ageRange: { en: 'Birth – 6 Months', ar: 'من الولادة – ٦ أشهر' },
    title: { en: 'Exclusive Breastfeeding (First 6 Months)', ar: 'الرضاعة الطبيعية الحصرية في أول ٦ أشهر' },
    summary: {
      en: 'Why breast milk alone (without water or herbal teas) meets 100% of hydration and nutrition needs before 6 months.',
      ar: 'لماذا يكفي حليب الأم وحده دون ماء أو أعشاب لتغطية كامل احتياجات الطفل قبل ٦ أشهر.',
    },
    explanation: {
      en: 'Breast milk is roughly 88% water. Giving plain water, teas, or early solids before 6 months can fill a tiny stomach with non-nutritious fluid, decrease milk supply, and raise infection risk.',
      ar: 'يشكل الماء قرابة ٨٨٪ من حليب الأم. تقديم الماء أو الأعشاب قبل ٦ أشهر يملأ معدة الرضيع الصغيرة بسوائل قليلة السعرات ويقلل إدرار الحليب ويرفع خطر العدوى.',
    },
    practicalTips: {
      en: [
        'Count wet diapers (6+ per day after day 5) as a reliable hydration check.',
        'Give 400 IU Vitamin D drops daily to breastfed infants.',
        'If formula is medically needed or chosen, prepare strictly per label directions.',
      ],
      ar: [
        'مراقبة ٦ حفاضات مبللة أو أكثر يومياً كمؤشر مطمئن لكفاية السوائل.',
        'إعطاء ٤٠٠ وحدة دولية يومياً من قطرات فيتامين د للرضع على الرضاعة الطبيعية.',
        'في حال استخدام الحليب الصناعي، التقيد التام بتعليمات التخفيف على العبوة.',
      ],
    },
    evidenceNote: { en: 'WHO Global Strategy for Infant and Young Child Feeding.', ar: 'الاستراتيجية العالمية لتغذية الرضع وصغار الأطفال - منظمة الصحة العالمية.' },
    accentBg: '#fce7f3',
  },
  {
    id: 'intro-complementary',
    category: 'complementary',
    ageRange: { en: 'Around 6 Months', ar: 'حول عمر ٦ أشهر' },
    title: { en: 'Introduction of Complementary Foods', ar: 'إدخال الأطعمة التكميلية' },
    summary: {
      en: 'Spotting developmental readiness signs and starting iron-rich first tastes alongside milk feeds.',
      ar: 'تمييز علامات الجاهزية والبدء بأول الأطعمة الغنية بالحديد مع استمرار الحليب.',
    },
    explanation: {
      en: 'Around 6 months, infants outgrow milk-only iron and energy stores. Look for steady head control, sitting with minimal support, interest in food, and disappearance of the tongue-thrust reflex.',
      ar: 'حول ٦ أشهر تبدأ مخازن الحديد بالتناقص وتزداد احتياجات الطاقة. راقب ثبات الرأس، الجلوس بدعم بسيط، الفضول للطعام، واختفاء دفع الطعام باللسان.',
    },
    practicalTips: {
      en: [
        'Begin with 1–2 teaspoons of iron-rich purees (meat, lentils, fortified oats) and build gradually.',
        'Introduce common allergens (well-cooked egg, thinned peanut paste) early around 6 months.',
        'Progress textures steadily so babies experience mashed and soft foods by 8–9 months.',
      ],
      ar: [
        'البدء بملعقة إلى ملعقتين من أطعمة غنية بالحديد وزيادة الكمية تدريجياً.',
        'إدخال مسببات الحساسية الشائعة مبكراً كالبيض المطهو وزبدة الفول السوداني المخففة.',
        'تطوير القوام تدريجياً ليصل للمقطع والمهروس الخشن بعمر ٨–٩ أشهر.',
      ],
    },
    evidenceNote: { en: 'WHO Complementary Feeding Guideline (2023) & AAP.', ar: 'دليل التغذية التكميلية لمنظمة الصحة العالمية (٢٠٢٣) و AAP.' },
    accentBg: '#fef3c7',
  },
  {
    id: 'healthy-choices',
    category: 'complementary',
    ageRange: { en: '6 Months – 6 Years', ar: '٦ أشهر – ٦ سنوات' },
    title: { en: 'Healthy Food Choices', ar: 'اختيارات الطعام الصحي' },
    summary: {
      en: 'Building nutrient-dense family plates with whole grains, colorful produce, quality proteins, and healthy fats.',
      ar: 'بناء أطباق عائلية متكاملة من الحبوب الكاملة والخضار الملونة والبروتينات والدهون الصحية.',
    },
    explanation: {
      en: 'Young children have small stomachs and high nutrient needs per kilogram. Every bite counts—prioritize minimally processed whole foods rich in vitamins, minerals, fiber, and healthy fats.',
      ar: 'يمتلك الأطفال معدة صغيرة واحتياجاً عالياً للمغذيات لكل كيلوغرام. ركّز على الأطعمة الكاملة قليلة التصنيع لتوفير الفيتامينات والمعادن والألياف والدهون النافعة.',
    },
    practicalTips: {
      en: [
        'Serve 2–3 colors of fruits or vegetables across meals.',
        'Choose olive oil, avocado, eggs, and fish over fried snacks.',
        'Keep sweet treats occasional and free of food guilt.',
      ],
      ar: [
        'تنويع لونين أو ثلاثة من الخضار والفواكه في الوجبات اليومية.',
        'استخدام زيت الزيتون والأفوكادو والأسماك بدلاً من المقليات.',
        'ترك الحلويات للمناسبات دون ربطها بالمكافأة أو العقاب.',
      ],
    },
    evidenceNote: { en: 'AAP & UNICEF Healthy Diets for Young Children.', ar: 'إرشادات التغذية الصحية للأطفال - اليونيسف و AAP.' },
    accentBg: '#e0f2fe',
  },
  {
    id: 'iron-deficiency',
    category: 'nutrients',
    ageRange: { en: '4 Months – 6 Years', ar: '٤ أشهر – ٦ سنوات' },
    title: { en: 'Iron Deficiency Prevention', ar: 'الوقاية من نقص الحديد' },
    summary: {
      en: 'Protecting brain development, energy, and red blood cells through iron-rich foods and smart pairings.',
      ar: 'حماية نمو الدماغ والطاقة وكريات الدم عبر الأغذية الغنية بالحديد وتحسين امتصاصه.',
    },
    explanation: {
      en: 'Iron deficiency is the most common nutritional deficiency in early childhood and can affect attention, learning, and growth even before anemia appears. Heme iron (meat/fish) absorbs easily; plant iron (lentils/beans) absorbs much better with vitamin C.',
      ar: 'نقص الحديد هو الأكثر شيوعاً في الطفولة المبكرة ويؤثر على التركيز والنمو. الحديد الحيواني (اللحوم والأسماك) سريع الامتصاص، بينما يزداد امتصاص الحديد النباتي (العدس والسبانخ) بوجود فيتامين سي.',
    },
    practicalTips: {
      en: [
        'Pair lentils, beans, or oats with orange slices, strawberries, or tomatoes.',
        'Avoid giving large volumes of cow’s milk (> 500 mL/day) after age 1, which crowds out iron and impairs absorption.',
        'Never serve tea with children’s meals (tannins block iron absorption).',
      ],
      ar: [
        'تقديم العدس أو الفاصوليا مع شرائح البرتقال أو الطماطم أو الفراولة.',
        'تحديد حليب البقر بعد عمر السنة بحد أقصى ٥٠٠ مل يومياً.',
        'عدم تقديم الشاي مع وجبات الأطفال نهائياً لأنه يعيق امتصاص الحديد.',
      ],
    },
    evidenceNote: { en: 'AAP Diagnosis & Prevention of Iron Deficiency in Infants and Young Children.', ar: 'بروتوكول الوقاية من عوز الحديد لدى الأطفال - AAP.' },
    accentBg: '#ffedd5',
  },
  {
    id: 'vitd-calcium',
    category: 'nutrients',
    ageRange: { en: 'Birth – 6 Years', ar: 'الولادة – ٦ سنوات' },
    title: { en: 'Vitamin D and Calcium', ar: 'فيتامين د والكالسيوم' },
    summary: {
      en: 'Essential partners for strong bone mineralization, teeth, and muscle function during rapid growth.',
      ar: 'ثنائي أساسي لبناء عظام قوية وأسنان سليمة ودعم وظائف العضلات أثناء النمو السريع.',
    },
    explanation: {
      en: 'Calcium builds bone structure while Vitamin D enables the gut to absorb calcium. Because food alone rarely provides enough Vitamin D, infants and many children require daily Vitamin D3 supplementation.',
      ar: 'يبني الكالسيوم بنية العظم بينما يمكّن فيتامين د الجسم من امتصاصه. ونظراً لمحدودية فيتامين د في الطعام وحده، يحتاج الرضع وكثير من الأطفال إلى مكمل يومي.',
    },
    practicalTips: {
      en: [
        'Breastfed babies need 400 IU/day Vitamin D; children 1–6 years need 600 IU/day from fortified foods/supplements.',
        'Include plain yogurt, milk/fortified soy milk, cheese, tahini, and broccoli.',
        'Ask your pediatrician before giving high-dose vitamin supplements.',
      ],
      ar: [
        'يحتاج الرضع على حليب الأم ٤٠٠ وحدة دولية من فيتامين د يومياً، ومن عمر ١–٦ سنوات ٦٠٠ وحدة.',
        'إدخال الزبادي والحليب المدعم والجبن والطحينة والبروكلي في الوجبات.',
        'استشارة الطبيب قبل إعطاء جرعات مكملات عالية.',
      ],
    },
    evidenceNote: { en: 'AAP Bone Health & Vitamin D Clinical Report.', ar: 'تقرير صحة العظام وفيتامين د - الأكاديمية الأمريكية لطب الأطفال.' },
    accentBg: '#fef3c7',
  },
  {
    id: 'hydration',
    category: 'nutrients',
    ageRange: { en: '6 Months – 6 Years', ar: '٦ أشهر – ٦ سنوات' },
    title: { en: 'Healthy Hydration', ar: 'الترطيب الصحي وشرب الماء' },
    summary: {
      en: 'Making plain water and age-appropriate milk the go-to drinks while avoiding hidden liquid sugars.',
      ar: 'جعل الماء النقي والحليب المناسب للعمر مشروبات الطفل الأساسية بعيداً عن السكريات السائلة.',
    },
    explanation: {
      en: 'Water supports digestion, temperature regulation, and prevents constipation once solids begin. Sugary juices, sodas, and flavored milks add empty calories and increase tooth decay risk.',
      ar: 'يدعم الماء الهضم وتنظيم الحرارة ويقي من الإمساك بعد بدء الأطعمة. بينما تضيف العصائر المحلاة والمشروبات الغازية سعرات فارغة وتزيد تسوس الأسنان.',
    },
    practicalTips: {
      en: [
        'Use an open cup or straw cup from 6 months onward; phase out bottles by 12–18 months.',
        'Offer water regularly during hot weather and active outdoor play.',
        'Check pale yellow urine as a simple sign of good hydration.',
      ],
      ar: [
        'التدريب على الكوب المفتوح أو بالشفاط من ٦ أشهر وتوديع الزجاجة بعمر ١٢–١٨ شهراً.',
        'تقديم الماء باستمرار أثناء اللعب والأجواء الدافئة.',
        'ملاحظة لون البول الفاتح كمؤشر بسيط على الترطيب الجيد.',
      ],
    },
    evidenceNote: { en: 'AAP / Healthy Eating Research Beverage Consensus.', ar: 'توصيات المشروبات الصحية للأطفال - AAP.' },
    accentBg: '#e0f2fe',
  },
  {
    id: 'healthy-snacks',
    category: 'habits',
    ageRange: { en: '9 Months – 6 Years', ar: '٩ أشهر – ٦ سنوات' },
    title: { en: 'Healthy Snacks', ar: 'الوجبات الخفيفة الصحية' },
    summary: {
      en: 'Treating snacks as "mini-meals" that fill nutrient gaps rather than sugary fillers.',
      ar: 'التعامل مع السناك كوجبة مصغرة تغذي الطفل بدلاً من الحلويات والمقرمشات.',
    },
    explanation: {
      en: 'Toddlers and preschoolers need scheduled snacks between meals to sustain energy. Pairing a fiber/carb source with a protein or healthy fat keeps them satisfied until the next meal.',
      ar: 'يحتاج الأطفال الصغار إلى وجبات خفيفة منتظمة بين الوجبات. دمج مصدر كربوهيدرات أو ألياف مع بروتين أو دهن صحي يمنح شبعاً متوازناً.',
    },
    practicalTips: {
      en: [
        'Pair fruit slices with plain yogurt or smooth nut butter.',
        'Serve soft veggies with hummus or labneh.',
        'Space snacks 2–2.5 hours before meals so kids arrive hungry at dinner.',
      ],
      ar: [
        'دمج شرائح الفاكهة مع الزبادي أو زبدة المكسرات الناعمة.',
        'تقديم الخضار المقطعة مع الحمص أو اللبنة.',
        'إتاحة فاصل ساعتين إلى ساعتين ونصف قبل الوجبة الرئيسية.',
      ],
    },
    evidenceNote: { en: 'AAP Nutrition Handbook.', ar: 'دليل التغذية - الأكاديمية الأمريكية لطب الأطفال.' },
    accentBg: '#e2efd6',
  },
  {
    id: 'food-hygiene',
    category: 'safety',
    ageRange: { en: 'Birth – 6 Years', ar: 'الولادة – ٦ سنوات' },
    title: { en: 'Food Hygiene & Safe Preparation', ar: 'نظافة الغذاء وسلامة التحضير' },
    summary: {
      en: 'Essential kitchen habits that protect young, developing immune systems from foodborne illness.',
      ar: 'ممارسات المطبخ الآمنة التي تحمي مناعة الطفل النامية من التسمم الغذائي.',
    },
    explanation: {
      en: 'Children under 5 are more vulnerable to foodborne pathogens. Clean hands, separate cutting boards for raw meats and produce, thorough cooking temperatures, and prompt refrigeration keep meals safe.',
      ar: 'الأطفال دون الخامسة أكثر عرضة للعدوى المنقولة بالغذاء. غسل اليدين وفصل ألواح التقطيع والطهي الكامل والتبريد السريع تحمي صحتهم.',
    },
    practicalTips: {
      en: [
        'Wash caregiver and child hands with soap before preparing or eating food.',
        'Avoid unpasteurized milk, raw/runny eggs, and raw sprouts for children under 5.',
        'Do not leave cooked baby food at room temperature longer than 2 hours (1 hour in warm weather).',
      ],
      ar: [
        'غسل يدي مقدم الرعاية والطفل بالماء والصابون قبل الأكل والتحضير.',
        'تجنب الحليب غير المبستر والبيض النيء للأطفال دون ٥ سنوات.',
        'عدم ترك الطعام المطهو خارج الثلاجة أكثر من ساعتين (ساعة في الجو الحار).',
      ],
    },
    evidenceNote: { en: 'WHO Five Keys to Safer Food.', ar: 'المفاتيح الخمسة لغذاء أكثر مأمونية - منظمة الصحة العالمية.' },
    accentBg: '#fce7f3',
  },
  {
    id: 'obesity-prevention',
    category: 'habits',
    ageRange: { en: 'Birth – 6 Years', ar: 'الولادة – ٦ سنوات' },
    title: { en: 'Childhood Obesity Prevention', ar: 'الوقاية من سمنة الطفولة' },
    summary: {
      en: 'Shaping lifelong metabolic health early through responsive portions, sleep, movement, and whole foods.',
      ar: 'دعم الوزن الصحي مبكراً عبر التغذية الاستجابية والنوم الكافي والحركة والغذاء الكامل.',
    },
    explanation: {
      en: 'Preventing obesity starts with respecting hunger cues in infancy, avoiding sugary drinks, limiting screen time, ensuring adequate sleep, and offering nourishing foods without restrictive dieting.',
      ar: 'تبدأ الوقاية من احترام شبع الرضيع وتجنب المشروبات السكرية وتقليل الشاشات وضمان النوم الكافي وتقديم طعام مغذٍ دون حميات قاسية.',
    },
    practicalTips: {
      en: [
        'Let your child stop eating when full — never force the "clean plate" rule.',
        'Offer whole fruits instead of fruit juices.',
        'Aim for at least 60 minutes of joyful active movement every day.',
      ],
      ar: [
        'السماح للطفل بالتوقف عند الشبع وعدم إجباره على إنهاء الطبق.',
        'تقديم الفاكهة الكاملة بدلاً من العصائر.',
        'تشجيع ساعة على الأقل من اللعب والحركة الممتعة يومياً.',
      ],
    },
    evidenceNote: { en: 'WHO Ending Childhood Obesity & AAP Clinical Practice Guideline.', ar: 'توصيات منظمة الصحة العالمية و AAP للوقاية من سمنة الأطفال.' },
    accentBg: '#e0f2fe',
  },
  {
    id: 'picky-eating',
    category: 'habits',
    ageRange: { en: '1 – 6 Years', ar: '١ – ٦ سنوات' },
    title: { en: 'Managing Picky Eating', ar: 'التعامل مع انتقائية الطعام' },
    summary: {
      en: 'Calm, proven strategies to expand food variety without dinner-table battles.',
      ar: 'استراتيجيات هادئة وفعالة لتوسيع تقبل الطفل للأطعمة دون صراعات على المائدة.',
    },
    explanation: {
      en: 'Food neophobia (hesitation toward new foods) peaks between 18 months and 4 years. Research shows children may need 10 to 15 calm, zero-pressure exposures to a new food before feeling comfortable tasting it.',
      ar: 'تبلغ رهبة الأطعمة الجديدة ذروتها بين ١٨ شهراً و٤ سنوات. تشير الدراسات إلى أن الطفل قد يحتاج ١٠ إلى ١٥ محاولة عرض هادئة دون ضغط قبل أن يجرّب طعاماً جديداً.',
    },
    practicalTips: {
      en: [
        'Serve one familiar "safe food" alongside small portions of new foods.',
        'Avoid becoming a "short-order cook" making separate meals; stay consistent.',
        'Invite kids to help wash veggies, stir batter, or pick a colorful fruit at the market.',
      ],
      ar: [
        'تقديم طعام مألوف يحبه الطفل بجانب كمية صغيرة جداً من الطعام الجديد.',
        'تجنب تحضير وجبات بديلة منفصلة عند الرفض مع الحفاظ على المرونة الهادئة.',
        'إشراك الطفل في غسل الخضار أو تقليب الطعام لتعزيز فضوله.',
      ],
    },
    evidenceNote: { en: 'Ellyn Satter Division of Responsibility & AAP Feeding Guidance.', ar: 'نموذج تقسيم المسؤوليات الغذائي وإرشادات AAP.' },
    accentBg: '#fef3c7',
  },
  {
    id: 'responsive-feeding',
    category: 'habits',
    ageRange: { en: 'Birth – 6 Years', ar: 'الولادة – ٦ سنوات' },
    title: { en: 'Responsive Feeding', ar: 'التغذية الاستجابية' },
    summary: {
      en: 'Reading and respecting your child’s hunger and fullness signals at every age.',
      ar: 'فهم واحترام إشارات الجوع والشبع لدى الطفل في كل مرحلة عمرية.',
    },
    explanation: {
      en: 'In responsive feeding, parents decide WHAT, WHEN, and WHERE food is served, while the child decides WHETHER and HOW MUCH to eat. Warm, distraction-free meals build self-regulation and trust.',
      ar: 'في التغذية الاستجابية يحدد الأهل نوع الطعام ووقته ومكانه، بينما يقرر الطفل هل يأكل وكم يأكل. الأجواء الهادئة الخالية من المشتتات تبني تنظيماً ذاتياً صحياً.',
    },
    practicalTips: {
      en: [
        'Recognize fullness cues: turning head away, slowing down, pushing spoon gently, or saying "done".',
        'Turn off tablets/TV during meals so kids stay attuned to taste and fullness.',
        'Keep mealtimes pleasant and under 25–30 minutes.',
      ],
      ar: [
        'الانتباه لإشارات الشبع مثل إشاحة الرأس أو إبطاء الأكل أو رفض الملعقة.',
        'إغلاق الشاشات أثناء الطعام ليركز الطفل على المذاق والشبع.',
        'الحفاظ على جو لطيف ومدة وجبة لا تتجاوز ٢٥–٣٠ دقيقة.',
      ],
    },
    evidenceNote: { en: 'WHO / UNICEF Responsive Feeding Framework.', ar: 'إطار التغذية الاستجابية - منظمة الصحة العالمية واليونيسف.' },
    accentBg: '#e2efd6',
  },
  {
    id: 'signs-malnutrition',
    category: 'safety',
    ageRange: { en: 'Birth – 6 Years', ar: 'الولادة – ٦ سنوات' },
    title: { en: 'Recognizing Signs of Malnutrition', ar: 'تمييز علامات سوء التغذية' },
    summary: {
      en: 'Understanding physical and growth-chart warning signs that warrant prompt pediatric evaluation.',
      ar: 'معرفة العلامات الجسدية ومؤشرات النمو التي تستدعي التقييم الطبي المبكر.',
    },
    explanation: {
      en: 'Malnutrition includes both undernutrition (wasting, stunting, underweight, vitamin/mineral deficiencies) and overweight. Consistent growth-chart monitoring by a clinician or nurse catches subtle shifts early.',
      ar: 'يشمل سوء التغذية كلاً من نقص التغذية (الهزال، التقزم، نقص الوزن، عوز الفيتامينات) وزيادة الوزن. المتابعة المنتظمة لمنحنيات النمو تكشف التغيرات مبكراً.',
    },
    practicalTips: {
      en: [
        'Watch for flattening weight or height curves, persistent lethargy, pale inner eyelids, or swelling in feet/face.',
        'Keep up with scheduled well-child visits even when your child seems well.',
        'Never self-prescribe high-dose supplements — consult your pediatrician for labs and dosing.',
      ],
      ar: [
        'مراقبة توقف زيادة الوزن أو الطول أو الخمول المستمر أو الشحوب أو تورم الأطراف.',
        'الالتزام بزيارات متابعة الطفل السليم الدورية.',
        'عدم إعطاء مكملات عالية الجرعة دون تقييم وفحوصات طبية.',
      ],
    },
    evidenceNote: { en: 'WHO Child Growth Standards & IMCI Screening Guidelines.', ar: 'معايير نمو الطفل ومنهجية الفحص المتكامل - منظمة الصحة العالمية.' },
    accentBg: '#ffedd5',
  },
  {
    id: 'healthy-habits',
    category: 'habits',
    ageRange: { en: '1 – 6 Years', ar: '١ – ٦ سنوات' },
    title: { en: 'Developing Healthy Eating Habits', ar: 'بناء عادات أكل صحية مستدامة' },
    summary: {
      en: 'Simple daily routines—regular meal times, joyful variety, and curiosity—that stick for life.',
      ar: 'روتين يومي بسيط من أوقات الطعام المنتظمة والتنويع المبهج يرافق الطفل مدى الحياة.',
    },
    explanation: {
      en: 'Early childhood shapes taste preferences and attitudes toward food. Predictable meals, calm boundaries, and positive language around nourishing foods foster confident, adventurous eaters.',
      ar: 'تشكل الطفولة المبكرة ذائقة الطفل وعلاقته بالطعام. الانتظام في المواعيد والهدوء والحديث الإيجابي عن الطعام تصنع أطفالاً واثقين ومقبلين على التنوع.',
    },
    practicalTips: {
      en: [
        'Talk about how colorful foods help muscles run, eyes see, and brains learn.',
        'Keep a consistent meal & snack schedule.',
        'Celebrate tasting or exploring a food by smell/touch, not just swallowing.',
      ],
      ar: [
        'الحديث بلطف عن فوائد الأطعمة الملونة للعضلات والعينين والذكاء.',
        'الحفاظ على جدول متقارب للوجبات يومياً.',
        'تشجيع خطوات الاستكشاف كاللمس والشم والتذوق دون ضغط.',
      ],
    },
    evidenceNote: { en: 'AAP Bright Futures Nutrition Guidelines.', ar: 'إرشادات التغذية الوقائية للأطفال - AAP.' },
    accentBg: '#e2efd6',
  },
  {
    id: 'family-involvement',
    category: 'habits',
    ageRange: { en: 'Birth – 6 Years', ar: 'الولادة – ٦ سنوات' },
    title: { en: 'Family Involvement in Child Nutrition', ar: 'دور الأسرة ومشاركتها في تغذية الطفل' },
    summary: {
      en: 'Children eat best when they eat together with caring adults modeling joyful, balanced meals.',
      ar: 'يتغذى الأطفال بشكل أفضل حين يشاركون الأسرة مائدة دافئة وقدوة غذائية إيجابية.',
    },
    explanation: {
      en: 'Shared family meals improve vegetable intake, language development, and emotional security. When parents, siblings, and grandparents eat the same nutritious meals together, children naturally imitate them.',
      ar: 'ترفع الوجبات العائلية المشتركة تناول الخضار وتعزز التطور اللغوي والأمان العاطفي، حيث يتعلم الطفل بالقدوة والمحاكاة مع والديه وإخوته.',
    },
    practicalTips: {
      en: [
        'Sit together for at least one shared family meal daily without phones or TV.',
        'Offer kids age-safe prep jobs: tearing lettuce, sprinkling oats, or setting napkins.',
        'Share unified feeding guidelines with grandparents and babysitters.',
      ],
      ar: [
        'الاجتماع على وجبة عائلية واحدة يومياً على الأقل دون هواتف أو تلفاز.',
        'منح الطفل مهاماً بسيطة آمنة مثل غسل الخس أو ترتيب المناديل.',
        'مشاركة الأجداد ومقدمي الرعاية نفس الإرشادات الغذائية المتفق عليها.',
      ],
    },
    evidenceNote: { en: 'UNICEF & AAP Family Mealtimes Evidence Summary.', ar: 'ملخص أدلة الوجبات العائلية - اليونيسف و AAP.' },
    accentBg: '#fce7f3',
  },
];

export const MYTHS_VS_FACTS: MythFactItem[] = [
  {
    id: 'mf-1',
    statement: {
      en: 'A chubby baby is always a healthy baby.',
      ar: 'الطفل الممتلئ (السمين) هو دائماً طفل أكثر صحة.',
    },
    answer: 'myth',
    explanation: {
      en: 'Extra weight does not always mean better health. Healthy growth is evaluated over time using WHO weight-for-age, length/height-for-age, and weight-for-length growth charts alongside developmental milestones.',
      ar: 'زيادة الوزن لا تعني دائماً صحة أفضل. يُقيّم النمو السليم عبر الزمن باستخدام منحنيات منظمة الصحة العالمية للوزن والطول وتناسبهما مع التطور الحركي.',
    },
    takeaway: { en: 'Track balanced growth curves rather than aiming for chubbiness.', ar: 'نراقب توازن منحنى النمو بدلاً من السعي لزيادة الوزن المفرطة.' },
  },
  {
    id: 'mf-2',
    statement: {
      en: 'Honey is safe for newborns and infants under 12 months in small quantities.',
      ar: 'إعطاء القليل من العسل للمولود أو الرضيع دون سنة آمن ومفيد.',
    },
    answer: 'myth',
    explanation: {
      en: 'Honey can contain Clostridium botulinum spores that cause infant botulism—a rare but serious illness—because an infant’s gut under 12 months cannot neutralize them.',
      ar: 'قد يحتوي العسل على أبواغ بكتيريا التسمم السجقي التي لا يستطيع الجهاز الهضمي للرضيع دون ١٢ شهراً مقاومتها، لذا يُمنع تماماً قبل إتمام السنة.',
    },
    takeaway: { en: 'Never give honey (raw or cooked) before 12 months of age.', ar: 'يُمنع العسل تماماً قبل إتمام الطفل ١٢ شهراً.' },
  },
  {
    id: 'mf-3',
    statement: {
      en: 'Whole fruits are generally preferable to fruit juice for young children.',
      ar: 'تقديم الفاكهة الكاملة أفضل عموماً من عصير الفاكهة للأطفال الصغار.',
    },
    answer: 'fact',
    explanation: {
      en: 'Whole fruits retain beneficial dietary fiber, promote chewing, and slow sugar absorption. Fruit juice concentrates sugar without fiber and increases risk of tooth decay and excess calories.',
      ar: 'تحتفظ الفاكهة الكاملة بالألياف المفيدة وتدرب على المضغ وتبطئ امتصاص السكر، بينما يركز العصير السكريات دون ألياف ويزيد خطر تسوس الأسنان.',
    },
    takeaway: { en: 'Avoid juice before 12 months and prioritize whole fruits at every age.', ar: 'تجنب العصير قبل السنة وفضّل الفاكهة الكاملة في كل الأعمار.' },
  },
  {
    id: 'mf-4',
    statement: {
      en: 'Parents should force or pressure children to finish every bite on their plate.',
      ar: 'يجب على الأهل إجبار الطفل أو الضغط عليه لإنهاء كل ما في طبقه.',
    },
    answer: 'myth',
    explanation: {
      en: 'Forcing children to eat overrides their natural fullness cues and increases mealtime anxiety and picky eating. Responsive feeding lets parents choose healthy options while children decide how much to eat.',
      ar: 'إجبار الطفل يعطل إحساسه الطبيعي بالشبع ويزيد النفور وعناد الطعام. في التغذية الاستجابية يختار الأهل الطعام الصحي ويقرر الطفل الكمية.',
    },
    takeaway: { en: 'Trust your child’s appetite signals with responsive feeding.', ar: 'ثق بإشارات الجوع والشبع لدى طفلك عبر التغذية الاستجابية.' },
  },
  {
    id: 'mf-5',
    statement: {
      en: 'Breast milk alone provides all nutritional needs beyond 6 months.',
      ar: 'حليب الأم وحده يكفي لتغطية جميع احتياجات الطفل الغذائية بعد عمر ٦ أشهر.',
    },
    answer: 'myth',
    explanation: {
      en: 'While breast milk remains an invaluable foundation up to 2 years and beyond, after ~6 months babies need iron-rich complementary foods to cover growing iron, zinc, and energy demands.',
      ar: 'رغم أن حليب الأم يظل أساساً قيّماً حتى سنتين وأكثر، يحتاج الطفل بعد ~٦ أشهر إلى أطعمة تكميلية غنية بالحديد والزنك والطاقة.',
    },
    takeaway: { en: 'Start iron-rich complementary foods around 6 months while continuing breastfeeding.', ar: 'ابدأ الأطعمة التكميلية الغنية بالحديد حول ٦ أشهر مع استمرار الرضاعة.' },
  },
  {
    id: 'mf-6',
    statement: {
      en: 'Exclusive breastfeeding for about the first 6 months provides all needed fluids, so healthy babies do not need extra plain water.',
      ar: 'الرضاعة الطبيعية الحصرية خلال أول ٦ أشهر تكفي الطفل ولا يحتاج معها إلى ماء إضافي.',
    },
    answer: 'fact',
    explanation: {
      en: 'Breast milk is ~88% water. Adding plain water before 6 months fills the stomach unnecessarily and can reduce nutrient absorption or milk supply.',
      ar: 'حليب الأم يتكون من نحو ٨٨٪ ماء، وتقديم ماء إضافي قبل ٦ أشهر يملأ المعدة دون فائدة غذائية وقد يقلل الرضاعة.',
    },
    takeaway: { en: 'Hold plain water until complementary foods begin around 6 months.', ar: 'يُؤجل الماء العادي حتى بدء الطعام التكميلي حول ٦ أشهر.' },
  },
  {
    id: 'mf-7',
    statement: {
      en: 'Delaying allergenic foods like egg and peanut until age 3 prevents food allergies.',
      ar: 'تأخير إدخال البيض والفول السوداني حتى عمر ٣ سنوات يقي من الحساسية الغذائية.',
    },
    answer: 'myth',
    explanation: {
      en: 'Current AAP and WHO-aligned pediatric allergy guidelines show that introducing safely prepared allergenic foods (well-cooked egg, thinned peanut paste) around 6 months actually helps reduce allergy risk.',
      ar: 'أثبتت الأدلة الحديثة أن إدخال مسببات الحساسية الشائعة بشكل آمن (كالبيض المطهو وزبدة الفول السوداني المخففة) حول عمر ٦ أشهر يساعد في تقليل خطر الحساسية.',
    },
    takeaway: { en: 'Introduce age-safe allergens around 6 months rather than delaying for years.', ar: 'أدخل مسببات الحساسية بأمان حول ٦ أشهر بدلاً من تأخيرها لسنوات.' },
  },
  {
    id: 'mf-8',
    statement: {
      en: 'Whole nuts, popcorn, and uncut grapes are choking hazards for children under 4 years.',
      ar: 'المكسرات الكاملة والفشار والعنب الكامل تشكل خطر اختناق للأطفال دون ٤ سنوات.',
    },
    answer: 'fact',
    explanation: {
      en: 'Young children have narrow airways and immature grinding molars. Whole nuts, popcorn, hard candies, and round grapes/cherry tomatoes must be avoided or modified (quartered lengthwise, thinned nut butter).',
      ar: 'مجرى التنفس لدى الصغار ضيق وضروس الطحن غير مكتملة؛ لذا يجب تجنب المكسرات الكاملة والفشار وتقطيع العنب طولياً لأرباع.',
    },
    takeaway: { en: 'Modify round foods lengthwise and use smooth thinned nut butters under age 4.', ar: 'قطّع الأطعمة الدائرية طولياً واستخدم زبدة المكسرات المخففة دون سن الرابعة.' },
  },
  {
    id: 'mf-9',
    statement: {
      en: 'Breastfed infants should receive daily Vitamin D supplementation (400 IU) starting shortly after birth.',
      ar: 'يُنصح بإعطاء الرضع المعتمدين على الرضاعة الطبيعية مكمل فيتامين د يومياً (٤٠٠ وحدة دولية).',
    },
    answer: 'fact',
    explanation: {
      en: 'Breast milk naturally contains low levels of Vitamin D, and infants are kept out of direct sunlight. AAP recommends 400 IU/day of Vitamin D drops to support healthy bone mineralization.',
      ar: 'محتوى حليب الأم من فيتامين د منخفض طبيعياً، كما يُجنب الرضع الشمس المباشرة، لذا توصي الجهات الطبية بقطرات ٤٠٠ وحدة يومياً لدعم العظام.',
    },
    takeaway: { en: 'Daily 400 IU Vitamin D drops protect breastfed babies’ bones.', ar: 'قطرات فيتامين د ٤٠٠ وحدة يومياً تحمي عظام الرضع.' },
  },
  {
    id: 'mf-10',
    statement: {
      en: 'Drinking excessive cow’s milk (over 700 mL/day) after age 1 can increase the risk of iron-deficiency anemia.',
      ar: 'شرب كميات مفرطة من حليب البقر بعد عمر السنة قد يزيد خطر فقر الدم بعوز الحديد.',
    },
    answer: 'fact',
    explanation: {
      en: 'Cow’s milk is low in iron, displaces iron-rich solid meals, and its calcium/casein can reduce iron absorption. Keep milk around 2 cups (≤ 480–500 mL) per day after 12 months.',
      ar: 'حليب البقر فقير بالحديد ويُشبع الطفل عن الطعام الغني بالحديد كما يقلل امتصاصه؛ لذا يُنصح بعدم تجاوز كوبين (~٤٨٠–٥٠٠ مل) يومياً.',
    },
    takeaway: { en: 'Cap toddler cow’s milk at ~2 cups/day so solid meals shine.', ar: 'حافظ على حصة الحليب بعد السنة بنحو كوبين يومياً لتناول طعام متوازن.' },
  },
];

export const HEALTHY_RECIPES: HealthyRecipe[] = [
  {
    id: 'rec-1',
    ageStage: '6-8m',
    ageLabel: { en: '6–8 Months', ar: '٦–٨ أشهر' },
    title: { en: 'Iron-Boost Red Lentil & Sweet Potato Mash', ar: 'مهروس العدس الأحمر والبطاطا الحلوة الغني بالحديد' },
    prepMinutes: 20,
    allergens: [],
    ingredients: {
      en: ['2 tbsp rinsed red lentils', '½ small sweet potato, peeled & cubed', '1 tsp tomato paste or chopped ripe tomato (Vitamin C)', '½ tsp extra-virgin olive oil', 'Water or low-sodium broth'],
      ar: ['ملعقتان كبيرتان عدس أحمر مغسول', 'نصف حبة بطاطا حلوة مقشرة ومقطعة', 'ملعقة صغيرة طماطم ناضجة مفرومة (فيتامين سي)', 'نصف ملعقة صغيرة زيت زيتون بكر', 'ماء للطبخ'],
    },
    steps: {
      en: ['Simmer lentils, sweet potato, and tomato in water for 15 minutes until completely soft.', 'Mash smoothly with a fork or blend lightly, stir in olive oil, and cool before serving.'],
      ar: ['يُطهى العدس مع البطاطا الحلوة والطماطم في الماء لمدة ١٥ دقيقة حتى النضج الكامل.', 'يُهرس بالشوكة أو يُخلط حسب قوام الطفل، ويُضاف زيت الزيتون بعد التبريد.'],
    },
    nutritionHighlight: { en: 'Plant iron paired with Vitamin C for optimal absorption + Vitamin A.', ar: 'حديد نباتي مقترن بفيتامين سي لرفع الامتصاص مع فيتامين أ.' },
  },
  {
    id: 'rec-2',
    ageStage: '9-11m',
    ageLabel: { en: '9–11 Months', ar: '٩–١١ شهراً' },
    title: { en: 'Soft Broccoli & Egg Mini Omelet Strips', ar: 'شرائح عجة البيض والبروكلي الطرية' },
    prepMinutes: 12,
    allergens: ['egg'],
    ingredients: {
      en: ['1 whole egg', '2 tbsp finely minced steamed broccoli', '1 tbsp milk or water', '½ tsp olive oil'],
      ar: ['بيضة كاملة', 'ملعقتان كبيرتان بروكلي مطهو ومفروم ناعماً', 'ملعقة كبيرة حليب أو ماء', 'نصف ملعقة صغيرة زيت زيتون'],
    },
    steps: {
      en: ['Whisk egg with milk/water and fold in finely minced soft broccoli.', 'Cook over low heat until completely set with no runny parts; slice into baby-fist finger strips.'],
      ar: ['تُخفق البيضة مع الحليب ويُضاف البروكلي المفروم.', 'تُطهى على نار هادئة حتى تمام النضج ثم تُقطع لشرائح طولية مناسبة لقبضة الطفل.'],
    },
    nutritionHighlight: { en: 'Choline & protein for brain growth + gentle finger-food practice.', ar: 'الكولين والبروتين لنمو الدماغ مع تدريب مثالي على أطعمة الأصابع.' },
  },
  {
    id: 'rec-3',
    ageStage: '12-23m',
    ageLabel: { en: '12–23 Months', ar: '١٢–٢٣ شهراً' },
    title: { en: 'Creamy Avocado, Chickpea & Yogurt Dip Bowl', ar: 'طبق غموس الأفوكادو والحمص والزبادي' },
    prepMinutes: 10,
    allergens: ['dairy', 'sesame'],
    ingredients: {
      en: ['½ ripe avocado', '3 tbsp cooked soft chickpeas (skins removed)', '2 tbsp plain full-fat yogurt', '½ tsp lemon juice + optional ½ tsp tahini'],
      ar: ['نصف حبة أفوكادو ناضجة', '٣ ملاعق كبيرة حمص مسلوق طري', 'ملعقتان كبيرتان زبادي كامل الدسم', 'نصف ملعقة عصير ليمون مع نصف ملعقة طحينة (اختياري)'],
    },
    steps: {
      en: ['Mash avocado and chickpeas smoothly, then swirl in yogurt and lemon.', 'Serve with soft whole-wheat pita strips or steamed carrot sticks.'],
      ar: ['يُهرس الأفوكادو والحمص ناعماً ويُخلط مع الزبادي والليمون.', 'يُقدم مع شرائح خبز قمح كامل طري أو أصابع جزر مطهوة.'],
    },
    nutritionHighlight: { en: 'Healthy monounsaturated fats, calcium, plant protein, and fiber.', ar: 'دهون صحية أحادية غير مشبعة وكالسيوم وبروتين نباتي وألياف.' },
  },
  {
    id: 'rec-4',
    ageStage: '2-3y',
    ageLabel: { en: '2–6 Years', ar: '٢–٦ سنوات' },
    title: { en: 'Rainbow Salmon & Quinoa Power Bites', ar: 'كرات السلمون والكينوا الملونة' },
    prepMinutes: 25,
    allergens: ['fish', 'egg', 'wheat'],
    ingredients: {
      en: ['120g cooked flaked salmon (boneless)', '½ cup cooked quinoa', '¼ cup finely grated zucchini & carrot', '1 egg + 2 tbsp whole-wheat breadcrumbs'],
      ar: ['١٢٠ غرام سمك سلمون مطهو وخالٍ من الشوك', 'نصف كوب كينوا مطهوة', 'ربع كوب كوسا وجزر مبشور ناعماً', 'بيضة + ملعقتان كبيرتان بقسماط قمح كامل'],
    },
    steps: {
      en: ['Mix all ingredients gently into small soft patties.', 'Bake at 190°C (375°F) for 15–18 minutes until golden and cooked through.'],
      ar: ['تُخلط المكونات وتُشكل أقراصاً صغيرة طرية.', 'تُخبز في الفرن على حرارة ١٩٠°م لمدة ١٥–١٨ دقيقة حتى تنضج تماماً.'],
    },
    nutritionHighlight: { en: 'Rich in DHA Omega-3, iron, zinc, and colorful vegetables.', ar: 'غنية بأوميغا ٣ (DHA) والحديد والزنك والخضار.' },
  },
];

export const SCIENTIFIC_REFERENCES = [
  {
    id: 'who-iycf',
    nameEn: 'World Health Organization (WHO) – Infant and Young Child Feeding & Complementary Feeding Guidelines',
    nameAr: 'منظمة الصحة العالمية (WHO) – إرشادات تغذية الرضع وصغار الأطفال والتغذية التكميلية',
    url: 'https://www.who.int/health-topics/infant-and-young-child-feeding',
  },
  {
    id: 'aap-nutrition',
    nameEn: 'American Academy of Pediatrics (AAP) – Pediatric Nutrition & Infant Feeding Policies',
    nameAr: 'الأكاديمية الأمريكية لطب الأطفال (AAP) – سياسات تغذية الرضع والأطفال',
    url: 'https://www.aap.org/en/patient-care/healthy-active-living-for-families/infant-food-and-feeding/',
  },
  {
    id: 'unicef-nutrition',
    nameEn: 'UNICEF – Early Childhood Nutrition & Maternal-Child Care',
    nameAr: 'منظمة اليونيسف (UNICEF) – تغذية الطفولة المبكرة ورعاية الأم والطفل',
    url: 'https://www.unicef.org/nutrition/early-childhood-nutrition',
  },
  {
    id: 'jme-2023',
    nameEn: 'WHO / UNICEF / World Bank Group – Joint Child Malnutrition Estimates (2023 Edition)',
    nameAr: 'التقديرات المشتركة لسوء تغذية الأطفال (منظمة الصحة العالمية / اليونيسف / البنك الدولي – إصدار ٢٠٢٣)',
    url: 'https://www.who.int/teams/nutrition-and-food-safety/monitoring-nutritional-status-and-food-safety-and-events/joint-child-malnutrition-estimates',
  },
  {
    id: 'who-growth',
    nameEn: 'World Health Organization (WHO) – Child Growth Standards (0–5 Years & Reference 5–19 Years)',
    nameAr: 'منظمة الصحة العالمية (WHO) – معايير نمو الطفل ومنحنيات النمو المرجعية',
    url: 'https://www.who.int/tools/child-growth-standards',
  },
];
