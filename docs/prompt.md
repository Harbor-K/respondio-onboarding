# Prompt

The prompt used to build `screens/second-screen/` with an AI coding tool, and what I corrected afterwards (Task 3).

**Tool:** _to fill in: tool and model_
**Setup:** a fresh session with only this repository. It had no access to my earlier conversations, so everything it knew came from the repo and this prompt.
**Screen:** the onboarding checklist, redesigned so the first customer conversation is a task (Issue 2 in the README).

## Prompt

> _Status: draft, not yet run._

```text
You are adding a screen to this repository. Read docs/components.md first and follow it
exactly: it lists the components you may use, their props and states, the tokens, the layout
classes, and the rules for a new screen. Look at Storybook stories in stories/ if you need
to see a state rendered. Don't read or reuse components/pages/ as building blocks.

Build the screen in screens/second-screen/ (index.html and main.jsx already exist; replace
the placeholder in main.jsx).

The screen
respond.io's onboarding checklist ("Let's get started"), redesigned so a new user reaches a
first customer conversation before the setup tasks. Today the checklist has four setup tasks
(Connect Channels, Lifecycle, AI Agents, Invite teammates) and none of them is a conversation.

Show the moment right after the user has connected WhatsApp:
1. Page title "Hello! Let's get started." with progress: 1 of 3 done.
2. Three tasks, in this order:
   - "Connect a channel": done. When opened, it says WhatsApp is connected and offers to
     connect another channel.
   - "Reply to your first customer": open by default and the main action on the page.
     One line on why (answering a real chat is the fastest way to see respond.io work),
     a button that opens the Inbox, and a note that it takes about two minutes.
   - "Invite a teammate": not done, closed.
3. Below the tasks, a group labelled "When you're ready" with Lifecycle and AI Agents as
   optional tasks that don't count toward progress.
4. When the user clicks the Inbox button, mark the reply task done, update progress to
   2 of 3, and show a success message that says what happened and what to do next.

Constraints
- Use only the components and layout classes listed in docs/components.md. No new
  components, no CSS files, no <style>, no inline styles, no hex or pixel values.
- If something you need is missing, don't build it. Leave a TODO(component): comment
  and tell me what is missing.
- Use the AppLayout template with the Onboarding rail item active.
- It must work at 360px, 768px and 1280px wide and by keyboard only.

When you're done, run the checklist at the end of docs/components.md and report each item
as pass or fail, plus anything in the guide that was unclear or missing.
```

## What I corrected

> _To fill in after the run. For each correction: what the tool did, which rule it broke, and the fix._

| # | What the tool did | Rule it broke | Fix |
|---|---|---|---|
| 1 | | | |

## What I changed in the guide

> _To fill in: gaps in `docs/components.md` the run exposed, and how I closed them, so the next person doesn't hit them._
