# Homepage questions: the council's research (2026-12-06)

Five research agents worked on the 14 questions that keep the homepage in draft. Their areas were sanctions, licensing and compliance, pricing, payout and support in Sudan, and the Arabic text. Claude answered the email question (Q12) directly.

**Nothing here is a confirmed Fastrans fact.** The council researched and recommended. The owner decides, and only the owner's answers go into `src/data/facts.ts`. Q13 still needs a lawyer and Q14 still needs a native Arabic speaker. This file prepares their work; it does not replace it.

Every finding comes with a source the agent fetched on 2026-12-06. **[UNVERIFIED]** means the agent could only see a search snippet or a secondary source.

---

## Changes the council recommends, whatever the answers

**Done on 2026-12-06:**
- Items 2–4 below.
- The Arabic fixes from Q14.
- A required country field on the contact form for "Tell me when it opens", optional for other topics.

Item 1 waits for the answer to Q4.

1. **Stop saying "Europe".** An EU payment licence covers the EEA states it is passported to. The UK and Switzerland each need their own authorisation.
   - The homepage sentence for `sending.regions` should name the actual coverage, for example "the EEA" or a list of countries.
   - So should the sanctions sentence, which says "the EU".
   - Claude can reword both once Q4 is answered.
2. **Fix the sanctions sentences before the lawyer sees them.** See Q13:
   - "some banks" is not supported; only one Sudanese bank is listed.
   - "arms-related trade" is out of date since the EU's 2026 ban on Sudanese gold.
3. **"Our rate" in Arabic.** سعرنا means "our price". The Arabic should say سعر الصرف لدينا throughout (see Q14).
4. **The sign-up form never asks for a country.** It still promises to write "when you can send from your country". Either add a country field or reword the promise.

---

## Q1. Fee: `fill["cost.fee"]`

**Blocks the homepage:** yes. **Who decides:** the owner.

**Findings.** Only two big licensed providers clearly send to Sudan today from the US, UK, Canada and EU:
- **Western Union**, for cash pickup:
  - US $11.99 on $200 and $21.49 on $500, with the first transfer free
  - UK £2.99–£4.99
  - Canada CAD 6.90–12.00
  - EU €2.99–€4.99
- **MoneyGram**:
  - US $6.99–$8.99
  - UK £4.99
  - Canada CAD 5.99
  - DE €1.99–€3.99
  - NL €0

Remitly and Taptap Send do not serve Sudan. WorldRemit probably doesn't either. Sources: the WU and MG corridor pages and the price APIs those pages call; remitly.com; support.taptapsend.com.

**Options. Pick one and fill in the numbers:**
- **A. Flat fee, no margin:** "We charge a flat [X] per transfer." The easiest to compare. Fastrans carries the exchange-rate risk.
- **B. Tiered fee with a small margin:** "[X] up to [amount], [Y] above."
- **C. No fee, margin only:** "No transfer fee." The margin sentence then has to carry the honesty.

**The owner must say:** the structure, the amounts per sending currency, and any first-transfer offer.

## Q2. Exchange-rate margin: `fill["cost.margin"]`

**Blocks the homepage:** yes. **Who decides:** the owner.

**Findings.** Sudan has no single exchange rate:

| Rate | SDG per USD | Source |
|---|---|---|
| Official central-bank peg | about 445–600 | Sudan Transparency brief, Aug 2026 |
| Banks | 3,750–4,334 | Dabanga, Sep 2026 |
| Western Union's own reference | about 4,850 | WU price API, 6 Dec 2026 |
| Street | about 11,000–12,000 | Dabanga, Nov 2026; others **[UNVERIFIED]** |

The central bank let banks set their own rates from 24 Aug 2026 (Circular 2026/16). Western Union takes 2–6.5% off its own reference, but that reference is about 60% below the street rate. That gap is why so much money moves through informal channels.

**Candidate sentences. Each one must name the reference rate:**
1. "We convert at [named reference rate] with nothing added; the fee above is our only charge."
2. "Our rate includes a margin of [X]% over [named reference rate]. You see the exact rate and the amount your family receives before you pay."
3. "We charge no transfer fee; we earn from a margin of [X]% over [named reference rate], shown before you pay."
4. If you pay out in US dollars: "Your family receives US dollars, so no currency conversion applies to [method]."

**The owner must say:** SDG, USD or both, which reference rate is used, and the margin. Whether to mention the gap with the street rate is also a lawyer's question.

