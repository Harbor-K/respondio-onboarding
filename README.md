# respond.io Onboarding Revamp

Product Designer assessment for respond.io.

**The problem.** A 7-day trial only pays off if a new user connects a channel and has a first customer conversation before it ends. My walkthrough, the docs and 133 coded review complaints point to two places where new users get stuck on the way.

**My goal.** Get more new users to a first customer conversation, with reusable components that other teams and AI tools can build with.

<table>
<tr><th align="left" width="2000">Deliverable</th><th align="left">Link</th></tr>
<tr><td>🗂️ <b>GitHub repo</b> · code, components and this write-up</td><td><a href="https://github.com/Harbor-K/respondio-onboarding">github.com/Harbor-K/respondio-onboarding</a></td></tr>
<tr><td>🧩 <b>Prototype</b> · the improved onboarding step (Task 2)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/">Open&nbsp;prototype</a></td></tr>
<tr><td><img src=".storybook/static/favicon-h.png" width="20" height="20" align="absmiddle" alt="H"> <b>Storybook</b> · tokens and components with every state</td><td><a href="https://harbor-k.github.io/respondio-onboarding/">Open&nbsp;Storybook</a></td></tr>
<tr><td>🤖 <b>AI-built screen</b> · made from my component guide (Task 3)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/second-screen/">Open&nbsp;screen</a></td></tr>
</table>

## Task 1 · Find the problem

> **TL;DR** Two issues stop new users before their first conversation.
> 1. **Channel connection** · confused → stuck. Two WhatsApp cards named after Meta products, the WhatsApp Business app path is a small link, and nothing checks you're ready before Meta's pop-up.
> 2. **Setup before value** · confused, then slowed down. The checklist counts four setup tasks; none of them is a first conversation.
>
> **Fixing in Task 2:** Issue 1 · **Main metric:** new workspaces with an active channel in their first session.

### How I looked

I signed up and walked sign-up → Inbox as a new user (recording), read respond.io's and Meta's docs, and coded 133 complaints from 89 public reviews.
`[Observed]` walkthrough · `[Docs]` docs · `[Review]` reviews · `[Assumption]` my reading

<img src="docs/codebook.svg" width="100%" alt="133 review complaints from 6 sites (Capterra 80, TrustRadius 23, Trustpilot 22, G2 4, Google Play 3, App Store 1), coded into 10 themes. 21 are about sign-up to Inbox: Issue 1 (4), Issue 2 (8), not ranked (4), out of scope (5).">

<details>
<summary>Review sources</summary>

