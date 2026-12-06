# Changelog

Changes to `tokens/` and `components/`. Versions follow [semantic versioning](https://semver.org): patch for fixes, minor for new props or components, major for changes that break existing screens.

## 1.2.0 · 7 Dec 2026

Iteration 1, from the usability test with two people (README, Task 2).

- ConnectWhatsAppPage: both ways to connect sit side by side with the same three lines (number, old chats, phone app). The answer marks one "Recommended" and says which answer it came from. The answers are one-line ChannelCards.
- RequirementChecklist: new props `notes` (folded "Good to know") and `whatHappens` ("What happens next"). Fixes show without the "Not yet?" prefix. The WhatsApp checks are now two plain-words items; version, Business Agent and the 14-day rule moved to "Good to know".
- SetupAlert: new `children` for extra detail. The connected result shows the number, the way, the status and what was done.
- InboxPage: a note says what the test message is for and that customer messages arrive in the Inbox.
- Storybook: Pages/After shows the same four steps as Pages/Before; the other states are still tested but hidden from the sidebar.
- Meta's pop-up mock is unchanged: it's Meta's, so respond.io can't change it.
- Docs: the component guide (`docs/components.md`) and the Task 3 prompt and fixes (`docs/prompt.md`).
- Docs: every part in the guide now has what it's for, when not to use it, props, states and an example. `AGENTS.md` (and `CLAUDE.md`) send AI tools to the guide and to `npm run check:screen`.
- Phones now look like respond.io's phone app (checked at 375px on 6 Dec 2026): new `MobileTopBar` (page name, then workspace or search; "← Settings" inside settings) and `TabBar` (seven tabs at the bottom). `AppLayout` swaps to them on screens 640px wide or less and hides the rail, trial banner and chat button. New `AppLayout` props: `topBarTitle`, `onTopBarBack`, `topBarAction`. The Onboarding item in the rail and tab bar now opens the checklist when `onChecklist` is set.
- OnboardingPage: on phones, respond.io's "Web app recommended" note above the checklist. InboxPage: the hint says "in the main menu", which fits both the rail and the tab bar.
- Tokens: `--rio-color-surface-page`, `--rio-color-nav-active`, `--rio-color-text-bright`, `--rio-size-top-bar`, `--rio-size-tab-bar`. Icon: `check-all`.
- Fixes: Meta's pop-up now dims the whole screen and sits in the middle on desktop (it was held to 720px). Checklist rows grow when a long title wraps on a phone. Screens no longer get the browser's white 8px page margin; the library removes it, so `index.html` needs no style of its own. The Before WhatsApp page stacks on phones.
- Tools: `npm run check:screen` checks a screen against the guide's rules (parts, class names, no new styles, nothing changed outside its folder, lint, build).

## 1.1.0

Prototype screens now match the live app (checked side by side on 5 Dec 2026).

- Icon: uses respond.io's own glyphs (`components/atoms/rio-glyphs.js`); old short names still work.
- NavRail: real order and icons, purple Onboarding item with its small progress bar, bold blue Settings when active, search/help/notifications/profile/logo at the bottom. New prop `onboardingDone`.
- TrialBanner, SettingsSidebar, SettingsLayout header, ChecklistTask, ChannelCard, ChannelIcon: sizes, colours and icons as in the app. ChannelIcon gets `size="lg"` and `disc`; ChannelCard gets `badgeIcon`.
- OnboardingPage: greeting with the name, channel picture, Lifecycle / AI Agents / Invite content, Resources icons.
- New page: BeforeWhatsAppPage (today's WhatsApp connect page). Before now goes checklist → catalog → WhatsApp page → Meta → result.
- Prototype: the Before / After switch sits inside the trial banner instead of a bar above the app, so nothing is cut off. Both versions start on the same screen.
- Tokens: `--rio-color-onboarding`, `--rio-color-onboarding-progress`, `--rio-color-icon-muted`; `--rio-size-channel-icon` is 48px.

## 1.0.0

- Tokens matched to respond.io's dark theme.
- Atoms: Button, Badge, Checkbox, ProgressBar, Icon, ChannelIcon.
- Molecules: ChannelCard, SetupAlert, ChecklistTask, NavItem.
- Organisms: RequirementChecklist, NavRail, TrialBanner, SettingsSidebar, MetaWindow.
- Templates: AppLayout, SettingsLayout.
- Component guide: `docs/components.md`.
