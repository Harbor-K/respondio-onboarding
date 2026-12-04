# Components guide

How to build a new respond.io onboarding screen with the components in this repo, without asking the author. Written for designers, engineers and AI coding tools.

Live references: [Storybook](https://harbor-k.github.io/respondio-onboarding/) shows every component and state. [`tokens/tokens.css`](../tokens/tokens.css) holds every colour, type, spacing, radius and size value.

---

## 1. Rules for every new screen

Follow these rules. A screen that breaks one is not done.

1. **Use only existing components.** Import them from `components/index.js`. Don't create a new component, and don't copy a component's markup to change it. If nothing fits, stop and [ask for a change](#5-when-nothing-fits).
2. **Use only tokens.** Every colour, font size, weight, spacing, radius and size comes from a `--rio-*` variable in `tokens/tokens.css`. No hex values, no `rgb()`, no pixel values in your screen.
3. **No new styles.** Don't add a `.css` file, a `<style>` tag, inline `style={{ … }}` or new class names. Layout comes from a template and the [layout classes](#3-layout-classes) listed below. Those are the only class names a screen may use directly.
4. **Don't use pages or mocks as building blocks.** `OnboardingPage`, `CatalogPage`, `ConnectWhatsAppPage`, `InboxPage`, `BeforeResultPage` and `MetaWindow` are finished Task 2 screens. Build your screen from the lower levels instead.
5. **One primary button per view.** Use `Button variant="primary"` for the single main action. Everything else is `secondary` or `tertiary`.
6. **Keep it accessible.** One `h1` per screen. Every icon-only control has a label. Don't remove focus rings. Put text on `--rio-color-bg`, `surface` or `surface-raised`: muted, primary and danger text fall below 4.5:1 contrast on `surface-hover`, and danger text also does on `surface-raised` (4.47:1).
7. **Write copy like respond.io.** Sentence case, short, plain words. A button label is a verb (`Connect`, `Reply now`), not `OK` or `Submit`.

### Where things live

```
tokens/tokens.css      every value (--rio-*)
components/index.js    import everything from here
components/atoms/      Button, Badge, Checkbox, ProgressBar, Icon, ChannelIcon
components/molecules/  ChannelCard, SetupAlert, ChecklistTask, NavItem
components/organisms/  RequirementChecklist, NavRail, TrialBanner, SettingsSidebar, MetaWindow
components/templates/  AppLayout, SettingsLayout
components/pages/      finished Task 2 screens (read them as examples, don't reuse them)
screens/<name>/        one folder per screen: index.html + main.jsx
```

### Starting a screen

A screen is a folder in `screens/` with an `index.html` and a `main.jsx`. Copy `screens/improved-step/index.html`, then:

```jsx
// screens/<name>/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppLayout, Button } from '../../components';

function Screen() {
  return (
    <AppLayout active="Onboarding">
      {/* your content */}
    </AppLayout>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><Screen /></StrictMode>);
```

Add the screen's `index.html` to `build.rollupOptions.input` in `vite.screens.config.js`, then run `npm run dev`.

Importing from `components/index.js` loads the tokens and styles. A screen without `AppLayout` must wrap its content in an element with the `rio-scope` class, for the font and text colour.

---

## 2. Tokens

Use the token that names the job, not the one with the closest value.

| Need | Token |
|---|---|
| Page background | `--rio-color-bg` |
| Panel, sidebar | `--rio-color-surface` |
| Card, checklist row | `--rio-color-surface-raised` |
| Body text and titles | `--rio-color-text` |
| Descriptions, helper text | `--rio-color-text-muted` |
| Main action, links, selected | `--rio-color-primary` |
| Done, connected | `--rio-color-success` (text) · `--rio-color-success-soft` (background) |
| Needs attention | `--rio-color-warning` · `--rio-color-warning-soft` |
| Failed | `--rio-color-danger` · `--rio-color-danger-soft` |
| Borders | `--rio-color-border` (default) · `--rio-color-border-selected` (selected) |
| Spacing | `--rio-space-1` (4px) to `--rio-space-10` (40px), on a 4px scale |
| Type | `--rio-font-size-xs` (12) · `sm` (14, body) · `md` (16, card titles) · `lg` (20, page title) · `xl` (24) |
| Radius | `--rio-radius-md` (8px) for almost everything; `lg` (12px) for dialogs |

Components already apply these. You only need tokens directly if a template or layout class doesn't cover your case, and in that case [ask for a change](#5-when-nothing-fits) first.

---

## 3. Layout classes

These are the only class names a screen may use directly. They are part of the component library and use tokens.

| Class | Use it for |
|---|---|
| `rio-onboarding` | The content area of an onboarding page inside `AppLayout`: main column plus an optional side column. |
| `rio-onboarding__main` | The main column (max 820px). Stacks its children with `--rio-space-4` between them. |
| `rio-onboarding__head` | The row with the page title on the left and progress on the right. |
| `rio-onboarding__title` | The page's `h1`. |
| `rio-onboarding__aside` | The optional side column (240px), for example "Resources". |
| `rio-onboarding__aside-title` | The side column's `h2`. |
| `rio-task__content` | The body of an open `ChecklistTask`: a short paragraph and one or two buttons, stacked. |
| `rio-visually-hidden` | Text for screen readers only. |

---

## 4. Components

Each entry says what the component is for, when not to use it, its props and states, and an example. Props marked * are required.

### Button · atom

**For:** every action a user can take.
**Not for:** going to another page inside a sentence (use a text link), or showing a status (use `Badge`).

| Prop | Values | Default | Notes |
|---|---|---|---|
| `variant` | `primary` · `secondary` · `tertiary` | `primary` | One primary per view. Secondary is outlined. Tertiary is text only, for Back or Skip. |
| `size` | `sm` (28px) · `md` (32px) · `lg` (44px) | `md` | `sm` inside cards and banners. `lg` for the main action on touch screens. |
| `icon` | an [Icon](#icon--atom) name | none | Shown before the label. |
| `fullWidth` | boolean | `false` | Stretches to the container. |
| `loading` | boolean | `false` | Shows a spinner and blocks clicks while an action runs. |
| `disabled` | boolean | `false` | Use with a visible reason nearby. |
| `onClick`, `type`, `aria-*` | | | Passed to the `<button>`. |

**States:** default, hover, focus, pressed, loading, disabled. `forceState` is for Storybook only; never set it on a screen.

```jsx
<Button onClick={openInbox}>Reply now</Button>
<Button variant="secondary" icon="plus">Connect another channel</Button>
<Button variant="tertiary" onClick={goBack}>Back</Button>
```

### Badge · atom

**For:** a short label on something: "Recommended", "Connected", "New", "2 min".
**Not for:** anything clickable, or a sentence. Longer messages go in `SetupAlert`.

| Prop | Values | Default |
|---|---|---|
| `tone` | `info` · `success` · `warning` · `danger` · `neutral` | `neutral` |
| `icon` | an Icon name | none |
| `children`* | one to three words | |

**States:** one per tone, with or without an icon.

```jsx
<Badge tone="success" icon="check">Connected</Badge>
<Badge tone="info">Recommended</Badge>
```

### ChannelCard · molecule

**For:** one messaging channel (WhatsApp, Messenger, Telegram …), either as a catalog card with a Connect or Manage button, or as one option in a single-choice question (`selectable`).
**Not for:** anything that isn't a channel. For a checklist step use `ChecklistTask`; for a yes/no item use `Checkbox`.

| Prop | Values | Default | Notes |
|---|---|---|---|
| `name`* | string | | "WhatsApp Business app" |
| `description`* | string | | One line. |
| `channel`* | `whatsapp` · `messenger` · `instagram` · `tiktok` · `telegram` · `viber` · `line` · `wechat` · `meta` · `email` · `sms` · `custom` · `calls` | | Picks the logo. |
| `badge` | string | none | Shown above the card's top edge. |
| `badgeTone` | `info` · `success` · `warning` · `neutral` | `success` | |
| `status` | `idle` · `recommended` · `connected` · `disabled` | `idle` | `recommended` makes the button primary; `connected` shows a Connected badge and "Manage". |
| `actionLabel` | string | "Connect" / "Manage" | |
| `onAction` | function | | Button click. |
| `selectable` | boolean | `false` | Whole card becomes a radio option. No button. |
| `group` | string | | Radio group name. Required when `selectable`. |
| `checked` | boolean | `false` | Selected option. |
| `onSelect` | function | | |

**States:** default, hover, focus, with badge, recommended, connected, disabled, selectable, selected.

```jsx
<ChannelCard name="WhatsApp" description="Reply to WhatsApp chats in respond.io." channel="whatsapp"
  status="connected" onAction={manage} />

<ChannelCard selectable group="how" checked={answer === 'app'} onSelect={() => setAnswer('app')}
  name="On the WhatsApp Business app" description="Keep your number and chats." channel="whatsapp" />
```

Lay several cards out in a `<ul>` with one card per `<li>`. In selectable mode, wrap the group in a `<fieldset>` with a `<legend>` that asks the question.

### RequirementChecklist · organism

**For:** a short list of things the user must confirm before a step that can fail (for example before Meta's pop-up). The start button stays locked until every item is ticked, and each unticked item shows a one-line fix.
**Not for:** the onboarding checklist of tasks (use `ChecklistTask` + `ProgressBar`), or a list the user only reads.

| Prop | Values | Default |
|---|---|---|
| `items`* | `{ id, label, fix }[]` | |
| `title` | string | "Before you connect" |
| `intro` | string | "Check each one. If something isn't ready yet, fix it first, then come back." |
| `defaultChecked` | ids | `[]` |
| `startLabel` | string | "Continue to Meta" |
| `loading` | boolean | `false` |
| `onChange` | `(checkedIds) => void` | |
| `onStart` | function | |
| `onBack` | function | none; shows a Back button when set |

**States:** none ticked, some ticked ("2 of 3 ready"), all ticked (start unlocks), loading.

```jsx
<RequirementChecklist
  title="Before you send"
  items={[
    { id: 'number', label: 'Your number can receive WhatsApp messages', fix: 'Open WhatsApp on that phone once.' },
    { id: 'contact', label: 'You have one contact to test with', fix: 'Ask a teammate to message you.' },
  ]}
  startLabel="Send test message"
  onStart={send}
/>
```

### SetupAlert · molecule

**For:** the result of a setup step: what happened, why, and what to do next. Errors use `role="alert"`; other tones use `role="status"`.
**Not for:** permanent page text, tips or marketing. Show it only after something happened.

| Prop | Values | Default | Notes |
|---|---|---|---|
| `tone` | `error` · `success` · `info` · `warning` | `info` | Only success uses the accent colour. |
| `title`* | string | | One-line result. |
| `reason` | string | | Why, in plain words. |
| `steps` | string[] | | Next steps, in order. |
| `actionLabel` / `onAction` | | | One primary action. |
| `secondaryLabel` / `onSecondary` | | | One secondary action. |

**States:** error, success, info, warning; with or without steps and actions.

```jsx
<SetupAlert tone="success" title="WhatsApp is connected"
  reason="New messages now arrive in your Inbox." actionLabel="Go to Inbox" onAction={openInbox} />
```

### ChecklistTask · molecule

**For:** one task on the onboarding checklist. The header opens and closes it; the body explains the task and holds its action.
**Not for:** a yes/no item (use `Checkbox`), or general accordions outside onboarding.

| Prop | Values | Default |
|---|---|---|
| `title`* | string | |
| `done` | boolean | `false` |
| `open` | boolean | `false` |
| `onToggle` | function | |
| `children` | content shown when open | |

**States:** closed, open, done, done and open. Keep one task open at a time; the screen owns that state.

```jsx
<ChecklistTask title="Reply to your first customer" open={open === 'reply'} onToggle={() => toggle('reply')}>
  <div className="rio-task__content">
    <p>Answer a real chat from your Inbox. It takes about two minutes.</p>
    <Button onClick={openInbox}>Open Inbox</Button>
  </div>
</ChecklistTask>
```

### ProgressBar · atom

**For:** progress through a fixed number of steps, shown as a bar and "1 of 4".
**Not for:** loading (use `Button loading`), or percentages without steps.

| Prop | Values | Default |
|---|---|---|
| `value`* | number done | |
| `max`* | total | |
| `label` | accessible name | "Onboarding progress" |

```jsx
<ProgressBar value={1} max={4} />
```

### Checkbox · atom

**For:** one statement the user confirms, with an optional one-line description.
**Not for:** choosing one of several options (use selectable `ChannelCard`). Inside `RequirementChecklist` it is already used for you.

| Prop | Values | Default |
|---|---|---|
| `label`* | string | |
| `description` | string | |
| `checked`* | boolean | |
| `onChange`* | `(checked) => void` | |
| `disabled` | boolean | `false` |

**States:** unchecked, checked, hover, focus, disabled.

```jsx
<Checkbox label="I have my phone with me" checked={ok} onChange={setOk} />
```

### Icon · atom

**For:** a line icon next to text or inside a button.
**Not for:** channel logos (use `ChannelIcon`).

| Prop | Values | Default |
|---|---|---|
| `name`* | `check` · `check-circle` · `chevron-down` · `chevron-up` · `chevron-left` · `chevron-right` · `info` · `alert` · `close` · `plus` · `search` · `phone` · `external` · `book` · `inbox` · `contacts` · `dashboard` · `broadcast` · `workflow` · `reports` · `settings` · `help` · `bell` · `menu` · `message` · `refresh` | |
| `size` | number (px) | `16` |
| `label` | string | none: decorative and hidden from screen readers. Set it when the icon is the only content. |

### ChannelIcon · atom

**For:** a channel's logo in a circle.
**Not for:** general icons (use `Icon`).

| Prop | Values | Default |
|---|---|---|
| `channel`* | same keys as `ChannelCard` | |
| `size` | `sm` (28px) · `md` (44px) | `md` |

The logo colours inside `ChannelIcon` are the channels' own brand colours. They are the only non-token colours a screen may show, and only through this component.

### AppLayout · template

**For:** every in-app screen. It draws the respond.io frame: icon rail on the left, trial banner on top, your content in the middle.
**Not for:** Workspace settings pages (use `SettingsLayout`, which adds the settings menu and page header).

| Prop | Values | Default |
|---|---|---|
| `active` | rail item: `Onboarding` · `Dashboard` · `Inbox` · `Contacts` · `Broadcasts` · `Workflows` · `Reports` · `Settings` | none |
| `onChecklist` | function, for the banner's "Onboarding checklist" button | |
| `children`* | the screen | |

```jsx
<AppLayout active="Onboarding">
  <div className="rio-onboarding">
    <main className="rio-onboarding__main">
      <header className="rio-onboarding__head">
        <h1 className="rio-onboarding__title">Hello! Let’s get started.</h1>
        <ProgressBar value={0} max={3} />
      </header>
      {/* ChecklistTask … */}
    </main>
  </div>
</AppLayout>
```

### SettingsLayout · template

**For:** a page inside Workspace settings. Props: `title`*, `description`, `onBack`, `onChecklist`, `children`*.

### Parts you don't use directly

`NavRail`, `TrialBanner`, `SettingsSidebar` and `NavItem` are already inside the templates. `MetaWindow` is a mock of Meta's pop-up for the Task 2 prototype only.

---

## 5. When nothing fits

If the screen needs something the components can't do (a new state, a new prop, a new component), don't build it into the screen.

- **Person:** open a GitHub issue with the "Component change" or "New component" template. Say what the screen needs and why an existing component doesn't cover it.
- **AI tool:** stop and report what is missing and which rule it would break. Build the rest of the screen without it, and leave a `TODO(component):` comment where it would go.

## 6. Check before you're done

- [ ] Every import comes from `components/index.js`.
- [ ] No new `.css` file, `<style>`, `style={{ }}` or class names outside [the layout list](#3-layout-classes).
- [ ] `grep -nE "#[0-9a-fA-F]{3,6}|rgb|[0-9]+px" screens/<name>/main.jsx` returns nothing.
- [ ] One `h1`, one primary button per view.
- [ ] Works at 360px, 768px and 1280px wide.
- [ ] Every interactive element can be reached and used with the keyboard.
