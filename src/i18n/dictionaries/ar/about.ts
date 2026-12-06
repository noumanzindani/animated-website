// Arabic draft by Claude, pending native-speaker review.
import { confirm, fact, legal, rich, type Block } from "@/lib/rich";
import type { about as enAbout } from "../en/about";

/** من نحن (/about). */
export const about: typeof enAbout = {
  meta: {
    title: "عن Fastrans | تطبيق لتحويل الأموال صُمّم للسودان",
    description:
      "Fastrans تطبيق لتحويل الأموال لمن يعيشون في الخارج ويرسلون المال إلى السودان. اقرأ لماذا أنشأناه، ومن يديره، وكيف نعمل، وكيف نخضع للتنظيم.",
  },
  eyebrow: "عن Fastrans",
  heading: ["صُمّم لمن يعيشون", "بين مكانين."],
  lead: "Fastrans تطبيق لتحويل الأموال لمن يعيشون في الخارج ويدعمون أسرهم في السودان.",
  why: {
    title: ["لماذا وُجد", "Fastrans."],
    blocks: [
      { slot: "company.story" },
      { p: rich`إرسال المال إلى السودان أصعب من الإرسال إلى معظم البلدان. الخدمات التي تتيحه أقل. وليس من الواضح دائماً كم سيُصرف للمستلم، ولا كيف.` },
      { p: rich`أنشأنا خدمة لهذا المسار وحده. نعرض لك كل تكلفة وكل خطوة.` },
    ] as Block[],
  },
  serve: {
    title: ["الناس", "الذين نخدمهم."],
    blocks: [
      {
        p: rich`عملاؤنا يدعمون أسرهم في السودان. ${confirm("sending.regions", "يعيشون في الولايات المتحدة والمملكة المتحدة وكندا وأوروبا.")}`,
      },
      { p: rich`منذ أبريل 2023 أصبح الإرسال أصعب. شبكات الهاتف المحمول وتطبيقات المصارف تتعطل. اضطرت بعض الأسر إلى النزوح. وكثيرون صاروا يعتمدون أكثر على المال الذي يرسله أقاربهم من الخارج.` },
      { p: rich`لا نستطيع تغيير هذه الظروف. لكننا نستطيع أن نكون واضحين في دورنا: ما نتقاضاه، وما نصرفه، وما نعرفه حين يتأخر الصرف.` },
    ] as Block[],
  },
  work: {
    eyebrow: "كيف نعمل",
    title: ["كيف", "نعمل."],
    items: [
      {
        title: "نعرض قبل أن تدفع.",
        body: rich`تظهر رسومنا وسعر الصرف لدينا والمبلغ الذي نصرفه على الشاشة قبل أن تؤكد التحويل.`,
      },
      {
        title: "نقول ما لا نستطيع فعله.",
        body: rich`ننشر المناطق التي نستطيع الصرف فيها. وإذا لم نستطع الوصول إلى المستلم، يخبرك التطبيق قبل أن تدفع.`,
      },
      { title: "يجيبك شخص حقيقي.", body: rich`${fact("support.who")}` },
    ],
  },
  safe: {
    title: ["هل Fastrans آمن", "ومرخّص؟"],
    blocks: [
      { slot: "company.details" },
      { slot: "licence.detail" },
      { p: rich`${legal("about.safeguarding", rich`${fact("company.safeguarding")}`)}` },
      { p: rich`نتحقق من هوية كل عميل، ونفحص كل تحويل مقابل قوائم العقوبات.` },
      { p: rich`${legal("legal.notABank", "Fastrans خدمة لتحويل الأموال، وليس مصرفاً.")}` },
    ] as Block[],
  },
  team: {
    title: ["من يدير", "Fastrans."],
    blocks: [{ slot: "company.team" }] as Block[],
  },
};
