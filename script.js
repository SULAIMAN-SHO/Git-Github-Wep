/**
 * --------------------------------------------------------------------------
 * 1. قاعدة بيانات أوامر Git و GitHub التفصيلية
 * --------------------------------------------------------------------------
 */
const commandsData = [
    {
        name: "git init",
        command: "git init",
        difficulty: "beginner",
        tags: ["git"],
        description: "تهيئة مستودع Git محلي جديد تماماً داخل المجلد الحالي.",
        whenToUse: "عندما تبدأ مشروعاً برمجياً جديداً على جهازك وتريد البدء في تتبع التعديلات والملفات باستخدام نظام التحكم بالنسخ Git.",
        whatItDoes: "يقوم بإنشاء مجلد مخفي في جذر المشروع يدعى '.git'، والذي يحوي كافة البنى التحتية والتاريخ لتتبع التعديلات والنسخ البرمجية.",
        arguments: [
            { arg: "[directory_name]", desc: "(اختياري) يقوم بإنشاء مجلد جديد بهذا الاسم المكتوب وتهيئته مباشرة كمستودع Git بديل." }
        ],
        example: "git init my-new-portfolio",
        notes: "لا تقم مطلقاً بتعديل أو حذف مجلد '.git' يدوياً، حذفه سيمحو كامل تاريخ التعديلات والفروع لمشروعك.",
        commonErrors: "تشغيل الأمر داخل مستودع Git فرعي قائم بالفعل، سيعيد ذلك تهيئة الملفات فقط ولكن يفضل تجنبه لمنع التداخل الهيكلي."
    },
    {
        name: "git clone",
        command: "git clone [url]",
        difficulty: "beginner",
        tags: ["git", "remote"],
        description: "استنساخ وتحميل مشروع ومستودع مخزن خارجياً إلى حاسوبك.",
        whenToUse: "عند الرغبة في تحميل نسخة عمل كاملة من مشروع متاح على GitHub لمتابعته أو للتعديل والمساهمة به.",
        whatItDoes: "ينسخ كامل الملفات والمجلدات وتاريخ الـ commits والفروع من الرابط المحدد وينشئ مجلداً على جهازك يحوي المستودع جاهزاً.",
        arguments: [
            { arg: "[url]", desc: "(إجباري) الرابط المباشر للمستودع الخارجي (مثال: من GitHub)." },
            { arg: "[target_folder]", desc: "(اختياري) اسم مجلد مخصص ترغب بحفظ الملفات بداخله على جهازك عوضاً عن الاسم الأصلي للمستودع." }
        ],
        example: "git clone https://github.com/SULAIMAN-SHO/Ai-Automation.git custom-folder-name",
        notes: "عند استخدام Clone، سيقوم Git تلقائياً بربط مستودعك المحلي بالمستودع البعيد تحت اسم مستعار افتراضي هو 'origin'.",
        commonErrors: "ظهور خطأ 'Repository not found'؛ وسببه غالباً إدخال رابط غير دقيق أو عدم توفر صلاحية وصول (إذا كان المستودع خاصاً Private)."
    },
    {
        name: "git add",
        command: "git add .",
        difficulty: "beginner",
        tags: ["git"],
        description: "إدراج وتجهيز التغييرات البرمجية تمهيداً لحفظها.",
        whenToUse: "بعد قيامك بإجراء كتابات أو تعديلات على ملفات مشروعك وتأكدك من سلامتها وترغب بتهيئتها للحفظ الكلي.",
        whatItDoes: "ينقل الملفات المعينة من مساحة العمل الحرة (Working Directory) إلى منطقة التجهيز المؤقتة (Staging Area).",
        arguments: [
            { arg: ".", desc: "إضافة كافة الملفات الجديدة والمعدلة والمحذوفة في المجلد الحالي وكافة تفرعاته." },
            { arg: "[file_name]", desc: "تحديد ملف واحد معين بالاسم لتجهيزه فقط دون بقية الملفات المعدلة." }
        ],
        example: "git add index.html",
        notes: "الملفات التي لا تدرج ضمن هذا الأمر لن يتم شملها بالـ commit القادم وستبقى معلقة كأشياء غير متتبعة.",
        commonErrors: "كتابة مسار ملف خاطئ أو تجاهل إدراج النقاط يؤدي لعدم استجابة المترجم."
    },
    {
        name: "git commit",
        command: "git commit -m \"[commit_message]\"",
        difficulty: "beginner",
        tags: ["git"],
        description: "حفظ وتسجيل لقطة دائمة وموثقة للتغييرات البرمجية.",
        whenToUse: "بعد إدراج الملفات بـ git add، وعند الرغبة في توثيق ميزة برمجية مكتملة أو تعديل معين لتستطيع العودة إليه لاحقاً.",
        whatItDoes: "يجمد التغييرات المتواجدة في منطقة التحضير ويمنحها كوداً فريداً (SHA-1 hash) مع توثيق الرسالة والوقت وهوية المطور.",
        arguments: [
            { arg: "-m \"[message]\"", desc: "(إجباري) كتابة رسالة توضيحية مختصرة ومفيدة تصف جوهر التعديل البرمجي الحادث." },
            { arg: "-am \"[message]\"", desc: "تجهيز تلقائي لكافة الملفات المعدلة المسجلة سابقاً وحفظ الـ Commit في خطوة مدمجة واحدة." }
        ],
        example: "git commit -m \"إصلاح خلل البحث السريع\"",
        notes: "ينصح بشدة أن تكون الرسائل معبرة جداً ومكتوبة بلغة وصيغة مهنية واضحة لتسهيل المراجعة البرمجية مستقبلاً.",
        commonErrors: "محاولة تشغيل الأمر بدون رسالة نصية مما يفتح محررات طرفية معقدة مثل Vim قد يجد المبتدئون صعوبة بالخروج منها."
    },
    {
        name: "git status",
        command: "git status",
        difficulty: "beginner",
        tags: ["git"],
        description: "فحص ومراجعة حالة الملفات والمستودع الحالي في مساحة العمل.",
        whenToUse: "في أي وقت أثناء البرمجة لمعرفة ما تم تعديله وما تم تجهيزه وما لم يتتبعه Git بعد للتأكد من الخطوة القادمة.",
        whatItDoes: "يعرض مقارنة شاملة بين الفروع وملفات بيئة العمل وبين آخر Commit محفوظ ليخبرك بالتفصيل بفرق الملفات.",
        arguments: [
            { arg: "-s", desc: "(اختياري) يعرض حالة الملفات بشكل موجز ومختصر جداً للاطلاع السريع." }
        ],
        example: "git status -s",
        notes: "يعد هذا الأمر الصديق الأول للمطور المحترف، يجب تشغيله باستمرار لتفادي رفع ملفات برمجية خاطئة.",
        commonErrors: "لا توجد أخطاء شائعة للأمر كونه استعلامي آمن ومستمر الاستعمال."
    },
    {
        name: "git branch",
        command: "git branch [branch_name]",
        difficulty: "intermediate",
        tags: ["git", "branch"],
        description: "إدارة وإنشاء فروع برمجية مستقلة ومنفصلة للتطوير المستقل.",
        whenToUse: "عند الرغبة في تطوير ميزة برمجية جديدة (Feature) أو حل مشكلة في بيئة معزولة تماماً عن الكود الرئيسي المستقر للمشروع.",
        whatItDoes: "يستعلم عن الفروع المتاحة حالياً، أو يقوم بإنشاء مؤشر ومسار برمجي موازٍ جديد يعتمد على الـ Commit الحالي.",
        arguments: [
            { arg: "[branch_name]", desc: "(اختياري) لإنشاء فرع جديد يحمل الاسم المحدد دون الانتقال إليه." },
            { arg: "-d [branch_name]", desc: "حذف الفرع المحدد بعد دمج تعديلاته للتنظيف الهيكلي." },
            { arg: "-a", desc: "عرض كافة الفروع المحلية والبعيدة المرتبطة بالمستودع على السحاب." }
        ],
        example: "git branch feature/theme-light",
        notes: "بناء مشروعك على فروع مستقلة يحمي الكود الرئيسي للمنتج من الأخطاء المفاجئة ويسهل العمل الجماعي والدمج اللاحق.",
        commonErrors: "محاولة حذف الفرع الحالي النشط الذي تقف عليه حالياً، سيعطيك Git منعاً لذلك حتى تنتقل لفرع آخر أولاً."
    },
    {
        name: "git checkout",
        command: "git checkout [branch_name]",
        difficulty: "intermediate",
        tags: ["git", "branch"],
        description: "التنقل البرمجي الحر بين فروع التطوير النشطة.",
        whenToUse: "عند الحاجة لمغادرة فرع العمل الحالي والبدء بالتعديل أو المراجعة في فرع آخر أو استعادة ملف لحالته السابقة.",
        whatItDoes: "يقوم بتحديث كافة الملفات في مجلدك الفعلي لتطابق تماماً الحالة التي سجلت في الفرع المستهدف.",
        arguments: [
            { arg: "[branch_name]", desc: "الانتقال للعمل على الفرع المحدد." },
            { arg: "-b [new_branch]", desc: "إنشاء فرع برمجي جديد والانتقال السريع للوقوف عليه بخطوة واحدة ذكية." }
        ],
        example: "git checkout -b feature/search-filter",
        notes: "في الإصدارات الحديثة من Git، يفضل استخدام الأمر الأكثر تخصصاً 'git switch [name]' بدلاً منه للتنقل بين الفروع.",
        commonErrors: "محاولة التنقل لفرع آخر ولديك تعديلات برمجية غير محفوظة (Uncommitted changes)، سيمنعك Git لعدم خسارة عملك."
    },
    {
        name: "git merge",
        command: "git merge [branch_name]",
        difficulty: "intermediate",
        tags: ["git", "branch", "merge"],
        description: "دمج تغييرات فرع معين مع الفرع الحالي النشط.",
        whenToUse: "بعد الانتهاء التام من بناء واختبار ميزة برمجية في فرعها الخاص وتريد جلبها ودمجها بفرع الإنتاج والعمل الرئيسي (main).",
        whatItDoes: "يبحث عن التاريخ المشترك للفروع ويسحب كافة الـ Commits المفقودة ويدمج الأكواد في فرعك الواقف عليه حالياً.",
        arguments: [
            { arg: "[branch_name]", desc: "(إجباري) اسم الفرع الذي ترغب بسحب أكواده ودمجها في فرعك الحالي المستقر." },
            { arg: "--no-ff", desc: "تعطيل الدمج السريع وفرض إنشاء Commit دمج جديد لتوثيق حدوث خطوة الدمج هيكلياً." }
        ],
        example: "git merge feature/search-filter",
        notes: "تأكد من وقوفك على الفرع المستلم (مثل main) قبل استدعاء أمر دمج الفرع المصدر.",
        commonErrors: "حدوث تعارض دمج (Merge Conflict)، وهو أمر طبيعي يحدث ويجب معالجته يدوياً بفتح الملفات وتأكيد الأسطر المعتمدة."
    },
    {
        name: "git remote",
        command: "git remote add origin [url]",
        difficulty: "intermediate",
        tags: ["github", "remote"],
        description: "ربط وإدارة المستودعات البعيدة والمرفوعة سحابياً.",
        whenToUse: "بعد تهيئة مستودع Git محلي والرغبة في مزامنته وربطه بمستودع جديد فارغ تم إنشاؤه على GitHub لتخزين الأكواد على السحاب.",
        whatItDoes: "يسجل رابط الويب الخارجي تحت اسم رمزي مستعار ليسهل الإشارة إليه بالعمليات القادمة.",
        arguments: [
            { arg: "add [alias_name] [url]", desc: "(إجباري) ربط المستودع البعيد بالاسم المستعار (عادة origin) مع إضافة رابط URL الخاص به." },
            { arg: "-v", desc: "استعراض كافة الروابط والأسماء المسجلة للمستودعات البعيدة حالياً ومسارات الرفع والتحميل." }
        ],
        example: "git remote add origin https://github.com/SULAIMAN-SHO/Ai-Automation.git",
        notes: "تستطيع ربط المستودع المحلي الواحد بأكثر من مستودع خارجي بمسميات مختلفة تماماً حسب الحاجة.",
        commonErrors: "ربط مستودع برابط خارجي مسجل مسبقاً، مما يسبب ظهور خطأ 'fatal: remote origin already exists'."
    },
    {
        name: "git push",
        command: "git push -u origin main",
        difficulty: "intermediate",
        tags: ["github", "remote"],
        description: "رفع ومزامنة الـ commits المحلية وحفظها على السحاب.",
        whenToUse: "بعد تجميع وحفظ التغييرات الهامة محلياً في commits، وترغب بنشرها على منصة GitHub للنسخ الاحتياطي أو مشاركتها مع زملائك.",
        whatItDoes: "يرسل البيانات من المستودع المحلي للإنترنت ويحدث فروع التتبع المطابقة المتواجدة على GitHub.",
        arguments: [
            { arg: "-u origin [branch]", desc: "رفع الفرع المحدد محلياً وربطه بالفرع السحابي وتعيينه كفرع افتراضي (Upstream) ليسهل الرفع القادم بكتابة git push فقط." },
            { arg: "-f", desc: "(تحذيري) الإجبار القسري للرفع السحابي متجاهلاً الفروق والتاريخ (قد يحذف أكواد زملائك إن لم تكن حذراً)." }
        ],
        example: "git push -u origin main",
        notes: "قبل تنفيذ هذا الأمر، يجب التأكد من عدم وجود تعديلات جديدة من زملائك على السحاب لضمان المزامنة بدون أخطاء.",
        commonErrors: "رفض المزامنة بسبب وجود تعديلات موازية سحابياً لم تقم بتحميلها، وعلاجها هو سحب التعديلات بـ git pull أولاً."
    },
    {
        name: "git pull",
        command: "git pull origin main",
        difficulty: "intermediate",
        tags: ["github", "remote", "merge"],
        description: "جلب وتحميل ودمج التغييرات الخارجية مباشرة في بيئة عملك.",
        whenToUse: "في بداية يوم عملك، أو عندما ينتهي زميلك من رفع تعديلات برمجية وتريد تحديث مشروعك المحلي ليكون متطابقاً مع آخر نسخة متوفرة.",
        whatItDoes: "يقوم بعملية جلب للتحديثات من السحاب (Fetch) ثم يدمجها مباشرة (Merge) بالفرع الحالي تلقائياً.",
        arguments: [
            { arg: "[remote] [branch]", desc: "تحديد مصدر الرفع السحابي المسمى والفرع المراد المزامنة الفورية معه." }
        ],
        example: "git pull origin main",
        notes: "هذا الأمر مدمج، وإذا كنت تود جلب البيانات لمراجعتها وتجربتها فقط دون دمجها مباشرة بالفرع الحالي استخدم 'git fetch'.",
        commonErrors: "تعارض الدمج التلقائي عند جلب البيانات مع ملفاتك البرمجية غير المحفوظة، احرص على تخزين عملك بـ Commit أو Stash قبل المزامنة."
    },
    {
        name: "git stash",
        command: "git stash",
        difficulty: "intermediate",
        tags: ["git"],
        description: "الاحتفاظ المؤقت بالتغييرات غير المكتملة دون تسجيل Commit.",
        whenToUse: "عند العمل على كود غير مكتمل وتعديلات متفرقة، ويتعين عليك بشكل مفاجئ وضروري الانتقال إلى فرع آخر لحل مشكلة حرجة دون رغبة في عمل commit مشوش.",
        whatItDoes: "يقوم بحفظ التعديلات الحالية جانباً في مساحة تخزين آمنة ومؤقتة وينظف مساحة العمل لتعود لآخر Commit مستقر.",
        arguments: [
            { arg: "pop", desc: "استرجاع التعديلات البرمجية التي تم تخزينها جانباً وإزالتها من الرف للعودة للعمل عليها." },
            { arg: "list", desc: "استعراض كافة التعديلات المؤقتة المخزنة في قائمة الطوابير الحالية." }
        ],
        example: "git stash pop",
        notes: "الـ Stashing مثالي للحفاظ على نظافة تاريخ الـ Commits وتسهيل الانتقال بين المهام العاجلة.",
        commonErrors: "القيام بالـ stash على ملفات غير متتبعة بالأساس (Untracked files) دون إضافة الخيار '-u'، مما يسبب تجاهلها وبقائها بالساحة."
    },
    {
        name: "git reset",
        command: "git reset --hard HEAD~1",
        difficulty: "advanced",
        tags: ["git"],
        description: "التراجع الحاد وإعادة تعيين المستودع لحالة سابقة محددة.",
        whenToUse: "عند ارتكاب خطأ فادح في الكود وترغب بالتخلص التام من آخر التعديلات والـ commits والعودة بالنظام لحالة سابقة مستقرة ومؤكدة.",
        whatItDoes: "يغير تتبع رأس الفرع (HEAD) ليرجع لخطوات خلفية ويقوم بمسح أو تبديل الملفات للتطابق.",
        arguments: [
            { arg: "--soft", desc: "التراجع عن الـ Commit وحذف تسجيله التاريخي مع الحفاظ الكامل على أكوادك وتعديلاتك جاهزة في منطقة التحضير." },
            { arg: "--hard", desc: "التراجع الكلي والتخلص التام والنهائي من الـ Commits وكافة التعديلات المكتوبة وحذفها للأبد من القرص الصلب." }
        ],
        example: "git reset --soft HEAD~1",
        notes: "استخدم خيار '--hard' بحذر بالغ، التراجع باستخدامه يحذف الملفات للأبد ولا يمكن التراجع عن التراجع بسهولة.",
        commonErrors: "فقدان كود برمجي هام بسبب التسرع في استدعاء Reset Hard دون إجراء نسخ أو تخزين مسبق."
    }
];

