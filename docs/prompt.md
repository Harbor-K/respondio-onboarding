# Prompt

How `screens/second-screen/` (Connect Instagram) was built, and what I corrected afterwards (Task 3).

## Who built it

A new Claude Code agent session that started with no memory of how I built Task 2. It got the prompt below, the repo, and nothing else. Its first line says where the repo is, that packages are installed, and not to commit.

## Prompt

```text
You are working in the repo at /home/claude/respondio-onboarding (npm packages are already installed). Do not commit or push anything.

Build a second onboarding screen in this repo: Connect Instagram, in screens/second-screen/. Replace main.jsx there and keep index.html.

Read docs/components.md first and follow its rules. Use only the parts from components/ and the layout classes the guide lists. Don't add CSS, style= or new class names, and don't change anything outside screens/second-screen/.

The screen: a new user picked Instagram on the Channels page and clicked Connect. respond.io needs two things first: the Instagram account is a Business account, and "Allow access to messages" is turned on in the Instagram app's settings. Then the user signs in to Instagram in a new window and selects Allow.

Show the check before Instagram's sign-in, a state while Instagram's window is open, a failed result and a connected result. The prototype has no Instagram window, so give a reviewer a way to end the sign-in as a success or a failure, like ?outcome=success or ?outcome=fail.

When you're done, run npm run lint and npm run build. Then list every place where the guide didn't tell you what to do and you had to guess.
```

## What I checked

| Check | Result |
|---|---|
| Only my parts | `SettingsLayout`, `RequirementChecklist`, `SetupAlert` and `track`, all from `components/index.js`. One layout class, `rio-flow`. |
| No new styles | No CSS file, no `style=`, no hex colours, no new class names. |
| Works | `npm run lint` and `npm run build` pass. All 4 states work at 1440px and 390px, with no sideways scroll and no console errors. |
| Facts | The two things to check (a Business account, and "Allow access to messages") match [respond.io's Instagram help page](https://respond.io/help/channels/instagram). |

Run `npm run check:screen` to repeat the parts, styles, lint and build checks. I checked the screen sizes, console and facts by hand.

## What I corrected

**In the screen (1 fix).** The text "?outcome=success or ?outcome=fail" had 3 invisible characters in it, put there to stop the line from breaking. Anyone who copied it into the address bar would get a link that doesn't work. I removed them.

**In the guide (5 fixes).** I asked the agent to list every place where the guide didn't say what to do. It listed 15. I fixed the 5 that would trip up the next person:

1. Rule 2 forbade the class names that the `SetupAlert` example in Storybook uses for "what was connected". They're now in the layout class table (`rio-alert__facts`, `rio-alert__done`, `rio-path__good`).
2. A screen that stands on its own had nowhere to send Back and the other exits. Rule 7 now says: the list of screens. It also says where a screen's copy goes.
3. There was no rule for outside windows the prototype can't mock, such as Instagram's sign-in. Rule 8 now describes the waiting state, the "Prototype" box for reviewers, and `?outcome=`.
4. `track` wasn't in the guide. Rule 9 now explains it and how to name events.
5. `SettingsLayout`'s `icon` now says to keep the default on channel pages.

**In the library (1 fix, found later).** When I checked the screenshots again, the screen had a thin white frame around it. It was the browser's default page margin. The library didn't remove it, and Rule 2 forbids styles in a screen, so the AI had no way to fix it. The library now removes the margin for every screen, and the Task 2 screen no longer needs its own style for it. The AI did what the guide said: the gap was in my library, not in its screen.

**Left as they are.**
- The 3-second wait before `?outcome=` ends the sign-in.
- The example failure reason ("Allow wasn't selected"). It's an example, not taken from respond.io's error data.
- How "one primary button per screen" counts the banner's "Upgrade now".
- The guide's example skips `rio-flow__path` and `notes`, and that was fine here.

**Missing from the library.** A mock for outside sign-in windows, like `MetaWindow` but for any app. It's the next "New component" request.
