// Arabic draft by Claude, pending native-speaker and legal review.
import { a, confirm, counsel, fact, launch, legal, rich } from "@/lib/rich";
import type { terms as enTerms } from "../en/terms";

/** Arabic Terms and Conditions (/ar/terms). Mirrors ../en/terms.ts key for key. */
export const terms: typeof enTerms = {
  meta: {
    title: "الشروط والأحكام | Fastrans",
    description:
      "شروط استخدام Fastrans لإرسال الأموال إلى السودان: من يمكنه استخدامها، وكيف تعمل التحويلات والرسوم وأسعار الصرف، والإلغاء والاسترداد والشكاوى.",
  },
  eyebrow: "قانوني",
  heading: "الشروط والأحكام",
  lead: "تمثّل هذه الشروط الاتفاق بينك وبين Fastrans عند استخدامك تطبيقنا وموقعنا الإلكتروني لإرسال الأموال.",
  updated: rich`${fact("terms.updated")}`,
  sections: {
    "1": {
      title: "من نحن",
      blocks: [
        { p: rich`تقدّم خدمةَ Fastrans ${fact("company.details")}.` },
        { slot: "licence.detail" },
        { p: rich`${counsel("terms.contracting")}` },
      ],
    },
    "2": {
      title: "من يمكنه استخدام Fastrans",
      blocks: [
        { p: rich`لاستخدام Fastrans، يجب عليك:` },
        {
          ul: [
            rich`ألا يقل عمرك عن ${fact("age.minimum")} عامًا؛`,
            rich`أن تقيم في دولة تتوفر فيها Fastrans؛`,
            rich`أن تجتاز عمليات التحقق من الهوية لدينا.`,
          ],
        },
        {
          p: rich`${legal("terms.sendingForOthers", "أرسل أموالك الخاصة فقط، أو أموالًا أعطتك إياها عائلتك لإرسالها، وأخبرنا بذلك إذا طلبنا منك. لا ترسل أموالًا نيابةً عن غرباء أو مقابل أجر.")}`,
        },
        { p: rich`${fact("business.terms")}` },
        { p: rich`${launch({ pre: rich`${counsel("terms.waitlist")}`, open: "" })}` },
      ],
    },
    "3": {
      title: "حسابك",
      blocks: [
        { p: rich`حافظ على سرية بيانات تسجيل الدخول، وأبقِ بيانات التواصل الخاصة بك محدّثة. وأخبرنا فورًا إذا ظننت أن شخصًا آخر قد استخدم حسابك.` },
        { p: rich`${counsel("terms.unauthorised")}` },
        { p: rich`${counsel("terms.accountSecurity")}` },
      ],
    },
    "4": {
      title: "التحقق من هويتك",
      blocks: [
        { p: rich`نتحقق من هويتك ونسألك عن طريقة استخدامك للخدمة، للوفاء بالتزاماتنا القانونية. وقد نطلب منك وثائق ومعلومات عند التسجيل وفي وقت لاحق. وقد نؤخّر تحويلًا أو نرفضه إلى أن نحصل على ما نحتاج إليه. ونفحص التحويلات مقابل قوائم العقوبات.` },
      ],
    },
    "5": {
      title: "إرسال تحويل",
      blocks: [
        { p: rich`قبل أن تؤكّد التحويل، نعرض عليك:` },
        {
          ul: [
            rich`المبلغ الذي تدفعه؛`,
            rich`رسومنا؛`,
            rich`سعر الصرف لدينا؛`,
            rich`المبلغ الذي ندفعه لمستلمك؛`,
            rich`${confirm("confirm.availabilityTime", "الوقت الذي نتوقع أن تصبح فيه الأموال متاحة.")}`,
          ],
        },
        { p: rich`${counsel("terms.disclosures")}` },
        { p: rich`يبدأ التحويل عندما تؤكّده ونستلم دفعتك. وأنت مسؤول عن تزويدنا ببيانات صحيحة للمستلم. ونرسل الأموال إلى البيانات التي تُدخلها.` },
        { p: rich`${counsel("terms.failedPayment")}` },
      ],
    },
    "6": {
      title: "الرسوم وأسعار الصرف",
      blocks: [
        {
          p: rich`تُعرض رسومنا وسعر الصرف لدينا قبل أن تؤكّد. ${fact("cost.rateBasis")} ${confirm("confirm.rateFixed", "ينطبق السعر المعروض على ذلك التحويل بمجرد أن تدفع.")}`,
        },
        { p: rich`قد يفرض عليك البنك الذي تتعامل معه أو جهة إصدار بطاقتك رسومًا على الدفعة. وقد تفرض جهات خارجية في السودان رسومًا على مستلمك لسحب الأموال نقدًا. وهذه الرسوم ليست رسومنا.` },
        { p: rich`${fact("cost.taxes")}` },
      ],
    },
    "7": {
      title: "أوقات التسليم",
      blocks: [
        { p: rich`${counsel("terms.delivery")}` },
        { p: rich`قد تؤدي أحداث في السودان خارجة عن سيطرتنا إلى تأخير صرف الأموال. ومنها انقطاع الكهرباء وانقطاع الشبكات وإغلاق البنوك أو نقاط الاستلام.` },
      ],
    },
    "8": {
      title: "الإلغاء والاسترداد",
      blocks: [{ slot: "cancel.rules" }, { p: rich`${counsel("terms.cancellation")}` }, { p: rich`${counsel("terms.uncollected")}` }],
    },
    "9": {
      title: "إذا حدث خطأ ما",
      blocks: [
        { p: rich`أخبرنا فور ملاحظتك أي مشكلة: تحويل لم تأذن به، أو مبلغ خاطئ، أو أموال لم تصل.` },
        { p: rich`${counsel("terms.errors")}` },
        { p: rich`إذا كانت بيانات المستلم التي قدّمتها خاطئة، فسنحاول استرداد الأموال، لكننا لا نستطيع أن نعد بذلك.` },
      ],
    },
    "10": {
      title: "ما يُحظر عليك فعله",
      blocks: [
        { p: rich`لا يجوز لك استخدام Fastrans من أجل:` },
        {
          ul: [
            rich`مخالفة القانون، بما في ذلك قوانين العقوبات ومكافحة غسل الأموال؛`,
            rich`إرسال الأموال إلى شخص أو منظمة خاضعة للعقوبات أو لصالحهما؛`,
            rich`إخفاء هوية المرسل أو المستلم الحقيقي؛`,
            rich`دفع ثمن سلع أو خدمات غير مشروعة؛`,
            rich`ارتكاب الاحتيال أو تزويدنا بمعلومات كاذبة.`,
          ],
        },
      ],
    },
    "11": { title: "متى يمكننا الرفض أو التعليق أو الإغلاق", blocks: [{ p: rich`${counsel("terms.refusal")}` }] },
    "12": { title: "مسؤوليتنا تجاهك", blocks: [{ p: rich`${counsel("terms.liability")}` }] },
    "13": {
      title: "الشكاوى والنزاعات",
      blocks: [{ slot: "complaint.route" }, { p: rich`${counsel("terms.disputes")}` }],
    },
    "14": {
      title: "معلوماتك",
      blocks: [{ p: rich`توضّح ${a("/privacy-policy", "سياسة الخصوصية لدينا")} كيف نستخدم المعلومات الشخصية.` }],
    },
    "15": { title: "كيف نتواصل معك", blocks: [{ p: rich`${counsel("terms.notices")}` }] },
    "16": { title: "التطبيق", blocks: [{ p: rich`${counsel("terms.appLicence")}` }] },
    "17": { title: "التغييرات على هذه الشروط", blocks: [{ p: rich`${counsel("terms.changes")}` }] },
    "18": { title: "القانون الحاكم", blocks: [{ p: rich`${counsel("terms.law")}` }] },
    "19": { title: "التواصل", blocks: [{ slot: "terms.contact" }] },
  },
  related: rich`انظر أيضًا ${a("/privacy-policy", "سياسة الخصوصية")}، و${a("/faq", "الأسئلة الشائعة")}، أو ${a("/contact", "تواصل معنا")}.`,
};
