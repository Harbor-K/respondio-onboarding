# respond.io Onboarding Revamp

Product Designer assessment · Harbor Kim · Dec 3–7, 2026 (5 days)

<table>
<tr><td width="2000"><picture><source media="(prefers-color-scheme: dark)" srcset=".storybook/static/icon-github-white.svg"><img src=".storybook/static/icon-github-black.svg" width="20" height="20" align="absmiddle" alt="GitHub"></picture> <b>GitHub repo</b> · code, components and this write-up</td><td><a href="https://github.com/Harbor-K/respondio-onboarding">Copy&nbsp;repo&nbsp;link</a></td></tr>
<tr><td><img src=".storybook/static/icon-prototype.svg" width="20" height="20" align="absmiddle" alt="IH"> <b>Prototype</b> · the improved onboarding step (Task 2)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/">Open&nbsp;prototype&nbsp;→</a></td></tr>
<tr><td><img src=".storybook/static/favicon-h.png" width="20" height="20" align="absmiddle" alt="H"> <b>Storybook</b> · tokens and components with every state</td><td><a href="https://harbor-k.github.io/respondio-onboarding/">Open&nbsp;Storybook&nbsp;→</a></td></tr>
<tr><td><img src=".storybook/static/icon-ai-built.svg" width="20" height="20" align="absmiddle" alt="AI"> <b>AI-built screen</b> · made from my component guide (Task 3)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/second-screen/">Open&nbsp;screen&nbsp;→</a></td></tr>
</table>

<br>

### The problem

- New users get 7 days to try respond.io. To see it work, they need to connect a channel (like WhatsApp) and reply to a customer.
- When I tried it, connecting a channel was confusing: too many options, and two WhatsApp choices with technical names.
- Reviews say the same. Of 21 complaints about getting started, 13 say setup is too much work.

### My goal

- Help new users connect a channel without having to learn how, so fewer quit during the trial and more subscribe after it.
- Build parts that other designers, engineers and AI tools can reuse.

<br><br>

## Task 1 · Find the problem

<img src="docs/task1/tldr.png" width="100%" alt="TL;DR: 2 problems stop new users before they reach the Inbox. Connecting a channel: all 10+ channels show at once, so people can't tell which one they need. New users get confused, then stuck. Too much setup first: four setup tasks look equally important, so people don't know where to start. New users get confused, then slowed down. What I fix in Task 2: connecting a channel, because nothing else works until it's done. I'll measure how many new trial users connect a channel (Pendo funnel).">

<br>

### How I looked

