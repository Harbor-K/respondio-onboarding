import { expect, fn, within } from 'storybook/test';
import preview from '../../.storybook/preview';
import { NavRail } from '../../components/organisms/NavRail';
import { TrialBanner } from '../../components/organisms/TrialBanner';
import { SettingsSidebar } from '../../components/organisms/SettingsSidebar';
import { MetaWindow } from '../../components/organisms/MetaWindow';
import { MobileTopBar } from '../../components/organisms/MobileTopBar';
import { TabBar } from '../../components/organisms/TabBar';
import '../../components/styles.css';

const meta = preview.meta({ title: 'Organisms/App frame', parameters: { layout: 'fullscreen' } });

export const NavigationRail = meta.story({
  render: () => <div className="rio-scope" style={{ height: 905, display: 'flex' }}><NavRail active="Settings" /></div>,
});
export const NavigationRailOnboarding = meta.story({
  name: 'Navigation rail (Onboarding, 1 of 4 done)',
  render: () => <div className="rio-scope" style={{ height: 905, display: 'flex' }}><NavRail active="Onboarding" onboardingDone={1} /></div>,
});
export const TrialBannerBar = meta.story({
  name: 'Trial banner',
  render: () => <div className="rio-scope"><TrialBanner daysLeft={5} endDate="Dec 09, 2026" /></div>,
});
export const SettingsMenu = meta.story({
  render: () => <div className="rio-scope" style={{ height: 640, display: 'flex' }}><SettingsSidebar active="Channels" /></div>,
});
// A mock of Meta's pop-up. It's Meta's screen, not respond.io's, so it isn't one of the core five.
export const MetaSignUpWindow = meta.story({
  name: 'Meta window (mock)',
  render: () => <div className="rio-scope" style={{ height: 520 }}><MetaWindow open onFinish={fn()} onClose={fn()} /></div>,
});
export const MetaSignUpWindowChoice = meta.story({
  name: 'Meta window (mock, no ?outcome: reviewer picks)',
  render: () => <div className="rio-scope" style={{ height: 620 }}><MetaWindow open onFinish={fn()} onClose={fn()} /></div>,
  play: async ({ canvasElement, userEvent }) => {
    const dialog = within(canvasElement.ownerDocument.body).getByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Continue' }));
    await userEvent.click(within(dialog).getByRole('button', { name: 'Finish' }));
    await expect(within(dialog).getByRole('button', { name: 'It fails' })).toBeVisible();
  },
});

// Phones (640px wide or less): the top bar and the tab bar replace the rail and the trial banner,
// as in respond.io's app at 375px wide.
const phone = (Story) => <div className="rio-scope" style={{ width: 375 }}><Story /></div>;

export const PhoneTopBar = meta.story({
  name: 'Phone top bar',
  decorators: [phone],
  render: () => <MobileTopBar title="Onboarding" />,
});
export const PhoneTopBarSettings = meta.story({
  name: 'Phone top bar (inside settings)',
  decorators: [phone],
  args: { onBack: fn() },
  render: (args) => <MobileTopBar title="Settings" action="search" onBack={args.onBack} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Settings' }));
    await expect(args.onBack).toHaveBeenCalled();
  },
});
export const PhoneTabBar = meta.story({
  name: 'Phone tab bar (Onboarding)',
  decorators: [phone],
  args: { onNavigate: fn() },
  render: (args) => <TabBar active="Onboarding" onNavigate={args.onNavigate} />,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('link', { name: 'Onboarding' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(canvas.getByRole('link', { name: 'Inbox' }));
    await expect(args.onNavigate).toHaveBeenCalledWith('Inbox');
  },
});
export const PhoneTabBarSettings = meta.story({
  name: 'Phone tab bar (Settings)',
  decorators: [phone],
  render: () => <TabBar active="Settings" />,
});
