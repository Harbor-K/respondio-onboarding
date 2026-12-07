# respond.io Onboarding Revamp

Product Designer assessment · Harbor Kim · Dec 3–7, 2026 (5 days)

<table>
<tr><td width="2000"><picture><source media="(prefers-color-scheme: dark)" srcset=".storybook/static/icon-github-white.svg"><img src=".storybook/static/icon-github-black.svg" width="20" height="20" align="absmiddle" alt="GitHub"></picture> <b>GitHub repo</b> · code, components and this write-up</td><td><a href="https://github.com/Harbor-K/respondio-onboarding">Copy&nbsp;repo&nbsp;link</a></td></tr>
<tr><td><img src=".storybook/static/icon-prototype.svg" width="20" height="20" align="absmiddle" alt="IH"> <b>Prototype</b> · the improved onboarding step (Task 2)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/">Open&nbsp;prototype&nbsp;→</a></td></tr>
<tr><td><img src=".storybook/static/favicon-h.png" width="20" height="20" align="absmiddle" alt="H"> <b>Storybook</b> · colors, spacing and components, in every state</td><td><a href="https://harbor-k.github.io/respondio-onboarding/">Open&nbsp;Storybook&nbsp;→</a></td></tr>
<tr><td><img src=".storybook/static/icon-ai-built.svg" width="20" height="20" align="absmiddle" alt="AI"> <b>AI-built screen</b> · built by an AI tool from my component guide (Task 3)</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/second-screen/">Open&nbsp;screen&nbsp;→</a></td></tr>
</table>

<br>

### The problem

- New users get a 7-day free trial. To see respond.io work, they first connect a channel: an app where customers message them, like WhatsApp. Then they reply to a customer.
- When I tried it, connecting a channel was confusing. There were too many options, and two WhatsApp choices had technical names.
- Online reviews show setup is hard for others too. Of 21 complaints about getting started, 13 say setup takes too much work.

### My goal

- Help new users connect a channel without having to learn how. Then fewer people quit during the trial, and more pay after it.
- Build parts that other designers, engineers and AI tools can reuse.

<br><br>

## Task 1 · Find the problem

> **TL;DR: 2 problems get in the way of new users before they reach the Inbox, the page where customer messages show up.**
>
> - **Connecting a channel:** all 10+ channels show at once, so people can't tell which one they need. New users get confused, then stuck.
> - **Too much setup first:** the checklist shows four setup tasks that look equally important, so people don't know where to start. New users get confused, then slowed down.
> - **What I fix in Task 2:** connecting a channel, because nothing else works until it's done. To check the fix, I'll track the share of new trial users who connect a channel, using Pendo (an analytics tool).

<br>

### How I looked

