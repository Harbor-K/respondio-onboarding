# Components

Components for the improved "connect WhatsApp" step (Issue 1 fix), organised by **atomic design** and matched to respond.io's dark theme. Every component uses only the values in `tokens/tokens.css`, and every one has stories in `stories/`.

```
atoms/       Button, Badge, Checkbox, ChannelIcon, Icon, ProgressBar
molecules/   PathOption, StepProgress, SetupAlert, ChannelCard, ChecklistTask, NavItem
organisms/   PathPicker, RequirementChecklist, NavRail, TrialBanner, SettingsSidebar, MetaWindow
templates/   AppLayout, SettingsLayout
pages/       OnboardingPage, CatalogPage (before), BeforeResultPage (before), ConnectWhatsAppPage (after)
styles.css   styles for all levels (imports tokens/tokens.css)
data.js      illustrative copy and the WhatsApp requirements for each path
index.js     exports everything
```

## The five core components

| Component | Level | What it does | States in Storybook |
|---|---|---|---|
| `Button` | atom | Every action | primary, hover, focus, pressed, secondary, tertiary, small, large, loading, disabled |
| `Checkbox` | atom | A requirement the user confirms | unchecked, hover, focus, checked, disabled |
| `PathOption` | molecule | One answer to "How do you use WhatsApp today?" | default, hover, focus, selected, recommended |
| `StepProgress` | molecule | Where the user is in the three steps | first, second, failed, completed |
| `SetupAlert` | molecule | The result after Meta's step | error, success, info, warning |

The other parts (badges, icons, the app frame) make the screens read like the real product.

## Use

```jsx
import { ConnectWhatsAppPage } from '../components';
```

Standalone components need a parent with the `rio-scope` class for the font and text colour. Pages bring their own frame.