/**
 * --------------------------------------------------------------------------
 * 2. محتويات وبيانات محاكي السيناريو التفاعلي المتكامل
 * --------------------------------------------------------------------------
 */
const scenarioSteps = {
    1: {
        command: "mkdir awesome-web-project\ncd awesome-web-project\ngit init",
        output: "Initialized empty Git repository in C:/Users/SULAIMAN SHO/Desktop/awesome-web-project/.git/\n[master (root-commit)] status ready.",
        explanation: "<strong>خطوة التأسيس الفعلي:</strong> قمنا هنا بإنشاء مجلد فارغ للمشروع على حاسوبك، ودخلنا إليه عبر موجه الأوامر، ثم نفذنا تعميد المجلد كمستودع Git عبر تفعيل <code>git init</code> لتأسيس الهيكل التنظيمي المخفي وتفعيل التتبع."
    },
    2: {
        command: "echo '<h1>مرحبا بك في Git!</h1>' > index.html\ngit status",
        output: "On branch master\n\nNo commits yet\n\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n        index.html\n\nnothing added to commit but untracked files present (use \"git add\" to track)",
        explanation: "<strong>إعداد الملفات وتجهيزها:</strong> قمنا بإنشاء ملف ويب تجريبي <code>index.html</code> وبداخله وسم ترحيبي بسيط. عند فحص الحالة عبر <code>git status</code> يلاحظ أن Git يرى الملف الجديد باللون الأحمر ويصنفه كـ Untracked (غير متتبع بعد)."
    },
    3: {
        command: "git add index.html\ngit commit -m \"إضافة الهيكل الترحيبي الأول للموقع\"",
        output: "[master (root-commit) a1b2c3d] إضافة الهيكل الترحيبي الأول للموقع\n 1 file changed, 1 insertion(+)\n create mode 100644 index.html",
        explanation: "<strong>الحفظ التوثيقي المعتمد:</strong> من خلال كتابة <code>git add index.html</code> أرسلنا الملف لمنطقة التجهيز، ثم التقطنا اللقطة الأولى المستقرة وسجلناها في التاريخ بـ <code>git commit</code> مع رسالة واضحة للمراجع البرمجي."
    },
    4: {
        command: "git branch -M main",
        output: "[Branch main is now active and tracks current HEAD master is renamed to main successfully]",
        explanation: "<strong>تحديث اسم الفرع:</strong> لتسهيل التوافق العالمي والمعايير البرمجية الحديثة التي تتبعها منصات عالمية كـ GitHub، قمنا بإعادة تسمية فرعنا الافتراضي والأساسي من <code>master</code> إلى <code>main</code>."
    },
    5: {
        command: "git remote add origin https://github.com/SULAIMAN-SHO/awesome-web-project.git",
        output: "[Remote origin added successfully, local repository linked to the cloud storage on GitHub]",
        explanation: "<strong>الربط السحابي الفريد:</strong> ربطنا المستودع البرمجي المتواجد على حاسوبك الشخصي بالخادم والمستودع الفارغ المنشأ مسبقاً على حساب GitHub الخاص بك، وأعطيناه الاسم البرمجي والرمز التعريفي <code>origin</code>."
    },
    6: {
        command: "git push -u origin main",
        output: "Enumerating objects: 3, done.\nCounting objects: 100% (3/3), done.\nWriting objects: 100% (3/3), 320 bytes | 320.00 KiB/s, done.\nTotal 3 (delta 0), reused 0 (delta 0), pack-reused 0\nTo https://github.com/SULAIMAN-SHO/awesome-web-project.git\n * [new branch]      main -> main\nbranch 'main' set up to track 'origin/main'.",
        explanation: "<strong>الرفع النهائي والمشاركة:</strong> استدعينا أمر الرفع <code>git push</code> ومعه الخيار الذكي <code>-u</code> لتأسيس مسار التتبع الافتراضي. الآن تم رفع أكوادك وملفاتك بالكامل وأصبح موقعك متاحاً بشكل دائم على سحابة GitHub وجاهزاً للتطوير والمشاركة."
    }
};

