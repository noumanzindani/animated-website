import { confirm, counsel, fact, rich, type Block, type Launchable, type Rich } from "@/lib/rich";

type Step = { title: string; body: Rich };

/** How it works (/how-it-works). Source: content.md section 6. */
export const howItWorks = {
  meta: {
    title: "How to Send Money to Sudan: 5 Steps and What You Need | Fastrans",
    description:
      "Five steps to send money to Sudan with Fastrans: create an account, verify your identity, set the amount, choose who receives it, then pay and track it.",
  },
  eyebrow: "How it works",
  heading: ["How to send money", "to Sudan."],
  lead: {
    pre: "To send money to Sudan with Fastrans, you will create an account, verify your identity, enter an amount, choose your recipient and pay. You will see our fee, our rate and the amount we pay out before you confirm. Then you will track the transfer until it is paid out.",
    open: "To send money to Sudan with Fastrans, you create an account, verify your identity, enter an amount, choose your recipient and pay. You see our fee, our rate and the amount we pay out before you confirm. Then you track the transfer until it is paid out.",
  } satisfies Launchable<string>,
  steps: {
    title: ["Five steps,", "start to finish."],
    /** Illustration label beside the steps. */
    illustration: "Illustration",
    items: {
      pre: [
        { title: "You will create your account.", body: rich`${fact("signup.methods")}` },
        {
          title: "You will verify your identity.",
          body: rich`We will check who you are to meet our legal duties. You will need ${fact("id.documents")}. ${fact("id.verificationTime")}`,
        },
        {
          title: "You will enter the amount.",
          body: rich`You will type the amount you want to send. ${confirm("confirm.reverseAmount", "You will also be able to type the amount you want your recipient to be paid.")} We will show our fee, our rate and the amount we pay out.`,
        },
        {
          title: "You will choose who receives it.",
          body: rich`You will add your recipient's details and choose how they are paid. ${fact("recipient.details")}`,
        },
        {
          title: "You will pay and track it.",
          body: rich`You will pay by ${fact("pay.methods")}. The app will show each status: payment received, on its way, paid out.`,
        },
      ],
      open: [
        { title: "Create your account.", body: rich`${fact("signup.methods")}` },
        {
          title: "Verify your identity.",
          body: rich`We check who you are to meet our legal duties. You will need ${fact("id.documents")}. ${fact("id.verificationTime")}`,
        },
        {
          title: "Enter the amount.",
          body: rich`Type the amount you want to send. ${confirm("confirm.reverseAmount", "You can also type the amount you want your recipient to be paid.")} We show our fee, our rate and the amount we pay out.`,
        },
        {
          title: "Choose who receives it.",
          body: rich`Add your recipient's details and choose how they are paid. ${fact("recipient.details")}`,
        },
        {
          title: "Pay and track it.",
          body: rich`Pay by ${fact("pay.methods")}. The app shows each status: payment received, on its way, paid out.`,
        },
      ],
    } satisfies Launchable<Step[]>,
  },
  need: {
    title: ["What you need to send", "money to Sudan."],
    items: [
      { label: "For you:", body: rich`${fact("id.youNeed")}` },
      { label: "For your recipient:", body: rich`${fact("recipient.details")}` },
      { label: "To pay:", body: rich`${fact("pay.methods")}` },
    ],
    nameTitle: "Your recipient's name.",
    name: rich`Enter the name as it is written on the ID your recipient will show. ${fact("recipient.nameRules")} A name that does not match the ID can hold up a payout.`,
  },
  payout: {
    title: ["How your recipient", "is paid."],
    blocks: [{ slot: "payout.methodsDetail" }] as Block[],
    link: "Payout methods and the areas of Sudan we reach",
  },
  tracking: {
    title: ["Track it", "at every step."],
    blocks: [
      {
        p: rich`Open the transfer in the app to see its status. ${confirm("confirm.notifications", "We send a notification each time the status changes.")}`,
      },
      {
        p: rich`Power cuts and network outages in Sudan can delay a payout. When that happens, the app shows the delay. ${fact("delay.options")}`,
      },
    ] as Block[],
  },
  cancel: {
    title: ["Change or cancel", "a transfer."],
    blocks: [{ slot: "cancel.rules" }, { p: rich`${counsel("legal.cancellation")}` }] as Block[],
    link: "Cancellations and refunds in our terms",
  },
  /** Jump links at the top of the page. */
  contents: "On this page",
};
