# Components

Components for the improved "connect WhatsApp" step (Issue 1 fix), organised by **atomic design** and matched to respond.io's dark theme. Every component uses only the values in `tokens/tokens.css`, and every one has stories in `stories/`.

```
atoms/       Button, Badge, Checkbox, ChannelIcon, Icon, ProgressBar
molecules/   ChannelCard, SetupAlert, ChecklistTask, NavItem
organisms/   RequirementChecklist, NavRail, TrialBanner (+ BannerSlot), SettingsSidebar, MetaWindow (mock of Meta's pop-up)
templates/   AppLayout, SettingsLayout
pages/       OnboardingPage (both), CatalogPage (before), BeforeWhatsAppPage (before), BeforeResultPage (before), ChannelsPage (after), ConnectWhatsAppPage (after), InboxPage (after)
styles.css   styles for all levels (imports tokens/tokens.css)
data.js      respond.io's catalog copy, the answers to both questions, the two paths and their checks
analytics.js track(event, props): logs measurement events to the console
index.js     exports everything
```

## The five core components

| Component | Level | What it does | States in Storybook |
|---|---|---|---|
| `Button` | atom | Every action | primary, hover, focus, pressed, secondary, tertiary, small, large, loading, disabled |
| `Badge` | atom | Short labels: "Recommended", "Connected" | info, success, warning, danger, neutral, with icon |
| `ChannelCard` | molecule | A channel in the catalog, or (selectable) one answer: a checkbox line for "Where do customers message you now?" or a one-line radio for "Do you reply to customers from the WhatsApp Business app now?" | default, hover, badge, recommended, connected, disabled, selectable, selected, focus, answer, answer checked, answer focus |
| `RequirementChecklist` | organism | The checks for the chosen path; each unchecked item shows a one-line fix. Optional "Good to know" (folded) and "What happens next" | empty, partial, all checked, loading, new-number path, with notes |
| `SetupAlert` | molecule | The result after Meta's step; can hold extra detail, such as what was connected | error (one reason, one button), success, success with details, info, warning |

No new component was added for the questions: their answers are ChannelCard's selectable states. Checkbox is an atom inside RequirementChecklist. The other parts (icons, the app frame, the Meta mock) make the screens read like the real product.

## Use

```jsx
import { ConnectWhatsAppPage } from '../components';
```

Standalone components need a parent with the `rio-scope` class for the font and text colour. Pages bring their own frame.
