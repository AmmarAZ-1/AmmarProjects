/**
 * Category pack: the hard sciences.
 *
 * Question shape:
 *   { en: { q, c: [4 choices] }, ar: { q, c: [4 choices] }, a: <index of correct choice> }
 * The choice arrays must stay in the same order across languages so `a` is valid for both.
 */

export default [
  {
    id: 'science',
    icon: '🔬',
    color: '#38bdf8',
    name: { en: 'General Science', ar: 'العلوم العامة' },
    easy: [
      {
        en: { q: 'What is the chemical formula for water?', c: ['H₂O', 'CO₂', 'O₂', 'NaCl'] },
        ar: { q: 'ما الصيغة الكيميائية للماء؟', c: ['H₂O', 'CO₂', 'O₂', 'NaCl'] },
        a: 0,
      },
      {
        en: { q: 'Which planet is known as the Red Planet?', c: ['Mars', 'Venus', 'Jupiter', 'Mercury'] },
        ar: { q: 'أي كوكب يُعرف بالكوكب الأحمر؟', c: ['المريخ', 'الزهرة', 'المشتري', 'عطارد'] },
        a: 0,
      },
      {
        en: { q: 'Which gas do plants absorb from the air to make food?', c: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'] },
        ar: { q: 'ما الغاز الذي تمتصه النباتات من الهواء لصنع غذائها؟', c: ['ثاني أكسيد الكربون', 'الأكسجين', 'النيتروجين', 'الهيليوم'] },
        a: 0,
      },
      {
        en: { q: 'How many legs does an insect have?', c: ['Six', 'Four', 'Eight', 'Ten'] },
        ar: { q: 'كم عدد أرجل الحشرة؟', c: ['ست', 'أربع', 'ثماني', 'عشر'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'What is the most abundant gas in Earth’s atmosphere?', c: ['Nitrogen', 'Oxygen', 'Argon', 'Carbon dioxide'] },
        ar: { q: 'ما أكثر الغازات وفرة في الغلاف الجوي للأرض؟', c: ['النيتروجين', 'الأكسجين', 'الأرجون', 'ثاني أكسيد الكربون'] },
        a: 0,
      },
      {
        en: { q: 'Which part of the cell stores most of its DNA?', c: ['The nucleus', 'The ribosome', 'The vacuole', 'The cell wall'] },
        ar: { q: 'أي جزء من الخلية يخزّن معظم حمضها النووي؟', c: ['النواة', 'الريبوسوم', 'الفجوة العصارية', 'الجدار الخلوي'] },
        a: 0,
      },
      {
        en: { q: 'Who formulated the three laws of motion?', c: ['Isaac Newton', 'Galileo Galilei', 'Albert Einstein', 'Nikola Tesla'] },
        ar: { q: 'من صاغ قوانين الحركة الثلاثة؟', c: ['إسحاق نيوتن', 'غاليليو غاليلي', 'ألبرت أينشتاين', 'نيكولا تسلا'] },
        a: 0,
      },
      {
        en: { q: 'Roughly how fast does sound travel through air at 20°C?', c: ['343 m/s', '34 m/s', '3,430 m/s', '1,000 m/s'] },
        ar: { q: 'ما السرعة التقريبية للصوت في الهواء عند 20 درجة مئوية؟', c: ['343 م/ث', '34 م/ث', '3430 م/ث', '1000 م/ث'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'What is the SI unit of electrical resistance?', c: ['Ohm', 'Ampere', 'Volt', 'Farad'] },
        ar: { q: 'ما وحدة القياس الدولية للمقاومة الكهربائية؟', c: ['الأوم', 'الأمبير', 'الفولت', 'الفاراد'] },
        a: 0,
      },
      {
        en: { q: 'Which metal has the highest melting point?', c: ['Tungsten', 'Iron', 'Platinum', 'Titanium'] },
        ar: { q: 'أي المعادن له أعلى درجة انصهار؟', c: ['التنجستن', 'الحديد', 'البلاتين', 'التيتانيوم'] },
        a: 0,
      },
      {
        en: { q: 'Splitting white light into a rainbow inside a prism is called…', c: ['Dispersion', 'Diffraction', 'Polarisation', 'Reflection'] },
        ar: { q: 'ماذا يُسمّى تحليل الضوء الأبيض إلى ألوان قوس قزح داخل الموشور؟', c: ['التشتت', 'الحيود', 'الاستقطاب', 'الانعكاس'] },
        a: 0,
      },
      {
        en: { q: 'Avogadro’s number is approximately…', c: ['6.022 × 10²³', '3.14 × 10⁸', '9.81 × 10⁵', '1.602 × 10⁻¹⁹'] },
        ar: { q: 'كم يساوي عدد أفوجادرو تقريبًا؟', c: ['6.022 × 10²³', '3.14 × 10⁸', '9.81 × 10⁵', '1.602 × 10⁻¹⁹'] },
        a: 0,
      },
    ],
  },

  {
    id: 'math',
    icon: '➗',
    color: '#f472b6',
    name: { en: 'Mathematics', ar: 'الرياضيات' },
    easy: [
      {
        en: { q: 'What is 7 × 8?', c: ['56', '54', '48', '64'] },
        ar: { q: 'كم يساوي 7 × 8؟', c: ['56', '54', '48', '64'] },
        a: 0,
      },
      {
        en: { q: 'How many sides does a hexagon have?', c: ['Six', 'Five', 'Seven', 'Eight'] },
        ar: { q: 'كم ضلعًا للشكل السداسي؟', c: ['ستة', 'خمسة', 'سبعة', 'ثمانية'] },
        a: 0,
      },
      {
        en: { q: 'What is 15% of 200?', c: ['30', '15', '25', '35'] },
        ar: { q: 'كم يساوي 15% من 200؟', c: ['30', '15', '25', '35'] },
        a: 0,
      },
      {
        en: { q: 'π rounded to two decimal places is…', c: ['3.14', '3.41', '2.72', '3.12'] },
        ar: { q: 'كم يساوي π مقرَّبًا إلى منزلتين عشريتين؟', c: ['3.14', '3.41', '2.72', '3.12'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'What is the square root of 144?', c: ['12', '14', '16', '11'] },
        ar: { q: 'ما الجذر التربيعي للعدد 144؟', c: ['12', '14', '16', '11'] },
        a: 0,
      },
      {
        en: { q: 'What is 2¹⁰?', c: ['1,024', '512', '2,048', '100'] },
        ar: { q: 'كم يساوي 2¹⁰؟', c: ['1024', '512', '2048', '100'] },
        a: 0,
      },
      {
        en: { q: 'A jacket costs 80 after a 20% discount. What was the original price?', c: ['100', '96', '90', '120'] },
        ar: { q: 'سعر سترة 80 بعد خصم 20%. كم كان السعر الأصلي؟', c: ['100', '96', '90', '120'] },
        a: 0,
      },
      {
        en: { q: 'What do the interior angles of any triangle add up to?', c: ['180°', '360°', '90°', '270°'] },
        ar: { q: 'كم مجموع الزوايا الداخلية لأي مثلث؟', c: ['180°', '360°', '90°', '270°'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'What is the derivative of x³?', c: ['3x²', 'x²', '3x', 'x⁴⁄4'] },
        ar: { q: 'ما مشتقة x³؟', c: ['3x²', 'x²', '3x', 'x⁴⁄4'] },
        a: 0,
      },
      {
        en: { q: 'What do the interior angles of an octagon add up to?', c: ['1,080°', '900°', '1,260°', '720°'] },
        ar: { q: 'كم مجموع الزوايا الداخلية للشكل الثماني؟', c: ['1080°', '900°', '1260°', '720°'] },
        a: 0,
      },
      {
        en: { q: 'Which prime number comes immediately after 97?', c: ['101', '99', '103', '107'] },
        ar: { q: 'ما العدد الأولي الذي يلي 97 مباشرة؟', c: ['101', '99', '103', '107'] },
        a: 0,
      },
      {
        en: { q: 'What is 0! (zero factorial)?', c: ['1', '0', 'Undefined', 'Infinity'] },
        ar: { q: 'كم يساوي !0 (مضروب الصفر)؟', c: ['1', '0', 'غير معرَّف', 'ما لا نهاية'] },
        a: 0,
      },
    ],
  },

  {
    id: 'physics',
    icon: '⚛️',
    color: '#a78bfa',
    name: { en: 'Physics', ar: 'الفيزياء' },
    easy: [
      {
        en: { q: 'Which unit measures force?', c: ['Newton', 'Joule', 'Watt', 'Pascal'] },
        ar: { q: 'ما الوحدة التي تقيس القوة؟', c: ['النيوتن', 'الجول', 'الواط', 'الباسكال'] },
        a: 0,
      },
      {
        en: { q: 'Light travels at roughly…', c: ['300,000 km/s', '300 km/s', '3,000 km/s', '30 million km/s'] },
        ar: { q: 'ما السرعة التقريبية للضوء؟', c: ['300000 كم/ث', '300 كم/ث', '3000 كم/ث', '30 مليون كم/ث'] },
        a: 0,
      },
      {
        en: { q: 'Which state of matter keeps its volume but takes the shape of its container?', c: ['Liquid', 'Solid', 'Gas', 'Plasma'] },
        ar: { q: 'أي حالة من حالات المادة تحافظ على حجمها وتأخذ شكل الإناء؟', c: ['السائلة', 'الصلبة', 'الغازية', 'البلازما'] },
        a: 0,
      },
      {
        en: { q: 'What pulls a dropped apple toward the ground?', c: ['Gravity', 'Friction', 'Magnetism', 'Inertia'] },
        ar: { q: 'ما الذي يجذب التفاحة الساقطة نحو الأرض؟', c: ['الجاذبية', 'الاحتكاك', 'المغناطيسية', 'القصور الذاتي'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'What is the SI unit of power?', c: ['Watt', 'Joule', 'Newton', 'Hertz'] },
        ar: { q: 'ما وحدة القياس الدولية للقدرة؟', c: ['الواط', 'الجول', 'النيوتن', 'الهرتز'] },
        a: 0,
      },
      {
        en: { q: 'Kinetic energy is calculated as…', c: ['½mv²', 'mgh', 'mv', 'ma'] },
        ar: { q: 'كيف تُحسب طاقة الحركة؟', c: ['½mv²', 'mgh', 'mv', 'ma'] },
        a: 0,
      },
      {
        en: { q: '“Every action has an equal and opposite reaction” is which law?', c: ['Newton’s third law', 'Newton’s first law', 'Hooke’s law', 'Ohm’s law'] },
        ar: { q: '«لكل فعل رد فعل مساوٍ له في المقدار ومضاد في الاتجاه» أي قانون هذا؟', c: ['قانون نيوتن الثالث', 'قانون نيوتن الأول', 'قانون هوك', 'قانون أوم'] },
        a: 0,
      },
      {
        en: { q: 'Which subatomic particle carries a negative charge?', c: ['Electron', 'Proton', 'Neutron', 'Photon'] },
        ar: { q: 'أي الجسيمات دون الذرية يحمل شحنة سالبة؟', c: ['الإلكترون', 'البروتون', 'النيوترون', 'الفوتون'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'The Heisenberg uncertainty principle pairs which two quantities?', c: ['Position and momentum', 'Mass and charge', 'Force and time', 'Voltage and current'] },
        ar: { q: 'أي كميتين يربط بينهما مبدأ عدم اليقين لهايزنبرغ؟', c: ['الموضع وكمية الحركة', 'الكتلة والشحنة', 'القوة والزمن', 'الجهد والتيار'] },
        a: 0,
      },
      {
        en: { q: 'What is the SI unit of magnetic flux density?', c: ['Tesla', 'Weber', 'Henry', 'Gauss'] },
        ar: { q: 'ما وحدة القياس الدولية لكثافة التدفق المغناطيسي؟', c: ['التسلا', 'الويبر', 'الهنري', 'الجاوس'] },
        a: 0,
      },
      {
        en: { q: 'Below its critical temperature a superconductor’s electrical resistance…', c: ['Drops to zero', 'Doubles', 'Rises sharply', 'Stays unchanged'] },
        ar: { q: 'ماذا يحدث للمقاومة الكهربائية للموصل الفائق تحت درجة حرارته الحرجة؟', c: ['تنعدم تمامًا', 'تتضاعف', 'ترتفع بشدة', 'تبقى كما هي'] },
        a: 0,
      },
      {
        en: { q: 'Which experiment famously revealed the wave–particle duality of electrons?', c: ['The double-slit experiment', 'The oil-drop experiment', 'The Michelson–Morley experiment', 'The Cavendish experiment'] },
        ar: { q: 'أي تجربة كشفت الازدواجية الموجية–الجسيمية للإلكترونات؟', c: ['تجربة الشقّين', 'تجربة قطرة الزيت', 'تجربة مايكلسون–مورلي', 'تجربة كافنديش'] },
        a: 0,
      },
    ],
  },

  {
    id: 'biology',
    icon: '🧬',
    color: '#34d399',
    name: { en: 'Biology', ar: 'الأحياء' },
    easy: [
      {
        en: { q: 'Which organ pumps blood around the body?', c: ['The heart', 'The liver', 'The lungs', 'The kidney'] },
        ar: { q: 'أي عضو يضخّ الدم في الجسم؟', c: ['القلب', 'الكبد', 'الرئتان', 'الكلية'] },
        a: 0,
      },
      {
        en: { q: 'Which organelle is called “the powerhouse of the cell”?', c: ['Mitochondrion', 'Nucleus', 'Ribosome', 'Golgi body'] },
        ar: { q: 'أي عضيّة تُلقَّب بـ«محطة طاقة الخلية»؟', c: ['الميتوكوندريا', 'النواة', 'الريبوسوم', 'جهاز جولجي'] },
        a: 0,
      },
      {
        en: { q: 'How many chambers does the human heart have?', c: ['Four', 'Two', 'Three', 'Six'] },
        ar: { q: 'كم عدد حجرات القلب البشري؟', c: ['أربع', 'اثنتان', 'ثلاث', 'ست'] },
        a: 0,
      },
      {
        en: { q: 'What is the process by which plants make their own food?', c: ['Photosynthesis', 'Respiration', 'Digestion', 'Fermentation'] },
        ar: { q: 'ما العملية التي تصنع بها النباتات غذاءها؟', c: ['التمثيل الضوئي', 'التنفس', 'الهضم', 'التخمّر'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'What is the largest organ of the human body?', c: ['The skin', 'The liver', 'The brain', 'The intestine'] },
        ar: { q: 'ما أكبر عضو في جسم الإنسان؟', c: ['الجلد', 'الكبد', 'الدماغ', 'الأمعاء'] },
        a: 0,
      },
      {
        en: { q: 'Which blood type is known as the universal donor?', c: ['O negative', 'AB positive', 'A positive', 'B negative'] },
        ar: { q: 'أي فصيلة دم تُعرف بالمتبرع العام؟', c: ['O سالب', 'AB موجب', 'A موجب', 'B سالب'] },
        a: 0,
      },
      {
        en: { q: 'Which cell division produces two identical daughter cells for growth?', c: ['Mitosis', 'Meiosis', 'Binary fission', 'Budding'] },
        ar: { q: 'أي انقسام خلوي ينتج خليتين متطابقتين من أجل النمو؟', c: ['الانقسام المتساوي', 'الانقسام المنصّف', 'الانشطار الثنائي', 'التبرعم'] },
        a: 0,
      },
      {
        en: { q: 'How many pairs of chromosomes does a typical human cell carry?', c: ['23', '46', '21', '12'] },
        ar: { q: 'كم زوجًا من الكروموسومات تحمل الخلية البشرية الطبيعية؟', c: ['23', '46', '21', '12'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'Which organelle assembles proteins from amino acids?', c: ['The ribosome', 'The lysosome', 'The vacuole', 'The centriole'] },
        ar: { q: 'أي عضيّة تبني البروتينات من الأحماض الأمينية؟', c: ['الريبوسوم', 'الليسوسوم', 'الفجوة العصارية', 'الجسم المركزي'] },
        a: 0,
      },
      {
        en: { q: 'What is the scientific name for programmed cell death?', c: ['Apoptosis', 'Necrosis', 'Mitosis', 'Osmosis'] },
        ar: { q: 'ما الاسم العلمي للموت المبرمج للخلية؟', c: ['الاستماتة (Apoptosis)', 'النخر', 'الانقسام المتساوي', 'الأسموزية'] },
        a: 0,
      },
      {
        en: { q: 'Which naturalist set out natural selection in “On the Origin of Species”?', c: ['Charles Darwin', 'Gregor Mendel', 'Louis Pasteur', 'Carl Linnaeus'] },
        ar: { q: 'أي عالم طبيعة عرض نظرية الانتخاب الطبيعي في كتاب «أصل الأنواع»؟', c: ['تشارلز داروين', 'غريغور مندل', 'لويس باستور', 'كارل لينيوس'] },
        a: 0,
      },
      {
        en: { q: 'Which enzyme unzips the DNA double helix during replication?', c: ['Helicase', 'Ligase', 'Amylase', 'Protease'] },
        ar: { q: 'أي إنزيم يفكّ اللولب المزدوج للحمض النووي أثناء التضاعف؟', c: ['الهيليكيز', 'الليجيز', 'الأميليز', 'البروتييز'] },
        a: 0,
      },
    ],
  },

  {
    id: 'chemistry',
    icon: '⚗️',
    color: '#fb923c',
    name: { en: 'Chemistry', ar: 'الكيمياء' },
    easy: [
      {
        en: { q: 'What is the chemical symbol for gold?', c: ['Au', 'Ag', 'Gd', 'Go'] },
        ar: { q: 'ما الرمز الكيميائي للذهب؟', c: ['Au', 'Ag', 'Gd', 'Go'] },
        a: 0,
      },
      {
        en: { q: 'What is the pH of pure water?', c: ['7', '0', '14', '5'] },
        ar: { q: 'ما درجة حموضة الماء النقي؟', c: ['7', '0', '14', '5'] },
        a: 0,
      },
      {
        en: { q: 'Table salt is sodium combined with which element?', c: ['Chlorine', 'Sulphur', 'Calcium', 'Fluorine'] },
        ar: { q: 'ملح الطعام هو الصوديوم متحدًا مع أي عنصر؟', c: ['الكلور', 'الكبريت', 'الكالسيوم', 'الفلور'] },
        a: 0,
      },
      {
        en: { q: 'Which gas do humans breathe out most of?', c: ['Carbon dioxide', 'Oxygen', 'Hydrogen', 'Neon'] },
        ar: { q: 'ما الغاز الذي يخرجه الإنسان بكثرة عند الزفير؟', c: ['ثاني أكسيد الكربون', 'الأكسجين', 'الهيدروجين', 'النيون'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'How many elements are confirmed on the modern periodic table?', c: ['118', '108', '92', '126'] },
        ar: { q: 'كم عدد العناصر المؤكدة في الجدول الدوري الحديث؟', c: ['118', '108', '92', '126'] },
        a: 0,
      },
      {
        en: { q: 'Which bond forms when two atoms share electrons?', c: ['Covalent', 'Ionic', 'Metallic', 'Hydrogen'] },
        ar: { q: 'أي رابطة تتكوّن عندما تتشارك ذرتان الإلكترونات؟', c: ['التساهمية', 'الأيونية', 'الفلزية', 'الهيدروجينية'] },
        a: 0,
      },
      {
        en: { q: 'Which acid does the human stomach produce to digest food?', c: ['Hydrochloric acid', 'Sulphuric acid', 'Citric acid', 'Acetic acid'] },
        ar: { q: 'أي حمض تفرزه المعدة البشرية لهضم الطعام؟', c: ['حمض الهيدروكلوريك', 'حمض الكبريتيك', 'حمض الستريك', 'حمض الخليك'] },
        a: 0,
      },
      {
        en: { q: 'Which metal is liquid at room temperature?', c: ['Mercury', 'Lead', 'Zinc', 'Aluminium'] },
        ar: { q: 'أي فلز يكون سائلًا في درجة حرارة الغرفة؟', c: ['الزئبق', 'الرصاص', 'الزنك', 'الألومنيوم'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'A reaction that releases heat to its surroundings is…', c: ['Exothermic', 'Endothermic', 'Isothermal', 'Catalytic'] },
        ar: { q: 'ماذا يُسمّى التفاعل الذي يطلق حرارة إلى محيطه؟', c: ['طارد للحرارة', 'ماص للحرارة', 'متساوي الحرارة', 'تحفيزي'] },
        a: 0,
      },
      {
        en: { q: 'Which noble gas has atomic number 10?', c: ['Neon', 'Argon', 'Helium', 'Krypton'] },
        ar: { q: 'أي غاز نبيل عدده الذري 10؟', c: ['النيون', 'الأرجون', 'الهيليوم', 'الكريبتون'] },
        a: 0,
      },
      {
        en: { q: 'What is the oxidation state of oxygen in hydrogen peroxide (H₂O₂)?', c: ['−1', '−2', '0', '+1'] },
        ar: { q: 'ما حالة تأكسد الأكسجين في فوق أكسيد الهيدروجين (H₂O₂)؟', c: ['−1', '−2', '0', '+1'] },
        a: 0,
      },
      {
        en: { q: 'Which scientist arranged the first widely accepted periodic table?', c: ['Dmitri Mendeleev', 'John Dalton', 'Marie Curie', 'Robert Boyle'] },
        ar: { q: 'أي عالم وضع أول جدول دوري لاقى قبولًا واسعًا؟', c: ['ديمتري مندليف', 'جون دالتون', 'ماري كوري', 'روبرت بويل'] },
        a: 0,
      },
    ],
  },
];
