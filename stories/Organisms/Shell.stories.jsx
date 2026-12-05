import { expect, fn, within } from 'storybook/test';
import preview from '../../.storybook/preview';
import { NavRail } from '../../components/organisms/NavRail';
import { TrialBanner } from '../../components/organisms/TrialBanner';
import { SettingsSidebar } from '../../components/organisms/SettingsSidebar';
import { MetaWindow } from '../../components/organisms/MetaWindow';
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
