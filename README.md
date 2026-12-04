# respond.io Onboarding Revamp

Product Designer assessment for respond.io.

**The problem:** to get value from the 7-day trial, a new user has to reach a first useful result: a connected channel and a first reply to a customer. Without a channel the Inbox stays empty. My walkthrough, public reviews and the docs show several places where users get stuck on the way.

> **Suggested revision (draft):** the business problem is activation inside the 7-day trial. A trial only shows its value if the new user connects a channel and sends a first reply to a customer before it ends. This write-up narrows that problem down with evidence and connects it to an improvement that can be measured.

**My goal:** get more new users from sign-up to their first customer conversation, with reusable components that other teams and AI tools can build with.

<img src="docs/user-journey.svg" width="100%" alt="User journey from sign-up to a first reply: what users do, think and feel at each stage, where they get stuck (checklist, channel connection, Inbox) and the opportunity at each one.">

<table>
<tr><th align="left" width="2000">Deliverable</th><th align="left">Link</th></tr>
<tr><td>🗂️ <b>GitHub repo</b> · code, components and this write-up</td><td><a href="https://github.com/Harbor-K/respondio-onboarding">https://github.com/Harbor-K/respondio-onboarding</a></td></tr>
<tr><td>🧩 <b>Prototype</b> · the improved onboarding step (Task 2)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/">Open&nbsp;prototype</a></td></tr>
<tr><td><img src=".storybook/static/favicon-h.png" width="20" height="20" align="absmiddle" alt="H"> <b>Storybook</b> · tokens and components with every state</td><td><a href="https://harbor-k.github.io/respondio-onboarding/">Open&nbsp;Storybook</a></td></tr>
<tr><td>🤖 <b>AI-built screen</b> · made from my component guide (Task 3)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/second-screen/">Open&nbsp;screen</a></td></tr>
</table>

<br>
<br>

## Task 1 · Usability issues

<img src="docs/persona.svg" width="100%" alt="Persona: a non-technical owner or marketing/sales lead at a small B2C business who signs up for the self-serve 7-day trial and already talks to customers on the WhatsApp Business app. What confuses her: too many choices (10+ channels and two kinds of WhatsApp), setup fails in the Meta step without a clear reason, and no clear path from the checklist to a first reply.">

**Evidence tags:** `[Observed]` my walkthrough · `[Docs]` official docs · `[Review]` user reviews · `[Assumption]` my interpretation

### Issue 1 · Channel connection: users can't tell which WhatsApp to pick, and when the Meta step fails they don't know why

<img src="docs/issue-1.svg" width="100%" alt="Issue 1 as cards, in the order users meet them. Channel catalog, too many choices: 10+ channel cards, WhatsApp split into two options with no start-here pick (observed); fix: recommend one WhatsApp to start. Connect screen, no check before you start: requirements live only in the help centre (docs); fix: check requirements before starting. Meta pop-up, setup fails without a reason: the only signal is a Continue to feature setup button, the reason is in Meta Business Suite (docs); fix: show the reason and a next step.">

<details>
<summary>Issue 1 in full (table)</summary>

<table>
<tr><th align="left" valign="top">Where</th><td width="2000">Onboarding checklist → Connect Channel → Channel catalog (Workspace settings › Channels) → connect screen → Meta login pop-up</td></tr>
<tr><th align="left" valign="top">What goes wrong</th><td><code>[Observed]</code> 10+ channel cards appear at once. WhatsApp is split into <i>WhatsApp Business Platform (API)</i> and <i>WhatsApp Cloud API</i>, with no explanation and no "start here" pick. The same cards appear again under Calls.<br><code>[Observed]</code> The connect screen explains what happens after the click, but doesn't check what you need before you start.<br><code>[Docs]</code> Requirements live only in the help centre: a number already on the WhatsApp app must be removed from it first, it must receive an OTP, and display-name rules apply.<br><code>[Docs]</code> If setup fails, the only signal is a "Continue to feature setup" button instead of "Finish". The reason has to be found in Meta Business Suite.</td></tr>
<tr><th align="left" valign="top">Who is affected</th><td>Trial sign-ups above, especially teams already using the WhatsApp Business app. Also agencies that connect channels for clients.</td></tr>
<tr><th align="left" valign="top">Why it matters</th><td><b>User:</b> no channel means no messages in the Inbox and no first reply. Meta limits OTP attempts, so each retry uses up trial time <code>[Docs]</code>.<br><b>respond.io:</b> channel connection comes before trial-to-paid conversion and conversation-based revenue, so drop-off here costs revenue and adds support load <code>[Assumption]</code>.</td></tr>
<tr><th align="left" valign="top">What respond.io can fix</th><td>The Meta step itself is the same for every WhatsApp provider (Twilio and Wati document the same "number already registered" problem). What respond.io controls: guidance on which channel to choose, a check of requirements before starting, and a clear reason plus next step when it fails.</td></tr>
<tr><th align="left" valign="top">Evidence</th><td>📷 <i>Screenshot to add: <code>docs/evidence/issue-1-channel-catalog.png</code>, <code>docs/evidence/issue-1-connect-screen.png</code></i><br>Reviews and docs: see below.</td></tr>
</table>

</details>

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

<br>
<br>

## Task 2 · Prototype and components
_To be written:_ before and after · main decisions and trade-offs · what I would do next

<br>
<br>

## Task 3 · Making it reusable
- Component guide for people and AI tools: [`docs/components.md`](docs/components.md)
- Prompt used and what I corrected: [`docs/prompt.md`](docs/prompt.md)
- Screen built by an AI tool from that guide: [`screens/second-screen/`](screens/second-screen/)

_Adoption plan to be written:_ how another team starts, gets updates and requests changes.

<br>
<br>

## Assumptions
- Issues are based on one new-user walkthrough (mine), backed by public reviews and official docs.

<br>
<br>

## Roadmap

How I'm using the five days, from finding the problem to making the fix reusable.

<img src="docs/roadmap.svg" width="100%" alt="Five-day plan: Thu 3 first interview and setup, Fri 4 Task 1 find, Sat 5 to Sun 6 Task 2 build (tokens, components, prototype, a user test with 1 person), Mon 7 Task 3 reuse and submit.">

<table>
<tr><th align="left">Day</th><th align="left" width="1000">Decision</th><th align="left" width="1000">AI use</th></tr>
<tr><td>Thu&nbsp;3&nbsp;Dec<br>Setup</td><td>Set up Storybook and the deploy first, so every later step is live</td><td>Claude Code set up the repo, Storybook and the GitHub Pages deploy</td></tr>
<tr><td>Fri&nbsp;4&nbsp;Dec<br>Task&nbsp;1&nbsp;·&nbsp;Find</td><td>Fix Issue 1 (channel connection): it blocks the first reply</td><td>Claude for research and visuals; every claim tagged and linked to a source</td></tr>
<tr><td>Sat&nbsp;5&#8288;–&#8288;Sun&nbsp;6&nbsp;Dec<br>Task&nbsp;2&nbsp;·&nbsp;Build</td><td>–</td><td>–</td></tr>
<tr><td>Mon&nbsp;7&nbsp;Dec<br>Task&nbsp;3&nbsp;·&nbsp;Reuse</td><td>–</td><td>–</td></tr>
<tr><td><b>If&nbsp;shipped</b></td><td colspan="2">Release behind a feature flag as an A/B test, measure the funnel for a few weeks, then keep or iterate based on the result.</td></tr>
</table>

<br>
<br>

## Repo structure and running locally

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
