import { expect, fn, within } from 'storybook/test';
import preview from '../../.storybook/preview';
import { ChannelsPage } from '../../components/pages/ChannelsPage';
import { ConnectWhatsAppPage } from '../../components/pages/ConnectWhatsAppPage';
import { InboxPage } from '../../components/pages/InboxPage';
import { OnboardingPage } from '../../components/pages/OnboardingPage';

const meta = preview.meta({
  title: 'Pages/After',
  component: ConnectWhatsAppPage,
  args: { onExit: fn() },
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '680px' } } },
});

export const Checklist = meta.story({
  name: '1 · Checklist: Start here',
  render: () => <OnboardingPage guided onConnectChannel={fn()} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Start here')).toBeVisible();
    await expect(canvas.getAllByText('Next')).toHaveLength(3);
  },
});
export const Channels = meta.story({
  name: '2 · Where do customers message you now?',
  render: () => <ChannelsPage onConnect={fn()} onBack={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Where do customers message you now?' })).toBeVisible();
    await userEvent.click(canvas.getByRole('checkbox', { name: 'WhatsApp' }));
    await expect(canvas.getByRole('heading', { name: /Your apps/ })).toBeVisible();
  },
});
export const YourAppsFirst = meta.story({
  name: '2b · Your apps first',
  args: { onConnect: fn() },
  render: (args) => <ChannelsPage initialApps={['whatsapp', 'instagram']} onConnect={args.onConnect} onBack={fn()} />,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: /Other channels/ })).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(canvas.getByRole('button', { name: 'Connect WhatsApp' }));
    await expect(args.onConnect).toHaveBeenCalledWith('whatsapp');
  },
});
export const NotBuilt = meta.story({
  name: '2c · An app that isn’t built in the prototype',
  render: () => <ChannelsPage initialApps={['whatsapp', 'instagram']} onConnect={fn()} onBack={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Connect Instagram' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('Only WhatsApp is built');
  },
});
export const NoneYet = meta.story({
  name: '2d · None of these yet',
  render: () => <ChannelsPage onConnect={fn()} onBack={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'None of these yet' }));
    await expect(canvas.queryByRole('heading', { name: /Your apps/ })).toBeNull();
    await expect(canvas.getByRole('heading', { name: /All channels/ })).toBeVisible();
  },
});
export const OtherChannelsOpen = meta.story({
  name: '2e · Other channels open',
  render: () => <ChannelsPage initialApps={['whatsapp']} initialShowAll onConnect={fn()} onBack={fn()} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Other channels/ })).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('button', { name: 'Connect Telegram' })).toBeVisible();
  },
});
export const Question = meta.story({
  name: '3 · Do you reply from the WhatsApp Business app?',
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radiogroup')).toBeVisible();
    await expect(canvas.queryByRole('heading', { name: 'Other channels' })).toBeNull();
    await expect(canvas.getByText('Next: a short check, then Meta’s pop-up.')).toBeVisible();
  },
});
export const Recommendation = meta.story({
  name: '4 · Recommendation with the reason',
  args: { initialAnswer: 'app' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Recommended for you')).toBeVisible();
    await expect(canvas.getByText('Meta calls this Coexistence')).toBeVisible();
    await expect(canvas.getByText(/keeps everything as it is/)).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Use this instead' })).toBeVisible();
  },
});
export const RecommendationNewNumber = meta.story({ name: '4 · Recommendation (not on WhatsApp yet)', args: { initialAnswer: 'none' } });
export const Check = meta.story({
  name: '5 · Check before Meta',
  args: { initialStep: 'check', initialAnswer: 'app' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
  },
});
export const MetaOpen = meta.story({ name: '6 · Meta’s window (mock)', args: { initialStep: 'meta', initialAnswer: 'app' } });
export const Failed = meta.story({
  name: '7a · Failed',
  args: { initialStep: 'failed', initialAnswer: 'app' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('expired');
    await expect(canvas.getByRole('button', { name: 'Try again' })).toBeVisible();
  },
});
export const Connected = meta.story({
  name: '7b · Connected',
  args: { initialStep: 'connected', initialAnswer: 'app' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Send a test message' }));
    await expect(args.onExit).toHaveBeenCalledWith('inbox', true);
  },
});
export const Inbox = meta.story({
  name: '8 · First conversation in the Inbox',
  render: () => <InboxPage onBackToChecklist={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Reply'), 'Hello!');
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await expect(canvas.getByText('Your first conversation is done')).toBeVisible();
  },
});
export const ChecklistDone = meta.story({ name: '9 · Back on the checklist', render: () => <OnboardingPage guided channelConnected /> });

export const FullFlowFail = meta.story({
  name: 'Full flow (?outcome=fail, then try again)',
  args: { outcome: 'fail' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('radio', { name: /Yes, from the app on my phone/ }));
    await userEvent.click(canvas.getByRole('button', { name: 'Continue', exact: true }));
    for (const box of canvas.getAllByRole('checkbox')) await userEvent.click(box);
    await userEvent.click(canvas.getByRole('button', { name: 'Continue to Meta' }));
    await userEvent.click(within(body.getByRole('dialog')).getByRole('button', { name: 'Continue' }));
    await userEvent.click(within(body.getByRole('dialog')).getByRole('button', { name: 'Finish' }));
    await expect(canvas.getByRole('alert')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }));
    await expect(body.getByRole('dialog')).toBeVisible();
  },
});
