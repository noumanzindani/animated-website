import type { Insight, Principle, Project, Service, Stat, Testimonial } from "@/types";
import type { ImageKey } from "./images";

/**
 * Arabic text for the content collections, overlaid on the English records
 * (src/data/*.ts stay the single source for slugs, images, dates and figures).
 * Keyed by slug / position and typed, so a missing translation fails the build.
 *
 * DRAFT TRANSLATION, pending native-speaker review. Same content rules as
 * English: sample content only, no fees, rates, transfer times, countries,
 * licences or regulators.
 */

type ServiceText = Pick<Service, "title" | "summary" | "body" | "features">;
type ProjectText = Pick<Project, "title" | "audience" | "summary" | "body">;
type InsightText = Pick<Insight, "title" | "category" | "summary" | "body">;

export const servicesAr: Record<string, ServiceText> = {
  send: {
    title: "إرسال",
    summary: "انقل المال إلى من يهمّك أمرهم، مع وضوح كل التفاصيل قبل أن تؤكد.",
    body: [
      "إرسال المال يجب أن يكون مدروساً ككتابة رسالة، وبسيطاً كإرسال رسالة نصية.",
      "تعرض لك Fastrans الصورة الكاملة قبل أن تلتزم: ما ترسله، وما يصل، ومتى تتوقع وصوله.",
    ],
    features: ["التكلفة الكاملة تظهر قبل التأكيد", "مستلمون محفوظون", "تحديثات الحالة في كل خطوة"],
  },
  receive: {
    title: "استلام",
    summary: "شارك رابطاً واحداً ودع المال يجد طريقه إليك.",
    body: [
      "استلام المال لا يجب أن يتطلب جدولاً بأرقام الحسابات.",
      "رابط شخصي واحد يمنح المرسلين كل ما يحتاجونه، وتحصل أنت على سجل واضح لما وصل.",
    ],
    features: ["رابط دفع شخصي", "سجل واضح للمبالغ الواردة", "إشعار عند وصول المال"],
  },
  wallet: {
    title: "المحفظة",
    summary: "احتفظ بعدة عملات جنباً إلى جنب، وحوّل عندما يحين الوقت المناسب.",
    body: [
      "نادراً ما تجري الحياة بعملة واحدة.",
      "تحتفظ محفظة Fastrans بأرصدتك بالعملات التي تستخدمها، فتختار أنت متى تحوّل بدلاً من أن يُختار لك.",
    ],
    features: ["أرصدة بعدة عملات", "تنبيهات أسعار الصرف", "عرض واحد لكل ما تملكه"],
  },
  business: {
    title: "الأعمال",
    summary: "ادفع للفرق والموردين والشركاء في الخارج من لوحة تحكم واحدة هادئة.",
    body: [
      "النمو عبر الحدود لا يعني أن يكبر فريقك المالي بالوتيرة نفسها.",
      "تجمع Fastrans للأعمال الدفعات المجمّعة والموافقات والسجلات القابلة للتصدير في مكان واحد.",
    ],
    features: ["دفعات مجمّعة", "مسارات موافقة", "سجلات قابلة للتصدير"],
  },
};

export const projectsAr: Record<string, ProjectText> = {
  "close-to-home": {
    title: "قريباً من البيت",
    audience: "العائلات في المهجر",
    summary: "دعم العائلة عبر الحدود، دون قلق أو تخمين.",
    body: [
      "إرسال المال إلى الأهل طقسٌ من طقوس الرعاية لكثير من الناس. لكنه في أحيان كثيرة طقسٌ من الانتظار والتخمين أيضاً.",
      "تتبع هذه القصة التجريبية عائلة ترسل الدعم كل شهر، وما يتغير حين تصبح كل خطوة واضحة.",
    ],
  },
  "paid-in-full": {
    title: "مستحقاتك كاملة",
    audience: "المهنيون المستقلون",
    summary: "تلقّي المدفوعات من عملاء في الخارج دون أن يضيع عنك ما وصل.",
    body: [
      "العمل المستقل يعبر الحدود بسهولة، أما المدفوعات فغالباً لا.",
      "تُظهر هذه القصة التجريبية كيف يمكن لمصمّم مستقل أن يصدر فواتير لعملاء دوليين ويحتفظ بأرباحه بالعملات التي يتقاضاها.",
    ],
  },
  "one-ledger": {
    title: "سجل واحد",
    audience: "الشركات النامية",
    summary: "الدفع لفريق موزّع من مكان واحد.",
    body: [
      "فريق في عدة دول يعني رواتب بعدة عملات.",
      "تتخيّل هذه القصة التجريبية استوديو يدفع لمتعاونين في مناطق زمنية مختلفة بدفعة واحدة معتمدة، وسجل واحد للمطابقة.",
    ],
  },
};

