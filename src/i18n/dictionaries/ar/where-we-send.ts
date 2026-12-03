// Arabic draft by Claude, pending native-speaker review.
import { a, fact, rich, type Block } from "@/lib/rich";
import type { whereWeSend as enWhereWeSend } from "../en/where-we-send";

/** إلى أين نرسل (/where-we-send). */
export const whereWeSend: typeof enWhereWeSend = {
  meta: {
    title: "أرسل المال إلى السودان من الولايات المتحدة والمملكة المتحدة وكندا وأوروبا | Fastrans",
    description: {
      lead: "من أين يرسل Fastrans وكيف يُصرف المال في السودان",
      bank: "حساب مصرفي",
      mobileApp: "تطبيق مصرفي على الهاتف",
      cashPickup: "استلام نقدي",
      or: "أو",
      tail: "المناطق التي نصل إليها وسعر الصرف الذي نستخدمه.",
    },
  },
  eyebrow: "إلى أين نرسل",
  heading: ["أرسل إلى السودان", "من حيث تعيش."],
  lead: "تعرض هذه الصفحة البلدان التي يمكنك الإرسال منها، وكيف يُصرف المال للمستلم، ومناطق السودان التي نصل إليها.",
  from: {
    title: ["البلدان التي يمكنك", "الإرسال منها."],
    blocks: [
      { h: "أرسل المال إلى السودان من الولايات المتحدة", id: "send-from-us" },
      { slot: "sending.us" },
      { h: "أرسل المال إلى السودان من المملكة المتحدة", id: "send-from-uk" },
      { slot: "sending.uk" },
      { h: "أرسل المال إلى السودان من كندا", id: "send-from-canada" },
      { slot: "sending.canada" },
      { h: "أرسل المال إلى السودان من أوروبا", id: "send-from-europe" },
      { slot: "sending.europe" },
    ] as Block[],
  },
  payout: {
    title: ["كيف يُصرف المال", "للمستلم."],
    blocks: [
      {
        when: "decision.bankPayout",
        blocks: [{ h: "إلى حساب مصرفي", id: "send-payout-bank" }, { slot: "payout.bank" }],
      },
      {
        when: "decision.mobileAppPayout",
        blocks: [
          { h: "إلى تطبيق مصرفي على الهاتف", id: "send-payout-app" },
          { slot: "payout.mobileApp" },
          {
            when: "decision.bankak",
            blocks: [
              {
                p: rich`اقرأ ${a("/insights/send-money-to-bankak-from-abroad", "دليلنا عن إرسال المال إلى حساب بنكك من الخارج")}.`,
              },
            ],
          },
        ],
      },
      {
        when: "decision.cashPickup",
        blocks: [
          { h: "الاستلام النقدي", id: "send-payout-cash" },
          { slot: "payout.cashPickup" },
          { p: rich`اطلب من المستلم أن يتأكد من أن نقطة الاستلام مفتوحة في ذلك اليوم.` },
        ],
      },
    ] as Block[],
  },
  areas: {
    title: ["أين نصرف المال", "في السودان."],
    blocks: [
      { slot: "payout.areas" },
      { slot: "payout.areasReview" },
      { p: rich`ننشر المناطق التي يعمل فيها الصرف. والمستلم يعرف ما هو مفتوح قريباً منه، فاسأله أيضاً.` },
      { p: rich`شبكات الهاتف المحمول والكهرباء غير مستقرة في أجزاء من السودان. قد يتأخر الصرف إلى تطبيق عندما تنقطع الشبكة، حتى في منطقة نخدمها.` },
    ] as Block[],
  },
  rate: {
    title: ["سعر صرف الجنيه السوداني،", "بوضوح."],
    blocks: [
      { p: rich`عملة السودان هي الجنيه السوداني، ورمزها SDG. تتغير قيمته كثيراً، وقد ترى له أكثر من سعر.` },
      { p: rich`نعرض سعر الصرف الذي نستخدمه قبل تأكيد التحويل، بجانب المبلغ الذي نصرفه. قارن هذا المبلغ، لا الرسوم وحدها.` },
      { p: rich`${fact("payout.currency")}` },
    ] as Block[],
    link: "لماذا توجد أسعار صرف مختلفة للجنيه السوداني",
  },
  outside: {
    title: ["أسرتك خارج", "السودان."],
    blocks: [{ p: rich`قد يكون بعض أفراد أسرتك الآن خارج السودان.` }, { slot: "payout.otherCountries" }] as Block[],
  },
  contents: "في هذه الصفحة",
};