**I tried it myself first ([▶ watch my walkthrough](https://youtu.be/t-2APkKO8Lw)), then checked if other users felt the same.**

Picking a channel overwhelmed me, so I read respond.io's and Meta's help pages to see what each step needs. Was it just me? I broke 89 public reviews from 6 sites into 133 separate complaints and sorted them into 10 themes. 21 are about getting started. I counted 2026 reviews separately, since the app keeps changing.

<img src="docs/task1/research-board.png" width="100%" alt="Research board. Theme coding: every complaint got a theme, 133 complaints in 10 themes. Theme T1, 'Learning and setup take too much effort', covers 13 of the 21 getting-started complaints (7 direct, 6 indirect). Affinity map of the getting-started complaints: A1 'When I first log in, I don't know where to start' (4) and A3 'I got stuck connecting WhatsApp (API)' (4) match what I felt.">

#### It wasn't just me

<table>
<tr><th align="left" width="2000">What reviewers said</th><th align="left">Complaints</th></tr>
<tr><td>"When I first log in, I don't know where to start." <kbd>same as me</kbd></td><td>4</td></tr>
<tr><td>"I got stuck connecting WhatsApp (API)." <kbd>same as me</kbd></td><td>4</td></tr>
<tr><td>"Setup isn't finished, so I still can't use it properly."</td><td>4</td></tr>
<tr><td>"Connecting other tools needs technical skills."</td><td>2</td></tr>
<tr><td colspan="2"><b>Sources</b> · complaints found on each site (133 in total), as of 4 Dec 2026<br>
<a href="https://www.capterra.com/p/179311/Rocketbots/reviews/"><img src="docs/logos/capterra.png" height="27" align="absmiddle" alt="Capterra"></a> <a href="https://www.capterra.com/p/179311/Rocketbots/reviews/"><b>80</b></a> &nbsp;
<a href="https://www.trustradius.com/products/respond.io/reviews"><img src="docs/logos/trustradius.png" height="25" align="absmiddle" alt="TrustRadius"></a> <a href="https://www.trustradius.com/products/respond.io/reviews"><b>23</b></a> &nbsp;
<a href="https://www.trustpilot.com/review/respond.io"><img src="docs/logos/trustpilot.png" height="28" align="absmiddle" alt="Trustpilot"></a> <a href="https://www.trustpilot.com/review/respond.io"><b>22</b></a> &nbsp;
<a href="https://www.g2.com/products/respond-io/reviews"><img src="docs/logos/g2.png" height="30" align="absmiddle" alt="G2"></a> <a href="https://www.g2.com/products/respond-io/reviews"><b>4</b></a> &nbsp;
<a href="https://play.google.com/store/apps/details?id=com.respond.inbox.io"><img src="docs/logos/google-play.png" height="27" align="absmiddle" alt="Google Play"></a> <a href="https://play.google.com/store/apps/details?id=com.respond.inbox.io"><b>3</b></a> &nbsp;
<a href="https://apps.apple.com/us/app/respond-io-inbox/id1667772955?see-all=reviews"><img src="docs/logos/app-store.png" height="30" align="absmiddle" alt="App Store"></a> <a href="https://apps.apple.com/us/app/respond-io-inbox/id1667772955?see-all=reviews"><b>1</b> (US)</a></td></tr>
</table>

<br>

### Who gets stuck, and where

**I built this person and journey from the research above.**

She runs or markets a small business and isn't a developer. She tries the trial alone, so no one helps when she gets stuck, and she likely already uses the WhatsApp Business app.

<img src="docs/task1/persona-journey-v2.png" width="100%" alt="Persona: small-business owner or marketer, Malaysian, 30s. Not a developer, tries the trial alone, uses the WhatsApp Business app. Journey from sign-up to Inbox. Sign up: hopeful, no review pattern, no major issue. Checklist: unsure; reviewers said 'Where do I start? It's not set up yet.' (8 complaints); Issue 2, four setup tasks, no clear first step. Connect channel: stuck; reviewers said 'Stuck connecting WhatsApp (API).' (4 complaints); Issue 1, which one? why did it fail? Inbox: gave up; already left.">

<br>

### The two problems, up close

**Both happen before new users reach the Inbox.**

<table>
<tr><th></th><th align="left" width="50%">Issue 1 · Connecting a channel<br><sub>Confused → stuck</sub></th><th align="left" width="50%">Issue 2 · Too much setup first<br><sub>Confused → slowed down</sub></th></tr>
<tr><th align="left">Screenshot</th><td><img src="docs/task1/issue-1-channel-catalog.png" width="100%" alt="Channel catalog: 10+ channel cards at once, with two WhatsApp options marked 1: WhatsApp Business Platform (API) and WhatsApp Cloud API."></td><td><img src="docs/task1/issue-2-checklist.png" width="100%" alt="Onboarding checklist: 1 the progress bar at 1 of 4, 2 four setup tasks that look equally important, 3 the Connect Channel button."></td></tr>
<tr><th align="left">Where</th><td>Channel catalog → Meta's pop-up</td><td>Onboarding checklist</td></tr>
<tr><th align="left">What goes wrong</th><td>10+ channels and two WhatsApp options with technical names. People can't tell which one they need.</td><td>Four setup tasks look equally important. I didn't even click Connect Channel at first.</td></tr>
<tr><th align="left">Who it hurts</th><td>New users picking their first channel. No channel, no chats, no reason to pay.</td><td>Every new user. Trial days go to setup, not replies.</td></tr>
<tr><th align="left">Fix idea</th><td>Ask which apps they already use to chat, then show those first instead of the full list.</td><td>Make Connect Channel the one clear first step (Hick's law: fewer choices, faster start).</td></tr>
<tr><th align="left">Evidence</th><td>4 complaints (1 from 2026) · <a href="https://respond.io/help/whatsapp/whatsapp-coexistence">help pages</a> (I connected Messenger, not WhatsApp)</td><td>8 complaints (5 from 2026) · <a href="https://youtu.be/t-2APkKO8Lw">my walkthrough</a></td></tr>
</table>

#### Ranking: which to fix first

| # | Problem | Why this rank |
|:--|:--|:--|
| 1 | Issue 1 · Connecting a channel | Without a channel, no messages come in and the Inbox stays empty. People can't use respond.io at all. |
| 2 | Issue 2 · Too much setup first | Setup tasks slow people down, but they can still connect a channel and reach the Inbox. |

**Task 2 fixes Issue 1.** Issue 2 has more complaints, but being stuck is worse than being slowed down. respond.io can also fix it on its own screens, without changing Meta's pop-up.

<img src="docs/task1/problem-hypothesis.png" width="100%" alt="Problem statement: New users can't tell which setup task comes first, then have to find their channel in a list of 10+. Some give up before they reach the Inbox. Hypothesis: If I make Connect Channel the clear first step, and show the apps people already use to chat instead of the full list, more new users will connect a channel.">

<br>

### How I'd measure it (Pendo)

**To test my hypothesis, I'd check if more new users connect a channel.**

<img src="docs/task1/measure-pendo.png" width="100%" alt="Example Pendo Funnels report with made-up numbers: new trial workspaces, last 30 days, unique visitors. Five steps: 1 Signup - Welcome (page), 2 Settings - Channels (page), 3 Channel card - Click (feature), 4 Channel sign-in - Continue (feature, where the fix acts), 5 channel_connected (track event). Completed by version: 30.0% current to 34.5% new. Step 4 conversion: 66% current, 73% new.">

<sub>Example of a Pendo Funnels report. The numbers are made up; I'd get the real starting numbers from Pendo before launch. Tag names are my suggestion.</sub>

<table>
<tr><th align="left">Count</th><td width="2000">How many new trial users connect a channel: the 5 steps above, from sign-up to <code>channel_connected</code>.</td></tr>
<tr><th align="left">Success</th><td>More people connect in the new version, e.g. 30% → 34.5% (15% more). Step 4, where people get stuck signing in, should improve most.</td></tr>
<tr><th align="left">Compare</th><td>Half of new workspaces get the new version, half keep the current one. Pendo shows the two side by side.</td></tr>
<tr><th align="left">Watch&nbsp;for</th><td>More people disconnecting their channel within 7 days, or asking for setup help.</td></tr>
</table>

**Limits.** I did this alone, so one person sorted all the complaints. Reviews show where people struggle, not how often, and 80 of the 133 complaints come from one site (Capterra). Help pages can differ from the live app.

<br><br>

## Task 2 · Build the improvement

<table>
<tr><td>

**TL;DR** Instead of choosing between two Meta product names, the user answers one question: how do you talk to customers right now? The answer recommends a path and shows why, a short check with fixes runs before Meta's pop-up, and the result either gives one reason and one button, or leads to a test message and the first conversation.

**Try it:** [prototype](https://harbor-k.github.io/respondio-onboarding/screens/improved-step/) · [ends in a failure](https://harbor-k.github.io/respondio-onboarding/screens/improved-step/?outcome=fail) · [ends in success](https://harbor-k.github.io/respondio-onboarding/screens/improved-step/?outcome=success) · [Storybook](https://harbor-k.github.io/respondio-onboarding/)

</td></tr>
</table>

<table>
<tr><th align="left">Asked for</th><th align="left" width="2000">Where</th></tr>
<tr><td>Clickable prototype of the fixed step</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/">Prototype</a> · checklist → connect WhatsApp → Meta → result → Inbox, with a Before/After switch at the top</td></tr>
<tr><td>Design tokens in one place</td><td><a href="tokens/tokens.css"><code>tokens/tokens.css</code></a> · colour, type, spacing, radius and size</td></tr>
<tr><td>3–5 reusable components</td><td><a href="components/"><code>components/</code></a> · <b>Button, Badge, ChannelCard, RequirementChecklist, SetupAlert</b></td></tr>
<tr><td>Storybook with each component's states</td><td><a href="https://harbor-k.github.io/respondio-onboarding/">Storybook</a> · one entry per component, plus <b>Pages / Before</b> and <b>Pages / After</b></td></tr>
</table>

<br>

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

<br>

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

<br>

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

<br><br>

## Task 3 · Making it reusable

- Component guide for people and AI tools: [`docs/components.md`](docs/components.md)
- Prompt used and what I corrected: [`docs/prompt.md`](docs/prompt.md)
- Screen built by an AI tool from that guide: [`screens/second-screen/`](screens/second-screen/)

<br>

### How another team would use the components

**Start.** Read [`docs/components.md`](docs/components.md) and browse [Storybook](https://harbor-k.github.io/respondio-onboarding/). Copy `tokens/` and `components/` from a tagged version of this repo into the project and import from `components/index.js`. An AI tool gets the same guide: point it at `docs/components.md`.

**Get updates.** Each change gets a version number and a line in [`CHANGELOG.md`](CHANGELOG.md): patch for fixes, minor for new props or components, major for anything that breaks existing screens. Watch the repo's releases to hear about them, and copy the new version in when you're ready. Storybook always shows the latest version.

**Ask for a change.** Open a [GitHub issue](https://github.com/Harbor-K/respondio-onboarding/issues/new/choose) with the **Component change** or **New component** template. It asks what the screen needs and why an existing component doesn't cover it. Changes land in the library first, with stories for every state, and then in screens, so one-off styles don't build up in product code.

**Next step.** Copying folders is fine for one or two teams. With more, publish the folders as a versioned npm package so updates are one command.

<br><br>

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

<br><br>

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