## Q3. Delivery time per payout method: `fill["time.byMethod"]`

**Blocks the homepage:** yes. **Who decides:** the owner, from the payout partner's contract.

**Findings:**
- Western Union says cash arrives in minutes and bank transfers take up to one banking day.
- Bank of Khartoum says branch pickup is "instant".
- Real conditions are worse than the claims:
  - Bankak and Fawry were down for 7–10 days in Aug–Sep 2026 (allAfrica/Dabanga, 13 Sep 2026).
  - The internet is cut on exam days (Internet Society, Apr 2026).
  - The national payment switch is only partly reconnected (Aug 2026).

**US law.** The US receipt must give the exact date the money will be available, or the latest possible date; a range is not allowed (12 CFR 1005.31(b)(2)(ii)). Missing that date counts as an "error", and the sender gets the fee refunded (§1005.33).

**Wording to use:**
- "Bank account: usually within [X] hours on Sudanese banking days."
- "Mobile banking app: usually within [X] minutes; up to [Y] if the app is unavailable."
- "Cash pickup: usually ready within [X] hours, during agent opening hours."
- Add: "Your receipt shows the date your money will be available."

**The owner must say:** the X and Y figures for each method.

## Q4. Sending countries: `confirm["sending.regions"]` and `fill["sending.countriesShort"]`

**Blocks the homepage:** yes. **Who decides:** only the owner, because it depends on the licences held.

**Findings:**
- **US:** FinCEN registration plus a state licence in each state served. 31 states have adopted the model money-transmission law (CSBS, 17 Nov 2026).
- **Canada:** registration with FINTRAC and with the Bank of Canada (under the RPAA). Québec needs a separate licence from Revenu Québec, no longer from the AMF.
- **EU:** a payment licence covers the EEA only through country-by-country passporting.
- **UK and Switzerland:** each is separate.

**Recommendation:**
- Write "Canada (except Québec)" until the Québec licence is held.
- Write "the US" only if every state served is covered; otherwise list the states.
- Replace "Europe" with "the EEA" or the actual list of countries.

**The owner must say:** the exact countries, US states and provinces covered today.

## Q5. Licence statement: `fill["licence.statement"]`

**Blocks the homepage:** yes. **Who decides:** only the owner. Nobody else can supply licence numbers.

For each country, send Claude one row with these fields:
- country
- legal entity, exactly as it appears on the register
- role: licensee, agent of a licensee, or technology provider only
- licence type
- regulator
- reference number: FRN, NMLS ID, FINTRAC MSB number, RPAA number, Québec licence or EU register number
- partner: name, licence, reference number, and what it does
- states or countries covered
- date checked against the public register

**Sentence shapes, placeholders only:**
- Direct licence: "In [Country], payment services are provided by [Entity], [authorised/registered] by [Regulator] under [Statute] ([ref type] [ref])."
- Agent: "[Entity] acts as an agent of [Principal], authorised by [Regulator] under [Statute] ([ref])."

UK and EU law require an agent to tell customers that it is acting as an agent (PSRs reg 34; PSD2 Art 19(7)). The FCA's model wording is suggested, not mandatory (FCA Approach Document v8, Annex 3).

## Q6. Payout methods: `fill["payout.methods"]`

**Blocks the homepage:** yes. **Who decides:** the owner. These are the methods the payout partner actually provides.

**Findings:**
- **Bankak** (Bank of Khartoum) has more than 10 million users. It is also a single point of failure, with outages of 7–10 days (allAfrica, Sep 2026).
- **Bank of Khartoum** pays remittances at its branches or by deposit into accounts (bankofkhartoum.com).
- **Western Union cash pickup** works at 16 Bank of Khartoum branches, none of them in Khartoum or Darfur. Money can be paid in local or foreign currency.
- **Mobile wallets:** Zain's Bede wallet has not yet launched international inbound transfers.
- **RSF-held areas** (Darfur, West Kordofan):
  - Turning a Bankak balance into cash costs up to 30%.
  - The new banknotes are rejected there.
  - Some accounts have been frozen (Dabanga, May 2026).
- **Do not use "Future Bank".** It is unlicensed.

**Recommended priority:**
1. Bank account, including the partner bank's app, with a second bank as backup.
2. Cash pickup at partner branches, ideally in US dollars.
3. Mobile wallets later.

