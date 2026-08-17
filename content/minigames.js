/**
 * Content for every mini-game. All of it is bilingual; the server picks an
 * entry at random when a mini-game tile is opened and hands the client only
 * the language it needs.
 */

/** Emoji Formula — decode the concept behind the emoji equation. Correct answer first. */
export const emojiFormulas = [
  {
    emoji: '🧪 + 💧 → ?',
    en: { c: ['A chemical solution', 'A rainstorm', 'A swimming pool', 'A water bill'] },
    ar: { c: ['محلول كيميائي', 'عاصفة مطرية', 'حوض سباحة', 'فاتورة المياه'] },
  },
  {
    emoji: '🌞 + 🌱 + 💧 → ?',
    en: { c: ['Photosynthesis', 'Evaporation', 'Erosion', 'Fermentation'] },
    ar: { c: ['التمثيل الضوئي', 'التبخّر', 'التعرية', 'التخمّر'] },
  },
  {
    emoji: '🌍 + 🌑 + ☀️ → ?',
    en: { c: ['A lunar eclipse', 'A meteor shower', 'A solstice', 'An aurora'] },
    ar: { c: ['خسوف القمر', 'زخّة شهب', 'الانقلاب الشمسي', 'الشفق القطبي'] },
  },
  {
    emoji: '🧬 + ✂️ → ?',
    en: { c: ['Gene editing', 'Cloning a sheep', 'A blood test', 'A vaccine'] },
    ar: { c: ['تعديل الجينات', 'استنساخ نعجة', 'تحليل دم', 'لقاح'] },
  },
  {
    emoji: '🍇 + ⏳ → 🍷',
    en: { c: ['Fermentation', 'Distillation', 'Filtration', 'Pasteurisation'] },
    ar: { c: ['التخمّر', 'التقطير', 'الترشيح', 'البسترة'] },
  },
  {
    emoji: '☁️ + ❄️ + 🏔️ → ?',
    en: { c: ['A glacier', 'A geyser', 'A tsunami', 'A sand dune'] },
    ar: { c: ['نهر جليدي', 'نافورة حارة', 'تسونامي', 'كثيب رملي'] },
  },
  {
    emoji: '🔋 + 🧲 → ?',
    en: { c: ['An electromagnet', 'A telescope', 'A microscope', 'A barometer'] },
    ar: { c: ['مغناطيس كهربائي', 'تلسكوب', 'مجهر', 'باروميتر'] },
  },
  {
    emoji: '🐛 + 🛏️ → 🦋',
    en: { c: ['Metamorphosis', 'Migration', 'Hibernation', 'Camouflage'] },
    ar: { c: ['التحوّل الكامل', 'الهجرة', 'البيات الشتوي', 'التمويه'] },
  },
  {
    emoji: '📈 + 💵 + 📉 → ?',
    en: { c: ['A stock market', 'A bank vault', 'A tax return', 'A shopping mall'] },
    ar: { c: ['سوق الأسهم', 'خزنة بنك', 'إقرار ضريبي', 'مركز تسوّق'] },
  },
  {
    emoji: '🌊 + 🌕 → ?',
    en: { c: ['The tides', 'A hurricane', 'A whirlpool', 'A waterfall'] },
    ar: { c: ['المدّ والجزر', 'إعصار', 'دوّامة', 'شلال'] },
  },
  {
    emoji: '⚡ + ☁️ → ?',
    en: { c: ['Lightning', 'A rainbow', 'Fog', 'Hail'] },
    ar: { c: ['البرق', 'قوس قزح', 'الضباب', 'البَرَد'] },
  },
  {
    emoji: '🕌 + 📚 + ✍️ → ?',
    en: { c: ['The Islamic Golden Age', 'The Industrial Revolution', 'The Space Race', 'The Renaissance'] },
    ar: { c: ['العصر الذهبي الإسلامي', 'الثورة الصناعية', 'سباق الفضاء', 'عصر النهضة'] },
  },
];

