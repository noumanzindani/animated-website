// Arabic draft by Claude, pending native-speaker review.
import { confirm, counsel, fact, rich, type Block } from "@/lib/rich";
import type { howItWorks as enHowItWorks } from "../en/how-it-works";

/** طريقة العمل (/how-it-works). */
export const howItWorks: typeof enHowItWorks = {
  meta: {
    title: "كيف ترسل المال إلى السودان: 5 خطوات وما تحتاجه | Fastrans",
    description:
      "خمس خطوات لإرسال المال إلى السودان مع Fastrans: أنشئ حساباً، وتحقق من هويتك، وحدد المبلغ، واختر المستلم، ثم ادفع وتابع التحويل.",
  },
  eyebrow: "طريقة العمل",
  heading: ["كيف ترسل المال", "إلى السودان."],
  lead: {
    pre: "لإرسال المال إلى السودان مع Fastrans، ستنشئ حساباً، وتتحقق من هويتك، وتدخل المبلغ، وتختار المستلم، ثم تدفع. سترى رسومنا وسعر الصرف لدينا والمبلغ الذي نصرفه قبل تأكيد التحويل. بعد ذلك ستتابع التحويل حتى يُصرف.",
    open: "لإرسال المال إلى السودان مع Fastrans، تنشئ حساباً، وتتحقق من هويتك، وتدخل المبلغ، وتختار المستلم، ثم تدفع. ترى رسومنا وسعر الصرف لدينا والمبلغ الذي نصرفه قبل تأكيد التحويل. بعد ذلك تتابع التحويل حتى يُصرف.",
  },
  steps: {
    title: ["خمس خطوات،", "من البداية إلى النهاية."],
    illustration: "رسم توضيحي",
    items: {
      pre: [
        { title: "ستنشئ حسابك.", body: rich`${fact("signup.methods")}` },
        {
          title: "ستتحقق من هويتك.",
          body: rich`سنتحقق من هويتك للوفاء بالتزاماتنا القانونية. ستحتاج إلى ${fact("id.documents")}. ${fact("id.verificationTime")}`,
        },
        {
          title: "ستدخل المبلغ.",
          body: rich`ستكتب المبلغ الذي تريد إرساله. ${confirm("confirm.reverseAmount", "وستستطيع أيضاً أن تكتب المبلغ الذي تريد أن يُصرف للمستلم.")} وسنعرض رسومنا وسعر الصرف لدينا والمبلغ الذي نصرفه.`,
        },
        {
          title: "ستختار المستلم.",
          body: rich`ستضيف بيانات المستلم وتختار طريقة الصرف له. ${fact("recipient.details")}`,
        },
        {
          title: "ستدفع وتتابع التحويل.",
          body: rich`ستدفع عن طريق ${fact("pay.methods")}. وسيعرض التطبيق كل حالة: تم استلام الدفعة، في الطريق، تم الصرف.`,
        },
      ],
      open: [
        { title: "أنشئ حسابك.", body: rich`${fact("signup.methods")}` },
        {
          title: "تحقق من هويتك.",
          body: rich`نتحقق من هويتك للوفاء بالتزاماتنا القانونية. ستحتاج إلى ${fact("id.documents")}. ${fact("id.verificationTime")}`,
        },
        {
          title: "أدخل المبلغ.",
          body: rich`اكتب المبلغ الذي تريد إرساله. ${confirm("confirm.reverseAmount", "ويمكنك أيضاً أن تكتب المبلغ الذي تريد أن يُصرف للمستلم.")} ونعرض رسومنا وسعر الصرف لدينا والمبلغ الذي نصرفه.`,
        },
        {
          title: "اختر المستلم.",
          body: rich`أضف بيانات المستلم واختر طريقة الصرف له. ${fact("recipient.details")}`,
        },
        {
          title: "ادفع وتابع التحويل.",
          body: rich`ادفع عن طريق ${fact("pay.methods")}. ويعرض التطبيق كل حالة: تم استلام الدفعة، في الطريق، تم الصرف.`,
        },
      ],
    },
  },
  need: {
    title: ["ما تحتاجه لإرسال", "المال إلى السودان."],
    items: [
      { label: "لك:", body: rich`${fact("id.youNeed")}` },
      { label: "للمستلم:", body: rich`${fact("recipient.details")}` },
      { label: "للدفع:", body: rich`${fact("pay.methods")}` },
    ],
    nameTitle: "اسم المستلم.",
    name: rich`اكتب الاسم كما هو مكتوب في بطاقة الهوية التي سيقدمها المستلم. ${fact("recipient.nameRules")} الاسم الذي لا يطابق الهوية قد يؤخر الصرف.`,
  },
  payout: {
    title: ["كيف يُصرف المال", "للمستلم."],
    blocks: [{ slot: "payout.methodsDetail" }] as Block[],
    link: "طرق الصرف ومناطق السودان التي نصل إليها",
  },
  tracking: {
    title: ["تابع التحويل", "في كل خطوة."],
    blocks: [
      {
        p: rich`افتح التحويل في التطبيق لترى حالته. ${confirm("confirm.notifications", "نرسل إشعاراً في كل مرة تتغير فيها الحالة.")}`,
      },
      {
        p: rich`قد يتأخر الصرف بسبب انقطاع الكهرباء والشبكات في السودان. عندما يحدث ذلك، يعرض التطبيق التأخير. ${fact("delay.options")}`,
      },
    ] as Block[],
  },
  cancel: {
    title: ["تعديل التحويل", "أو إلغاؤه."],
    blocks: [{ slot: "cancel.rules" }, { p: rich`${counsel("legal.cancellation")}` }] as Block[],
    link: "الإلغاء واسترداد المال في شروطنا",
  },
  contents: "في هذه الصفحة",
};