**Template:**
- "Bank account: paid into the recipient's account at {bank}, including its {app} app, in {currency}. Usually {time}."
- "Cash pickup: collected in {currency} at {partner} branches in {towns}, with ID and the transfer reference."

**The owner must say:**
- the partner or partners and the methods they provide
- the payout currency
- the towns covered
- whether Fastrans pays into Bankak (`decision.bankak`)

Whether to serve RSF-held areas is a question for the lawyer.

## Q7. Support hours and languages: `fill["support.hoursLanguages"]`

**Blocks the homepage:** yes. **Who decides:** the owner.

Sudan is on UTC+2 all year and does not change its clocks.
- **Lean option:** "Every day, 10:00–22:00 Sudan time, in Arabic and English."
  - In winter that is 08:00–20:00 in the UK and 03:00–15:00 US Eastern, so it misses US evenings.
  - Pair it with in-app messages that a person answers by the next morning.
- **Fuller option:** "Every day, 08:00–02:00 Sudan time, in Arabic and English."
  - It covers US evenings.
  - It needs two shifts, roughly four or more people.

**The owner must say:** the hours they can actually staff, and whether Sudanese Arabic is covered on every shift.

## Q8–Q11. The four promises (yes or no)

**Blocks the homepage:** yes, all four. **Who decides:** the owner, since each describes what the app actually does.

| Promise | Key | What the law says | Recommendation |
|---|---|---|---|
| **P1:** fee, rate and payout amount shown before confirming | `confirm["promise.p1"]` | Required in the US: Reg E §1005.31(b)(1) wants more than this, including taxes and the total. The UK and EU require charges and the rate, but not the payout amount. Canada has no rule. | Say yes only if the app does this. US screens must also show taxes and the total. |
| **P2:** status you can track | `confirm["promise.p2"]` | No country requires live tracking. The US receipt must give the availability date. | Policy choice. Suggested statuses: Payment received → Checking → Sent → Ready to collect / Paid → Completed, plus On hold and Delayed. |
| **P5:** a person answers support | `confirm["promise.p5"]` | The US receipt must give a phone number, and errors may be reported by phone. The FCA says a "real-time human interface" is likely needed. | Use a shared helpdesk. A bot may answer "where is my transfer?", but anything on hold or disputed goes to a person. |
| **P6:** verify every customer and screen every transfer | `confirm["promise.p6"]` | Sanctions screening is effectively required everywhere; OFAC has no minimum amount. Checking ID at sign-up is required in the UK and EU. In the US and Canada, checking every customer is a policy that goes beyond the legal minimum. | Say yes only if the app checks every customer at sign-up. |

**Check with the lawyer.** US rules may require the disclosures in Arabic if the service is mainly marketed in Arabic (Reg E §1005.31(g)). The site has a full Arabic version.

## Q12. Email service for the sign-up form: `confirm["decision.contactDelivers"]`

**Decision (2026-12-06):** Brevo. It is built (`src/lib/brevo.ts`). The setup steps are in `docs/DEPLOY.md`, under "Contact form email (Brevo)". The value becomes true after the live test.

**Blocks the homepage:** yes. **Who decides:** the owner chooses the service, and Claude builds it.

"Tell me when it opens" is the contact form with its "notify" topic. Today it sends nothing (`src/lib/contact-actions.ts`). The form needs to do two things:
- email the team each message
- keep the sign-up list for the single launch email

Options:
- **Brevo (recommended).** It does all three jobs: the team email, the stored list with each person's language, and one launch email in English or Arabic. It is a French company.
- **Resend.** The simplest to build. It needs DNS records added to fastransfs.com.
- **The Hostinger mailbox (info@fastransfs.com).** No new vendor, and fine for team notifications. Mailbox sending limits make it a poor fit for the launch email.

Whichever service is chosen has to be named in the privacy policy (`privacy.partners`, `privacy.waitlistRetention`). The value only becomes true after the build is tested.

## Q13. Lawyer's approval: `drafted["legal.noGeneralBan"]` (plus `legal.stillSanctions`)

**Blocks the homepage:** yes. **Who decides:** the lawyer only.

**What the council found:** the core claim holds in every jurisdiction checked. No country has a general ban on personal remittances to Sudan. All four regimes are list-based:
- **US:** the embargo was revoked in Oct 2017. What remains is EO 14098, EO 13400 and 31 CFR 546.
- **UK:** the Sudan sanctions regime.
- **EU:** Reg. 2023/2147, extended to 10 Oct 2027.
- **Canada:** SOR/2024-61.

