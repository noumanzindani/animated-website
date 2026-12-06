import { a, choice, confirm, counsel, fact, launch, legal, rich, type Rich } from "@/lib/rich";

type QA = { q: string; a: Rich };

/**
 * FAQ (/faq). Source: content.md section 8. Eight groups, 42 questions.
 * Groups and questions are keyed records, so a missing Arabic answer is a
 * type error. Each group's key is its link target: "faq-" + key.
 */
export const faq = {
  meta: {
    title: "Sending Money to Sudan: Questions and Answers | Fastrans",
    description:
      "Answers about sending money to Sudan: where you can send from, how recipients are paid, fees, exchange rates, delivery times, ID checks and sanctions.",
  },
  eyebrow: "FAQ",
  heading: ["Sending money to Sudan:", "your questions."],
  lead: rich`Clear answers about sending money to Sudan with Fastrans. If your question is not here, ${a("/contact", "contact us")}.`,
  contents: "Jump to a group",
  groups: {
    start: {
      title: "Getting started",
      items: {
        useNow: {
          q: "Can I use Fastrans now?",
          a: rich`${launch({
            pre: rich`Not yet. Leave your email on ${a("/contact", "our Contact page")} and we will write to you once, when you can send from your country.`,
            open: rich`Yes. Fastrans is open to people living in ${fact("sending.countriesShort")}. Get the app, create an account and verify your identity to send your first transfer.`,
          })}`,
        },
        countries: {
          q: "Which countries can I send from?",
          a: rich`${fact("sending.countriesFull")} You must live in one of these countries. ${fact("sending.ownName")} See the details for each country on ${a("/where-we-send#send-from", "Where we send")}.`,
        },
        website: {
          q: "Can I send from the website, or only in the app?",
          a: rich`${fact("app.where")} ${fact("app.systems")} ${fact("app.arabic")}`,
        },
        account: {
          q: "Do I need an account to send money?",
          a: rich`Yes. You create an account and verify your identity before your first transfer. ${confirm("confirm.accountFree", "Creating an account is free.")} ${confirm("confirm.recipientNoAccount", "Your recipient does not need a Fastrans account. They only need the details for the payout method you choose.")}`,
        },
        business: {
          q: "Can I use Fastrans for business payments?",
          a: rich`${choice("decision.business", {
            yes: rich`Yes. ${fact("business.requirements")}`,
            no: "No. Fastrans is for personal transfers to family and friends. Do not use a personal account for business payments.",
          })}`,
        },
      } satisfies Record<string, QA>,
    },
    payout: {
      title: "Paying your recipient in Sudan",
      items: {
        how: {
          q: "How does my recipient get the money?",
          a: rich`${fact("payout.methodsShort")} You choose the method when you set up the transfer. The right one depends on where your recipient is and what is working there, so ask them first. ${a("/where-we-send#send-payout", "Where we send")} describes each method.`,
        },
        bankak: {
          q: "Can I send money to a Bankak account from abroad?",
          a: rich`${choice("decision.bankak", {
            yes: rich`Yes. ${fact("bankak.accountNumber")} ${a("/insights/send-money-to-bankak-from-abroad", "Our guide to sending money to Bankak from abroad")} explains each step.`,
            no: rich`Not with Fastrans today. ${fact("bankak.closestMethod")}`,
          })} Bankak is the Bank of Khartoum's mobile banking app.`,
        },
        noBank: {
          q: "Can I send to someone without a bank account?",
          a: rich`${choice("decision.cashPickup", {
            yes: rich`Yes. Your recipient can collect cash in ${fact("pickup.towns")} with ${fact("pickup.show")}. Ask them to check that the pickup point is open that day.`,
            no: rich`No. Today we pay only into ${fact("payout.accountTypes")}.`,
          })}`,
        },
        areas: {
          q: "Which parts of Sudan can you send to?",
          a: rich`${fact("payout.areas")} This changes with local conditions. ${a("/where-we-send#send-areas", "Where we send")} has the current list, and the app stops you before you pay if we cannot reach your recipient's area.`,
        },
        needs: {
          q: "What does my recipient need to be paid?",
          a: rich`${fact("recipient.needs")} Enter their name as it is written on the ID they will show. ${fact("recipient.spelling")}`,
        },
        lostId: {
          q: "What if my recipient's ID is lost or expired?",
          a: rich`${fact("recipient.lostId")}`,
        },
        smartphone: {
          q: "Does my recipient need a smartphone or internet?",
          a: rich`${fact("recipient.smartphone")} Mobile networks are unreliable in parts of Sudan. If your recipient is often without a connection, choose a payout method that does not depend on one. ${fact("recipient.offlineMethod")}`,
        },
        recipientPays: {
          q: "Does my recipient pay anything?",
          a: rich`${confirm("confirm.noRecipientCharge", "Fastrans does not charge your recipient.")} Other people may. An agent or shop that turns a mobile banking balance into cash may take a commission. We do not control that. Ask your recipient what they expect to pay locally before you choose a method.`,
        },
        otherCountry: {
          q: "Can I send to family who are now in another country?",
          a: rich`${choice("decision.otherCountries", {
            yes: rich`Yes. You can also send to ${fact("payout.otherCountriesList")}.`,
            no: rich`Not today. Fastrans sends to Sudan only. We will say on ${a("/where-we-send#send-outside", "Where we send")} when that changes.`,
          })}`,
        },
        southSudan: {
          q: "Do you send to South Sudan?",
          a: rich`${choice("decision.southSudan", {
            yes: rich`Yes. ${fact("southSudan.details")}`,
            no: "No. Sudan and South Sudan are separate countries with different currencies and banks. Fastrans sends to Sudan.",
          })}`,
        },
        uncollected: {
          q: "What if my recipient cannot collect the money?",
          a: rich`${fact("recipient.uncollected")}`,
        },
      } satisfies Record<string, QA>,
    },
    cost: {
      title: "Cost and exchange rates",
      items: {
        howMuch: {
          q: "How much does it cost to send money to Sudan?",
          a: rich`${fact("cost.fee")} The cost has two parts: our fee and our exchange rate. You see both before you confirm, with the amount we pay out. When you compare services, compare the amount paid out for the same amount sent.`,
        },
        rate: {
          q: "What exchange rate does Fastrans use?",
          a: rich`${fact("cost.rateBasis")} You see the rate before you confirm. ${confirm("confirm.rateFixed", "The rate is fixed for that transfer once you pay.")} It can change from one transfer to the next, because the Sudanese pound moves often.`,
        },
        marketRate: {
          q: "Why is your rate different from the market rate?",
          a: rich`${fact("cost.marketDifference")} ${a("/insights/sudanese-pound-exchange-rates", "Our guide to Sudanese pound exchange rates")} explains why several rates exist.`,
        },
        dollars: {
          q: "Can my recipient be paid in US dollars?",
          a: rich`${choice("decision.usdPayout", {
            yes: rich`Yes, by ${fact("usd.methods")}.`,
            no: "No. We pay out in Sudanese pounds. You see the rate and the amount we pay out before you confirm.",
          })}`,
        },
        hiddenFees: {
          q: "Are there any hidden fees?",
          a: rich`You see our fee and our rate before you pay. ${fact("cost.margin")} The amount on the confirmation screen is the amount we pay out. Your bank may charge you for the payment, and an agent in Sudan may charge your recipient to turn a balance into cash.`,
        },
        usTax: {
          q: "Is there a tax on sending money from the United States?",
          a: rich`${legal("legal.usTax", "A US federal tax of 1% has applied since 1 January 2026 to transfers paid for with cash, a money order, a cashier's cheque or a similar instrument.")} ${fact("cost.usTax")}`,
        },
      } satisfies Record<string, QA>,
    },
    speed: {
      title: "Speed and tracking",
      items: {
        howLong: {
          q: "How long does a transfer to Sudan take?",
          a: rich`${fact("time.byMethod")} ${counsel("legal.deliveryTime")} A transfer can take longer if we need to check something with you, or if a power cut or network outage in Sudan delays the payout.`,
        },
        track: {
          q: "How do I track my transfer?",
          a: rich`Open the transfer in the app to see its status: payment received, on its way, or paid out. ${confirm("confirm.notifications", "We send a notification each time the status changes.")} Share the transfer reference with your recipient so they know what to expect.`,
        },
        delayed: {
          q: "Why is my transfer delayed?",
          a: rich`A check on our side, a name that does not match the recipient's ID, or an outage in Sudan can each delay a transfer. We will tell you what we need from you, where we are allowed to. If the app does not explain the delay, ${a("/contact", "contact us")}.`,
        },
        networkDown: {
          q: "What happens if the network is down in Sudan?",
          a: rich`We hold the money until the payout can be completed. ${fact("company.safeguarding")} The app shows the delay. ${fact("delay.retry")}`,
        },
        paidOut: {
          q: "The app says paid out, but my recipient has not received it. What now?",
          a: rich`${a("/contact", "Contact us")} with the transfer reference. ${fact("problem.paidOutNotReceived")}`,
        },
      } satisfies Record<string, QA>,
    },
    legal: {
      title: "Is it legal and safe?",
      items: {
        isLegal: {
          q: "Is it legal to send money to Sudan?",
          a: rich`${legal("legal.noGeneralBan", "There is no general ban on sending personal money to family in Sudan from the US, the UK, the EU or Canada. Sanctions target listed people, groups and companies, at least one Sudanese bank, and some trade, such as arms and, in the EU, Sudanese gold. We screen every transfer.")} ${a("/insights/sudan-sanctions-family-transfers", "Our guide to sanctions and family transfers")} explains more.`,
        },
        sanctions: {
          q: "Is Sudan still under sanctions?",
          a: rich`${legal("legal.stillSanctions", "The broad US trade embargo on Sudan ended in 2017. The US, the UK, the EU and Canada still sanction listed people, groups, companies and at least one Sudanese bank, and restrict some trade, including arms. None of this bans personal money sent to family, but we cannot send to a listed person or through a listed bank. We screen each transfer and will tell you if we cannot send it.")}`,
        },
        safe: {
          q: "Is Fastrans safe to use?",
          a: rich`${fact("licence.statement")} ${fact("company.safeguarding")} ${fact("security.account")} ${a("/about#about-safe", "About Fastrans")} has our full company and licence details.`,
        },
        held: {
          q: "Why was my transfer held for review?",
          a: rich`${legal("legal.holdDisclosure", "We must check some transfers more closely to meet our legal duties. We may ask who your recipient is, what the money is for, or where it came from. Being asked does not mean you did anything wrong.")}`,
        },
        scams: {
          q: "How do I avoid money transfer scams?",
          a: rich`Only send to people you know. Be careful if a stranger pressures you to send quickly, asks you to keep it secret, or says they are from Fastrans and asks you to pay outside the app. ${confirm("confirm.neverAskPassword", "Fastrans staff will never ask for your password or login code.")}`,
        },
        whoSees: {
          q: "Who sees my information and my recipient's?",
          a: rich`To pay your recipient, we share their name and payout details with our payout partner. ${confirm("confirm.noDocsToSudan", "We do not send your identity documents to Sudan.")} ${legal("legal.authorities", "We share information with authorities only where the law requires it.")} ${a("/privacy-policy#privacy-6", "Our Privacy Policy")} lists everyone we share with.`,
        },
      } satisfies Record<string, QA>,
    },
    identity: {
      title: "Identity checks and limits",
      items: {
        why: {
          q: "Why do I need to verify my identity?",
          a: rich`Money transfer companies must know who their customers are. We verify your identity to meet that duty, and it also protects you from someone else using your account. ${fact("id.repeat")}`,
        },
        documents: {
          q: "Which ID documents do you accept?",
          a: rich`${fact("id.documents")} ${fact("id.proofAndFace")}`,
        },
        limits: {
          q: "How much can I send to Sudan?",
          a: rich`${fact("limits.amounts")} ${fact("limits.basis")}`,
        },
      } satisfies Record<string, QA>,
    },
    problems: {
      title: "Problems and refunds",
      items: {
        cancel: {
          q: "Can I cancel a transfer?",
          a: rich`${fact("cancel.rules")} ${counsel("legal.cancellation")} ${a("/terms#terms-8", "Our terms")} set out the full rules.`,
        },
        wrongDetails: {
          q: "What if I entered the wrong recipient details?",
          a: rich`${a("/contact", "Contact us")} straight away. ${fact("cancel.wrongDetails")} If the money has already been paid to the details you entered, we will try to help, but we cannot promise it will be recovered.`,
        },
        refunds: {
          q: "How do refunds work?",
          a: rich`${fact("refund.rules")}`,
        },
        complaint: {
          q: "How do I make a complaint?",
          a: rich`${fact("complaint.route")} ${counsel("legal.complaintsBody")}`,
        },
      } satisfies Record<string, QA>,
    },
    support: {
      title: "Support",
      items: {
        contact: {
          q: "How do I contact Fastrans?",
          a: rich`${fact("support.channels")} Have your transfer reference ready if your question is about a transfer. For anything else, use the form on ${a("/contact", "our Contact page")}.`,
        },
        arabic: {
          q: "Do you offer support in Arabic?",
          a: rich`${choice("decision.arabicSupport", {
            yes: rich`Yes. ${fact("support.arabicChannels")}`,
            no: rich`Not yet. Support is in ${fact("support.languages")}.`,
          })}`,
        },
      } satisfies Record<string, QA>,
    },
  },
};
