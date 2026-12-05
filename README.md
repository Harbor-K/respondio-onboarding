# respond.io Onboarding Revamp

Product Designer assessment for respond.io.

**The problem.** A 7-day trial only pays off if a new user connects a channel and has a first customer conversation before it ends. My walkthrough, the docs and 133 coded review complaints point to two places where new users get stuck on the way.

**My goal.** Get more new users to a first customer conversation, with reusable components that other teams and AI tools can build with.

<table>
<tr><th align="left" width="2000">Deliverable</th><th align="left">Link</th></tr>
<tr><td><picture><source media="(prefers-color-scheme: dark)" srcset=".storybook/static/icon-github-white.svg"><img src=".storybook/static/icon-github-black.svg" width="20" height="20" align="absmiddle" alt="GitHub"></picture> <b>GitHub repo</b> · code, components and this write-up</td><td><a href="https://github.com/Harbor-K/respondio-onboarding">github.com/Harbor-K/respondio-onboarding</a></td></tr>
<tr><td><img src=".storybook/static/icon-prototype.svg" width="20" height="20" align="absmiddle" alt="IH"> <b>Prototype</b> · the improved onboarding step (Task 2)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/">Open&nbsp;prototype</a></td></tr>
<tr><td><img src=".storybook/static/favicon-h.png" width="20" height="20" align="absmiddle" alt="H"> <b>Storybook</b> · tokens and components with every state</td><td><a href="https://harbor-k.github.io/respondio-onboarding/">Open&nbsp;Storybook</a></td></tr>
<tr><td><img src=".storybook/static/icon-ai-built.svg" width="20" height="20" align="absmiddle" alt="AI"> <b>AI-built screen</b> · made from my component guide (Task 3)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/second-screen/">Open&nbsp;screen</a></td></tr>
</table>

## Task 1 · Find the problem

> **TL;DR** Two issues stop new users before their first conversation.
> 1. **Channel connection** · confused → stuck. Two WhatsApp cards named after Meta products, the WhatsApp Business app path is a small link, and nothing checks you're ready before Meta's pop-up.
> 2. **Setup before value** · confused, then slowed down. The checklist counts four setup tasks; none of them is a first conversation.
>
> **Fixing in Task 2:** Issue 1 · **Main metric:** share of new trial visitors who reach an active channel (Pendo funnel completion, current vs new flow).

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

