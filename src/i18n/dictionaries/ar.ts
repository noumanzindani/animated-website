import type { Dictionary } from "./en";

/**
 * Arabic interface and page copy (Modern Standard Arabic).
 *
 * DRAFT TRANSLATION: written by Claude, not yet reviewed by a native speaker.
 * Have it reviewed before launch (see docs/ROADMAP.md). The brand name stays
 * in Latin script ("Fastrans") to match the logo. Numbers use Western digits.
 */
export const ar: Dictionary = {
  meta: {
    tagline: "المال، يُنقل بعناية.",
    notFoundTitle: "غير موجود",
  },
  common: {
    skipToContent: "انتقل إلى المحتوى",
    homeLabel: "Fastrans، الصفحة الرئيسية",
    primaryNav: "التنقل الرئيسي",
    mainMenu: "القائمة الرئيسية",
    menu: "القائمة",
    close: "إغلاق",
    footerNav: "تذييل الصفحة",
    explore: "استكشف",
    legal: "قانوني",
    switchLanguage: "English",
    switchLanguageLabel: "Read this page in English",
    cursor: { view: "عرض", read: "اقرأ", open: "افتح" },
    slots: {
      fill: "قيد التأكيد",
      confirm: "قيد التأكيد",
      legal: "بانتظار المراجعة القانونية",
      counsel: "يكتبه المستشار القانوني",
    },
    draft: {
      label: "مسودة.",
      page: "بعض التفاصيل في هذه الصفحة لم تُؤكَّد بعد. الصفحة مخفية عن محركات البحث حتى تُؤكَّد.",
      legal: "هذه مسودة بلغة مبسطة للمراجعة القانونية، وليست وثيقة قانونية. لا تعتمد عليها.",
      footer: "موقع قيد الإعداد. التفاصيل المعلَّمة «قيد التأكيد» ليست نهائية بعد.",
    },
    stores: { appStore: "تنزيل من App Store", googlePlay: "احصل عليه من Google Play" },
    social: {
      title: "تابعنا",
      newTab: "(يفتح في علامة تبويب جديدة)",
      names: { instagram: "Instagram", facebook: "Facebook", x: "X", tiktok: "TikTok", linkedin: "LinkedIn", youtube: "YouTube" },
    },
    slider: {
      label: "كيف يعمل Fastrans",
      pause: "إيقاف العرض مؤقتًا",
      play: "تشغيل العرض",
      prev: "الشريحة السابقة",
      next: "الشريحة التالية",
      show: "اعرض الشريحة",
      of: "من",
    },
    backToTop: "العودة إلى الأعلى",
    contents: "في هذه الصفحة",
    lastUpdated: "آخر تحديث",
    lastChecked: "آخر مراجعة",
    note: "ملاحظة",
  },
  nav: {
    howItWorks: "كيف تعمل",
    whereWeSend: "أين نرسل",
    faq: "الأسئلة الشائعة",
    about: "من نحن",
    insights: "المدوّنة",
    contact: "تواصل معنا",
    privacy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
  },
  transferCard: {
    label: "رسم توضيحي لتحويل في تطبيق Fastrans",
    heading: "تحويل",
    badge: "توضيح",
    initial: "أ",
    to: "إلى أمارا",
    relation: "العائلة",
    steps: ["تم استلام الدفعة", "في الطريق", "تم الصرف"],
    complete: "(مكتمل)",
    pending: "(قيد الانتظار)",
  },
  pages: {
    notFound: {
      title: "الصفحة غير موجودة",
      eyebrow: "خطأ 404",
      heading: "سلكت هذه الصفحة طريقاً آخر.",
      lead: "ربما كُتب العنوان بشكل خاطئ، أو نُقلت الصفحة. كل ما عدا ذلك في مكانه كما تركته.",
      home: "العودة إلى الرئيسية",
      contact: "تواصل معنا",
    },
  },
  form: {
    name: "الاسم",
    email: "البريد الإلكتروني",
    topic: "الموضوع",
    message: "الرسالة",
    topics: {
      notify: "أخبرني عند الافتتاح",
      transfer: "تحويل",
      account: "حسابي",
      business: "Fastrans للأعمال",
      press: "الصحافة",
      complaint: "شكوى",
      other: "موضوع آخر",
    },
    messageOptional: "اختيارية لهذا الموضوع.",
    consent: "أوافق على أن تستخدم Fastrans هذه البيانات للرد على رسالتي، كما هو موضح في سياسة الخصوصية.",
    submit: "أرسل الرسالة",
    pending: "جارٍ التحقق…",
    footnote: "النموذج غير مرتبط بصندوق بريد بعد: نتحقق من الرسائل دون إرسالها.",
    honeypot: "الشركة",
    doneTitle: "رسالتك تبدو جيدة.",
    doneBody: ["النموذج غير مرتبط بصندوق بريد بعد، لذا تم التحقق من رسالتك لكنها", "لم تُرسل", ". لن يستلمها أحد بعد."],
    errors: {
      nameRequired: "يُرجى إدخال اسمك.",
      nameTooLong: "يُرجى ألا يتجاوز الاسم 100 حرف.",
      emailInvalid: "يُرجى إدخال بريد إلكتروني صحيح.",
      topicRequired: "يُرجى اختيار موضوع.",
      messageTooShort: "يُرجى إخبارنا بالمزيد (20 حرفاً على الأقل).",
      messageTooLong: "يُرجى ألا تتجاوز الرسالة 2,000 حرف.",
      consentRequired: "يُرجى الموافقة حتى نتمكن من الرد عليك.",
    },
  },
};