**I tried it myself first ([▶ watch my walkthrough](https://youtu.be/t-2APkKO8Lw)), then checked if other users felt the same.**

Picking a channel felt like too much, so I read the help pages of respond.io and Meta (the company behind WhatsApp) to learn what each step needs. Was it just me? I read 89 public reviews from 6 websites. I split them into 133 separate complaints and grouped them into 10 themes. 21 of them are about getting started. I also counted the 2026 reviews on their own, because the app keeps changing.

<img src="docs/task1/research-board.png" width="100%" alt="Research board. Theme coding: every complaint got a theme, 133 complaints in 10 themes. Theme T1, 'Learning and setup take too much effort', covers 13 of the 21 getting-started complaints (7 direct, 6 indirect). Affinity map of the getting-started complaints: A1 'When I first log in, I don't know where to start' (4) and A3 'I got stuck connecting WhatsApp (API)' (4) match what I felt.">

#### It wasn't just me

<table>
<tr><th align="left" width="2000">What reviewers said</th><th align="left">Complaints</th></tr>
<tr><td>"When I first log in, I don't know where to start." <img src="docs/task1/same-as-me.svg" height="20" align="absmiddle" alt="same as me"></td><td>4</td></tr>
<tr><td>"I got stuck connecting WhatsApp (API)." <img src="docs/task1/confused-me-too.svg" height="20" align="absmiddle" alt="confused me too"></td><td>4</td></tr>
<tr><td>"Setup isn't finished, so I still can't use it properly."</td><td>4</td></tr>
<tr><td>"Connecting other tools needs technical skills."</td><td>2</td></tr>
<tr><td colspan="2"><b>Sources</b> · number of complaints from each site (133 in total), checked on 4 Dec 2026<br>
<a href="https://www.capterra.com/p/179311/Rocketbots/reviews/"><img src="docs/logos/capterra-v2.png" height="31" align="absmiddle" alt="Capterra"></a> <a href="https://www.capterra.com/p/179311/Rocketbots/reviews/"><b>80</b></a> &nbsp;
<a href="https://www.trustradius.com/products/respond.io/reviews"><img src="docs/logos/trustradius-v2.png" height="29" align="absmiddle" alt="TrustRadius"></a> <a href="https://www.trustradius.com/products/respond.io/reviews"><b>23</b></a> &nbsp;
<a href="https://www.trustpilot.com/review/respond.io"><img src="docs/logos/trustpilot-v2.png" height="32" align="absmiddle" alt="Trustpilot"></a> <a href="https://www.trustpilot.com/review/respond.io"><b>22</b></a> &nbsp;
<a href="https://www.g2.com/products/respond-io/reviews"><img src="docs/logos/g2-v2.png" height="34" align="absmiddle" alt="G2"></a> <a href="https://www.g2.com/products/respond-io/reviews"><b>4</b></a> &nbsp;
<a href="https://play.google.com/store/apps/details?id=com.respond.inbox.io"><img src="docs/logos/google-play-v2.png" height="31" align="absmiddle" alt="Google Play"></a> <a href="https://play.google.com/store/apps/details?id=com.respond.inbox.io"><b>3</b></a> &nbsp;
<a href="https://apps.apple.com/us/app/respond-io-inbox/id1667772955?see-all=reviews"><img src="docs/logos/app-store-v2.png" height="34" align="absmiddle" alt="App Store"></a> <a href="https://apps.apple.com/us/app/respond-io-inbox/id1667772955?see-all=reviews"><b>1</b> (US)</a></td></tr>
</table>

<br>

### Who gets stuck, and where

**I made this example user and his journey from the research above.**

He runs a small business or does its marketing, and he isn't a developer. He tries the trial alone, so no one helps when he gets stuck. He probably already uses the WhatsApp Business app.

<img src="docs/task1/persona-journey-v4.png" width="100%" alt="Persona: small-business owner or marketer, Asian male, 30s. Not a developer, tries the trial alone, uses the WhatsApp Business app. Journey from sign-up to Inbox. Sign up: hopeful, no review pattern, no major issue. Checklist: unsure; reviewers said 'Where do I start? It's not set up yet.' (8 complaints); Issue 2, four setup tasks, no clear first step. Connect channel: stuck; reviewers said 'Stuck connecting WhatsApp (API).' (4 complaints); Issue 1, which one? why did it fail? Inbox: gave up; already left.">

<br>

### The two problems, up close

**Both happen before new users reach the Inbox.**

<table>
<tr><th></th><th align="left" width="50%">Issue 1 · Connecting a channel<br><sub>Confused → stuck</sub></th><th align="left" width="50%">Issue 2 · Too much setup first<br><sub>Confused → slowed down</sub></th></tr>
<tr><th align="left">Screenshot</th><td><img src="docs/task1/issue-1-channel-catalog-v2.png" width="100%" alt="Channel catalog: 10+ channel cards at once, including two WhatsApp options: WhatsApp Business Platform (API) and WhatsApp Cloud API."></td><td><img src="docs/task1/issue-2-checklist-v2.png" width="100%" alt="Onboarding checklist: four setup tasks that look equally important, and the Connect Channel button."></td></tr>
<tr><th align="left">Where</th><td>Channel catalog → channel sign-in</td><td>Onboarding checklist</td></tr>
<tr><th align="left">What goes wrong</th><td>10+ channels show at once, so people feel overwhelmed. Then sign-in can fail, and they don't know why.</td><td>Even with a checklist and a Connect Channel button, people can't tell where to start.</td></tr>
<tr><th align="left">Who it hurts</th><td>New users. Too many channels confuse them. For respond.io: no channel means no chats, so fewer trials turn into paid plans.</td><td>New users on their first visit. They don't know what to do first. For respond.io: trial days go to setup, not to replying to customers.</td></tr>
<tr><th align="left">Fix idea</th><td>Don't show every channel at once. Show the apps they already use first, and fold the rest away.</td><td>Put a "Start here" label on Connect Channel, so people see the first step again.</td></tr>
<tr><th align="left">Evidence</th><td>4 complaints (1 from 2026) · <a href="https://respond.io/help/whatsapp/whatsapp-coexistence">help pages</a> (I connected Messenger, not WhatsApp)</td><td>8 complaints (5 from 2026) · <a href="https://youtu.be/t-2APkKO8Lw">my walkthrough</a></td></tr>
</table>

#### Ranking: which to fix first

| # | Problem | Why this rank |
|:--|:--|:--|
| 1 | Issue 1 · Connecting a channel | Without a channel, no messages come in and the Inbox stays empty. People can't use respond.io at all. |
| 2 | Issue 2 · Too much setup first | Setup tasks slow people down, but they can still connect a channel and reach the Inbox. |

**Task 2 fixes Issue 1.** Issue 2 has more complaints, but being stuck is worse than being slowed down. Also, respond.io can fix Issue 1 on its own screens, without changing Meta's pop-up. Task 2 also adds one small fix for Issue 2, a "Start here" label, because it's the step right before Issue 1.

> **Problem statement**\
> New users can't tell which setup task comes first. Then they have to find their channel in a list of 10+. Some may give up before they reach the Inbox.
>
> **Hypothesis**\
> If Connect Channel is clearly the first step, and people see the apps they already use to chat first, more new users will connect a channel.

<br>

### How I'd measure it (Pendo)

**I'd track one number: the share of new trial users who connect a channel. If the fix works, that number goes up.**

<img src="docs/task1/measure-pendo.png" width="100%" alt="Example Pendo Funnels report with made-up numbers: new trial workspaces, last 30 days, unique visitors. Five steps: 1 Signup - Welcome (page), 2 Settings - Channels (page), 3 Channel card - Click (feature), 4 Channel sign-in - Continue (feature, where the fix acts), 5 channel_connected (track event). Completed by version: 30.0% current to 34.5% new. Step 4 conversion: 66% current, 73% new.">

<sub>Example of a Pendo funnel report. A funnel shows how many people get through each step. The numbers are made up; I'd get the real starting numbers from Pendo before launch. The step names are my suggestion.</sub>

<table>
<tr><th align="left">Count</th><td width="2000">The share of new trial users who connect a channel within 7 days of sign-up (the trial). Steps: 1 Sign up → 2 Open the Channels page → 3 Click a channel → 4 Sign in to that channel → 5 <code>channel_connected</code>. Pendo counts each new trial workspace once.</td></tr>
<tr><th align="left">Success</th><td>More people connect in the new version, e.g. 30% → 34.5% (15% more). Step 4, where people get stuck signing in, should improve most. The fix worked if this holds once each version has about 1,700 new trial users (about 3–4 weeks at the example numbers), and the "Watch for" numbers don't go up.</td></tr>
<tr><th align="left">Compare</th><td>A feature flag (an on/off switch in the code) gives half of new trial users the new version. The other half keep the current one. The flag tells Pendo which version each user got, so Pendo can show the two side by side.</td></tr>
<tr><th align="left">Watch&nbsp;for</th><td>Signs the fix causes new problems: more people disconnecting their channel within 7 days, or asking for setup help.</td></tr>
</table>

**Limits.** I did this alone, so only one person sorted the complaints. Reviews show where people struggle, but not how often. 80 of the 133 complaints come from one site (Capterra). Help pages can be different from the live app.

<br><br>

## Task 2 · Build the improvement

> **TL;DR: New users start with Connect Channel and see the apps they already use first.**
>
> - **Start here:** Connect Channel is the one first step on the checklist.
> - **Ask, then show:** one question, “Where do customers message you now?”, puts those apps first. For WhatsApp, one more question picks the right option.
> - **Fewer failures:** a short check runs before Meta’s pop-up, and the result gives one clear next step.

<table>
<tr><th align="left">What the brief asks for</th><th align="left" width="2000">Where to find it</th></tr>
<tr><td>Prototype</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/">Open prototype →</a> · <a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/?outcome=fail">ends in failure</a> · <a href="https://harbor-k.github.io/respondio-onboarding/screens/improved-step/?outcome=success">ends in success</a></td></tr>
<tr><td>Design&nbsp;tokens</td><td><a href="tokens/tokens.css"><code>tokens/tokens.css</code></a></td></tr>
<tr><td>5&nbsp;components</td><td><a href="components/">Button, Badge, ChannelCard, RequirementChecklist, SetupAlert</a></td></tr>
<tr><td>Storybook</td><td><a href="https://harbor-k.github.io/respondio-onboarding/">Open Storybook →</a> · every component and its states</td></tr>
<tr><td>Desktop&nbsp;and&nbsp;mobile</td><td>Checked at 360, 375, 768 and 1280px. On a phone it uses respond.io's phone layout: a top bar and tabs at the bottom.</td></tr>
</table>

<br>

### Before and after

<table>
<tr><th align="left" width="33%"><sub>Issue 2</sub><br>Start</th><th align="left" width="33%"><sub>Issue 1</sub><br>Find</th><th align="left" width="33%"><sub>Issue 1</sub><br>Choose</th></tr>
<tr><td colspan="3"><b>Before</b> · respond.io today, from Task 1</td></tr>
<tr><td><img src="docs/task2/before-after/before-1-start-v2.jpg" width="100%" alt="Before: the checklist shows four setup tasks that look equally important."></td><td><img src="docs/task2/before-after/before-2-find-v2.jpg" width="100%" alt="Before: the channel catalog shows 10+ cards, with two WhatsApp options."></td><td><img src="docs/task2/before-after/before-3-choose-v2.jpg" width="100%" alt="Before: the WhatsApp Business Platform (API) page, with a small link for the WhatsApp Business app."></td></tr>
<tr><td colspan="3"><b>After</b> · Task 2 prototype</td></tr>
<tr><td><img src="docs/task2/before-after/after-1-start-v2.jpg" width="100%" alt="After: the checklist with Start here on Connect Channel and Next on the other three tasks, marked in yellow."></td><td><img src="docs/task2/before-after/after-2-find-v2.jpg" width="100%" alt="After: the question Where do customers message you now, and the picked apps shown first under Your apps, both marked in yellow."></td><td><img src="docs/task2/before-after/after-3-choose-v2.jpg" width="100%" alt="After: the question Do you reply to customers from the WhatsApp Business app now, and the recommended option, both marked in yellow."></td></tr>
<tr><td>Connect Channel says Start here. The other three say Next.<br><b>Why:</b> people didn’t know where to start.</td><td>Asks which apps you use, then shows those first.<br><b>Why:</b> 10+ channels at once was too much.</td><td>A plain question picks the WhatsApp option.<br><b>Why:</b> the two WhatsApp options had technical names.</td></tr>
</table>

<br>

### Decisions, trade-offs and next steps

| Decision and why | Trade-off | With more time |
|:---|:---|:---|
| **Ask which apps they use, not channel names.** New users know their apps (WhatsApp, Instagram), not names like “WhatsApp Business Platform (API)”. | One more screen before the channel list. | Test with more people, including some who don’t use WhatsApp. |
| **Fully build only the WhatsApp path.** It’s the one reviewers got stuck on (4 complaints). | Other apps still connect the way they do today. | Add the same help to the next apps people pick most. |
| **Check a few things before Meta’s pop-up.** The sign-in happens in Meta’s pop-up, which respond.io can’t change. | The check can’t see what’s on the person’s phone, so some sign-ins still fail. The error screen is still needed. | Run the A/B test from Task 1 and watch step 4 (sign-in). The prototype already records these steps. |

<br>

### Usability test

**I ran the test with two people ([▶ watch the sessions](https://www.youtube.com/watch?v=1ZRNRazTRlM&feature=youtu.be)).**<br>
<sub>Both participants are Korean, so the sessions are in Korean.</sub>

<img src="docs/task2/user-test-protocol-v3.png" width="100%" alt="Usability Test Protocol for Task 2: Where does the Task 2 fix break? One person at a time, 35 minutes each, thinks aloud. Task 1, get set up: H1 Start, clicks Connect Channel first in under 30 seconds; H2 Find, picks their apps and connects WhatsApp in under 60 seconds; H3 Choose, picks Keep using the app and is 4 to 5 out of 5 sure. Task 2, fix it: Meta fails on purpose; H4 Fix it, says why it failed and tries again without help. Task 3, reply: sends a first reply without help. Ask after: What was the hardest part? How are the two WhatsApp options different? Then: if all pass, run the Pendo A/B test for real numbers; if any fail, fix that step and test 1 more person.">

<table>
<tr><th align="left" width="50%">Participant 1</th><th align="left" width="50%">Participant 2</th></tr>
<tr><td><img src="docs/task2/user-test/p1-checklist.jpg" width="100%" alt="Participant 1 in the session, on the onboarding checklist with Start here on Connect Channel."></td><td><img src="docs/task2/user-test/p2-channels.jpg" width="100%" alt="Participant 2 in the session, on the Channels step: she picks WhatsApp and Instagram, and both show under Your apps."></td></tr>
<tr><td>Product designer · Korean woman in her 20s · no channels yet<br>Ease of use: <b>70 / 100</b> (average is 68)</td><td>Office worker with a side business · Korean woman in her 30s · 5 channels<br>Ease of use: <b>72.5 / 100</b> (average is 68)</td></tr>
</table>

### Iteration

**Result.** Start here and the short channel list worked. People got stuck on the WhatsApp steps and on the test message in the Inbox (it checks that the connection works), so I fixed those. **Next:** test the fixed steps with 1 more person, as the protocol says.

<img src="docs/task2/iteration-1-v2.png" width="100%" alt="Iteration 1: Start here and the short channel list worked. I fixed where people got stuck: the WhatsApp steps and the Inbox. 1, choosing how to connect. P2: too much text, I couldn't tell the two options apart. P1: Recommended for you didn't feel picked for me. Fixed: both options side by side with the same 3 short lines, and the badge says why it is recommended. 2, checking before Meta's pop-up. P1: I had to check my app version, and what is a Meta agent? P2: I thought the WhatsApp app would open; did it really connect? Fixed: only 2 checks in plain words, the rest is folded away, and it says what happens next. 3, the test message in the Inbox. P1: do I need this test? I don't know what it checks. Fixed: it says what the test message is for, and that customer messages will arrive in this Inbox. Quotes are translated from Korean. The test used a Korean copy of the prototype; the screens here are the same screens in English.">

<br><br>

## Task 3 · Making it reusable

> **TL;DR: A new AI session read my guide and built Connect Instagram from my parts only, with no new styles.**
>
> - **Guide:** for each part, what it's for, when not to use it, its props, states and an example. Plus 10 rules.
> - **Test:** a new Claude Code agent got one prompt and the repo. It could read the code, but had no memory of how I built Task 2.
> - **Result:** lint and build pass, and it works on desktop and mobile. I fixed 1 bug in its screen, 5 gaps in the guide and 1 gap in my library.

<table>
<tr><th align="left">What the brief asks for</th><th align="left" width="2000">Where to find it</th></tr>
<tr><td>Component&nbsp;guide</td><td><a href="docs/components.md"><code>docs/components.md</code></a> · what it's for, when not to use it, props, states, example</td></tr>
<tr><td>General&nbsp;rules</td><td><a href="docs/components.md#rules"><code>docs/components.md</code></a> · existing parts only, no new styles, tokens for library work</td></tr>
<tr><td>Second&nbsp;screen</td><td><a href="https://harbor-k.github.io/respondio-onboarding/screens/second-screen/">Open screen →</a> · <a href="screens/second-screen/"><code>screens/second-screen/</code></a></td></tr>
<tr><td>Prompt&nbsp;and&nbsp;fixes</td><td><a href="docs/prompt.md"><code>docs/prompt.md</code></a> · the exact prompt and what I corrected</td></tr>
<tr><td>Plan&nbsp;for&nbsp;other&nbsp;teams</td><td>Below · start, get updates, ask for a change</td></tr>
</table>

<br>

### How I tested the guide

<table>
<tr>
<td width="25%"><sub>1 · Write</sub><br><b>The guide</b><br>What each part is for, its props and the rules</td>
<td>→</td>
<td width="25%"><sub>2 · Hand off</sub><br><b>A new AI session</b><br>One prompt and the repo. No memory of how I built Task 2.</td>
<td>→</td>
<td width="25%"><sub>3 · Build</sub><br><b>Connect Instagram</b><br>Made only from my parts</td>
<td>→</td>
<td width="25%"><sub>4 · Check</sub><br><b>Test and fix</b><br>Lint, build, both screen sizes, facts</td>
</tr>
</table>

<table>
<tr><th align="left" width="50%">By hand · <sub>Connect WhatsApp, Task 2</sub></th><th align="left" width="50%">AI-built · <sub>Connect Instagram, from the guide only</sub></th></tr>
<tr><td><img src="docs/task3/by-hand-whatsapp.jpg" width="100%" alt="By hand: Connect WhatsApp, the check before Meta, with 2 checkboxes, Good to know, What happens next and Continue to Meta."></td><td><img src="docs/task3/ai-built-instagram-v2.jpg" width="100%" alt="AI-built: Connect Instagram, the check before Instagram, with 2 checkboxes, What happens next and Continue to Instagram, in the same app frame."></td></tr>
</table>

Same checklist card, checkboxes, buttons and app frame. The AI used 3 of my components and 1 layout class, and wrote no CSS.

<img src="docs/task3/ai-built-states-mobile-v2.jpg" width="100%" alt="The AI-built screen on a phone, with respond.io's phone layout (Settings top bar, tabs at the bottom), in 4 states: the check, Instagram's window is open (with a Prototype box to pick how it ends), not connected yet with Try again, and connected with Open Inbox.">

<sub>The AI-built screen on a phone: check → Instagram's window is open → failed → connected.</sub>

<br>

### What I checked and fixed

| Check | Result | What I did |
|:---|:---|:---|
| **Only my parts** and no new styles | 3 components and 1 layout class. No CSS, colors or `style=` | Nothing to fix |
| **Works** on desktop and mobile | Lint and build pass. All 4 states work at 1440 and 390px | Removed 3 invisible characters that broke a copied link. Later found a white frame around the screen: a gap in my library, now fixed there ([details](docs/prompt.md)) |
| **Built without** asking me | The AI listed 15 places where it had to guess | Fixed the 5 that would trip up the next person, in the guide ([details](docs/prompt.md)) |

To repeat the parts and styles checks, run `npm run check:screen`. It also runs lint and build, and lists any file changed outside the screen's folder. I checked the screen sizes and the facts by hand.

<br>

### How another team would use the components

**Start.** Read [`docs/components.md`](docs/components.md) and browse [Storybook](https://harbor-k.github.io/respondio-onboarding/). Copy `tokens/` and `components/` from the [latest release](https://github.com/Harbor-K/respondio-onboarding/releases/latest) into the project and import from `components/index.js`. AI tools find the guide by themselves: `AGENTS.md` sends Codex and other tools that read it to the guide, and `CLAUDE.md` does the same for Claude Code. In this repo, check a new screen with `npm run check:screen -- screens/<folder>` before you ship it.

**Get updates.** Each change gets a version number and a line in [`CHANGELOG.md`](CHANGELOG.md): patch for fixes, minor for new props or components, major for anything that breaks existing screens. Watch the repo's releases to hear about them, and copy the new version in when you're ready. Storybook always shows the latest version.

**Ask for a change.** Open a [GitHub issue](https://github.com/Harbor-K/respondio-onboarding/issues/new/choose) with the **Component change** or **New component** template. It asks what the screen needs and why an existing component doesn't cover it. Changes land in the library first, with stories for every state, and then in screens, so one-off styles don't build up in product code.

**Next step.** Copying folders is fine for one or two teams. With more, publish the folders as a versioned npm package so updates are one command.

<br><br>

## Roadmap

<img src="docs/roadmap-v3.svg" width="100%" alt="Five days: Find, Build, Reuse. Thu 3: interview, then repo and Storybook online. Fri 4, Task 1 Find: tried the app, read 89 reviews, picked 1 problem. Sat 5 to Sun 6, Task 2 Build: built the fix, tested it with 2 people, improved it. Sun 6 to Mon 7, Task 3 Reuse: a guide, and an AI builds a second screen from it; submit on Mon 7.">

<table>
<tr><th align="left">Day</th><th align="left" width="1000">What I did</th><th align="left" width="1000">How AI helped</th></tr>
<tr><td>Thu&nbsp;3&nbsp;Dec<br>Setup</td><td>Had the interview. Put the repo and Storybook online first, so every step could be checked live.</td><td>Claude Code set up the repo, Storybook and the auto-publish to GitHub Pages.</td></tr>
<tr><td>Fri&nbsp;4&nbsp;Dec<br>Task&nbsp;1&nbsp;·&nbsp;Find</td><td>Went through sign-up myself and read 89 reviews. Picked one problem to fix: connecting a channel.</td><td>Claude helped sort the reviews and checked that every claim has a source.</td></tr>
<tr><td>Sat&nbsp;5&#8288;–&#8288;Sun&nbsp;6&nbsp;Dec<br>Task&nbsp;2&nbsp;·&nbsp;Build</td><td>Built the fix and tested it with 2 people. Then fixed where they got stuck (Iteration 1).</td><td>Claude Code built and tested the parts and the prototype. Dovetail turned the test videos into text.</td></tr>
<tr><td>Sun&nbsp;6&#8288;–&#8288;Mon&nbsp;7&nbsp;Dec<br>Task&nbsp;3&nbsp;·&nbsp;Reuse</td><td>Wrote one guide for people and AI tools, then checked and fixed what a new AI built from it.</td><td>A new Claude Code agent built Connect Instagram from the guide alone.</td></tr>
<tr><td><b>If&nbsp;shipped</b></td><td colspan="2">Turn it on for half of new users (an A/B test), watch the numbers for a few weeks, then keep it or change it.</td></tr>
</table>

<br><br>

## Repo structure and running locally

```
tokens/            color, type and spacing values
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