/** Word Scramble — the client renders the letters as shuffled tiles. */
export const scrambleWords = [
  { en: { word: 'GRAVITY', hint: 'It keeps your feet on the ground' }, ar: { word: 'جاذبية', hint: 'تبقيك على الأرض' } },
  { en: { word: 'PYRAMID', hint: 'A giant tomb in the desert' }, ar: { word: 'هرم', hint: 'مقبرة عملاقة في الصحراء' } },
  { en: { word: 'OXYGEN', hint: 'You breathe it in' }, ar: { word: 'أكسجين', hint: 'تتنفّسه' } },
  { en: { word: 'VOLCANO', hint: 'A mountain that erupts' }, ar: { word: 'بركان', hint: 'جبل يثور' } },
  { en: { word: 'GALAXY', hint: 'Billions of stars together' }, ar: { word: 'مجرة', hint: 'مليارات النجوم معًا' } },
  { en: { word: 'COMPASS', hint: 'It always points north' }, ar: { word: 'بوصلة', hint: 'تشير دائمًا إلى الشمال' } },
  { en: { word: 'DIAMOND', hint: 'The hardest natural gem' }, ar: { word: 'ألماس', hint: 'أصلب حجر كريم طبيعي' } },
  { en: { word: 'DESERT', hint: 'Sand, sun and very little rain' }, ar: { word: 'صحراء', hint: 'رمل وشمس ومطر نادر' } },
  { en: { word: 'LIBRARY', hint: 'Where books live' }, ar: { word: 'مكتبة', hint: 'حيث تعيش الكتب' } },
  { en: { word: 'PLANET', hint: 'It orbits a star' }, ar: { word: 'كوكب', hint: 'يدور حول نجم' } },
  { en: { word: 'CIRCUIT', hint: 'Electricity travels around it' }, ar: { word: 'دارة', hint: 'تسري فيها الكهرباء' } },
  { en: { word: 'HARVEST', hint: 'The farmer’s reward in autumn' }, ar: { word: 'حصاد', hint: 'مكافأة المزارع في الخريف' } },
  { en: { word: 'MUSEUM', hint: 'History behind glass' }, ar: { word: 'متحف', hint: 'التاريخ خلف الزجاج' } },
  { en: { word: 'JOURNEY', hint: 'A long trip from here to there' }, ar: { word: 'رحلة', hint: 'سفر طويل من هنا إلى هناك' } },
  { en: { word: 'MAGNET', hint: 'It pulls iron closer' }, ar: { word: 'مغناطيس', hint: 'يجذب الحديد' } },
  { en: { word: 'CAMEL', hint: 'The ship of the desert' }, ar: { word: 'جمل', hint: 'سفينة الصحراء' } },
];

/** Odd One Out — the odd item is always index 0 here; the client shuffles. */
export const oddOneOut = [
  {
    en: { items: ['Whale', 'Shark', 'Tuna', 'Salmon'], reason: 'The whale is a mammal, the rest are fish' },
    ar: { items: ['الحوت', 'القرش', 'التونة', 'السلمون'], reason: 'الحوت من الثدييات والبقية أسماك' },
  },
  {
    en: { items: ['Tomato', 'Carrot', 'Potato', 'Onion'], reason: 'The tomato is a fruit; the others grow underground' },
    ar: { items: ['الطماطم', 'الجزر', 'البطاطس', 'البصل'], reason: 'الطماطم ثمرة، والبقية تنمو تحت الأرض' },
  },
  {
    en: { items: ['Mercury', 'Europa', 'Titan', 'Ganymede'], reason: 'Mercury is a planet, the rest are moons' },
    ar: { items: ['عطارد', 'يوروبا', 'تيتان', 'غانيميد'], reason: 'عطارد كوكب والبقية أقمار' },
  },
  {
    en: { items: ['Hammer', 'Python', 'Java', 'Ruby'], reason: 'Hammer is not a programming language' },
    ar: { items: ['مطرقة', 'بايثون', 'جافا', 'روبي'], reason: 'المطرقة ليست لغة برمجة' },
  },
  {
    en: { items: ['Casablanca', 'Cairo', 'Beirut', 'Amman'], reason: 'Casablanca is not a capital city; the others are' },
    ar: { items: ['الدار البيضاء', 'القاهرة', 'بيروت', 'عمّان'], reason: 'الدار البيضاء ليست عاصمة، بينما البقية عواصم' },
  },
  {
    en: { items: ['Diamond', 'Ruby', 'Emerald', 'Granite'], reason: 'Granite is a rock, not a gemstone' },
    ar: { items: ['الغرانيت', 'الياقوت', 'الزمرد', 'الألماس'], reason: 'الغرانيت صخر وليس حجرًا كريمًا' },
  },
  {
    en: { items: ['Arabic', 'Hebrew', 'Amharic', 'Finnish'], reason: 'Finnish is not a Semitic language' },
    ar: { items: ['الفنلندية', 'العربية', 'العبرية', 'الأمهرية'], reason: 'الفنلندية ليست لغة سامية' },
  },
  {
    en: { items: ['Bat', 'Eagle', 'Sparrow', 'Falcon'], reason: 'The bat is a mammal, the rest are birds' },
    ar: { items: ['الخفاش', 'النسر', 'العصفور', 'الصقر'], reason: 'الخفاش من الثدييات والبقية طيور' },
  },
  {
    en: { items: ['Copper', 'Oxygen', 'Iron', 'Zinc'], reason: 'Oxygen is a gas, the others are metals' },
    ar: { items: ['الأكسجين', 'النحاس', 'الحديد', 'الزنك'], reason: 'الأكسجين غاز والبقية فلزات' },
  },
  {
    en: { items: ['Triangle', 'Sphere', 'Square', 'Pentagon'], reason: 'The sphere is 3D, the others are 2D shapes' },
    ar: { items: ['الكرة', 'المثلث', 'المربع', 'الخماسي'], reason: 'الكرة مجسّم والبقية أشكال مستوية' },
  },
  {
    en: { items: ['Nile', 'Sahara', 'Amazon', 'Danube'], reason: 'The Sahara is a desert, the rest are rivers' },
    ar: { items: ['الصحراء الكبرى', 'النيل', 'الأمازون', 'الدانوب'], reason: 'الصحراء الكبرى صحراء والبقية أنهار' },
  },
  {
    en: { items: ['Violin', 'Trumpet', 'Cello', 'Oud'], reason: 'The trumpet is brass, the rest are string instruments' },
    ar: { items: ['البوق', 'الكمان', 'التشيلو', 'العود'], reason: 'البوق آلة نفخ نحاسية والبقية آلات وترية' },
  },
];