export const insightsAr: Record<string, InsightText> = {
  "reading-an-exchange-rate": {
    title: "كيف تقرأ سعر الصرف",
    category: "أدلة",
    summary: "السعر الذي تراه، والسعر الذي تحصل عليه، والفرق بينهما.",
    body: [
      "كل تحويل دولي ينطوي على سعرين: سعر الصرف والرسوم. وبعض مقدّمي الخدمة يدمجون أحدهما في الآخر.",
      "يشرح هذا المقال التجريبي كيف تقارن بينهما، حتى يكون المبلغ الذي يصل هو المبلغ الذي توقعته.",
    ],
  },
  "the-long-way-round": {
    title: "الطريق الأطول",
    category: "مقالات",
    summary: "لماذا لا يزال المال يسافر أبطأ من الناس الذين يرسلونه.",
    body: [
      "الرسالة تعبر العالم في أقل من ثانية، أما الدفعة فقد تستغرق أياماً.",
      "يتناول هذا المقال التجريبي الشبكات التي تقف وراء المدفوعات عبر الحدود، ولماذا لم تُصمَّم يوماً للأفراد.",
    ],
  },
  "security-you-can-feel": {
    title: "أمان تشعر به",
    category: "المنتج",
    summary: "تصميم حماية تطمئنك بدلاً من أن تقاطعك.",
    body: [
      "الأمان الجيد غير مرئي في معظمه، والأجزاء التي تراها يجب أن تشرح نفسها بنفسها.",
      "يغطي هذا المقال التجريبي مبادئ التصميم وراء التأكيدات والتنبيهات وحماية الحسابات في تطبيقات المال.",
    ],
  },
};

/** Same order as `stats` in company.ts. */
export const statLabelsAr: Stat["label"][] = ["تحويلات مكتملة", "عملات محفوظة", "متوسط تقييم التطبيق", "دعم بشري"];

/** Same order as `testimonials` in company.ts. */
export const testimonialsAr: Pick<Testimonial, "quote" | "name" | "role">[] = [
  {
    quote: "لأول مرة، أعرف بالضبط ما ستستلمه أمي قبل أن أضغط إرسال.",
    name: "أمارا أ.",
    role: "عميلة تجريبية",
  },
  {
    quote: "أصدر فواتيري لعملاء بثلاث عملات. Fastrans أول أداة جعلت ذلك يبدو أمراً عادياً.",
    name: "لوكاس م.",
    role: "عميل تجريبي، مصمّم مستقل",
  },
  {
    quote: "كان الدفع لفريقنا في الخارج يستغرق صباحاً كاملاً. الآن تكفيه موافقة واحدة.",
    name: "بريا س.",
    role: "عميلة تجريبية، مؤسِّسة استوديو",
  },
];

/** Same order as `principles` in company.ts. */
export const principlesAr: Pick<Principle, "title" | "body">[] = [
  {
    title: "الوضوح قبل الالتزام",
    body: "كل تكلفة وكل خطوة تظهر لك قبل أن تؤكد. لا شيء يُقرَّر نيابةً عنك في الخلفية.",
  },
  {
    title: "حماية بالتصميم",
    body: "الحسابات محمية بتحقق متعدد الطبقات، وأي نشاط غير معتاد يُحال للمراجعة.",
  },
  {
    title: "أشخاص، لا تذاكر",
    body: "حين يحتاج أمرٌ ما إلى اهتمام، تصل إلى شخص يرى الصورة كاملة.",
  },
];

export const imageAltsAr: Record<ImageKey, string> = {
  heroLightTrails: "مسارات أضواء على طريق سريع أسفل أفق مدينة ليلاً",
  introDeparture: "ظل مسافر عند نافذة في مطار",
  aboutColumns: "أعمدة خرسانية متتالية بالأبيض والأسود",
  securityArches: "رواق حجري بأقواس بالأبيض والأسود",
  usecaseFamily: "مسافرون تظهر ظلالهم في صالة مطار مضيئة",
  usecaseFreelance: "حاسوب محمول على مكتب يضيئه مصباح ليلاً",
  usecaseBusiness: "أفق مدينة ينعكس على الماء عند الغسق",
  insightRates: "أضواء دافئة ضبابية",
  insightCorridors: "ممر بوابة في مطار بلافتات كهرمانية",
  insightSecurity: "أضواء مدينة ضبابية ليلاً",
  peopleHarbor: "شخص يحمل هاتفاً بجانب ميناء",
  textureSilk: "نسيج حريري داكن متموّج",
};