/**
 * --------------------------------------------------------------------------
 * 3. متغيرات تتبع الحالة العامة (Global State Management)
 * --------------------------------------------------------------------------
 */
let activeFilter = 'all';
let searchQuery = '';
let expandedCards = new Set(); // لتتبع البطاقات الموسعة حالياً

/**
 * --------------------------------------------------------------------------
 * 4. تشغيل وإطلاق الصفحة الفعلي عند التحميل (Initialization)
 * --------------------------------------------------------------------------
 */
document.addEventListener("DOMContentLoaded", () => {
    // تفعيل المظهر وحفظه
    initTheme();

    // تشغيل شريط القراءة العائم وتتبع السكرول
    initReadingProgressBar();
    initScrollSpy();

    // تفعيل بناء البطاقات الذكي
    renderCommandCards();

    // إعداد محاكي الخطوات البرمجية
    loadScenarioStep(1);
    initScenarioEvents();

    // تنصيب وإطلاق المراقبات والأحداث
    initEventListeners();

    // استرجاع آخر قسم زاره المستخدم ومحاذاته بسلاسة
    restoreLastVisitedSection();
});

/**
 * --------------------------------------------------------------------------
 * 5. إدارة المظهر وتغيير وضع الإضاءة (Light & Dark Theme Logic)
 * --------------------------------------------------------------------------
 */