/**
 * True/False Streak — five statements are drawn at random for each run and
 * climb the 50 → 75 → 100 → 150 → 200 ladder.
 */
export const trueFalse = [
  { en: 'The Great Wall of China is visible to the naked eye from the Moon.', ar: 'سور الصين العظيم مرئي بالعين المجردة من القمر.', t: false },
  { en: 'Bananas are botanically classified as berries.', ar: 'الموز يُصنَّف نباتيًا ضمن التوتيات.', t: true },
  { en: 'Lightning never strikes the same place twice.', ar: 'الصاعقة لا تضرب المكان نفسه مرتين.', t: false },
  { en: 'The Sahara is larger than Brazil in area.', ar: 'الصحراء الكبرى أكبر من البرازيل مساحة.', t: true },
  { en: 'Sound travels faster in water than in air.', ar: 'الصوت ينتقل في الماء أسرع منه في الهواء.', t: true },
  { en: 'Humans have five senses and no more.', ar: 'للإنسان خمس حواس فقط لا غير.', t: false },
  { en: 'Venus is the hottest planet in the Solar System.', ar: 'الزهرة أشدّ كواكب المجموعة الشمسية حرارة.', t: true },
  { en: 'Goldfish have a memory of only three seconds.', ar: 'ذاكرة سمكة الزينة الذهبية ثلاث ثوانٍ فقط.', t: false },
  { en: 'Arabic is written from right to left.', ar: 'تُكتب اللغة العربية من اليمين إلى اليسار.', t: true },
  { en: 'An octopus has blue blood.', ar: 'دم الأخطبوط أزرق اللون.', t: true },
  { en: 'The Eiffel Tower can be more than 15 cm taller in summer.', ar: 'قد يزيد ارتفاع برج إيفل أكثر من 15 سم في الصيف.', t: true },
  { en: 'Mount Everest is the tallest mountain measured from its base.', ar: 'جبل إيفرست هو الأطول إذا قيس من قاعدته.', t: false },
  { en: 'Honey can stay edible for thousands of years.', ar: 'يمكن أن يبقى العسل صالحًا للأكل آلاف السنين.', t: true },
  { en: 'The human heart has three chambers.', ar: 'القلب البشري يتكوّن من ثلاث حجرات.', t: false },
  { en: 'Antarctica is technically a desert.', ar: 'القارة القطبية الجنوبية تُعدّ صحراء تقنيًا.', t: true },
  { en: 'Sharks are mammals.', ar: 'أسماك القرش من الثدييات.', t: false },
  { en: 'Light from the Sun takes over an hour to reach Earth.', ar: 'يستغرق ضوء الشمس أكثر من ساعة للوصول إلى الأرض.', t: false },
  { en: 'There are more trees on Earth than stars in the Milky Way.', ar: 'عدد الأشجار على الأرض أكبر من عدد نجوم مجرّتنا.', t: true },
  { en: 'Camels store water in their humps.', ar: 'يخزّن الجمل الماء في سنامه.', t: false },
  { en: 'The Dead Sea is the lowest land elevation on Earth.', ar: 'البحر الميت أخفض بقعة يابسة على سطح الأرض.', t: true },
];

