import preview from '../../.storybook/preview';
import { AppLayout } from '../../components/templates/AppLayout';
import { SettingsLayout } from '../../components/templates/SettingsLayout';

const Slot = ({ label }) => (
  <div style={{ flex: 1, margin: 24, minHeight: 320, border: '1px dashed var(--rio-color-border-strong)', borderRadius: 8, display: 'grid', placeItems: 'center', color: 'var(--rio-color-text-muted)' }}>
    {label}
  </div>
);

const meta = preview.meta({ title: 'Templates/Layouts', parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '680px' } } } });

export const App = meta.story({ render: () => <AppLayout active="Onboarding"><Slot label="Page content" /></AppLayout> });
export const Settings = meta.story({
  render: () => (
    <SettingsLayout title="Channels" description="Manage your messaging channels and discover new ones." onBack={() => {}}>
      <Slot label="Settings page content" />
    </SettingsLayout>
  ),
});