function initTheme() {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);

    document.getElementById("theme-toggle").addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        setTheme(newTheme);
    });
}

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    const sunIcon = document.querySelector(".sun-icon");
    const moonIcon = document.querySelector(".moon-icon");

    if (theme === "dark") {
        sunIcon.style.display = "block";
        moonIcon.style.display = "none";
    } else {
        sunIcon.style.display = "none";
        moonIcon.style.display = "block";
    }
}

/**
 * --------------------------------------------------------------------------
 * 6. نظام شريط التقدم وزر العودة لأعلى الصفحة (UX Progress & Back to Top)
 * --------------------------------------------------------------------------
 */
function initReadingProgressBar() {
    window.addEventListener("scroll", () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        document.getElementById("progress-bar").style.width = scrolled + "%";

        // تفعيل زر العودة السريع العائم بالاعتماد على سكرول الشاشة
        const backToTopBtn = document.getElementById("floating-back-to-top");
        if (winScroll > 300) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    document.getElementById("floating-back-to-top").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/**
 * --------------------------------------------------------------------------
 * 7. ربط وتتبع الفروع والمراقبات للأقسام وتخزين الموقع الحالي (Scroll Spy)
 * --------------------------------------------------------------------------
 */
function initScrollSpy() {
    const sections = document.querySelectorAll(".section-target");
    const navLinks = document.querySelectorAll(".nav-link");
    const tocLinks = document.querySelectorAll(".toc-link");

    const observerOptions = {
        root: null,
        rootMargin: "0px -20% -60% 0px", // تحسين نطاق التقاطع للمراقبة
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");

                // حفظ آخر قسم تمت زيارته بنجاح
                localStorage.setItem("last_visited_section", id);

                // تحديث روابط النافبار الرئيسية
                navLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });

                // تحديث روابط القائمة الجانبية (TOC)
                tocLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

function restoreLastVisitedSection() {
    const lastVisited = localStorage.getItem("last_visited_section");
    if (lastVisited && lastVisited !== "hero") {
        const targetElement = document.getElementById(lastVisited);
        if (targetElement) {
            setTimeout(() => {
                targetElement.scrollIntoView({ behavior: "smooth" });
                showToast("مرحباً بك مجدداً! تم توجيهك لآخر قسم تصفحته.");
            }, 500);
        }
    }
}

/**
 * --------------------------------------------------------------------------
 * 8. بناء بطاقات الأوامر البرمجية وتفاعلها (Command Cards Engine)
 * --------------------------------------------------------------------------
 */
function renderCommandCards() {
    const grid = document.getElementById("commands-grid");
    grid.innerHTML = ""; // تنظيف كامل أولاً

    const filtered = commandsData.filter(cmd => {
        const matchesSearch = cmd.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            cmd.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            cmd.command.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesFilter = activeFilter === 'all' ||
            cmd.difficulty === activeFilter ||
            cmd.tags.includes(activeFilter);

        return matchesSearch && matchesFilter;
    });

    // تحديث العداد التفاعلي الذكي
    const counterBadge = document.getElementById("counter-badge");
    counterBadge.textContent = `متاح ${filtered.length} من أصل ${commandsData.length} أمراً`;

    if (filtered.length === 0) {
        grid.innerHTML = `
      <div class="no-results" style="text-align: center; padding: 3rem; color: var(--text-muted); background-color: var(--bg-card); border-radius: var(--border-radius-md); border: 1px dashed var(--border-color);">
        <p style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem;">لم يتم العثور على أي أمر يطابق تفاصيل البحث!</p>
        <p style="font-size: 0.85rem;">حاول استخدام كلمات مفتاحية أخرى أو إلغاء تفعيل الفلاتر النشطة.</p>
      </div>
    `;
        return;
    }

    filtered.forEach((cmd, idx) => {
        const cardId = `cmd-card-${idx}`;
        const isExpanded = expandedCards.has(cmd.name);

        const card = document.createElement("article");
        card.className = "command-card";
        card.id = cardId;

        // إنشاء مصفوفة الـ HTML للبادجات وتراجم الصعوبة
        let diffLabel = cmd.difficulty === "beginner" ? "مبتدئ" : cmd.difficulty === "intermediate" ? "متوسط" : "متقدم";
        let badgesHTML = `
      <span class="badge badge-diff-${cmd.difficulty}">${diffLabel}</span>
      ${cmd.tags.map(tag => `<span class="badge badge-tag-${tag}">${tag.toUpperCase()}</span>`).join("")}
    `;

        // معالجة الـ Arguments والخيارات الإضافية إن وجدت
        let argumentsHTML = "";
        if (cmd.arguments && cmd.arguments.length > 0) {
            argumentsHTML = `
        <div class="detail-item">
          <h4>الخيارات المتاحة (Arguments)</h4>
          <ul>
            ${cmd.arguments.map(a => `<li><strong>${a.arg}</strong>: ${a.desc}</li>`).join("")}
          </ul>
        </div>
      `;
        }

        card.innerHTML = `
      <div class="card-top-header" onclick="toggleCardCollapse('${cmd.name}', '${cardId}')">
        <div class="card-title-area">
          <div class="card-badges-wrapper">${badgesHTML}</div>
          <h3>${cmd.name}</h3>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.25rem;">${cmd.description}</p>
        </div>
        <button class="collapse-trigger ${isExpanded ? 'active' : ''}" aria-label="عرض التفاصيل">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </div>

      <div class="code-block-container">
        <div class="code-block-header">
          <span>Git Command Terminal</span>
          <button class="btn-copy" onclick="copyCommandText(this, '${cmd.command}')">نسخ الأمر</button>
        </div>
        <pre><code>${cmd.command}</code></pre>
      </div>

      <div class="card-details-wrapper ${isExpanded ? 'expanded' : ''}">
        <div class="details-grid">
          <div class="detail-item">
            <h4>متى يستخدم هذا الأمر؟</h4>
            <p>${cmd.whenToUse}</p>
          </div>
          <div class="detail-item">
            <h4>ماذا يفعل النظام عند تشغيله؟</h4>
            <p>${cmd.whatItDoes}</p>
          </div>
          ${argumentsHTML}
          <div class="detail-item">
            <h4>مثال تطبيقي عملي</h4>
            <code style="background-color: var(--bg-main); padding: 0.25rem 0.5rem; border-radius: 4px; display: inline-block; font-family: monospace; color: var(--accent-secondary); margin-top: 0.25rem;">${cmd.example}</code>
          </div>
        </div>
        
        <div class="warning-box">
          <h4>📌 إرشادات وملاحظات بالغة الأهمية</h4>
          <p>${cmd.notes}</p>
          ${cmd.commonErrors ? `<p style="margin-top: 0.5rem; border-top: 1px solid var(--border-color); padding-top: 0.5rem; color: var(--accent-red);"><strong>حل المشاكل الشائعة:</strong> ${cmd.commonErrors}</p>` : ''}
        </div>
      </div>
    `;
        grid.appendChild(card);
    });
}

// تبديل فردي لحالة طي البطاقات مع الحفاظ على الأداء وسلاسة الـ CSS
function toggleCardCollapse(commandName, cardId) {
    const cardElement = document.getElementById(cardId);
    const detailsWrapper = cardElement.querySelector(".card-details-wrapper");
    const trigger = cardElement.querySelector(".collapse-trigger");

    if (expandedCards.has(commandName)) {
        expandedCards.delete(commandName);
        detailsWrapper.classList.remove("expanded");
        trigger.classList.remove("active");
    } else {
        expandedCards.add(commandName);
        detailsWrapper.classList.add("expanded");
        trigger.classList.add("active");
    }
}

/**
 * --------------------------------------------------------------------------
 * 9. تفعيل أنظمة المراقبة والفلاتر والبحث (Search & Dynamic Filter Bindings)
 * --------------------------------------------------------------------------
 */
function initEventListeners() {
    // تفعيل البحث اللحظي المدعوم بأداء ممتاز
    const searchInput = document.getElementById("command-search");
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderCommandCards();
    });

    // تفعيل كلي لأزرار الفلاتر
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            activeFilter = btn.getAttribute("data-filter");
            renderCommandCards();
        });
    });

    // زر توسيع وتصغير كلي لكامل البطاقات
    const toggleAllBtn = document.getElementById("toggle-all-cards");
    toggleAllBtn.addEventListener("click", () => {
        if (expandedCards.size === commandsData.length) {
            // طي الكل
            expandedCards.clear();
            toggleAllBtn.textContent = "توسيع كافة البطاقات";
        } else {
            // توسيع الكل
            commandsData.forEach(cmd => expandedCards.add(cmd.name));
            toggleAllBtn.textContent = "طي كافة البطاقات";
        }
        renderCommandCards();
    });

    // تفعيل تبديل الأكورديون الذكي للأسئلة الشائعة
    const faqQuestions = document.querySelectorAll(".faq-question");
    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const item = question.parentElement;
            const isActive = item.classList.contains("active");

            // إغلاق أي عنصر أكورديون مفتوح لتسهيل القراءة وتفادي التشتيت
            document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));

            if (!isActive) {
                item.classList.add("active");
            }
        });
    });

    // نظام الاستماع لاختصارات لوحة المفاتيح
    document.addEventListener("keydown", (e) => {
        // التركيز على خانة البحث السريع عند الضغط على زر "/"
        if (e.key === "/" && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
            searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        // إلغاء الفلاتر وإعادة ضبط الصفحة عند الضغط على مفتاح "Escape"
        if (e.key === "Escape") {
            searchInput.value = "";
            searchQuery = "";
            activeFilter = "all";
            filterBtns.forEach(b => b.classList.remove("active"));
            document.querySelector('[data-filter="all"]').classList.add("active");
            searchInput.blur();
            renderCommandCards();
        }

        // تبديل المظهر العام عند الضغط على زر "d" أو "D"
        if (e.key === "d" || e.key === "D") {
            if (document.activeElement !== searchInput) {
                const currentTheme = document.documentElement.getAttribute("data-theme");
                const newTheme = currentTheme === "dark" ? "light" : "dark";
                setTheme(newTheme);
                showToast(`تم تبديل المظهر العام إلى الوضع ${newTheme === "dark" ? "المظلم" : "المضيء"}`);
            }
        }
    });
}