/**
 * Higher or Lower — the first quantity is shown, the team guesses whether the
 * second is higher or lower. Values are approximate, real-world figures.
 */
export const higherLower = [
  {
    en: { a: 'Height of the Eiffel Tower', b: 'Height of the Burj Khalifa', unit: 'metres' },
    ar: { a: 'ارتفاع برج إيفل', b: 'ارتفاع برج خليفة', unit: 'متر' },
    av: 330, bv: 828,
  },
  {
    en: { a: 'Population of Egypt', b: 'Population of Morocco', unit: 'million people' },
    ar: { a: 'عدد سكان مصر', b: 'عدد سكان المغرب', unit: 'مليون نسمة' },
    av: 112, bv: 37,
  },
  {
    en: { a: 'Length of the Nile', b: 'Length of the Amazon', unit: 'km' },
    ar: { a: 'طول نهر النيل', b: 'طول نهر الأمازون', unit: 'كم' },
    av: 6650, bv: 6400,
  },
  {
    en: { a: 'Boiling point of water', b: 'Melting point of iron', unit: '°C' },
    ar: { a: 'درجة غليان الماء', b: 'درجة انصهار الحديد', unit: '°م' },
    av: 100, bv: 1538,
  },
  {
    en: { a: 'Number of bones in an adult', b: 'Number of bones in a newborn', unit: 'bones' },
    ar: { a: 'عدد عظام الإنسان البالغ', b: 'عدد عظام المولود الجديد', unit: 'عظمة' },
    av: 206, bv: 300,
  },
  {
    en: { a: 'Top speed of a cheetah', b: 'Top speed of a peregrine falcon in a dive', unit: 'km/h' },
    ar: { a: 'أقصى سرعة للفهد الصياد', b: 'أقصى سرعة لصقر الشاهين أثناء الانقضاض', unit: 'كم/س' },
    av: 110, bv: 320,
  },
  {
    en: { a: 'Number of countries in Africa', b: 'Number of countries in Europe', unit: 'countries' },
    ar: { a: 'عدد دول أفريقيا', b: 'عدد دول أوروبا', unit: 'دولة' },
    av: 54, bv: 44,
  },
  {
    en: { a: 'Distance from Earth to the Moon', b: 'Circumference of the Earth', unit: 'thousand km' },
    ar: { a: 'المسافة من الأرض إلى القمر', b: 'محيط الأرض', unit: 'ألف كم' },
    av: 384, bv: 40,
  },
  {
    en: { a: 'Weight of an adult blue whale’s tongue', b: 'Weight of an average car', unit: 'kg' },
    ar: { a: 'وزن لسان الحوت الأزرق البالغ', b: 'وزن سيارة متوسطة', unit: 'كجم' },
    av: 2700, bv: 1500,
  },
  {
    en: { a: 'Age of the pyramids of Giza', b: 'Age of Stonehenge', unit: 'years' },
    ar: { a: 'عمر أهرامات الجيزة', b: 'عمر ستونهنج', unit: 'سنة' },
    av: 4500, bv: 5000,
  },
  {
    en: { a: 'Number of letters in the Arabic alphabet', b: 'Number of letters in the English alphabet', unit: 'letters' },
    ar: { a: 'عدد حروف الأبجدية العربية', b: 'عدد حروف الأبجدية الإنجليزية', unit: 'حرف' },
    av: 28, bv: 26,
  },
  {
    en: { a: 'Depth of the Mariana Trench', b: 'Height of Mount Everest', unit: 'metres' },
    ar: { a: 'عمق خندق ماريانا', b: 'ارتفاع جبل إيفرست', unit: 'متر' },
    av: 10935, bv: 8849,
  },
];

/**
 * Countdown Chain — name eight things that fit the prompt before the buzzer.
 * `examples` is shown on the reveal screen so nobody argues with the scorer.
 */