**But:**
- **Only one Sudanese bank is listed:** Alkhaleej Bank (US Jan 2024, UK Apr 2024, Canada Mar 2025, EU Jul 2025). The FAQ's "some banks" should become "at least one Sudanese bank".
- **Sanctions now go beyond arms:**
  - The EU banned buying Sudanese gold (Reg. 2026/1724, Jul 2026), and Switzerland followed.
  - The US imposed country-wide export and aid measures under its chemical-weapons law (2025, 2026).
  - None of these touches personal remittances.
- **Groups are listed as well as people and companies.** The US listed the Sudanese Islamic Movement as a terrorist organisation on 9 Mar 2026.
- **There is no family-support exemption.** A transfer to a listed person, or through Alkhaleej Bank, is blocked whatever its purpose.
- **"the EU" does not match "Europe".** Switzerland (SECO), Norway and others run their own measures.

**Suggested wording for the lawyer:**
- Homepage: "There is no general ban on sending personal money to family in Sudan from the US, the UK, Canada or the EU [+ each other country served]."
- FAQ: "…Sanctions target listed people, groups and companies, at least one Sudanese bank, and some trade, such as arms and, in the EU, Sudanese gold. We screen every transfer."

**Questions for the lawyer:**
1. Which non-EU European countries will be served?
2. When a transfer hits a listed person or bank, what must Fastrans block, report or say to the customer? Do the tipping-off rules still allow "we will tell you"?
3. What does the March 2026 US terrorist listing mean for screening?
4. Keep or drop "Most transfers to family are not affected"?
5. The home and FAQ versions share one approval key. Should each be approved on its own?

**Main sources:**
- ofac.treasury.gov Sudan programme page
- home.treasury.gov/news/press-releases/jy2066
- eur-lex.europa.eu: 2023/2147, 2025/1480, 2026/1724, 2026/2261
- gov.uk UK sanctions on Sudan collection
- laws-lois.justice.gc.ca SOR-2024-61
- seco.admin.ch Sudan measures

## Q14. Native-speaker review of the Arabic: `confirm["arabic.reviewed"]`

**Blocks the Arabic homepage:** yes. **Who decides:** a native speaker only.

**Pre-review verdict:** the Arabic is accurate, plain Modern Standard Arabic. No facts have been added, and Sudan is never confused with South Sudan.

**Fixes to make before the human review:**

| Where | Now | Suggested | Why |
|---|---|---|---|
| hero, steps, trust, cost headline | رسومنا وسعرنا | رسومنا وسعر الصرف لدينا (headline: رسومنا وسعر صرفنا) | سعرنا means "our price", which blurs fee and rate |
| cost: other charges | وكيل الصرف | وكيلُ سحبٍ نقدي, and add عليك | "The" agent implies Fastrans has its own agent. "Charge you" was dropped. |
| steps, payout | حتى يُصرف المال / كيف يُصرف المال | حتى يُصرف المبلغ للمستلم / كيف يُصرف التحويل | Bare صرف المال reads as "spending money" |
| who | حتى نتقن ذلك | لنقوم بذلك كما ينبغي | Says more than the English "do it properly" |
| trust | يجيبك شخص حقيقي | يردّ عليك إنسان | Adds "real" |
| pre-launch notice, CTA | لم يفتح / الافتتاح | لم يبدأ العمل / الإطلاق | Sounds like a shop opening |
| legal sentence | الأموال الشخصية إلى الأسرة | المال الشخصي إلى الأهل | Match the FAQ and the guide. The lawyer approves one version. |

**Questions for the reviewer:**
- Is صرف natural for "pay out"?
- المستلم or المستفيد? The site uses both: 45 and 36 times.
- تحويل or حوالة?
- الأهل, الأسرة or العائلة?
- Should Fastrans be masculine or feminine? The text uses both.
- Should an Arabic spelling such as فاسترانس appear once, for search?

---

## Not blocking the homepage (optional)

- **`cost.usTax`:** the 1% US remittance tax applies only to transfers paid with cash, a money order or a cashier's check. Bank-account and card funding are exempt (26 USC 4475; proposed rules 13 Apr 2026). If Fastrans accepts only bank and card payments, US customers pay no tax.
- **Optional extras:** app store links, launch date, social profiles, and an app screenshot.