/**
 * --------------------------------------------------------------------------
 * 10. تشغيل محاكي السيناريو التطبيقي التفاعلي (Scenario Steps Manager)
 * --------------------------------------------------------------------------
 */
function initScenarioEvents() {
    const stepBtns = document.querySelectorAll(".step-nav-btn");
    stepBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            stepBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const stepNumber = btn.getAttribute("data-step");
            loadScenarioStep(stepNumber);
        });
    });
}

function loadScenarioStep(step) {
    const data = scenarioSteps[step];
    const terminalBody = document.getElementById("scenario-terminal-body");

    if (!data) return;

    terminalBody.innerHTML = `
    <div style="margin-bottom: 1rem;">
      <span style="color: #34d399; font-weight: 700;">SULAIMAN-SHO@DESKTOP-860M-A</span> <span style="color: #a855f7;">~/Desktop/awesome-web-project</span>
    </div>
    <div style="margin-bottom: 1.25rem;">
      <span style="color: #60a5fa; font-weight: 700;">$</span> <span style="color: #f1f5f9; font-weight: 600;">${data.command}</span>
    </div>
    <div style="color: #94a3b8; font-size: 0.9rem; line-height: 1.5; white-space: pre-wrap; margin-bottom: 1.5rem; border-right: 2px solid #34d399; padding-right: 0.75rem;">${data.output}</div>
    <div style="background-color: rgba(255, 255, 255, 0.04); border: 1px dashed var(--border-color); padding: 1rem; border-radius: var(--border-radius-sm); font-size: 0.88rem; color: #cbd5e1; line-height: 1.6;">
      ${data.explanation}
    </div>
    <div style="margin-top: 1rem; text-align: left;">
      <button class="btn-copy" onclick="copyDirectText('${data.command.replace(/\n/g, ' && ')}')">نسخ الكود بالكامل</button>
    </div>
  `;
}

