/* i18n.js — Arabic / English interface switch. German content is never translated. */
(function(){
'use strict';
var D = {
"صفر": "zero",
"واحد": "one",
"اتنين": "two",
"تلاتة": "three",
"أربعة": "four",
"خمسة": "five",
"ستة": "six",
"سبعة": "seven",
"تمانية": "eight",
"تسعة": "nine",
"عشرة": "ten",
"حداشر": "eleven",
"اتناشر": "twelve",
"تلاتاشر": "thirteen",
"أربعتاشر": "fourteen",
"خمستاشر": "fifteen",
"خمسطاشر": "fifteen",
"ستاشر": "sixteen",
"سبعتاشر": "seventeen",
"تمنتاشر": "eighteen",
"تسعتاشر": "nineteen",
"عشرين": "twenty",
"تلاتين": "thirty",
"أربعين": "forty",
"خمسين": "fifty",
"ستين": "sixty",
"سبعين": "seventy",
"تمانين": "eighty",
"تسعين": "ninety",
"مية": "one hundred",
"اثنان": "two",
"ثلاثة": "three",
"ثمانية": "eight",
"عربية": "car",
"جبل": "mountain",
"مهرج": "clown",
"طيارة ورق": "kite",
"فيل": "elephant",
"سمكة": "fish",
"زرافة": "giraffe",
"بيت": "house",
"قنفذ": "hedgehog",
"ولد": "boy",
"قطة": "cat",
"أسد": "lion",
"بحر": "sea",
"نوتة موسيقية": "musical note",
"جدة": "grandma",
"ببغاء": "parrot",
"قنديل بحر": "jellyfish",
"قوس قزح": "rainbow",
"شمس": "sun",
"نمر": "tiger",
"بومة": "owl",
"عصفور": "bird",
"سحابة": "cloud",
"آلة إكسيليفون": "xylophone",
"ثور الياك": "yak",
"حديقة حيوان": "zoo",
"قبعة": "hat",
"بنت": "girl",
"اسم ولد": "a boy's name",
"اسم بنت": "a girl's name",
"اسم": "name",
"نوتة": "note",
"أنا": "I",
"أكون": "to be",
"أنتَ / أنتِ": "you",
"أُدعى": "I am called",
"يُدعى": "is called",
"انت / انتي": "you",
"انت": "you",
"مين؟": "who?",
"مَن": "who",
"كيف / ما": "how / what",
"إيه / إزاي": "what / how",
"تكون": "are",
"بكون (مع أنا)": "am (used with \"I\")",
"بتكون (مع انت)": "are (used with \"you\")",
"بيكون (هو / هي / ده)": "is (he / she / it)",
"اسمي بيكون (مع أنا)": "my name is (used with \"I\")",
"اسمك بيكون (مع انت)": "your name is (used with \"you\")",
"بتاعي / اللي يخصني": "my",
"بتاعك / اللي يخصك": "your",
"و": "and",
"الصبح": "morning",
"النهار": "day",
"المساء": "evening",
"الليل": "night",
"صباح الخير": "good morning",
"نهارك سعيد": "have a good day",
"مساء الخير": "good evening",
"تصبح على خير": "good night",
"أهلاً": "hello",
"أهلاً (في أي وقت)": "hello (any time of day)",
"مع السلامة": "goodbye",
"باي باي": "bye bye",
"باي باي (بين الأصحاب)": "bye bye (between friends)",
"وداعاً": "goodbye",
"آ": "ah",
"آ (أوملاوت)": "ah (umlaut)",
"أو مدورة (أوملاوت)": "rounded \"o\" (umlaut)",
"إي شفايف مدورة (أوملاوت)": "\"ee\" with rounded lips (umlaut)",
"إس تسيت": "ess-tset",
"بيه": "bay",
"تسيه": "tseh",
"ديه": "deh",
"إيه": "eh",
"إف": "eff",
"جيه": "geh",
"ها": "hah",
"إي": "ee",
"يوت": "yot",
"كا": "kah",
"إل": "ell",
"إم": "em",
"إن": "en",
"أو": "oh",
"كو": "koo",
"إر": "err",
"إس": "ess",
"تيه": "teh",
"فاو": "fow",
"ڤيه": "veh",
"إكس": "iks",
"إيبسيلون": "ypsilon",
"تسيت": "tset",
"الدرس 1: Das bin ich — أنا": "Lesson 1: Das bin ich — I am",
"أنا اسمي ياسمين.": "My name is Jasmin.",
"الرئيسية": "Home",
"🏠 الرئيسية": "🏠 Home",
"🎮 الألعاب": "🎮 Games",
"ألعاب": "Games",
"اختبر نفسك": "Test yourself",
"أسئلة سريعة من كل الدروس": "Quick questions from all the lessons",
"افتح القايمة": "Open menu",
"اقفل القايمة": "Close menu",
"قايمة الدروس": "Lessons menu",
"📚 القايمة": "📚 Menu",
"الوحدة الأولى — Mini Deutsch 1": "Unit 1 — Mini Deutsch 1",
"الكتاب كامل: خمس دروس بصور وصوت وتمارين.": "The whole book: five lessons with pictures, sound and exercises.",
"الصوت مش متاح هنا": "Sound is not available here",
"المتصفح ده مش بيدعم النطق. جرب تفتح الصفحة من متصفح تاني على الموبايل.": "This browser does not support speech. Try opening the page in another browser on your phone.",
"👋 أهلاً!": "👋 Welcome!",
"اختار درس وابدأ: كل كلمة وجملة بتتسمع بالألماني.": "Pick a lesson and start: every word and sentence can be heard in German.",
"تطبيق بسيط لولي الأمر والطفل يذاكروا الألماني مع بعض: دوس على أي كلمة أو جملة تسمعها متنطقة بالألماني.": "A simple app for a parent and child to study German together: tap any word or sentence to hear it in German.",
"العب وراجع الدروس": "Play and review the lessons",
"العب وراجع الدروس: كل لعبة فيها 4 أنشطة و20 نجمة، وكل كلمة بتتسمع بالألماني.": "Play and review the lessons: each game has 4 activities and 20 stars, and every word can be heard in German.",
"الألعاب — German Grade 1": "Games — German Grade 1",
"العب دلوقتي": "Play now",
"لعبة التعارف": "Introductions game",
"لعبة الحروف": "Letters game",
"لعبة التحيات": "Greetings game",
"لعبة الأرقام": "Numbers game",
"لعبة المختلف": "Odd-one-out game",
"لعبة التعارف: Das bin ich": "Introductions game: Das bin ich",
"لعبة الحروف: Das Abc": "Letters game: Das Abc",
"لعبة التحيات: Guten Morgen": "Greetings game: Guten Morgen",
"لعبة الأرقام: Die Zahlen": "Numbers game: Die Zahlen",
"لعبة المختلف: Was passt hier nicht?": "Odd-one-out game: Was passt hier nicht?",
"لعبة التعارف ·": "Introductions game ·",
"لعبة الحروف ·": "Letters game ·",
"لعبة التحيات ·": "Greetings game ·",
"لعبة الأرقام ·": "Numbers game ·",
"لعبة المختلف ·": "Odd-one-out game ·",
"لعبة الأرقام:": "Numbers game:",
"لعبة التحيات:": "Greetings game:",
"لعبة التعارف:": "Introductions game:",
"لعبة الحروف:": "Letters game:",
"رسم توضيحي للدرس.": "Illustration for the lesson.",
"رسم توضيحي لولي أمر وطفل بيقروا كتاب صور وبيظهر حواليهم كلمات ألماني وحيوانات": "Illustration of a parent and child reading a picture book, with German words and animals around them",
"الدرس 1 · أنا": "Lesson 1 · I am",
"الدرس 2 · الحروف": "Lesson 2 · Letters",
"الدرس 3 · التحيات": "Lesson 3 · Greetings",
"الدرس 4 · اسمي": "Lesson 4 · My name",
"الدرس 5 · الأرقام والساعة": "Lesson 5 · Numbers and time",
"الدرس 1 · 20 ⭐": "Lesson 1 · 20 ⭐",
"الدرس 2 · 20 ⭐": "Lesson 2 · 20 ⭐",
"الدرس 3 · 20 ⭐": "Lesson 3 · 20 ⭐",
"الدرس 4 · 20 ⭐": "Lesson 4 · 20 ⭐",
"الدرس 5 · 20 ⭐": "Lesson 5 · 20 ⭐",
"الدرس 1": "Lesson 1",
"الدرس 2": "Lesson 2",
"الدرس 3": "Lesson 3",
"الدرس 4": "Lesson 4",
"الدرس 5": "Lesson 5",
"الدرس 2: Das Abc — الحروف": "Lesson 2: Das Abc — Letters",
"الدرس 3: Guten Morgen — التحيات": "Lesson 3: Guten Morgen — Greetings",
"الدرس 4: Mein Name ist — اسمي": "Lesson 4: Mein Name ist — My name",
"الدرس 5: Zahlen — الأرقام والساعة": "Lesson 5: Zahlen — Numbers and time",
"أول درس في الكتاب: الطفل يعرف يقول اسمه ويسأل عن اسم اللي قدامه.": "The first lesson in the book: the child learns to say their name and ask someone else's name.",
"تاني درس: الحروف الألمانية ونطقها، وبعدين كلمة على كل حرف.": "Lesson two: the German letters and how they sound, then one word for each letter.",
"في الدرس ده بنتعلم نحيي الناس حسب وقت اليوم: الصبح غير النهار غير المساء غير قبل النوم. دوس على أي كلمة أو جملة تسمعها بالألماني.": "In this lesson we learn to greet people depending on the time of day: morning is different from daytime, evening, and bedtime. Tap any word or sentence to hear it in German.",
"في الدرس ده بنتعلم طريقة تانية نقول بيها اسمنا ونسأل عن اسم اللي قدامنا: Mein Name ist... بنراجع كمان الطرق اللي اتعلمناها في الدرس الأول.": "In this lesson we learn another way to say our name and ask for the name of the person in front of us: Mein Name ist... We also review the ways we learned in the first lesson.",
"آخر درس في الكتاب: الأرقام من صفر لمية، وبعدين بنتعلم نقول الساعة. دوس على أي رقم أو جملة تسمعه متنطق بالألماني.": "The last lesson in the book: numbers from zero to one hundred, then we learn to tell the time. Tap any number or sentence to hear it in German.",
"كلمات الدرس": "Lesson words",
"الكلمات الأساسية اللي بيبني بيها الطفل جمل التعارف. دوس على أي كلمة تسمعها.": "The basic words the child uses to build introduction sentences. Tap any word to hear it.",
"الكلمات الجديدة اللي بيبني بيها الطفل جمل الدرس. دوس على أي كلمة تسمعها.": "The new words the child uses to build the lesson's sentences. Tap any word to hear it.",
"القاعدة": "Rule",
"جمل الدرس — دوس على أي جملة تسمعها": "Lesson sentences — tap any sentence to hear it",
"تمارين الدرس — زي الكتاب واكتر": "Lesson exercises — like the book, and more",
"الحروف": "Letters",
"دوس على أي حرف تسمع اسمه بالألماني، وجنبه نطقه مقرب بالعربي. الألماني فيه 3 حروف زيادة: ä و ö و ü، وحرف ß (بيتقال Eszett).": "Tap any letter to hear its name in German, with an approximate pronunciation next to it. German has 3 extra letters: ä, ö and ü, plus the letter ß (called Eszett).",
"كلمة على كل حرف": "One word for each letter",
"من صفحة «Unsere Welt» في الكتاب: كلمة بتبدأ بكل حرف من A لـ Z. دوس تسمع الكلمة، وتحتها معناها.": "From the \"Unsere Welt\" page in the book: a word that starts with each letter from A to Z. Tap to hear the word, with its meaning underneath.",
"كلمة فيها ü": "A word with ü",
"حرف ü في كلمة حقيقية: دوس تسمع Mütze.": "The letter ü in a real word: tap to hear Mütze.",
"أوقات اليوم": "Times of day",
"أربع كلمات أساسية لازم نحفظها كويس، لأن التحية بتتغير على حسبها.": "Four key words we need to know well, because the greeting changes depending on them.",
"التحيات": "Greetings",
"كل تحية وليها وقتها. «Hallo» تنفع في أي وقت، و«Tschüss» بنقولها لما نسيب بعض.": "Every greeting has its time. \"Hallo\" works at any time, and \"Tschüss\" is what we say when we part.",
"الأرقام من صفر ل12": "Numbers from zero to 12",
"دي أهم أرقام الدرس، وهنحتاجها كمان في الساعة.": "These are the most important numbers in the lesson, and we will need them for telling time too.",
"من 13 لعشرين": "From 13 to 20",
"العشرات والمية": "The tens and one hundred",
"الساعة": "Time",
"شوف الساعة": "Look at the clock",
"هذه كلماتنا الجديدة:": "Here are our new words:",
"هيا نتعلّم كيف نعرّف بأنفسنا بالألمانية! نقول اسمنا، ونسأل عن اسم صديقنا.": "Let's learn how to introduce ourselves in German! We say our name and ask about our friend's name.",
"نتعلم حروف اللغة الألمانية من A إلى Z، ومعها الحروف ä و ö و ü و ß.": "We learn the letters of the German alphabet from A to Z, plus ä, ö, ü and ß.",
"نتعلم كيف نقول أهلاً في أوقات مختلفة من اليوم. بسيطة وممتعة!": "We learn how to say hello at different times of the day. Simple and fun!",
"نتعلم الأرقام من 1 إلى 10 بالألمانية. اضغط على أي رقم لتسمعه! 👂": "We learn the numbers from 1 to 10 in German. Tap any number to hear it! 👂",
"دي الحروف الألمانية.": "These are the German letters.",
"كل تحية": "Every greeting",
"القاعدة: طريقتين تقول اسمك": "Rule: two ways to say your name",
"تلات طرق تقول اسمك": "Three ways to say your name",
"تلات طرق نسأل بيها عن الاسم. كلها صح وكلها سمعناها في الكتاب.": "Three ways to ask for a name. All of them are correct and we heard all of them in the book.",
"خلي بالك من التصريف: مع": "Watch the verb form: with",
"بنقول": "we say",
"، ومع": ", and with",
"· ومع «Wer bist du?» بنجاوب بـ": "· and to \"Wer bist du?\" we answer with",
"وللسؤال:": "And for the question:",
"في الألماني بنقول الآحاد الأول وبعدين العشرات:": "In German we say the ones first and then the tens:",
"فكر: بنقول الآحاد الأول": "Think: we say the ones first",
"الأرقام المركبة معكوسة!": "Compound numbers are reversed!",
"يعني حرفياً «تلاتة وخمسين»:": "Literally \"three and fifty\":",
"زي العربي بالظبط: تلاتة وخمسين!": "Just like Arabic: three and fifty!",
"لاحظ النمط: الرقم الصغير + zehn، زي تلاتاشر = drei + zehn.": "Notice the pattern: the small number + zehn, like thirteen = drei + zehn.",
"لاحظ إن 30 بتتكتب dreißig بحرف الـ ß، مش zehn.": "Notice that 30 is written dreißig with the letter ß, not zehn.",
"Guten أو Gute؟": "Guten or Gute?",
"ليه بنقول Guten في تلات تحيات وGute في واحدة؟": "Why do we say Guten in three greetings and Gute in one?",
"Morgen وTag وAbend كلمات مذكرة، فبنقول": "Morgen, Tag and Abend are masculine words, so we say",
". لكن Nacht كلمة مؤنثة، فبنقول": ". But Nacht is a feminine word, so we say",
"مؤنثة، فنقول": "feminine, so we say",
". و«Gute Nacht» بنقولها بس قبل النوم، مش تحية مساء عادية.": ". And we only say \"Gute Nacht\" before going to sleep, not as an ordinary evening greeting.",
"سؤالين بنفس المعنى: بنسأل بيهم عن الوقت.": "Two questions with the same meaning: we use them to ask the time.",
"أنا عندي لوكاس": "I have Lukas",
"اسمي لوكاس": "My name is Lukas",
"اسمي توماس.": "My name is Thomas.",
"اسمي كريستينا. وانت اسمك إيه؟": "My name is Christina. And what's your name?",
"اسمك إيه؟ اسمي ياسمين. وانت؟": "What's your name? My name is Jasmin. And you?",
"أهلاً! أنا اسمي ياسمين. وانت اسمك إيه؟": "Hello! My name is Jasmin. And what's your name?",
"أنا اسمي أنيتا. وانت اسمك إيه؟": "My name is Anita. And what's your name?",
"أنا اسمي توماس.": "My name is Thomas.",
"أنا اسمي كريستينا. وانت اسمك إيه؟": "My name is Christina. And what's your name?",
"أنا اسمي ياسمين. وانت اسمك إيه؟": "My name is Jasmin. And what's your name?",
"أنا توماس. وانت مين؟": "I am Thomas. And who are you?",
"أنا سباستيان. وانت مين؟": "I am Sebastian. And who are you?",
"أنا لوكاس.": "I am Lukas.",
"أنا لوكاس. وانت مين؟": "I am Lukas. And who are you?",
"صباح الخير لوكاس": "Good morning, Lukas",
"باي باي لوكاس": "Bye bye, Lukas",
"باي باي! مع السلامة!": "Bye bye! Goodbye!",
"انت مين؟": "Who are you?",
"انت مين؟ (الدرس 1)": "Who are you? (Lesson 1)",
"انت اسمك إيه؟": "What's your name?",
"انت اسمك إيه؟ (الدرس 1)": "What's your name? (Lesson 1)",
"انت عامل إيه؟": "How are you?",
"اسمك إيه؟": "What's your name?",
"اسمي إيه؟": "What is my name?",
"ما اسمك؟": "What is your name?",
"ما هو اسمك؟": "What is your name?",
"مَن أنتَ؟": "Who are you?",
"عندك كام سنة؟": "How old are you?",
"أهلاً 👋": "Hello 👋",
"وداعاً 👋": "Goodbye 👋",
"إيه معنى الكلمة دي؟": "What does this word mean?",
"إيه معنى الجملة دي؟": "What does this sentence mean?",
"إيه معنى السؤال ده؟": "What does this question mean?",
"أي حرف سمعته؟": "Which letter did you hear?",
"أي تحية سمعتها؟": "Which greeting did you hear?",
"أي رقم سمعته؟": "Which number did you hear?",
"اسمع الحرف واختاره": "Listen to the letter and choose it",
"اسمع التحية واختارها": "Listen to the greeting and choose it",
"اسمع الرقم واختاره": "Listen to the number and choose it",
"الكلمة دي بتبدأ بأي حرف؟": "Which letter does this word start with?",
"بأي حرف تبدأ الكلمة؟": "Which letter does the word start with?",
"انظر إلى الصورة. بأي حرف تبدأ الكلمة الألمانية؟": "Look at the picture. Which letter does the German word start with?",
"الشمس طالعة. نقول إيه؟": "The sun is up. What do we say?",
"الشمس بتغرب. نقول إيه؟": "The sun is setting. What do we say?",
"هننام. نقول إيه قبل النوم؟": "We are going to sleep. What do we say before bed?",
"صديقك قابلك في الشارع. تقوله إيه؟": "Your friend met you in the street. What do you say?",
"الوقت الصبح. بقول: صباح الخير!": "It is morning. I say: good morning!",
"الوقت نهار. بقول: نهارك سعيد!": "It is daytime. I say: have a good day!",
"الوقت مساء. بقول: مساء الخير!": "It is evening. I say: good evening!",
"الوقت ليل. بقول: تصبح على خير!": "It is night. I say: good night!",
"أهلاً أو وداعاً؟": "Hello or goodbye?",
"أي رقم؟": "Which number?",
"حد سألك السؤال ده. ترد بإيه؟": "Someone asked you this question. How do you answer?",
"اختار الكلمة الناقصة": "Choose the missing word",
"كمّل السؤال: عايز يسأل عن اسم اللي قدامه": "Complete the question: he wants to ask the name of the person in front of him",
"الجملة دي فيها طريقتين من طرق الاسم. إيه هما؟": "This sentence has two of the ways to say a name. Which are they?",
"الساعة كام في الصورة؟": "What time is it in the picture?",
"الساعة كام؟": "What time is it?",
"الساعة كام؟ (طريقة تانية)": "What time is it? (another way)",
"الساعة تسعة. تصبح على خير!": "It is nine o'clock. Good night!",
"الساعة تمانية. صباح الخير!": "It is eight o'clock. Good morning!",
"الساعة تلاتة.": "It is three o'clock.",
"كام بالونة في الصورة؟": "How many balloons are in the picture?",
"كام بالونة؟ خمس بالونات.": "How many balloons? Five balloons.",
"كام شجرة في الصورة؟": "How many trees are in the picture?",
"كام كتاب في الصورة؟": "How many books are in the picture?",
"كام كتاب؟ تلات كتب.": "How many books? Three books.",
"عدّ الصور": "Count the pictures",
"عد البالونات": "Count the balloons",
"عد الشجر": "Count the trees",
"عد الكتب": "Count the books",
"خمسطاشر ولا خمسين؟ ركز!": "Fifteen or fifty? Focus!",
"تلميح:": "Hint:",
"المعنى: أنا اسمي توماس.": "Meaning: My name is Thomas.",
"المعنى: أنا اسمي ياسمين.": "Meaning: My name is Jasmin.",
"المعنى: أنا لوكاس.": "Meaning: I am Lukas.",
"المعنى: ما اسمك؟": "Meaning: What is your name?",
"المعنى: مَن أنتَ؟": "Meaning: Who are you?",
"لأ، الصح: Hallo": "No, the right one: Hallo",
"لأ، الصح: Wie heißt du?": "No, the right one: Wie heißt du?",
"لأ، الصح: ist": "No, the right one: ist",
"لأ، الصح: sechzig": "No, the right one: sechzig",
"يعني إيه بالألماني؟": "What is it in German?",
"— الكلمة": "— the word",
"أكمل الكلمة الناقصة ✏️": "Complete the missing word ✏️",
"رتّب كلمات الجملة 🧩": "Put the sentence words in order 🧩",
"تحقّق ✓": "Check ✓",
"طابق الكلمة مع معناها": "Match the word with its meaning",
"طابق المشهد مع التحية": "Match the scene with the greeting",
"عدّ واختر الرقم": "Count and choose the number",
"النجوم": "Stars",
"النتيجة": "Result",
"النهاية": "The end",
"خلصنا الاختبار": "The quiz is finished",
"أسئلة الدرس": "Lesson questions",
"قائمة": "List",
"النشاط التالي": "Next activity",
"النشاط التالي ⬅": "Next activity ⬅",
"التالي": "Next",
"التالي ⬅": "Next ⬅",
"السؤال اللي بعده ⬅": "Next question ⬅",
"شوف النتيجة ⬅": "See the result ⬅",
"اختبر نفسك من الأول 🔁": "Test yourself again from the start 🔁",
"العب مرة أخرى": "Play again",
"العب مرة أخرى 🔁": "Play again 🔁",
"العودة إلى البداية 🏠": "Back to the start 🏠",
"إنهاء": "Finish",
"ابدأ ▶": "Start ▶",
"ابدأ اللعب ▶": "Start playing ▶",
"حاول مرة أخرى": "Try again",
"حاول مرة أخرى!": "Try again!",
"حاول مرة أخرى! 💪": "Try again! 💪",
"حاول مرة أخرى 💪": "Try again 💪",
"أحسنت!": "Well done!",
"أحسنت! 🎉": "Well done! 🎉",
"أحسنت! 🎉 ⭐": "Well done! 🎉 ⭐",
"أحسنت! ⭐": "Well done! ⭐",
"أحسنت! ⭐⭐": "Well done! ⭐⭐",
"رائع!": "Great!",
"رائع! 🎉": "Great! 🎉",
"ممتاز!": "Excellent!",
"ممتاز! 🎉": "Excellent! 🎉",
"برافو!": "Bravo!",
"برافو! 🎉": "Bravo! 🎉",
"برافو! 🎉 ⭐": "Bravo! 🎉 ⭐",
"صح!": "Correct!",
"صح! 🎉": "Correct! 🎉",
"صح! برافو 👏": "Correct! Bravo 👏",
"صحيح!": "Correct!",
"🔊 اسمع": "🔊 Listen",
"🔊 اسمع الجملة": "🔊 Listen to the sentence",
"🔊 اسمع الرقم": "🔊 Listen to the number",
"🔊 اسمع الكلمة": "🔊 Listen to the word",
"🔊 الصوت: يعمل": "🔊 Sound: on",
"🔊 الصوت": "🔊 Sound",
"🔇 الصوت": "🔇 Sound",
"🔇 الصوت: متوقف": "🔇 Sound: off",
"الصوت مغلق — شغّله لتسمع": "Sound is off — turn it on to listen",
"عدد النجوم": "Number of stars",
"كأس ذهبي": "Golden trophy",
"الحرف": "The letter",
"أكمل التحية. اختر الكلمة الصحيحة.": "Complete the greeting. Choose the correct word.",
"أكمل العدّ. ما الرقم الذي يأتي بعد ذلك؟": "Complete the count. Which number comes next?",
"ما الرقم التالي؟": "What is the next number?",
"ما معنى هذه الكلمة الألمانية؟": "What does this German word mean?",
"ما هذا الرقم؟": "What is this number?",
"اقرأ الكلمة، ثم اختر الرقم الذي تعنيه.": "Read the word, then choose the number it means.",
"اقرأ التحية. هل نقولها عند اللقاء أم عند الوداع؟": "Read the greeting. Do we say it when meeting or when parting?",
"اسمع التحية": "Listen to the greeting",
"اسمع واختر التحية": "Listen and choose the greeting",
"اسمع الجملة": "Listen to the sentence",
"اسمع الجملة واخترها 👂": "Listen to the sentence and choose it 👂",
"اسمع الحرف": "Listen to the letter",
"اسمع الحرف واختره": "Listen to the letter and choose it",
"اسمع الحرف، ثم اختره من الحروف.": "Listen to the letter, then choose it from the letters.",
"اسمع الرقم": "Listen to the number",
"اسمع الكلمة": "Listen to the word",
"اسمع واختر الرقم": "Listen and choose the number",
"اضغط الكلمات بالترتيب الصحيح لتكوّن الجملة. اضغط كلمة في الأعلى لإرجاعها.": "Tap the words in the correct order to make the sentence. Tap a word at the top to put it back.",
"اضغط على السماعة واسمع التحية بالألمانية، ثم اخترها.": "Tap the speaker to hear the greeting in German, then choose it.",
"اضغط على السماعة واسمع الرقم بالألمانية، ثم اختره.": "Tap the speaker to hear the number in German, then choose it.",
"اضغط على 🔊 لتسمع الحرف مرة أخرى": "Tap 🔊 to hear the letter again",
"اضغط 🔊 لتسمع الجملة بالألمانية، ثم اختر الجملة الصحيحة.": "Tap 🔊 to hear the sentence in German, then choose the correct sentence.",
"اختر الحرف الناقص": "Choose the missing letter",
"اختر الكلمة الألمانية الصحيحة لتكمل الجملة.": "Choose the correct German word to complete the sentence.",
"الحرف الأول ناقص. اختر الحرف الصحيح ليكتمل الكلمة.": "The first letter is missing. Choose the correct letter to complete the word.",
"انظر إلى المشهد. ما التحية المناسبة لهذا الوقت؟": "Look at the scene. Which greeting fits this time of day?",
"عدّ الصور، ثم اختر الرقم الصحيح بالألمانية.": "Count the pictures, then choose the correct number in German.",
"إيه الكلمة الناقصة؟": "What is the missing word?",
"تعلمت الأرقام الألمانية من 1 إلى 10! 🎉": "You learned the German numbers from 1 to 10! 🎉",
"تعلمت التحيات الألمانية! 🎉": "You learned the German greetings! 🎉",
"ممتاز! 6 من 6. جاهزين للدرس الجاي.": "Excellent! 6 out of 6. Ready for the next lesson.",
"العب 4 أنشطة قصيرة واجمع 20 نجمة ⭐": "Play 4 short activities and collect 20 stars ⭐",
"العب 4 أنشطة واجمع 20 نجمة!": "Play 4 activities and collect 20 stars!",
"العب 4 أنشطة واجمع 20 نجمة! ⭐": "Play 4 activities and collect 20 stars! ⭐",
"الكتاب كامل": "The whole book",
"المعنى": "Meaning",
"Was passt hier nicht?": "Was passt hier nicht?",
"في كل سؤال توجد أربع كلمات ألمانية.": "In each question there are four German words.",
"اضغط على الكلمة المختلفة، التي لا تناسب الباقي!": "Tap the odd word, the one that doesn't fit with the others!",
"🔊 الضغط على أي كلمة ينطقها بالألماني.": "🔊 Tapping any word says it in German.",
"✅ بعد الإجابة الصحيحة ستظهر معاني الكلمات والسبب.": "✅ After a correct answer, the word meanings and the reason appear.",
"⭐⭐ أسئلة النشاطين 1 و2 بنجمتين، وأسئلة النشاطين 3 و4 بنجمة واحدة. المجموع 20 نجمة!": "⭐⭐ Questions in activities 1 and 2 earn two stars, and questions in activities 3 and 4 earn one star. The total is 20 stars!",
"اضغط على الكلمة المختلفة 👇": "Tap the odd word 👇",
"معاني الكلمات — اضغط على أي كلمة لسماعها 🔊": "Word meanings — tap any word to hear it 🔊",
"المختلف بين الكلمات 🔍": "The odd one among the words 🔍",
"المختلف بين الكلمات 👀": "The odd one among the words 👀",
"أسماء الأولاد والبنات 👦👧": "Boys' and girls' names 👦👧",
"خليط من الكلمات 🧩": "A mix of words 🧩",
"⭐⭐ هذا السؤال بنجمتين": "⭐⭐ This question is worth two stars",
"⭐ هذا السؤال بنجمة واحدة": "⭐ This question is worth one star",
"المختلف ⭐": "The odd one ⭐",
"شاهد النتيجة 🏆": "See the result 🏆",
"السؤال التالي ▶": "Next question ▶",
"رائع! أنت تجد الكلمة المختلفة بسرعة 🔍": "Great! You find the odd word fast 🔍",
"عمل جميل! العب مرة أخرى وستجد المختلف أسرع 🔍": "Nice work! Play again and you'll find the odd one even faster 🔍",
"محاولة طيبة! العب مرة أخرى وتذكّر معاني الكلمات 🔍": "Good try! Play again and remember the word meanings 🔍",
"ليست اسم شخص، والباقي أسماء أشخاص.": "is not a person's name, and the others are names of people.",
"ليست طائراً، والباقي طيور.": "is not a bird, and the others are birds.",
"ليست من أشياء البحر، والباقي من البحر.": "is not a sea thing, and the others are from the sea.",
"ليس في السماء، والباقي في السماء.": "is not in the sky, and the others are in the sky.",
"ليس حيواناً، والباقي حيوانات.": "is not an animal, and the others are animals.",
"ليست حيواناً، والباقي حيوانات.": "is not an animal, and the others are animals.",
"اسم ولد، والباقي أسماء بنات.": "is a boy's name, and the others are girls' names.",
"اسم بنت، والباقي أسماء أولاد.": "is a girl's name, and the others are boys' names.",
"حيوان، والباقي أشياء في السماء.": "is an animal, and the others are things in the sky.",
"الحرف هو": "The letter is",
"الكلمة هي": "The word is",
"الكلمة الكاملة هي": "The full word is",
"نقولها عند اللقاء!": "we say it when we meet!",
"نقولها عند الوداع!": "we say it when we part!",
"أنا اسمي …": "My name is …",
"أنا …": "I am …",
"أنا اسمي ياسمين": "My name is Jasmin",
"اسمي ياسمين": "My name is Jasmin",
"أنا ياسمين": "I am Jasmin",
"بالألماني": "in German",
"لأ، جرب تاني": "No, try again",
"لأ، الصح:": "No, the right one:",
"شوف الصورة": "Look at the picture",
"شوف النتيجة": "See the result",
"السؤال اللي بعده": "Next question",
"أنتَ اسمك ياسمين.": "Your name is Jasmin.",
"أنتَ لوكاس.": "You are Lukas.",
"أنتَ اسمك توماس.": "Your name is Thomas.",
"أنتِ ياسمين.": "You are Jasmin.",
"أنا ياسمين.": "I am Jasmin.",
"أنا اسمي لوكاس.": "My name is Lukas.",
"أنتَ اسمك لوكاس.": "Your name is Lukas.",
"أجب عن السؤال 💬": "Answer the question 💬",
"اختر الجواب الصحيح عن هذا السؤال.": "Choose the correct answer to this question.",
"🔊 اسمع السؤال": "🔊 Listen to the question",
"الآن تستطيع أن تعرّف بنفسك بالألمانية:": "Now you can introduce yourself in German:",
"ممتاز! جمعت كل النجوم الـ 20!": "Excellent! You collected all 20 stars!",
"ممتاز! حصلت على كل النجوم! 🏆": "Excellent! You got all the stars! 🏆",
"🔇 الصوت: مغلق": "🔇 Sound: off",
"إكسيليفون": "xylophone",
"طيور": "birds",
"باب": "door",
"شارع": "street",
"النشاط": "Activity",
"السؤال": "Question",
"سؤال": "Question",
"من": "of",
"بكون": "am",
"ليس اسم شخص، والباقي أسماء أشخاص.": "is not a person's name, and the others are names of people.",
"Nacht. و«Gute Nacht» بنقولها بس قبل النوم، مش تحية مساء عادية.": "Nacht. And \"Gute Nacht\" is only said before going to sleep, not as an ordinary evening greeting.",
"ارجع للدروس واسمع الكلمات تاني وبعدين جرب من الأول.": "Go back to the lessons, listen to the words again, then try again from the start.",
"؟": "?",
"كلمات الأوملاوت": "Umlaut words",
"الصورة دي بتوضح الفكرة: ä في Äpfel، ö في Öl، ü في Mütze، وحرف ß في Fuß (بيتقال زي ss). دوس على أي كلمة تسمعها.": "This picture shows the idea: ä in Äpfel, ö in Öl, ü in Mütze, and the letter ß in Fuß (said like ss). Tap any word to hear it.",
"تفاحة": "apple",
"تفاح (الجمع: A بقت Ä)": "apples (plural: A becomes Ä)",
"زيت": "oil",
"قدم": "foot",
"تفاح": "apples",
"الصورة دي بتوضح الفكرة: ⁦Apfel → Äpfel⁩ (A ← Ä)، ⁦Öl⁩ (O ← Ö)، ⁦Mütze⁩ (U ← Ü)، ⁦Fuß⁩ (حرف ß بيتقال زي ss). دوس على أي كلمة تسمعها.": "This picture shows the idea: ⁦Apfel → Äpfel⁩ (A → Ä), ⁦Öl⁩ (O → Ö), ⁦Mütze⁩ (U → Ü), ⁦Fuß⁩ (the letter ß is said like ss). Tap any word to hear it.",
"إيه الحرف الخاص في الكلمة دي؟": "Which special letter is in this word?",
"الفكرة: ⁦Apfel → Äpfel⁩ (A ← Ä)، ⁦Öl⁩ (O ← Ö)، ⁦Mütze⁩ (U ← Ü)، ⁦Fuß⁩ (حرف ß بيتقال زي ss). دوس على أي كلمة تسمعها.": "The idea: ⁦Apfel → Äpfel⁩ (A → Ä), ⁦Öl⁩ (O → Ö), ⁦Mütze⁩ (U → Ü), ⁦Fuß⁩ (the letter ß is said like ss). Tap any word to hear it."
};
var LETTER = {A:'ah',B:'bay',C:'tseh',D:'deh',E:'eh',F:'eff',G:'geh',H:'hah',I:'ee',J:'yot',K:'kah',L:'ell',M:'em',N:'en',O:'oh',P:'pay',Q:'koo',R:'err',S:'ess',T:'teh',U:'oo',V:'fow',W:'veh',X:'iks',Y:'ypsilon',Z:'tset','ä':'ah (umlaut)','ö':'rounded "o" (umlaut)','ü':'"ee" with rounded lips (umlaut)','ß':'ess-tset'};
var AR = /[\u0600-\u06FF]/;
var SEG = /[\u0600-\u06FF][\u0600-\u06FF\s«»،؟!.:\/…()\-]*/g;
var PUN = {'؟':'?','،':','};
function core(s){ return s.replace(/\s+/g,' ').trim(); }
function segTr(seg){
  var m = /^(.*?)([\s(·—\-)]*)$/.exec(seg), body = m[1], tail = m[2];
  if (D[body]) return D[body] + tail;
  var m2 = /^(.*?)([.!؟?:،]+)$/.exec(body);
  if (m2 && D[m2[1]]) return D[m2[1]] + m2[2].replace(/[؟،]/g,function(c){return PUN[c];}) + tail;
  return seg;
}
function tr(s){
  var c = core(s);
  if (!AR.test(c)) return s;
  var out;
  if (D[c] !== undefined) out = D[c];
  else {
    var m;
    if ((m = /^(\d+) \/ (\d+) نجمة$/.exec(c))) out = m[1]+' / '+m[2]+' stars';
    else if ((m = /^السؤال (\d+) من (\d+)$/.exec(c)) || (m = /^سؤال (\d+) من (\d+)$/.exec(c))) out = 'Question '+m[1]+' of '+m[2];
    else if ((m = /^النشاط (\d+) من (\d+)$/.exec(c))) out = 'Activity '+m[1]+' of '+m[2];
    else if ((m = /^جبت (\d+) من (\d+)\.(.*)$/.exec(c))) out = 'You got '+m[1]+' out of '+m[2]+'.'+(m[3]?' '+tr(m[3].trim()):'');
    else if ((m = /^ممتاز! (\d+) من (\d+)\.(.*)$/.exec(c))) out = 'Excellent! '+m[1]+' out of '+m[2]+'.'+(m[3]?' '+tr(m[3].trim()):'');
    else if ((m = /^(أحسنت|رائع|ممتاز|برافو|صح|صحيح)! (.+)$/.exec(c)) && AR.test(m[2]) ) out = tr(m[1]+'!')+' '+tr(m[2]);
    else if ((m = /^(.+?) يعني (.+)\. اضغط للسماع$/.exec(c))) {
      var g = (m[1].length===1 && LETTER[m[1]]) ? LETTER[m[1]] : tr(m[2]);
      out = m[1]+' means '+g+'. Tap to hear';
    }
    else if ((m = /^(.+?) يعني (.+) اضغط للسماع$/.exec(c))) out = m[1]+' means '+tr(m[2])+' Tap to hear';
    else if ((m = /^(.+?) يعني (.+)\. اضغط للسماع$/.exec(c))) out = m[1]+' means '+tr(m[2])+'. Tap to hear';
    else if ((m = /^الدرس (\d+): (.+?) — (.+)$/.exec(c))) out = 'Lesson '+m[1]+': '+m[2]+' — '+tr(m[3]);
    else out = c.replace(SEG, segTr);
  }
  var lead = /^\s*/.exec(s)[0], trail = /\s*$/.exec(s)[0];
  return lead + out + trail;
}
var lang = 'ar';
try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'ar'; } catch(e){}
var root = document.documentElement;
function applyDir(){
  root.setAttribute('lang', lang); root.setAttribute('dir', lang==='en' ? 'ltr' : 'rtl');
}
applyDir();
var css = document.createElement('style');
css.textContent = [
 '.lang-btn{font:inherit;font-weight:800;font-size:13px;line-height:1;min-height:44px;min-width:44px;padding:0 12px;border-radius:999px;cursor:pointer;border:2px solid rgba(255,255,255,.8);background:rgba(255,255,255,.16);color:#fff;white-space:nowrap}',
 '.lang-btn.floating{position:fixed;top:14px;inset-inline-start:14px;z-index:41;border:1px solid #BFE0DC;background:#fff;color:#006861;box-shadow:0 2px 10px rgba(0,0,0,.10)}',
 'html[dir=ltr] .drawer{transform:translateX(110%);box-shadow:8px 0 30px rgba(37,31,33,.18)}',
 'html[dir=ltr] .drawer.open{transform:translateX(0)}',
 'html[dir=ltr] .howto,html[dir=ltr] .answer-panel,html[dir=ltr] .meaning-row{text-align:left}',
 'html[dir=ltr] .game-cta .gc-go{transform:scaleX(-1)}'
].join('\n');
document.head.appendChild(css);

var busy = false;
function skip(el){ return el && el.closest && el.closest('script,style,textarea,[data-noi18n]'); }
function doText(n){
  if (n.__en !== undefined && n.nodeValue === n.__en) return;
  var p = n.parentNode; if (!p || skip(p)) return;
  n.__ar = n.nodeValue; n.__en = undefined;
  if (lang !== 'en' || !AR.test(n.nodeValue)) return;
  var e;
  if (p.classList && p.classList.contains('ar') && p.closest && p.closest('.word')) {
    var d = p.closest('.word').querySelector('.de');
    var L = d && d.textContent.trim();
    if (L && L.length===1 && LETTER[L] && /^(آ|بيه|تسيه|ديه|إيه|إف|جيه|ها|إي|يوت|كا|إل|إم|إن|أو|كو|إر|إس|تيه|فاو|ڤيه|إكس|إيبسيلون|تسيت|إس تسيت)$/.test(core(n.nodeValue))) e = LETTER[L];
  }
  if (e === undefined) e = tr(n.nodeValue);
  if (e !== n.nodeValue) { n.__en = e; n.nodeValue = e; }
}
var ATTRS = ['aria-label','alt','title'];
function doAttr(el, a){
  if (skip(el)) return;
  var v = el.getAttribute(a); if (v === null) return;
  var st = el.__i18n || (el.__i18n = {});
  if (st[a] && st[a].en === v) return;
  st[a] = {ar: v, en: undefined};
  if (lang !== 'en' || !AR.test(v)) return;
  var e = tr(v);
  if (e !== v) { st[a].en = e; el.setAttribute(a, e); }
}
function walk(node){
  if (node.nodeType === 3) { doText(node); return; }
  if (node.nodeType !== 1) return;
  if (skip(node)) return;
  var tn = node.nodeName; if (tn === 'SCRIPT' || tn === 'STYLE') return;
  for (var i=0;i<ATTRS.length;i++) if (node.hasAttribute(ATTRS[i])) doAttr(node, ATTRS[i]);
  for (var c = node.firstChild; c; c = c.nextSibling) walk(c);
}
function restoreAll(node){
  if (node.nodeType === 3) { if (node.__en !== undefined && node.nodeValue === node.__en) node.nodeValue = node.__ar; node.__en = undefined; return; }
  if (node.nodeType !== 1) return;
  if (node.__i18n) for (var a in node.__i18n) { var s = node.__i18n[a]; if (s.en !== undefined && node.getAttribute(a) === s.en) node.setAttribute(a, s.ar); s.en = undefined; }
  for (var c = node.firstChild; c; c = c.nextSibling) restoreAll(c);
}
var mo = new MutationObserver(function(muts){
  if (busy) return; busy = true;
  try {
    mo.disconnect();
    muts.forEach(function(m){
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttr(m.target, m.attributeName);
      else m.addedNodes.forEach(walk);
    });
  } finally { busy = false; observe(); }
});
function observe(){ mo.observe(root, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTRS}); }
function btnLabel(){ return lang === 'en' ? 'عربي' : 'EN'; }
var btn;
function setLang(l){
  lang = l === 'en' ? 'en' : 'ar';
  try { localStorage.setItem('lang', lang); } catch(e){}
  applyDir();
  mo.disconnect();
  if (lang === 'en') walk(root); else restoreAll(root);
  if (btn) { btn.textContent = btnLabel(); btn.setAttribute('aria-label', lang==='en' ? 'العربية' : 'English'); }
  observe();
}
function init(){
  btn = document.createElement('button');
  btn.type = 'button'; btn.id = 'langBtn'; btn.className = 'lang-btn'; btn.setAttribute('data-noi18n','');
  btn.textContent = btnLabel(); btn.setAttribute('aria-label', lang==='en' ? 'العربية' : 'English');
  var bar = document.querySelector('.topbar');
  if (bar) { bar.appendChild(btn); } else { btn.className += ' floating'; document.body.appendChild(btn); }
  btn.addEventListener('click', function(){ setLang(lang === 'en' ? 'ar' : 'en'); });
  if (lang === 'en') walk(root);
  observe();
}
window.__i18n = {tr: tr, setLang: setLang, lang: function(){return lang;}};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
