# Components guide

How to build a new respond.io onboarding screen with the parts in this repo, for people and for AI tools. Read **Rules** first. Then pick parts from **Components**. Every part is also in [Storybook](https://harbor-k.github.io/respondio-onboarding/), with its states.

## Rules

1. **Only use parts from `components/`.** Import them from `components/index.js`:
   ```jsx
   import { SettingsLayout, RequirementChecklist, SetupAlert } from '../../components';
   ```
   That import also loads the tokens and the styles. Don't import from the files inside `components/`.
2. **No new styles in a screen.** No CSS file, no `style={...}`, no hex colours, no new class names. The only class names a screen may use are the layout classes below.
3. **Layout classes** (already in `components/styles.css`):

   | Class | Use it for |
   |---|---|
   | `rio-flow` | The column of blocks inside a settings page (24px gap). Wrap the whole page content in it. |
   | `rio-flow__path` | One line that says what is being connected, with a "Change" button at the end. Put the text in a `<span>`. |
   | `rio-question` | A block with a question title, the answers and a hint. |
   | `rio-question__title` | The question or block title (an `<h2>`). |
   | `rio-question__hint` | One grey line under a block. |
   | `rio-answers` | A grid of ChannelCard answers. |
   | `rio-alert__facts` | Inside `SetupAlert`: what was connected, as `<dl>` with `<div><dt>…</dt><dd>…</dd></div>` rows. |
   | `rio-alert__done` | Inside `SetupAlert`: a `<ul>` of finished steps, each `<li>` starting with `<Icon name="check" />`. |
   | `rio-path__good` | Green text for a good value, such as "Ready for messages". |

4. **If a part is missing, don't build it in the screen.** Use the closest part and write down what's missing (an AI tool: list it in your answer). Then [open a "New component" issue](https://github.com/Harbor-K/respondio-onboarding/issues/new/choose).
5. **Words.** Plain words a new user knows. Meta's or Instagram's product names go in small grey text, for example "Meta calls this Coexistence". One primary button per screen.
6. **Tokens** are for library work (new components, stories), never for screens. Colour `--rio-color-*`, spacing `--rio-space-1` to `--rio-space-10` (4px steps), radius `--rio-radius-md` (8px), type `--rio-font-size-*`. All in `tokens/tokens.css`.
7. **A screen on its own.** A screen in `screens/` that isn't part of the Task 2 flow sends Back and every exit to the list of screens: `window.location.assign('../')`. Keep its copy in constants at the top of its file. Keep `index.html` as it is, with `<div id="root">`: the library removes the browser's page margin around the app.
8. **Outside windows you can't mock** (Instagram, Facebook…). While the window is open, show `SetupAlert tone="info"` with a Cancel. For reviewers, also show `SetupAlert tone="warning"` titled "Prototype: …" with two buttons, "It works" and "It fails", and support `?outcome=success` or `?outcome=fail` in the address, as the WhatsApp prototype does.
9. **Events.** `track(name, props)` (from `components/index.js`) logs an analytics event to the console. Reuse `channel_connected` and `channel_connect_failed` with a `channel_type`; name new events `<channel>_<what happened>`, such as `instagram_signin_started`.
10. **Check before you hand off.** Run `npm run check:screen -- screens/<folder>`. It checks the parts, styles, lint and build. Then make sure the screen works at 1440px and 390px wide.

## Components

Each part: what it's for, when not to use it, its props and states, and an example. Required props are **bold**.

### SettingsLayout · template

**For:** every page inside Workspace settings, such as connecting a channel. It draws the app frame, the settings menu, and a header with a back arrow, icon, title and description. On a phone the menu is hidden and the back arrow moves to the top bar, which reads "← Settings".
**Not for:** pages outside settings, such as the Inbox or the onboarding checklist. Use `AppLayout`.
**Props:** **`title`** · `description` · `icon` (an `Icon` name; keep the default `'clipboard'` on channel pages, as respond.io does) · `onBack` · `onChecklist` (the "Onboarding checklist" button in the top banner) · `onNavigate(label)` · **`children`**
**States:** computer (settings menu, back arrow by the title), phone (menu hidden, "← Settings" in the top bar)

```jsx
<SettingsLayout title="Connect Messenger" description="Check 1 thing, then sign in with Facebook." onBack={goBack}>
  <div className="rio-flow">…</div>
</SettingsLayout>
```

### AppLayout · template

**For:** a full-app page outside settings: icon rail, trial banner, content.
**Not for:** settings pages (use `SettingsLayout`, which already includes it).
**Props:** `active` (rail item, e.g. `'Inbox'`) · `onboardingDone` · `onChecklist` (also the Onboarding item in the rail and tab bar) · `onNavigate(label)` · `topBarTitle` · `onTopBarBack` · `topBarAction` (`'workspace'` · `'search'`) · **`children`**
**States:** computer (rail and trial banner), phone (top bar and tab bar)
**On a phone** (640px wide or less) it switches to respond.io's phone layout by itself: `MobileTopBar` on top (the page name, which is `active` unless you pass `topBarTitle`), the content, and `TabBar` at the bottom. The rail, trial banner and chat button are hidden. You don't need to do anything in a screen for this.

```jsx
<AppLayout active="Inbox" onChecklist={openChecklist}>…</AppLayout>
```

### Button · atom

**For:** every action. `primary` for the one main action on a screen; `secondary` (outlined) on cards and for a second choice; `tertiary` (text only) for "Back", "Change", "Later".
**Not for:** links to other sites (use an `<a>`), or two primary buttons side by side.
**Props:** `variant` (`'primary'` · `'secondary'` · `'tertiary'`) · `size` (`'sm'` 28px · `'md'` 32px · `'lg'` 44px) · `icon` · `fullWidth` · `loading` (spinner, blocks clicks) · `disabled` · `onClick` · `children`
**States:** default, hover, focus, pressed, loading, disabled

```jsx
<Button onClick={start}>Continue to Facebook</Button>
<Button variant="tertiary" onClick={goBack}>Back</Button>
```

### Badge · atom

**For:** a short label: "Recommended", "Connected", "New", "Popular".
**Not for:** sentences, or anything you can click.
**Props:** `tone` (`'info'` · `'success'` · `'warning'` · `'danger'` · `'neutral'`) · `icon` · `children`
**States:** none, it doesn't react to the mouse. Tones: info, success, warning, danger, neutral.

```jsx
<Badge tone="success" icon="check">Connected</Badge>
```

### Icon · atom

**For:** one icon, 16px by default.
**Not for:** channel logos (use `ChannelIcon`).
**Props:** **`name`** · `size` · `label` (only if the icon means something on its own; without it the icon is hidden from screen readers)
**States:** none
**Names you'll need:** `check`, `check-circle`, `close`, `info`, `alert`, `arrow-left`, `chevron-down`, `chevron-right`, `external`, `play`, `refresh`, `lock`, `mobile`, `message`, `inbox`, `settings`, `search`, `link`, `clipboard`. The full list is in Storybook under Atoms › Icon.

```jsx
<Icon name="info" />
<Icon name="alert" size={20} label="Warning" />
```

### ChannelIcon · atom

**For:** a channel's logo.
**Not for:** UI icons (use `Icon`).
**Props:** **`channel`** (`'whatsapp'` · `'instagram'` · `'messenger'` · `'tiktok'` · `'telegram'` · `'line'` · `'viber'` · `'wechat'` · `'sms'` · `'email'` · `'calls'` · `'custom'` · `'meta'`) · `size` (`'sm'` 28px · `'md'` 48px · `'lg'` 128px) · `disc`
**States:** none. Sizes: sm, md, lg, and on a disc.

```jsx
<ChannelIcon channel="instagram" />
<ChannelIcon channel="whatsapp" size="sm" disc />
```

### Checkbox · atom

**For:** one thing the user confirms, with an optional line under it.
**Not for:** a list of checks before a step (use `RequirementChecklist`, which is built from Checkboxes), or picking an answer (use `ChannelCard` with `selectable`).
**Props:** **`label`** · `description` · **`checked`** · **`onChange(checked)`** · `disabled`
**States:** unchecked, hover, focus, checked, disabled

```jsx
<Checkbox label="My phone with this number is with me" description="The code comes by SMS." checked={ready} onChange={setReady} />
```

### ChannelCard · molecule

**For:** a channel in a list with a Connect button, or one answer to a question (`selectable`).
**Not for:** anything that isn't a channel or an answer.
**Props:** **`name`** · **`description`** · **`channel`** · `badge` · `badgeTone` · `badgeIcon` · `status` (`'idle'` · `'recommended'` · `'connected'` · `'disabled'`) · `actionLabel` · `onAction` · `selectable` · `multiple` (checkbox instead of radio) · `compact` (one line) · `group` · `checked` · `onSelect`
**States:** default, hover, recommended, connected, disabled, selectable, selected, focus

```jsx
<ChannelCard name="Telegram" channel="telegram" description="Reply to Telegram messages from respond.io." onAction={connect} />
```

### RequirementChecklist · organism

**For:** the checks before an outside sign-in, such as Meta's. The start button stays locked until every item is ticked. Each item that isn't ticked shows its fix.
**Not for:** settings forms, or more than about 4 items. Put rare cases in `notes`.
**Props:** **`items`** (`{ id, label, fix }[]`) · `title` (default "Before you connect") · `intro` (pass `''` to hide it) · `defaultChecked` · `startLabel` (default "Continue to Meta") · `loading` · `onChange(ids)` · `onStart` · `onBack` · `notes` (folded under "Good to know") · `whatHappens` (numbered "What happens next")
**States:** empty, partial, all checked, loading, with notes

```jsx
<RequirementChecklist
  title="Check 1 thing before you connect"
  intro=""
  items={[{ id: 'admin', label: 'I’m an admin of my business’s Facebook Page', fix: 'Ask the Page owner to make you an admin first.' }]}
  whatHappens={['Facebook’s window opens. Sign in and pick your Page.']}
  startLabel="Continue to Facebook"
  onStart={start}
  onBack={goBack}
/>
```

### SetupAlert · molecule

**For:** the result of a step: what happened, why, and what to do next. Errors are announced to screen readers.
**Not for:** tips before a step (use `RequirementChecklist`'s `whatHappens`), or long text.
**Props:** `tone` (`'error'` · `'success'` · `'info'` · `'warning'`) · **`title`** · `reason` · `steps` (numbered next steps) · `actionLabel` · `onAction` · `secondaryLabel` · `onSecondary` · `children` (extra detail, such as what was connected)
**States:** error (one reason, one button), success, success with details, info, warning

```jsx
<SetupAlert tone="error" title="Messenger isn’t connected yet" reason="You aren’t an admin of this Page." actionLabel="Try again" onAction={start} />
```

### MetaWindow · organism (mock)

**For:** a click-through mock of Meta's WhatsApp sign-up pop-up in the prototype. It shows a WhatsApp phone number.
**Not for:** other sign-ins. There is no mock for other apps yet: use `SetupAlert` with `tone="info"` while the outside window is open.
**Props:** **`open`** · `outcome` (`'success'` · `'fail'`) · **`onFinish(outcome)`** · **`onClose`**. Wrap it in `<div className="rio-scope">` when it sits outside a layout.
**States:** closed; step 1 (Continue); step 2 (SMS code, Finish). Without `outcome`, the reviewer picks "It finishes" or "It fails".

```jsx
<div className="rio-scope">
  <MetaWindow open={open} outcome={outcome} onFinish={(result) => setStep(result === 'success' ? 'connected' : 'failed')} onClose={() => setOpen(false)} />
</div>
```

### Parts inside the layouts

A new screen rarely needs these. The layouts and the onboarding page already use them.

#### ProgressBar · atom

**For:** steps done, with a count, such as "1 of 4" on the onboarding checklist.
**Not for:** waiting for something to load (use `Button`'s `loading`).
**Props:** **`value`** · **`max`** · `label` (name for screen readers, default "Onboarding progress")
**States:** not started, in progress, complete

```jsx
<ProgressBar value={1} max={4} />
```

#### ChecklistTask · molecule

**For:** one task on the "Let's get started" checklist: a row that opens to show what to do.
**Not for:** the checks before a sign-in (use `RequirementChecklist`).
**Props:** **`title`** · `done` · `open` · `tag` (`{ label, tone }`, such as "Start here") · `onToggle` · `children` (shown when open)
**States:** closed, open, done, with "Start here", with "Next"

```jsx
<ChecklistTask title="Connect Channels to unify messaging and calls" tag={{ label: 'Start here', tone: 'success' }} open={open} onToggle={toggle}>…</ChecklistTask>
```

#### NavItem · molecule

**For:** one link in the Workspace settings menu: icon, label and an optional "New" badge.
**Not for:** the main menu (`NavRail` and `TabBar` draw their own items).
**Props:** **`icon`** · **`label`** · `active` · `badge` · `href` · `onClick`
**States:** default, active, with badge

```jsx
<NavItem icon="phone" label="Calls" badge="New" />
```

#### NavRail · organism

**For:** the app's main menu, down the left side on a computer.
**Not for:** phones (use `TabBar`) or the settings menu (use `SettingsSidebar`). `AppLayout` already draws it.
**Props:** `active` · `onboardingDone` (0 to 4) · `workspaceInitial` · `onNavigate(label)`
**States:** an active item (blue bar), Onboarding active (purple bar), onboarding progress from 0 to 4

```jsx
<NavRail active="Inbox" onboardingDone={1} onNavigate={go} />
```

#### TabBar · organism

**For:** the app's main menu at the bottom of a phone screen: seven tabs, as in respond.io.
**Not for:** computers (use `NavRail`). `AppLayout` shows it by itself on screens 640px wide or less.
**Props:** `active` · `onNavigate(label)`
**States:** Onboarding active (filled blue square), another tab active (blue icon and bar), none active

```jsx
<TabBar active="Settings" onNavigate={go} />
```

#### MobileTopBar · organism

**For:** the top bar on a phone: the page name, then the workspace button or search.
**Not for:** computers (the trial banner is there). `AppLayout` shows it by itself on phones.
**Props:** **`title`** · `onBack` (adds a back arrow) · `action` (`'workspace'` · `'search'`) · `workspace`
**States:** with the workspace button; inside settings ("← Settings" and search)

```jsx
<MobileTopBar title="Settings" action="search" onBack={goBack} />
```

#### TrialBanner · organism

**For:** the trial message across the top of the app, with "Onboarding checklist" and "Upgrade now".
**Not for:** any other message (use `SetupAlert`). Hidden on phones, as in the app.
**Props:** **`daysLeft`** · **`endDate`** · `onChecklist`
**States:** default; with a prototype control in it (see `BannerSlot`)

```jsx
<TrialBanner daysLeft={5} endDate="Dec 09, 2026" onChecklist={openChecklist} />
```

#### SettingsSidebar · organism

**For:** the Workspace settings menu on the left of a settings page.
**Not for:** pages outside settings. `SettingsLayout` already draws it, and hides it on screens 860px wide or less.
**Props:** `active` (default `'Channels'`)
**States:** one item active

```jsx
<SettingsSidebar active="Channels" />
```

#### BannerSlot · context

**For:** a prototype-only control, such as the Before / After switch, shown inside the trial banner.
**Not for:** real product content.
**Props:** `value` (the control to show)
**States:** empty (the banner looks like the app); filled (the control shows, alone in a thin bar on phones)

```jsx
<BannerSlot.Provider value={<VersionSwitch />}>…</BannerSlot.Provider>
```

### pages/

Finished screens, such as `ConnectWhatsAppPage`. Copy their patterns. Don't put one page inside another.

## A whole step, from start to finish

Connect WhatsApp (`components/pages/ConnectWhatsAppPage.jsx`) has this shape: check → outside sign-in → result.

```jsx
const [step, setStep] = useState('check'); // 'check' | 'waiting' | 'failed' | 'connected'

<SettingsLayout title="Connect Messenger" description="…" onBack={goBack}>
  <div className="rio-flow">
    {step === 'check' && <RequirementChecklist items={ITEMS} onStart={() => setStep('waiting')} onBack={goBack} />}
    {step === 'waiting' && <SetupAlert tone="info" title="Facebook’s window is open" reason="Finish there. This page updates when you’re done." />}
    {step === 'failed' && <SetupAlert tone="error" title="…" reason="…" actionLabel="Try again" onAction={() => setStep('waiting')} />}
    {step === 'connected' && <SetupAlert tone="success" title="…" actionLabel="Send a test message" onAction={openInbox} />}
  </div>
</SettingsLayout>
```
