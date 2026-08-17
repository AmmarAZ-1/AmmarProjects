/**
 * Category pack: the world — knowledge, history, geography, space and technology.
 * Choices are shuffled per game by the server, so the correct answer is simply listed first here.
 */

export default [
  {
    id: 'general',
    icon: '🌐',
    color: '#60a5fa',
    name: { en: 'General Knowledge', ar: 'معلومات عامة' },
    easy: [
      {
        en: { q: 'How many days are there in a leap year?', c: ['366', '365', '364', '367'] },
        ar: { q: 'كم عدد أيام السنة الكبيسة؟', c: ['366', '365', '364', '367'] },
        a: 0,
      },
      {
        en: { q: 'Which colour do you get by mixing blue and yellow?', c: ['Green', 'Purple', 'Orange', 'Brown'] },
        ar: { q: 'أي لون ينتج من مزج الأزرق مع الأصفر؟', c: ['الأخضر', 'البنفسجي', 'البرتقالي', 'البني'] },
        a: 0,
      },
      {
        en: { q: 'How many continents are there on Earth?', c: ['Seven', 'Five', 'Six', 'Eight'] },
        ar: { q: 'كم عدد قارات الأرض؟', c: ['سبع', 'خمس', 'ست', 'ثماني'] },
        a: 0,
      },
      {
        en: { q: 'What is the largest mammal alive today?', c: ['The blue whale', 'The elephant', 'The giraffe', 'The hippopotamus'] },
        ar: { q: 'ما أكبر الثدييات الحية اليوم؟', c: ['الحوت الأزرق', 'الفيل', 'الزرافة', 'فرس النهر'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'How many keys does a standard full-size piano have?', c: ['88', '76', '61', '96'] },
        ar: { q: 'كم عدد مفاتيح البيانو القياسي كامل الحجم؟', c: ['88', '76', '61', '96'] },
        a: 0,
      },
      {
        en: { q: 'Which country hosted the first modern Olympic Games in 1896?', c: ['Greece', 'France', 'Italy', 'Britain'] },
        ar: { q: 'أي دولة استضافت أول دورة أولمبية حديثة عام 1896؟', c: ['اليونان', 'فرنسا', 'إيطاليا', 'بريطانيا'] },
        a: 0,
      },
      {
        en: { q: 'What does “www” stand for in a web address?', c: ['World Wide Web', 'Web World Wide', 'Wide Web World', 'World Web Wide'] },
        ar: { q: 'ماذا يعني اختصار «www» في عنوان الموقع؟', c: ['الشبكة العنكبوتية العالمية', 'شبكة الويب الواسعة', 'الويب العالمي الواسع', 'عالم الويب الواسع'] },
        a: 0,
      },
      {
        en: { q: 'Which is the only mammal capable of true, sustained flight?', c: ['The bat', 'The flying squirrel', 'The sugar glider', 'The colugo'] },
        ar: { q: 'ما الثديي الوحيد القادر على الطيران الحقيقي المتواصل؟', c: ['الخفاش', 'السنجاب الطائر', 'السكر الطائر', 'الليمور الطائر'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'Which is the world’s smallest sovereign state by area?', c: ['Vatican City', 'Monaco', 'San Marino', 'Nauru'] },
        ar: { q: 'ما أصغر دولة ذات سيادة في العالم من حيث المساحة؟', c: ['الفاتيكان', 'موناكو', 'سان مارينو', 'ناورو'] },
        a: 0,
      },
      {
        en: { q: 'How many bones are there in the adult human body?', c: ['206', '212', '198', '224'] },
        ar: { q: 'كم عدد العظام في جسم الإنسان البالغ؟', c: ['206', '212', '198', '224'] },
        a: 0,
      },
      {
        en: { q: 'What is a group of crows called?', c: ['A murder', 'A pride', 'A pod', 'A gaggle'] },
        ar: { q: 'ماذا تُسمّى مجموعة الغربان بالإنجليزية؟', c: ['A murder', 'A pride', 'A pod', 'A gaggle'] },
        a: 0,
      },
      {
        en: { q: 'Which language has the most native speakers worldwide?', c: ['Mandarin Chinese', 'English', 'Spanish', 'Hindi'] },
        ar: { q: 'أي لغة لديها أكبر عدد من المتحدثين الأصليين في العالم؟', c: ['الصينية الماندرين', 'الإنجليزية', 'الإسبانية', 'الهندية'] },
        a: 0,
      },
    ],
  },

  {
    id: 'history',
    icon: '🏛️',
    color: '#d4a373',
    name: { en: 'World History', ar: 'التاريخ العالمي' },
    easy: [
      {
        en: { q: 'In which country were the pyramids of Giza built?', c: ['Egypt', 'Mexico', 'Sudan', 'Iraq'] },
        ar: { q: 'في أي بلد بُنيت أهرامات الجيزة؟', c: ['مصر', 'المكسيك', 'السودان', 'العراق'] },
        a: 0,
      },
      {
        en: { q: 'Who was the first President of the United States?', c: ['George Washington', 'Thomas Jefferson', 'Abraham Lincoln', 'John Adams'] },
        ar: { q: 'من أول رئيس للولايات المتحدة؟', c: ['جورج واشنطن', 'توماس جيفرسون', 'أبراهام لينكولن', 'جون آدامز'] },
        a: 0,
      },
      {
        en: { q: 'In which year did the Second World War end?', c: ['1945', '1918', '1939', '1950'] },
        ar: { q: 'في أي عام انتهت الحرب العالمية الثانية؟', c: ['1945', '1918', '1939', '1950'] },
        a: 0,
      },
      {
        en: { q: 'Which ancient civilisation built the Colosseum?', c: ['The Romans', 'The Greeks', 'The Persians', 'The Phoenicians'] },
        ar: { q: 'أي حضارة قديمة بنت الكولوسيوم؟', c: ['الرومان', 'الإغريق', 'الفرس', 'الفينيقيون'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'Which wall divided a European capital from 1961 to 1989?', c: ['The Berlin Wall', 'Hadrian’s Wall', 'The Great Wall', 'The Western Wall'] },
        ar: { q: 'أي جدار قسّم عاصمة أوروبية بين عامي 1961 و1989؟', c: ['جدار برلين', 'سور هادريان', 'سور الصين العظيم', 'حائط البراق'] },
        a: 0,
      },
      {
        en: { q: 'Who led the Mongol Empire at its founding in 1206?', c: ['Genghis Khan', 'Kublai Khan', 'Attila', 'Tamerlane'] },
        ar: { q: 'من قاد الإمبراطورية المغولية عند تأسيسها عام 1206؟', c: ['جنكيز خان', 'قوبلاي خان', 'أتيلا', 'تيمورلنك'] },
        a: 0,
      },
      {
        en: { q: 'The Magna Carta was sealed in which century?', c: ['13th century', '11th century', '15th century', '9th century'] },
        ar: { q: 'في أي قرن خُتمت وثيقة الماغنا كارتا؟', c: ['القرن الثالث عشر', 'القرن الحادي عشر', 'القرن الخامس عشر', 'القرن التاسع'] },
        a: 0,
      },
      {
        en: { q: 'Which empire was ruled from Constantinople after 1453?', c: ['The Ottoman Empire', 'The Byzantine Empire', 'The Safavid Empire', 'The Mughal Empire'] },
        ar: { q: 'أي إمبراطورية حكمت من القسطنطينية بعد عام 1453؟', c: ['الدولة العثمانية', 'الإمبراطورية البيزنطية', 'الدولة الصفوية', 'الإمبراطورية المغولية في الهند'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'The Treaty of Versailles was signed in which year?', c: ['1919', '1918', '1920', '1923'] },
        ar: { q: 'في أي عام وُقّعت معاهدة فرساي؟', c: ['1919', '1918', '1920', '1923'] },
        a: 0,
      },
      {
        en: { q: 'Which battle in 1066 changed the course of English history?', c: ['The Battle of Hastings', 'The Battle of Agincourt', 'The Battle of Bosworth', 'The Battle of Waterloo'] },
        ar: { q: 'أي معركة عام 1066 غيّرت مجرى التاريخ الإنجليزي؟', c: ['معركة هاستينغز', 'معركة أجينكور', 'معركة بوسورث', 'معركة واترلو'] },
        a: 0,
      },
      {
        en: { q: 'Who was the last pharaoh of ancient Egypt?', c: ['Cleopatra VII', 'Nefertiti', 'Hatshepsut', 'Ramesses II'] },
        ar: { q: 'من آخر فراعنة مصر القديمة؟', c: ['كليوباترا السابعة', 'نفرتيتي', 'حتشبسوت', 'رمسيس الثاني'] },
        a: 0,
      },
      {
        en: { q: 'The Silk Road primarily connected China with which region?', c: ['The Mediterranean', 'Scandinavia', 'Southern Africa', 'Australia'] },
        ar: { q: 'ما المنطقة التي ربطها طريق الحرير بالصين أساسًا؟', c: ['البحر المتوسط', 'الدول الإسكندنافية', 'جنوب أفريقيا', 'أستراليا'] },
        a: 0,
      },
    ],
  },

  {
    id: 'geography',
    icon: '🗺️',
    color: '#2dd4bf',
    name: { en: 'Geography', ar: 'الجغرافيا' },
    easy: [
      {
        en: { q: 'Which is the largest ocean on Earth?', c: ['The Pacific', 'The Atlantic', 'The Indian', 'The Arctic'] },
        ar: { q: 'ما أكبر محيط على وجه الأرض؟', c: ['المحيط الهادئ', 'المحيط الأطلسي', 'المحيط الهندي', 'المحيط المتجمد الشمالي'] },
        a: 0,
      },
      {
        en: { q: 'Which is the longest river in Africa?', c: ['The Nile', 'The Congo', 'The Niger', 'The Zambezi'] },
        ar: { q: 'ما أطول نهر في أفريقيا؟', c: ['النيل', 'الكونغو', 'النيجر', 'الزمبيزي'] },
        a: 0,
      },
      {
        en: { q: 'Which desert is the largest hot desert in the world?', c: ['The Sahara', 'The Gobi', 'The Kalahari', 'The Atacama'] },
        ar: { q: 'ما أكبر صحراء حارة في العالم؟', c: ['الصحراء الكبرى', 'صحراء جوبي', 'صحراء كالاهاري', 'صحراء أتاكاما'] },
        a: 0,
      },
      {
        en: { q: 'On which continent is Brazil?', c: ['South America', 'Africa', 'Asia', 'North America'] },
        ar: { q: 'في أي قارة تقع البرازيل؟', c: ['أمريكا الجنوبية', 'أفريقيا', 'آسيا', 'أمريكا الشمالية'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'Which mountain range separates Europe from Asia?', c: ['The Urals', 'The Alps', 'The Andes', 'The Carpathians'] },
        ar: { q: 'أي سلسلة جبال تفصل أوروبا عن آسيا؟', c: ['جبال الأورال', 'جبال الألب', 'جبال الأنديز', 'جبال الكاربات'] },
        a: 0,
      },
      {
        en: { q: 'Which country has the most time zones?', c: ['France', 'Russia', 'The United States', 'China'] },
        ar: { q: 'أي دولة لديها أكبر عدد من المناطق الزمنية؟', c: ['فرنسا', 'روسيا', 'الولايات المتحدة', 'الصين'] },
        a: 0,
      },
      {
        en: { q: 'The Strait of Hormuz connects the Gulf to which body of water?', c: ['The Gulf of Oman', 'The Red Sea', 'The Caspian Sea', 'The Mediterranean'] },
        ar: { q: 'مضيق هرمز يربط الخليج بأي مسطح مائي؟', c: ['خليج عُمان', 'البحر الأحمر', 'بحر قزوين', 'البحر المتوسط'] },
        a: 0,
      },
      {
        en: { q: 'Which is the deepest point in the world’s oceans?', c: ['The Mariana Trench', 'The Puerto Rico Trench', 'The Java Trench', 'The Tonga Trench'] },
        ar: { q: 'ما أعمق نقطة في محيطات العالم؟', c: ['خندق ماريانا', 'خندق بورتوريكو', 'خندق جاوة', 'خندق تونغا'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'Which country is entirely surrounded by South Africa?', c: ['Lesotho', 'Eswatini', 'Botswana', 'Namibia'] },
        ar: { q: 'أي دولة محاطة بالكامل بجنوب أفريقيا؟', c: ['ليسوتو', 'إسواتيني', 'بوتسوانا', 'ناميبيا'] },
        a: 0,
      },
      {
        en: { q: 'Lake Baikal, the world’s deepest lake, lies in which country?', c: ['Russia', 'Mongolia', 'Kazakhstan', 'China'] },
        ar: { q: 'في أي دولة تقع بحيرة بايكال، أعمق بحيرة في العالم؟', c: ['روسيا', 'منغوليا', 'كازاخستان', 'الصين'] },
        a: 0,
      },
      {
        en: { q: 'Which line of latitude passes through Ecuador, Kenya and Indonesia?', c: ['The Equator', 'The Tropic of Cancer', 'The Tropic of Capricorn', 'The Arctic Circle'] },
        ar: { q: 'أي خط عرض يمرّ عبر الإكوادور وكينيا وإندونيسيا؟', c: ['خط الاستواء', 'مدار السرطان', 'مدار الجدي', 'الدائرة القطبية الشمالية'] },
        a: 0,
      },
      {
        en: { q: 'Which sea is the saltiest large body of water often used for floating?', c: ['The Dead Sea', 'The Red Sea', 'The Black Sea', 'The Aral Sea'] },
        ar: { q: 'أي بحر هو الأعلى ملوحة ويشتهر بأن الناس يطفون على سطحه؟', c: ['البحر الميت', 'البحر الأحمر', 'البحر الأسود', 'بحر آرال'] },
        a: 0,
      },
    ],
  },

  {
    id: 'space',
    icon: '🚀',
    color: '#818cf8',
    name: { en: 'Space & Astronomy', ar: 'الفضاء والفلك' },
    easy: [
      {
        en: { q: 'Which planet is closest to the Sun?', c: ['Mercury', 'Venus', 'Earth', 'Mars'] },
        ar: { q: 'أي كوكب هو الأقرب إلى الشمس؟', c: ['عطارد', 'الزهرة', 'الأرض', 'المريخ'] },
        a: 0,
      },
      {
        en: { q: 'What is the natural satellite of the Earth called?', c: ['The Moon', 'Titan', 'Phobos', 'Europa'] },
        ar: { q: 'ماذا يُسمّى القمر الطبيعي للأرض؟', c: ['القمر', 'تيتان', 'فوبوس', 'يوروبا'] },
        a: 0,
      },
      {
        en: { q: 'Who was the first human to walk on the Moon?', c: ['Neil Armstrong', 'Buzz Aldrin', 'Yuri Gagarin', 'Michael Collins'] },
        ar: { q: 'من أول إنسان مشى على سطح القمر؟', c: ['نيل أرمسترونغ', 'باز ألدرين', 'يوري غاغارين', 'مايكل كولينز'] },
        a: 0,
      },
      {
        en: { q: 'Which is the largest planet in the Solar System?', c: ['Jupiter', 'Saturn', 'Neptune', 'Earth'] },
        ar: { q: 'ما أكبر كوكب في المجموعة الشمسية؟', c: ['المشتري', 'زحل', 'نبتون', 'الأرض'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'What is the name of our galaxy?', c: ['The Milky Way', 'Andromeda', 'Triangulum', 'Sombrero'] },
        ar: { q: 'ما اسم مجرّتنا؟', c: ['درب التبانة', 'المرأة المسلسلة', 'المثلث', 'السومبريرو'] },
        a: 0,
      },
      {
        en: { q: 'How long does sunlight take to reach the Earth?', c: ['About 8 minutes', 'About 8 seconds', 'About 8 hours', 'Instantly'] },
        ar: { q: 'كم يستغرق ضوء الشمس للوصول إلى الأرض؟', c: ['حوالي 8 دقائق', 'حوالي 8 ثوانٍ', 'حوالي 8 ساعات', 'فوريًا'] },
        a: 0,
      },
      {
        en: { q: 'Which planet is famous for its prominent ring system?', c: ['Saturn', 'Uranus', 'Mars', 'Venus'] },
        ar: { q: 'أي كوكب يشتهر بنظام حلقاته الواضح؟', c: ['زحل', 'أورانوس', 'المريخ', 'الزهرة'] },
        a: 0,
      },
      {
        en: { q: 'What was the first artificial satellite launched into orbit?', c: ['Sputnik 1', 'Explorer 1', 'Vostok 1', 'Apollo 1'] },
        ar: { q: 'ما أول قمر صناعي أُطلق إلى المدار؟', c: ['سبوتنيك 1', 'إكسبلورر 1', 'فوستوك 1', 'أبولو 1'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'What is the boundary of a black hole beyond which nothing escapes?', c: ['The event horizon', 'The photon sphere', 'The accretion disc', 'The singularity'] },
        ar: { q: 'ما الحدّ المحيط بالثقب الأسود الذي لا يفلت منه شيء؟', c: ['أفق الحدث', 'الغلاف الفوتوني', 'قرص التراكم', 'التفرد'] },
        a: 0,
      },
      {
        en: { q: 'A light-year measures which quantity?', c: ['Distance', 'Time', 'Brightness', 'Mass'] },
        ar: { q: 'السنة الضوئية وحدة قياس لأي كمية؟', c: ['المسافة', 'الزمن', 'اللمعان', 'الكتلة'] },
        a: 0,
      },
      {
        en: { q: 'Which telescope, launched in 2021, observes mainly in the infrared?', c: ['James Webb', 'Hubble', 'Kepler', 'Chandra'] },
        ar: { q: 'أي تلسكوب أُطلق عام 2021 ويرصد أساسًا في الأشعة تحت الحمراء؟', c: ['جيمس ويب', 'هابل', 'كبلر', 'تشاندرا'] },
        a: 0,
      },
      {
        en: { q: 'What is the term for a star that suddenly explodes at the end of its life?', c: ['A supernova', 'A quasar', 'A pulsar', 'A nebula'] },
        ar: { q: 'ماذا يُسمّى النجم الذي ينفجر فجأة في نهاية حياته؟', c: ['المستعر الأعظم', 'الكوازار', 'النجم النابض', 'السديم'] },
        a: 0,
      },
    ],
  },

  {
    id: 'tech',
    icon: '💻',
    color: '#22d3ee',
    name: { en: 'Technology & Computing', ar: 'التقنية والحاسوب' },
    easy: [
      {
        en: { q: 'What does “CPU” stand for?', c: ['Central Processing Unit', 'Computer Power Unit', 'Central Program Utility', 'Control Panel Unit'] },
        ar: { q: 'ماذا يعني اختصار «CPU»؟', c: ['وحدة المعالجة المركزية', 'وحدة طاقة الحاسوب', 'أداة البرامج المركزية', 'وحدة لوحة التحكم'] },
        a: 0,
      },
      {
        en: { q: 'Which company created the iPhone?', c: ['Apple', 'Samsung', 'Google', 'Nokia'] },
        ar: { q: 'أي شركة صنعت الآيفون؟', c: ['آبل', 'سامسونج', 'جوجل', 'نوكيا'] },
        a: 0,
      },
      {
        en: { q: 'How many bits are there in a byte?', c: ['8', '4', '16', '32'] },
        ar: { q: 'كم عدد البتات في البايت الواحد؟', c: ['8', '4', '16', '32'] },
        a: 0,
      },
      {
        en: { q: 'What does “Wi-Fi” let a device do?', c: ['Connect to a network wirelessly', 'Charge faster', 'Store more files', 'Improve the screen'] },
        ar: { q: 'ماذا يتيح «الواي فاي» للجهاز؟', c: ['الاتصال بالشبكة لاسلكيًا', 'الشحن أسرع', 'تخزين ملفات أكثر', 'تحسين الشاشة'] },
        a: 0,
      },
    ],
    medium: [
      {
        en: { q: 'Which language is primarily used to style web pages?', c: ['CSS', 'HTML', 'SQL', 'Python'] },
        ar: { q: 'أي لغة تُستخدم أساسًا لتنسيق صفحات الويب؟', c: ['CSS', 'HTML', 'SQL', 'بايثون'] },
        a: 0,
      },
      {
        en: { q: 'What does “HTTP” stand for?', c: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'Hyperlink Text Transport Process', 'Host Transfer Text Protocol'] },
        ar: { q: 'ماذا يعني اختصار «HTTP»؟', c: ['بروتوكول نقل النص التشعّبي', 'بروتوكول النص عالي النقل', 'عملية نقل النص التشعّبي', 'بروتوكول نص المضيف'] },
        a: 0,
      },
      {
        en: { q: 'Who is widely credited with co-founding Microsoft alongside Paul Allen?', c: ['Bill Gates', 'Steve Jobs', 'Larry Page', 'Michael Dell'] },
        ar: { q: 'من يُنسب إليه تأسيس مايكروسوفت مع بول ألين؟', c: ['بيل غيتس', 'ستيف جوبز', 'لاري بيدج', 'مايكل ديل'] },
        a: 0,
      },
      {
        en: { q: 'What is the binary number 1010 in decimal?', c: ['10', '8', '12', '20'] },
        ar: { q: 'كم يساوي العدد الثنائي 1010 بالنظام العشري؟', c: ['10', '8', '12', '20'] },
        a: 0,
      },
    ],
    hard: [
      {
        en: { q: 'Which data structure works on a “last in, first out” basis?', c: ['A stack', 'A queue', 'A linked list', 'A hash table'] },
        ar: { q: 'أي بنية بيانات تعمل بمبدأ «آخر داخل أول خارج»؟', c: ['المكدّس', 'الطابور', 'القائمة المترابطة', 'جدول التجزئة'] },
        a: 0,
      },
      {
        en: { q: 'Who wrote the first algorithm intended for a machine, in the 1840s?', c: ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Charles Babbage'] },
        ar: { q: 'من كتب أول خوارزمية مخصّصة لآلة في أربعينيات القرن التاسع عشر؟', c: ['آدا لوفلايس', 'غريس هوبر', 'آلان تورينغ', 'تشارلز باباج'] },
        a: 0,
      },
      {
        en: { q: 'What is the average time complexity of binary search?', c: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'] },
        ar: { q: 'ما التعقيد الزمني المتوسط للبحث الثنائي؟', c: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'] },
        a: 0,
      },
      {
        en: { q: 'Which protocol translates a domain name into an IP address?', c: ['DNS', 'FTP', 'SMTP', 'SSH'] },
        ar: { q: 'أي بروتوكول يترجم اسم النطاق إلى عنوان IP؟', c: ['DNS', 'FTP', 'SMTP', 'SSH'] },
        a: 0,
      },
    ],
  },
];
