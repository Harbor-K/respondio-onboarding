# respond.io Onboarding Redesign

Product Designer assessment for respond.io.

**The problem:** to get value from the 7-day trial, a new user has to reach a first useful result: a connected channel and a first reply to a customer. Without a channel the Inbox stays empty. My walkthrough, public reviews and the docs show several places where users get stuck on the way.

**My goal:** get more new users from sign-up to their first customer conversation, with reusable components that other teams and AI tools can build with.

![User journey from sign-up to a first reply: what users do, think and feel at each stage, the Task 1 issues (② checklist, ① channel connection, ③ Inbox) and the opportunity at each one.](docs/user-journey.svg)

| Deliverable | Link |
|---|---|
| 🧩 **Prototype** · the improved onboarding step (Task 2) | [Open prototype →](https://harbor-k.github.io/respondio-onboarding/screens/improved-step/) |
| 📚 **Storybook** · tokens and components with every state | [Open Storybook →](https://harbor-k.github.io/respondio-onboarding/) |
| 🤖 **AI-built screen** · made from my component guide (Task 3) | [Open screen →](https://harbor-k.github.io/respondio-onboarding/screens/second-screen/) |

---

## Task 1 · Usability issues

**Persona:** a non-technical owner or marketing/sales lead at a small B2C business who signs up for the self-serve 7-day trial and already talks to customers on the WhatsApp Business app.

**Evidence tags:** `[Observed]` my walkthrough · `[Docs]` official docs · `[Review]` user reviews · `[Assumption]` my interpretation

### Issue 1 · Channel connection: users can't tell which WhatsApp to pick, and when the Meta step fails they don't know why

| | |
|---|---|
| **Where** | Onboarding checklist → Connect Channel → Channel catalog (Workspace settings › Channels) → connect screen → Meta login pop-up |
| **What goes wrong** | `[Observed]` 10+ channel cards appear at once. WhatsApp is split into *WhatsApp Business Platform (API)* and *WhatsApp Cloud API*, with no explanation and no "start here" pick. The same cards appear again under Calls.<br>`[Observed]` The connect screen explains what happens after the click, but doesn't check what you need before you start.<br>`[Docs]` Requirements live only in the help centre: a number already on the WhatsApp app must be removed from it first, it must receive an OTP, and display-name rules apply.<br>`[Docs]` If setup fails, the only signal is a "Continue to feature setup" button instead of "Finish". The reason has to be found in Meta Business Suite. |
| **Who is affected** | Trial sign-ups above, especially teams already using the WhatsApp Business app. Also agencies that connect channels for clients. |
| **Why it matters** | **User:** no channel means no messages in the Inbox and no first reply. Meta limits OTP attempts, so each retry uses up trial time `[Docs]`.<br>**respond.io:** channel connection comes before trial-to-paid conversion and conversation-based revenue, so drop-off here costs revenue and adds support load `[Assumption]`. |
| **What respond.io can fix** | The Meta step itself is the same for every WhatsApp provider (Twilio and Wati document the same "number already registered" problem). What respond.io controls: guidance on which channel to choose, a check of requirements before starting, and a clear reason plus next step when it fails. |
| **Evidence** | 📷 _Screenshot to add: `docs/evidence/issue-1-channel-catalog.png`, `docs/evidence/issue-1-connect-screen.png`_<br>Reviews and docs: see below. |

<details>
<summary>Sources for Issue 1</summary>

**User reviews**
- Capterra (2025-09-23): initial setup, especially adding channels, is complex → [link](https://www.capterra.com/p/179311/Rocketbots/reviews/?page=2)
- Capterra (2025-09-23): the initial API connection is confusing → [link](https://www.capterra.com/p/179311/Rocketbots/reviews/?page=2)
- G2 (2026-07-27): setup is easier only if Meta Business is already prepared → [link](https://www.g2.com/products/respond-io/reviews?filters%5Bcomment_answer_values%5D=setup)

**Official docs**
- respond.io · WhatsApp API Quick Start → [link](https://respond.io/help/whatsapp/whatsapp-api-quick-start)
- respond.io · WhatsApp Cloud API (two kinds of WhatsApp channel) → [link](https://respond.io/help/whatsapp/whatsapp-cloud-api)
- respond.io · WhatsApp Coexistence → [link](https://respond.io/help/whatsapp/whatsapp-coexistence)
- Meta · Embedded Signup errors → [link](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors/)

**Same problem at competitors**
- Twilio error 63110 → [link](https://www.twilio.com/docs/api/errors/63110)
- Wati · Coexistence troubleshooting → [link](https://support.wati.io/en/articles/11875544-troubleshooting-whatsapp-coexistence-signup-process-common-issues-and-how-to-resolve-them)

**Limits:** screens are recreations of my walkthrough and will be replaced with original captures. There is no drop-off data here; that is covered in the measurement plan.

</details>

### Issue 2 · Onboarding checklist: the path to a first reply isn't shown, and advanced setup comes first
_Write-up in progress._

### Issue 3 · Inbox: users arrive to an empty screen with no next step
_Write-up in progress._

### Ranking · Chosen issue · How to measure (PostHog / Pendo)
_To be written._ Ranking rule: earlier in the funnel and stronger evidence ranks higher.

---

## Task 2 · Prototype and components
_To be written:_ before and after · main decisions and trade-offs · what I would do next

## Task 3 · Making it reusable
- Component guide for people and AI tools: [`docs/components.md`](docs/components.md)
- Prompt used and what I corrected: [`docs/prompt.md`](docs/prompt.md)
- Screen built by an AI tool from that guide: [`screens/second-screen/`](screens/second-screen/)

_Adoption plan to be written:_ how another team starts, gets updates and requests changes.

## Assumptions
- Issues are based on one new-user walkthrough (mine), backed by public reviews and official docs.

---

## Roadmap

How I'm using the five days, from finding the problem to making the fix reusable.

```mermaid
gantt
    title Find → System → Build → Reuse
    dateFormat YYYY-MM-DD
    axisFormat %a %d
    section Setup
    Repo + Storybook live              :done,   s1, 2026-12-03, 1d
    section Task 1 · Find
    Issues, ranking, measurement plan  :active, t1, 2026-12-04, 1d
    section Task 2 · System + Build
    Tokens + 3–5 components in Storybook :      t2, 2026-12-05, 1d
    Prototype on desktop and mobile    :        t3, 2026-12-06, 1d
    section Task 3 · Reuse
    Guide + AI-built second screen     :        t4, 2026-12-07, 1d
    Submit                             :milestone, m1, after t4, 0d
```

| Day | Output | Status |
|---|---|---|
| Thu 3 Dec | Repo, Storybook live on GitHub Pages | ✅ Done |
| Fri 4 Dec | Issues ranked, chosen issue, measurement plan, first tokens | 🔄 In progress |
| Sat 5 Dec | Tokens and 3–5 components with every state in Storybook | ⏳ |
| Sun 6 Dec | Prototype on desktop and mobile, before/after | ⏳ |
| Mon 7 Dec | `components.md`, AI-built second screen, prompt log · submit | ⏳ |

**If this shipped:** release behind a feature flag as an A/B test, measure the funnel for a few weeks, then keep or iterate based on the result.

<details>
<summary>Repo structure and running locally</summary>

```
tokens/            colour, type and spacing values
components/        the 3–5 components
stories/           Storybook stories for each component
screens/
  improved-step/   Task 2 prototype
  second-screen/   Task 3 screen built with an AI tool
docs/
  components.md    Task 3 guide for AI tools and other teams
  prompt.md        Task 3 prompt and corrections
```

```sh
npm install
npm run dev          # screens at http://localhost:5173
npm run storybook    # Storybook at http://localhost:6006
```

Every push to `main` rebuilds and publishes Storybook and the screens to GitHub Pages.

</details>
