# Changelog

Changes to `tokens/` and `components/`. Versions follow [semantic versioning](https://semver.org): patch for fixes, minor for new props or components, major for changes that break existing screens.

## 1.1.0 · unreleased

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
