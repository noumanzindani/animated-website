// Arabic draft by Claude, pending native-speaker review.
import { confirm, counsel, fact, rich, type Block } from "@/lib/rich";
import type { contact as enContact } from "../en/contact";

/** تواصل معنا (/contact). */
export const contact: typeof enContact = {
  meta: {
    title: "تواصل مع Fastrans | مساعدة في تحويل الأموال إلى السودان",
    description:
      "تواصل مع دعم Fastrans بشأن تحويل إلى السودان أو حسابك أو شكوى. اطّلع على ساعات العمل واللغات وطريقة الوصول إلى شخص حقيقي.",
  },
  eyebrow: "تواصل مع Fastrans",
  heading: ["تواصل مع", "Fastrans."],
  lead: {
    pre: "اترك بريدك الإلكتروني وسنكتب إليك مرة واحدة، عندما يصبح الإرسال من بلدك ممكناً. ويمكنك أيضاً أن تطرح علينا سؤالاً.",
    open: "اسألنا عن تحويل أو عن حسابك. يجيبك شخص حقيقي.",
  },
  reach: {
    title: ["كيف", "تصل إلينا."],
    items: [
      { label: "في التطبيق:", body: rich`${fact("support.inApp")}` },
      { label: "البريد الإلكتروني:", body: rich`${fact("support.email")}` },
      { label: "اللغات:", body: rich`${fact("support.languages")}` },
    ],
    phone: { label: "الهاتف:", body: rich`${fact("support.phone")}` },
    response: rich`${fact("support.responseTime")}`,
  },
  before: {
    title: ["قبل أن", "تكتب إلينا."],
    blocks: [
      {
        p: rich`تجد إجابات كثير من الأسئلة في صفحة الأسئلة الشائعة. وإذا كان سؤالك عن تحويل، فاذكر الرقم المرجعي للتحويل حتى نجده.`,
      },
      { p: rich`${confirm("confirm.neverAskPassword", "لا ترسل أبداً كلمة المرور أو رمز الدخول. لن نطلبهما منك.")}` },
    ] as Block[],
    link: "أسئلة وأجوبة عن إرسال المال إلى السودان",
  },
  formTitle: ["اكتب", "إلينا."],
  complaints: {
    title: ["تقديم", "شكوى."],
    blocks: [{ slot: "complaint.route" }, { p: rich`${counsel("legal.complaintsBody")}` }] as Block[],
  },
  company: {
    title: "بيانات الشركة",
    blocks: [{ slot: "company.details" }] as Block[],
  },
};