[Capterra](https://www.capterra.com/p/179311/Rocketbots/reviews/) · [Trustpilot](https://www.trustpilot.com/review/respond.io) · [TrustRadius](https://www.trustradius.com/products/respond.io/reviews) · [G2](https://www.g2.com/products/respond-io/reviews) · [Google Play](https://play.google.com/store/apps/details?id=com.respond.inbox.io) · [App Store (US)](https://apps.apple.com/us/app/respond-io-inbox/id1667772955?see-all=reviews) · [respond.io roadmap](https://roadmap.respond.io/feature-request/p/whatsapp-coexistence-import-chat-history-from-whatsapp-business-app). As of 4 Dec 2026; complaints are paraphrased, so check exact wording at the link.

</details>

### Who this is for

<img src="docs/persona.svg" width="100%" alt="Persona: a non-technical owner or marketing/sales lead at a small B2C business who signs up for the self-serve 7-day trial and already talks to customers on the WhatsApp Business app. What confuses her: too many choices, setup fails in the Meta step without a clear reason, and no clear path from the checklist to a first reply.">

A non-developer at a small B2C business who **already replies to customers in the WhatsApp Business app** `[Assumption]`.

### The journey

<img src="docs/user-journey.svg" width="100%" alt="User journey from sign-up to a first reply. Checklist: users can't tell where to start and setup isn't finished (8 complaints), Issue 2. Connect channel: stuck connecting WhatsApp (4 complaints), Issue 1. Sign-up and Inbox: no review pattern. First reply: can't send when I want to (4 complaints, none from 2026), not ranked.">

---

### Issue 1 · Channel connection: the right WhatsApp is hard to find, and nothing checks you're ready
**Confused → stuck** · 4 complaints (1 from 2026)

<img src="docs/issue-1.svg" width="100%" alt="Issue 1 in three cards: the channel catalog has too many choices and two WhatsApp cards; the connect screen does not check requirements before you start; a failed Meta step shows no reason.">

<p><img src="docs/evidence/task1-02-channel-catalog.jpg" width="49%" alt="Channel catalog with two WhatsApp cards: WhatsApp Business Platform (API) and WhatsApp Cloud API."> <img src="docs/evidence/task1-03-connect-screen.jpg" width="49%" alt="WhatsApp Business Platform (API) connect screen: Get started, Skip and connect via Facebook, and a small 'Need to connect WhatsApp Business App? Click here' link."></p>

<sub>① Two WhatsApp cards, both named after Meta products. ② Nothing on this screen says what you need before you start; the requirements are only in the help centre `[Docs]`. ③ If you already use the WhatsApp Business app, your path is one small link. `[Observed]`</sub>

**Why it matters.** Nothing works until a channel is connected, and a wrong pick can cost the number in the phone app. No channel, no conversations, no conversion `[Assumption]`.

<details>
<summary>Details and sources</summary>

- **Where:** Checklist → Connect Channel → *Workspace settings › Channels* → WhatsApp connect screen → Meta's pop-up.
- `[Docs]` Coexistence needs app 2.24.17+, no Meta Business Agent, and opening the app every 14 days; the API path needs the number removed from the app. The connect screen shows none of this `[Observed]`.
- `[Docs]` A failed Meta sign-up shows *Continue to feature setup* instead of *Finish*; the reason is only in Meta Business Suite.
- `[Review]` Channel setup is complex, the API connection is confusing, and there's no help with Meta problems.
- `[Docs]` respond.io · [WhatsApp Coexistence](https://respond.io/help/whatsapp/whatsapp-coexistence) · [Connecting channels](https://respond.io/help/quick-start/connecting-channels) · [WhatsApp API Quick Start](https://respond.io/help/whatsapp/whatsapp-api-quick-start) · [WhatsApp Cloud API](https://respond.io/help/whatsapp/whatsapp-cloud-api)
- `[Docs]` Meta · [Embedded Signup errors](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors/)
- `[Review]` T1.3 · Capterra 2025-09-23: initial setup is complex when adding channels · Capterra 2025-09-23: the API connection is confusing at first → [page 2](https://www.capterra.com/p/179311/Rocketbots/reviews/?page=2) · Trustpilot 2026-01-19, 1★: no help with WhatsApp API and Meta issues → [review](https://www.trustpilot.com/reviews/696e13e84dc07e4f2b5cc0fe) (the profile carries an archive notice)
- `[Review]` T2.4 · TrustRadius 2025-10-28: wants to connect the normal WhatsApp (Business app) → [reviews](https://www.trustradius.com/products/respond.io/reviews)
- Same Meta step at competitors: Twilio [error 63110](https://www.twilio.com/docs/api/errors/63110) · Wati [Coexistence troubleshooting](https://support.wati.io/en/articles/11875544-troubleshooting-whatsapp-coexistence-signup-process-common-issues-and-how-to-resolve-them). The Meta pop-up is structural; the guidance around it is respond.io's.

</details>

---

### Issue 2 · Setup before value: four setup tasks come before a first conversation
**Confused, then slowed down** · 8 complaints (5 from 2026)

<img src="docs/issue-2.svg" width="100%" alt="Issue 2 in three cards: the checklist counts four setup tasks and none is a first conversation; Connect Channel leaves the checklist for Workspace settings; Lifecycle gives every new contact a stage; the stages start at New Lead.">

<img src="docs/evidence/task1-01-checklist.jpg" width="100%" alt="Onboarding checklist at 1 of 4 after connecting Messenger, with Lifecycle open: default stages New Lead, Hot Lead, Payment, Customer, and Cold Lead as a lost stage.">

<sub>① Progress counts four setup tasks (1 of 4 after I connected Messenger). ② None of the four is a first conversation. ③ Connect Channel opens Workspace settings in a new tab. `[Observed]`</sub>

**Why it matters.** Trial days go into setup that doesn't produce a reply. It's the strongest recent pattern: 5 of the 9 sign-up → Inbox complaints from 2026.

<details>
<summary>Details and sources</summary>

- **Where:** the onboarding checklist and the *Workspace settings* it opens.
- `[Observed]` **Connect Channel** opens *Workspace settings › Channels* in a new tab, away from the checklist.
- `[Review]` Complex and overwhelming at first; setup takes long; not plug-and-play.
- `[Docs]` respond.io · [Getting started with respond.io](https://respond.io/help/quick-start/getting-started-with-respond-io) · [Lifecycle](https://respond.io/help/workspace-settings/workspace-settings-lifecycle) · FAQ [Is there a learning curve?](https://respond.io/faqs/is-there-a-learning-curve-in-using-respondio)
- `[Review]` T1.2 (all 2026) · Capterra: Ryan C. 2026-01-23 (not plug-and-play) · Joel M. 2026-03-17 (three months setting up calling) · Eleneida T. 2026-07-01 (advanced setup takes time) · Capterra AI summary 2026-11-16 (implementation is complex and takes time) → [reviews](https://www.capterra.com/p/179311/Rocketbots/reviews/)
- `[Review]` T1.1 · Capterra: Manuel R. 2026-11-28 (setup a bit complex at first) · Stef D. 2025-12-02 (overwhelming at first) · 2022 review (complex) → [reviews](https://www.capterra.com/p/179311/Rocketbots/reviews/) · Trustpilot 2023-10-17 (overcomplicated) → [review](https://www.trustpilot.com/reviews/652ec37ef9aa1756e5addc8e)

</details>

---

### Ranking and the Task 2 choice

| # | Issue | Why this rank | Confidence |
|---|---|---|---|
| 1 | Channel connection | Blocks: nothing works until it passes | Medium · 4 reviews, 1 from 2026 |
| 2 | Setup before value | Slows but doesn't stop | Medium–high · 8 reviews, 5 from 2026 |

Ranked by reach × severity × business impact. **Fixing in Task 2: Issue 1**, the part respond.io controls: the choice before Meta's pop-up and the result after it.

- **Why not Issue 2:** it has more recent reviews, but it's spread across the checklist, settings and product concepts. Issue 1 blocks every new user at one step, so fixing it is the narrowest change that can move the first-session metric.
- **Effort:** likely small `[Assumption]`. The fix changes only respond.io's own screens before and after Meta's pop-up, not Meta's flow.
- **Direction:** recommend one WhatsApp path from the user's situation, check requirements before Meta's pop-up, and explain a failed sign-up in plain language with a next step.
- **Not ranked:** the 24-hour window (after the Inbox, Meta's rule) and an empty first Inbox (no complaints).

### How I'd measure it (PostHog)

<img src="docs/measure.svg" width="100%" alt="Measurement plan: seven funnel steps from signup_completed to first_reply_sent, with a new whatsapp_requirements_checked event. The fix acts on steps 3 to 6. Primary metric: active channel in the first session divided by sign-ups. Guardrail: first reply within 7 days. Target +15% relative (assumption), 50/50 A/B test.">

**Primary:** active channels (`status = active`) in the first session ÷ `signup_completed`. **Guardrails:** 7-day disconnects, `first_reply_sent` within 7 days, setup tickets, trial → paid. **Baseline** from PostHog before launch.

<details>
<summary>All events and properties</summary>

| # | Event | Key properties |
|---|---|---|
| 1 | `signup_completed` | `method` |
| 2 | `onboarding_checklist_viewed` | |
| 3 | `channel_catalog_viewed` | `entry` (checklist / settings) |
| 4 | `channel_option_selected` | `channel`, `whatsapp_path` (coexistence / new number), `selected_via` (question / catalog) |
| 5 | `whatsapp_requirements_checked` (new, from the fix) | `all_met`, `missing` |
| 6 | `meta_signup_started` → `meta_signup_completed` / `meta_signup_abandoned` | `path`, `last_step` |
| 7 | `channel_connected` / `channel_connect_failed` | `channel_type`, `status`, `error_code` |
| 8 | `inbox_first_viewed` | `has_conversations` |
| 9 | `first_message_received` → `first_reply_sent` | `minutes_since_signup` |

</details>

**Limits.** One evaluator; reviews show where people struggle, not how often; docs can differ from the live UI.

## Task 2 · Prototype and components

_Coming next:_ before and after · main decisions and trade-offs · what I would do next.

## Task 3 · Making it reusable

- Component guide for people and AI tools: [`docs/components.md`](docs/components.md)
- Prompt used and what I corrected: [`docs/prompt.md`](docs/prompt.md)
- Screen built by an AI tool from that guide: [`screens/second-screen/`](screens/second-screen/)

_Coming next:_ how another team starts, gets updates and requests changes.

## Roadmap

How I'm using the five days, from finding the problem to making the fix reusable.

<img src="docs/roadmap.svg" width="100%" alt="Five-day plan: Thu 3 first interview and setup, Fri 4 Task 1 find, Sat 5 to Sun 6 Task 2 build (tokens, components, prototype, 1 user test), Mon 7 Task 3 reuse and submit.">

<table>
<tr><th align="left">Day</th><th align="left" width="1000">Decision</th><th align="left" width="1000">AI use</th></tr>
<tr><td>Thu&nbsp;3&nbsp;Dec<br>Setup</td><td>Set up Storybook and the deploy first, so every later step is live</td><td>Claude Code set up the repo, Storybook and the GitHub Pages deploy</td></tr>
<tr><td>Fri&nbsp;4&nbsp;Dec<br>Task&nbsp;1&nbsp;·&nbsp;Find</td><td>Fix Issue 1 (channel connection): it blocks the first reply</td><td>Claude for research, review coding and visuals; every claim tagged and linked to a source</td></tr>
<tr><td>Sat&nbsp;5&#8288;–&#8288;Sun&nbsp;6&nbsp;Dec<br>Task&nbsp;2&nbsp;·&nbsp;Build</td><td>–</td><td>–</td></tr>
<tr><td>Mon&nbsp;7&nbsp;Dec<br>Task&nbsp;3&nbsp;·&nbsp;Reuse</td><td>–</td><td>–</td></tr>
<tr><td><b>If&nbsp;shipped</b></td><td colspan="2">Release behind a feature flag as an A/B test, measure the funnel for a few weeks, then keep or iterate based on the result.</td></tr>
</table>

## Repo structure and running locally

```
tokens/            colour, type and spacing values
components/        the 3–5 components
stories/           Storybook stories for each component
screens/
  improved-step/   Task 2 prototype
  second-screen/   Task 3 screen built with an AI tool
docs/
  evidence/        Task 1 screenshots from the walkthrough
  components.md    Task 3 guide for AI tools and other teams
  prompt.md        Task 3 prompt and corrections
```

```sh
npm install
npm run dev          # screens at http://localhost:5173
npm run storybook    # Storybook at http://localhost:6006
```

Every push to `main` rebuilds and publishes Storybook and the screens to GitHub Pages.