/**
 * --------------------------------------------------------------------------
 * 11. هندسة نظام إشعارات النسخ السريع لبيئة التطوير (Toast Copier System)
 * --------------------------------------------------------------------------
 */
function copyCommandText(button, text) {
    navigator.clipboard.writeText(text).then(() => {
        button.textContent = "تم النسخ ✔";
        button.style.borderColor = "var(--accent-green)";
        button.style.color = "var(--accent-green)";

        showToast(`تم نسخ الأمر بنجاح: ${text}`);

        setTimeout(() => {
            button.textContent = "نسخ الأمر";
            button.style.borderColor = "var(--glass-border)";
            button.style.color = "var(--text-muted)";
        }, 2000);
    }).catch(err => {
        console.error("أخفق إجراء عمليات نسخ الكود:", err);
    });
}

function copyDirectText(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`تم نسخ الأمر البرمجي المباشر إلى حافظتك!`);
    }).catch(err => {
        console.error("فشل النسخ المباشر:", err);
    });
}

function showToast(message) {
    const container = document.getElementById("toast-container");

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" style="color: var(--accent-green);">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;

    container.appendChild(toast);

    // إزالة التنبيه تلقائياً بحركة سلسة بعد 3.5 ثوانٍ
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(-20px)";
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3500);
}