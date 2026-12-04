import { fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { NavRail } from '../../components/organisms/NavRail';
import { TrialBanner } from '../../components/organisms/TrialBanner';
import { SettingsSidebar } from '../../components/organisms/SettingsSidebar';
import { MetaWindow } from '../../components/organisms/MetaWindow';
import '../../components/styles.css';

const meta = preview.meta({ title: 'Organisms/App frame', parameters: { layout: 'fullscreen' } });

export const NavigationRail = meta.story({
  render: () => <div className="rio-scope" style={{ height: 640, display: 'flex' }}><NavRail active="Settings" /></div>,
});
export const TrialBannerBar = meta.story({
  name: 'Trial banner',
  render: () => <div className="rio-scope"><TrialBanner daysLeft={5} endDate="Dec 09, 2026" /></div>,
});
export const SettingsMenu = meta.story({
  render: () => <div className="rio-scope" style={{ height: 640, display: 'flex' }}><SettingsSidebar active="Channels" /></div>,
});
export const MetaSignUpWindow = meta.story({
  name: 'Meta window (prototype stand-in)',
  render: () => <div className="rio-scope" style={{ height: 480 }}><MetaWindow open onFinish={fn()} onClose={fn()} /></div>,
});