- **Why not Issue 2:** it has more recent reviews, but it's spread across the checklist, settings and product concepts. Issue 1 blocks every new user at one step, so fixing it is the narrowest change that can move the channel-connection metric.
- **Effort:** likely small `[Assumption]`. The fix changes only respond.io's own screens before and after Meta's pop-up, not Meta's flow.
- **Direction:** recommend one WhatsApp path from the user's situation, check requirements before Meta's pop-up, and explain a failed sign-up in plain language with a next step.
- **Not ranked:** the 24-hour window (after the Inbox, Meta's rule) and an empty first Inbox (no complaints).

### How I'd measure it (Pendo)

<img src="docs/measure-pendo.svg" width="100%" alt="Pendo funnel report, Unique Visitors, New trial workspaces, last 30 days. Five steps: Signup - Welcome (Page), Settings - Channels (Page), Channel card - WhatsApp (Feature), Connect WhatsApp - Continue (Feature), channel_connected (Track Event). Step 4 is where the fix acts. Grouped by connectFlow, completion goes from 30.0% (current) to 34.5% (v2), and step 4 conversion from 66% to 73%. Illustrative numbers.">

<sub>Pendo funnel report, laid out like the Funnels report in the Pendo Help Center. Illustrative numbers, not respond.io data; tag names are my proposal.</sub>

**Primary:** funnel completion from the *Signup - Welcome* page to the `channel_connected` Track Event, for the *New trial workspaces* segment, grouped by the visitor metadata `connectFlow` (current / v2). **Step to watch:** step 4, *Channel card - WhatsApp* → *Connect WhatsApp - Continue*, where the fix acts. **Guardrails:** `channel_disconnected` and `first_reply_sent` within 7 days (Data Explorer), setup tickets, trial → paid. **Target:** +15% relative on completion (a sizing assumption). **Baseline** from Pendo before launch.

**How the A/B works:** Pendo reports on groups but doesn't split traffic. A feature flag gives each new workspace current or v2 (50/50, sample size fixed first), and the app passes it to Pendo as `connectFlow`. Ship v2 if completion and step 4 conversion go up and 7-day disconnects don't rise.

<details>
<summary>Tags, events and metadata</summary>

**Funnel steps**

| # | Step | Pendo type | Tag or event |
|---|---|---|---|
| 1 | Sign up | Page | Signup - Welcome |
| 2 | Channel catalog | Page | Settings - Channels |
| 3 | Pick an option | Feature | Channel card - WhatsApp |
| 4 | Meta sign-up | Feature | Connect WhatsApp - Continue |
| 5 | Channel active | Track Event | `channel_connected` (`channel_type`, `status`) |

**Track Events for breakdowns and guardrails**

| Event | Key properties |
|---|---|
| `channel_option_selected` | `channel`, `whatsapp_path` (coexistence / new number), `selected_via` (question / catalog) |
| `whatsapp_requirements_checked` (new, from the fix) | `all_met`, `missing` |
| `meta_signup_started` → `meta_signup_completed` / `meta_signup_abandoned` | `path`, `last_step` |
| `channel_connect_failed` | `error_code` |
| `channel_disconnected` | `days_since_connect` |
| `first_reply_sent` | `minutes_since_signup` |

**Metadata:** visitor `connectFlow` (current / v2); account `plan`, `trialStartDate`.

</details>

**Limits.** One evaluator; reviews show where people struggle, not how often; docs can differ from the live UI. Pendo funnels count visitors, not workspaces, so a workspace-level rate needs grouping by account.

## Task 2 · Build the improvement

> **TL;DR** Instead of choosing between two Meta product names, the user answers one question: how do you talk to customers right now? The answer recommends a path and shows why, a short check with fixes runs before Meta's pop-up, and the result either gives one reason and one button, or leads to a test message and the first conversation.
>
> **Try it:** [prototype](https://harbor-k.github.io/respondio-onboarding/screens/improved-step/) · [ends in a failure](https://harbor-k.github.io/respondio-onboarding/screens/improved-step/?outcome=fail) · [ends in success](https://harbor-k.github.io/respondio-onboarding/screens/improved-step/?outcome=success) · [Storybook](https://harbor-k.github.io/respondio-onboarding/)

<table>
<tr><th align="left">Asked for</th><th align="left" width="2000">Where</th></tr>
<tr><td>Clickable prototype of the fixed step</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/">Prototype</a> · checklist → connect WhatsApp → Meta → result → Inbox, with a Before/After switch at the top</td></tr>
<tr><td>Design tokens in one place</td><td><a href="tokens/tokens.css"><code>tokens/tokens.css</code></a> · colour, type, spacing, radius and size</td></tr>
<tr><td>3–5 reusable components</td><td><a href="components/"><code>components/</code></a> · <b>Button, Badge, ChannelCard, RequirementChecklist, SetupAlert</b></td></tr>
<tr><td>Storybook with each component's states</td><td><a href="https://harbor-k.github.io/respondio-onboarding/">Storybook</a> · one entry per component, plus <b>Pages / Before</b> and <b>Pages / After</b></td></tr>
</table>

### Before and after

<p><img src="docs/task2/before-catalog.png" width="49%" alt="Before: the channel catalog with ten equal cards, including WhatsApp Business Platform (API) and WhatsApp Cloud API."> <img src="docs/task2/after-1-question.png" width="49%" alt="After: the question 'How do you talk to customers right now?' with two answers. 'In the WhatsApp Business app' is selected, and below it the recommendation 'Connect the app as it is' with the reason and a Continue button, next to the other path."></p>

<p><img src="docs/task2/after-2-check.png" width="49%" alt="After: four checks for the Coexistence path before Meta's pop-up. Each unchecked item shows a one-line fix, and Continue to Meta is locked."> <img src="docs/task2/after-3-meta.png" width="49%" alt="After: a mock of Meta's pop-up, Connect WhatsApp to respond.io, over the checklist."></p>

<p><img src="docs/task2/after-4-failed.png" width="49%" alt="After, failed: WhatsApp isn't connected yet. One reason (the code expired), two steps and one Try again button."> <img src="docs/task2/after-5-inbox.png" width="49%" alt="After, success: the Inbox with the test message and the reply, and 'Your first conversation is done'."></p>

<sub>Top left: before. The rest: after, in order (question → check → Meta's pop-up → failure or first conversation).</sub>

| | Before | After | Why |
|---|---|---|---|
| **Choose** | Ten equal cards; two WhatsApp options named after Meta products. The WhatsApp Business app path is a small link. | One question recommends **Coexistence** (keep the app and number) or **a new number** (API), with the reason. The other path and other channels stay on the same screen. | The persona knows how she talks to customers, not Meta's product names. A wrong pick can stop the number working in the app `[Docs]`. |
| **Check** | Requirements only in the help centre. | The checks for the chosen path (4 or 3), each with a one-line fix. "Continue to Meta" unlocks when all are ticked. | A missing requirement otherwise only shows up as a failure inside Meta's pop-up `[Docs]`. |
| **Result** | "Continue to feature setup", worked or not. | A calm failure with one reason, two steps and **Try again** (back to Meta's step), or a success that leads to a test message and the first reply in the Inbox. | A failed sign-up gave no reason `[Docs]`, and the trial only pays off with a first conversation. |

### Main decisions and trade-offs

- **A question instead of a recommended card.** It adds one click, but the answer decides the path. A user who already chats in the WhatsApp Business app isn't pushed into the API, where the number would stop working in the app.
- **A rule, with its reason shown.** The recommendation is a plain rule, not AI, and says why. The other path stays on the same screen, so a user who disagrees can switch.
- **Failure stays calm.** One reason, at most two steps, one button. Only the success screen uses the accent colour, because it's the goal.
- **Check before, not only explain after.** The checklist is self-reported and can't verify the phone, so it lowers failures but doesn't remove them. The error state is still needed.
- **Meta's pop-up stays as it is.** It's Meta's. The fix only changes respond.io's screens before and after it; the prototype uses a mock of it.
- **Stays in the checklist flow.** Connect Channel no longer opens Workspace settings in a new tab. That also helps Issue 2.
- **No new component for the question.** Its answers are ChannelCard's selectable state, so the set stays at five.
- **Primary button colour.** I used respond.io's own dark-theme primary (#6BA4FF with black text, 8.38:1). An earlier draft used white on #1B70FF, which is 4.37:1 and fails WCAG 1.4.3.
- **Real logos.** Channel logos come from Simple Icons so the catalog reads like the real one; the brands belong to their owners.

### What I'd do next

- Test the question with 5 trial users who already use the WhatsApp Business app: do they pick the right answer without help?
- Check respond.io's Meta error codes: which failures are most common, and can each one be shown in plain words?
- Add a "Not sure?" answer that explains the two paths in plain words.
- Check the failure copy against real Meta errors. "The code expired" is an example, not from respond.io's data.
- Measure with the Pendo plan in Task 1, comparing `meta_signup_completed` and `channel_connect_failed` for each `path`.

<details>
<summary>How the prototype works and how it's built</summary>

- **Meta's step is a mock.** `?outcome=fail` or `?outcome=success` in the URL sets how it ends, so a session can show either without the participant seeing a switch. Without the parameter, the mock asks the reviewer.
- **Before and After** are on the same page (the switch at the top).
- **Events** from the Task 1 plan are logged to the browser console as `[event] <time> <name>` (in the product they'd be sent to Pendo as Track Events): `channel_option_selected`, `whatsapp_requirements_checked`, `meta_signup_started`, `meta_signup_abandoned`, `channel_connected`, `channel_connect_failed`, `first_reply_sent`.
- **Reset:** an invisible button in the bottom-left corner (also reachable with Tab) starts the prototype again.
- Checked at 360, 768 and 1280px wide.
- **Tokens** (`tokens/tokens.css`): matched to respond.io's dark theme. I read the values from the live app's CSS variables (`--dls-*`) and computed styles, and noted the source variable next to each colour.
- **Components** (`components/`): organised by atomic design, from atoms (Button, Checkbox) to pages. Five carry the fix: Button, Badge, ChannelCard, RequirementChecklist, SetupAlert. The rest (channel icons, nav rail, settings menu, the Meta mock) make the prototype read like the real product.
- **Storybook:** default, hover, focus, pressed, disabled, loading, completed and error states where they apply.

</details>

## Task 3 · Making it reusable

- Component guide for people and AI tools: [`docs/components.md`](docs/components.md)
- Prompt used and what I corrected: [`docs/prompt.md`](docs/prompt.md)
- Screen built by an AI tool from that guide: [`screens/second-screen/`](screens/second-screen/)

### How another team would use the components

**Start.** Read [`docs/components.md`](docs/components.md) and browse [Storybook](https://harbor-k.github.io/respondio-onboarding/). Copy `tokens/` and `components/` from a tagged version of this repo into the project and import from `components/index.js`. An AI tool gets the same guide: point it at `docs/components.md`.

**Get updates.** Each change gets a version number and a line in [`CHANGELOG.md`](CHANGELOG.md): patch for fixes, minor for new props or components, major for anything that breaks existing screens. Watch the repo's releases to hear about them, and copy the new version in when you're ready. Storybook always shows the latest version.

**Ask for a change.** Open a [GitHub issue](https://github.com/Harbor-K/respondio-onboarding/issues/new/choose) with the **Component change** or **New component** template. It asks what the screen needs and why an existing component doesn't cover it. Changes land in the library first, with stories for every state, and then in screens, so one-off styles don't build up in product code.

**Next step.** Copying folders is fine for one or two teams. With more, publish the folders as a versioned npm package so updates are one command.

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
components/        atoms, molecules, organisms, templates, pages
stories/           Storybook docs and stories for each component
screens/
  improved-step/   Task 2 prototype
  second-screen/   Task 3 screen built with an AI tool
docs/
  evidence/        Task 1 screenshots from the walkthrough
  task2/           Task 2 before and after screenshots
  components.md    Task 3 guide for AI tools and other teams
  prompt.md        Task 3 prompt and corrections
```

```sh
npm install
npm run dev          # screens at http://localhost:5173
npm run storybook    # Storybook at http://localhost:6006
```

Every push to `main` rebuilds and publishes Storybook and the screens to GitHub Pages.