export const countdownChains = [
  {
    en: { prompt: 'Name 8 planets or dwarf planets of the Solar System', examples: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto, Ceres' },
    ar: { prompt: 'اذكر 8 كواكب أو كواكب قزمة في المجموعة الشمسية', examples: 'عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس، نبتون، بلوتو، سيريس' },
  },
  {
    en: { prompt: 'Name 8 countries in Africa', examples: 'Egypt, Morocco, Nigeria, Kenya, Sudan, Algeria, Ghana, Tunisia, Ethiopia…' },
    ar: { prompt: 'اذكر 8 دول في أفريقيا', examples: 'مصر، المغرب، نيجيريا، كينيا، السودان، الجزائر، غانا، تونس، إثيوبيا…' },
  },
  {
    en: { prompt: 'Name 8 chemical elements', examples: 'Hydrogen, Helium, Carbon, Oxygen, Iron, Gold, Neon, Sodium…' },
    ar: { prompt: 'اذكر 8 عناصر كيميائية', examples: 'الهيدروجين، الهيليوم، الكربون، الأكسجين، الحديد، الذهب، النيون، الصوديوم…' },
  },
  {
    en: { prompt: 'Name 8 musical instruments', examples: 'Piano, violin, oud, guitar, drum, flute, trumpet, qanun…' },
    ar: { prompt: 'اذكر 8 آلات موسيقية', examples: 'البيانو، الكمان، العود، الغيتار، الطبل، الناي، البوق، القانون…' },
  },
  {
    en: { prompt: 'Name 8 capital cities', examples: 'Cairo, Paris, Tokyo, Riyadh, Rome, Nairobi, Amman, Ottawa…' },
    ar: { prompt: 'اذكر 8 عواصم دول', examples: 'القاهرة، باريس، طوكيو، الرياض، روما، نيروبي، عمّان، أوتاوا…' },
  },
  {
    en: { prompt: 'Name 8 things you would find in a kitchen', examples: 'Fridge, oven, knife, spoon, kettle, pan, sink, blender…' },
    ar: { prompt: 'اذكر 8 أشياء تجدها في المطبخ', examples: 'الثلاجة، الفرن، السكين، الملعقة، الغلاية، المقلاة، الحوض، الخلاط…' },
  },
  {
    en: { prompt: 'Name 8 sports played with a ball', examples: 'Football, basketball, tennis, volleyball, cricket, golf, handball, rugby…' },
    ar: { prompt: 'اذكر 8 رياضات تُلعب بالكرة', examples: 'كرة القدم، السلة، التنس، الطائرة، الكريكيت، الغولف، اليد، الرجبي…' },
  },
  {
    en: { prompt: 'Name 8 animals that live in the desert', examples: 'Camel, fennec fox, scorpion, oryx, jerboa, viper, gecko, hyena…' },
    ar: { prompt: 'اذكر 8 حيوانات تعيش في الصحراء', examples: 'الجمل، ثعلب الفنك، العقرب، المها، اليربوع، الأفعى، الوزغ، الضبع…' },
  },
  {
    en: { prompt: 'Name 8 programming languages', examples: 'Python, JavaScript, Java, C, C++, Go, Rust, Ruby…' },
    ar: { prompt: 'اذكر 8 لغات برمجة', examples: 'بايثون، جافاسكريبت، جافا، سي، سي++، جو، رَست، روبي…' },
  },
  {
    en: { prompt: 'Name 8 fruits', examples: 'Apple, banana, mango, date, fig, grape, orange, pomegranate…' },
    ar: { prompt: 'اذكر 8 أنواع من الفواكه', examples: 'التفاح، الموز، المانجو، التمر، التين، العنب، البرتقال، الرمان…' },
  },
];

/** Rapid Fire — short questions, three options each, 50 points per correct answer. */
export const rapidFire = [
  { en: { q: 'Capital of France?', c: ['Paris', 'Lyon', 'Nice'] }, ar: { q: 'عاصمة فرنسا؟', c: ['باريس', 'ليون', 'نيس'] } },
  { en: { q: 'How many days in a week?', c: ['7', '5', '10'] }, ar: { q: 'كم يومًا في الأسبوع؟', c: ['7', '5', '10'] } },
  { en: { q: 'Symbol for iron?', c: ['Fe', 'Ir', 'In'] }, ar: { q: 'رمز الحديد؟', c: ['Fe', 'Ir', 'In'] } },
  { en: { q: 'Largest ocean?', c: ['Pacific', 'Atlantic', 'Indian'] }, ar: { q: 'أكبر محيط؟', c: ['الهادئ', 'الأطلسي', 'الهندي'] } },
  { en: { q: '9 × 6 = ?', c: ['54', '56', '48'] }, ar: { q: '9 × 6 = ؟', c: ['54', '56', '48'] } },
  { en: { q: 'Colour of an emerald?', c: ['Green', 'Red', 'Blue'] }, ar: { q: 'لون الزمرد؟', c: ['أخضر', 'أحمر', 'أزرق'] } },
  { en: { q: 'Fastest land animal?', c: ['Cheetah', 'Lion', 'Horse'] }, ar: { q: 'أسرع حيوان بري؟', c: ['الفهد الصياد', 'الأسد', 'الحصان'] } },
  { en: { q: 'How many sides has a cube?', c: ['6', '8', '4'] }, ar: { q: 'كم وجهًا للمكعّب؟', c: ['6', '8', '4'] } },
  { en: { q: 'Which is a primary colour?', c: ['Blue', 'Orange', 'Purple'] }, ar: { q: 'أي لون أساسي؟', c: ['الأزرق', 'البرتقالي', 'البنفسجي'] } },
  { en: { q: 'Where is the Colosseum?', c: ['Rome', 'Athens', 'Cairo'] }, ar: { q: 'أين يقع الكولوسيوم؟', c: ['روما', 'أثينا', 'القاهرة'] } },
  { en: { q: 'Freezing point of water (°C)?', c: ['0', '32', '100'] }, ar: { q: 'درجة تجمّد الماء (°م)؟', c: ['0', '32', '100'] } },
  { en: { q: 'Which planet has rings?', c: ['Saturn', 'Mercury', 'Venus'] }, ar: { q: 'أي كوكب له حلقات؟', c: ['زحل', 'عطارد', 'الزهرة'] } },
  { en: { q: 'Largest continent?', c: ['Asia', 'Africa', 'Europe'] }, ar: { q: 'أكبر قارة؟', c: ['آسيا', 'أفريقيا', 'أوروبا'] } },
  { en: { q: 'How many continents?', c: ['7', '5', '6'] }, ar: { q: 'كم عدد القارات؟', c: ['7', '5', '6'] } },
  { en: { q: 'Currency of the UK?', c: ['Pound', 'Euro', 'Dollar'] }, ar: { q: 'عملة المملكة المتحدة؟', c: ['الجنيه', 'اليورو', 'الدولار'] } },
  { en: { q: 'What does the heart pump?', c: ['Blood', 'Air', 'Water'] }, ar: { q: 'ماذا يضخّ القلب؟', c: ['الدم', 'الهواء', 'الماء'] } },
  { en: { q: 'Half of 250?', c: ['125', '150', '110'] }, ar: { q: 'نصف 250؟', c: ['125', '150', '110'] } },
  { en: { q: 'Which is a gas?', c: ['Helium', 'Copper', 'Granite'] }, ar: { q: 'أيّها غاز؟', c: ['الهيليوم', 'النحاس', 'الغرانيت'] } },
  { en: { q: 'Number of players in a basketball team on court?', c: ['5', '6', '7'] }, ar: { q: 'كم لاعبًا لفريق السلة داخل الملعب؟', c: ['5', '6', '7'] } },
  { en: { q: 'The Red Sea borders which continent pair?', c: ['Africa & Asia', 'Asia & Europe', 'Africa & Europe'] }, ar: { q: 'البحر الأحمر يفصل بين أي قارتين؟', c: ['أفريقيا وآسيا', 'آسيا وأوروبا', 'أفريقيا وأوروبا'] } },
  { en: { q: 'Which shape has three sides?', c: ['Triangle', 'Square', 'Hexagon'] }, ar: { q: 'أي شكل له ثلاثة أضلاع؟', c: ['المثلث', 'المربع', 'السداسي'] } },
  { en: { q: 'What is H₂O?', c: ['Water', 'Salt', 'Sugar'] }, ar: { q: 'ما هو H₂O؟', c: ['الماء', 'الملح', 'السكر'] } },
  { en: { q: 'Largest desert in Africa?', c: ['Sahara', 'Kalahari', 'Namib'] }, ar: { q: 'أكبر صحراء في أفريقيا؟', c: ['الصحراء الكبرى', 'كالاهاري', 'ناميب'] } },
  { en: { q: 'How many minutes in two hours?', c: ['120', '100', '90'] }, ar: { q: 'كم دقيقة في ساعتين؟', c: ['120', '100', '90'] } },
];
