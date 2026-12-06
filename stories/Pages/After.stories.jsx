import { expect, fn, within } from 'storybook/test';
import preview from '../../.storybook/preview';
import { ChannelsPage } from '../../components/pages/ChannelsPage';
import { ConnectWhatsAppPage } from '../../components/pages/ConnectWhatsAppPage';
import { InboxPage } from '../../components/pages/InboxPage';
import { OnboardingPage } from '../../components/pages/OnboardingPage';

// After, with Iteration 1 (the changes from the usability test). The sidebar shows the same
// four steps as Pages/Before. The other states are still tested and shown in "Issue 1 fix",
// but hidden from the sidebar.
const meta = preview.meta({
  title: 'Pages/After',
  component: ConnectWhatsAppPage,
  args: { onExit: fn() },
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '680px' } } },
});
const hidden = ['!dev', '!autodocs'];

export const Checklist = meta.story({
  name: '1 · Onboarding checklist',
  render: () => <OnboardingPage guided onConnectChannel={fn()} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Start here')).toBeVisible();
    await expect(canvas.getAllByText('Next')).toHaveLength(3);
  },
});
export const Channels = meta.story({
  name: '2 · Channels',
  render: () => <ChannelsPage onConnect={fn()} onBack={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Where do customers message you now?' })).toBeVisible();
    await userEvent.click(canvas.getByRole('checkbox', { name: 'WhatsApp' }));
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Instagram' }));
    await expect(canvas.getByRole('heading', { name: /Your apps/ })).toBeVisible();
  },
});
export const ConnectWhatsApp = meta.story({
  name: '3 · Connect WhatsApp',
  args: { initialAnswer: 'app' },
  play: async ({ canvas }) => {
    const recommended = within(canvas.getByRole('article', { name: 'Keep using the app' }));
    await expect(recommended.getByText('Recommended')).toBeVisible();
    await expect(recommended.getByText('Because you said “Yes, I reply from the app”')).toBeVisible();
    await expect(canvas.getAllByRole('button', { name: 'Connect this way' })).toHaveLength(2);
    await expect(canvas.getByText('Meta calls this Coexistence')).toBeVisible();
  },
});
export const AfterMeta = meta.story({
  name: '4 · After Meta’s pop-up',
  args: { initialStep: 'connected', initialAnswer: 'app' },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Ready for messages');
    await userEvent.click(canvas.getByRole('button', { name: 'Send a test message' }));
    await expect(args.onExit).toHaveBeenCalledWith('inbox', true);
  },
});

// Hidden from the sidebar: more states of the same steps.
export const YourAppsFirst = meta.story({
  name: 'Your apps first',
  tags: hidden,
  args: { onConnect: fn() },
  render: (args) => <ChannelsPage initialApps={['whatsapp', 'instagram']} onConnect={args.onConnect} onBack={fn()} />,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: /Other channels/ })).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(canvas.getByRole('button', { name: 'Connect WhatsApp' }));
    await expect(args.onConnect).toHaveBeenCalledWith('whatsapp');
  },
});
export const NotBuilt = meta.story({
  name: 'An app that isn’t built in the prototype',
  tags: hidden,
  render: () => <ChannelsPage initialApps={['whatsapp', 'instagram']} onConnect={fn()} onBack={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Connect Instagram' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('Only WhatsApp is built');
  },
});
export const NoneYet = meta.story({
  name: 'None of these yet',
  tags: hidden,
  render: () => <ChannelsPage onConnect={fn()} onBack={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'None of these yet' }));
    await expect(canvas.queryByRole('heading', { name: /Your apps/ })).toBeNull();
    await expect(canvas.getByRole('heading', { name: /All channels/ })).toBeVisible();
  },
});
export const NoAnswerYet = meta.story({
  name: 'Connect WhatsApp, not answered yet',
  tags: hidden,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radiogroup')).toBeVisible();
    await expect(canvas.queryByText('Recommended')).toBeNull();
    await expect(canvas.getAllByRole('article')).toHaveLength(2);
  },
});
export const NewNumber = meta.story({
  name: 'Connect WhatsApp, not on WhatsApp yet',
  tags: hidden,
  args: { initialAnswer: 'none' },
  play: async ({ canvas }) => {
    const recommended = within(canvas.getByRole('article', { name: 'Use a new number' }));
    await expect(recommended.getByText('Recommended')).toBeVisible();
  },
});
export const Check = meta.story({
  name: 'Check before Meta',
  tags: hidden,
  args: { initialStep: 'check', initialAnswer: 'app' },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('checkbox')).toHaveLength(2);
    await expect(canvas.getByText('What happens next')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
  },
});
export const MetaOpen = meta.story({ name: 'Meta’s window (mock)', tags: hidden, args: { initialStep: 'meta', initialAnswer: 'app' } });
export const Failed = meta.story({
  name: 'Failed',
  tags: hidden,
  args: { initialStep: 'failed', initialAnswer: 'app' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('expired');
    await expect(canvas.getByRole('button', { name: 'Try again' })).toBeVisible();
  },
});
export const Inbox = meta.story({
  name: 'First conversation in the Inbox',
  tags: hidden,
  render: () => <InboxPage onBackToChecklist={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('note')).toHaveTextContent('checks the connection');
    await userEvent.type(canvas.getByLabelText('Reply'), 'Hello!');
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await expect(canvas.getByText('Your first conversation is done')).toBeVisible();
  },
});
export const FullFlowFail = meta.story({
  name: 'Full flow (?outcome=fail, then try again)',
  tags: hidden,
  args: { outcome: 'fail' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('radio', { name: /Yes, I reply from the app/ }));
    await userEvent.click(within(canvas.getByRole('article', { name: 'Keep using the app' })).getByRole('button', { name: 'Connect this way' }));
    for (const box of canvas.getAllByRole('checkbox')) await userEvent.click(box);
    await userEvent.click(canvas.getByRole('button', { name: 'Continue to Meta' }));
    await userEvent.click(within(body.getByRole('dialog')).getByRole('button', { name: 'Continue' }));
    await userEvent.click(within(body.getByRole('dialog')).getByRole('button', { name: 'Finish' }));
    await expect(canvas.getByRole('alert')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }));
    await expect(body.getByRole('dialog')).toBeVisible();
  },
});
export const OtherChannelsOpen = meta.story({
  name: 'Other channels open',
  tags: hidden,
  render: () => <ChannelsPage initialApps={['whatsapp']} initialShowAll onConnect={fn()} onBack={fn()} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Other channels/ })).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('button', { name: 'Connect Telegram' })).toBeVisible();
  },
});
export const ChecklistDone = meta.story({ name: 'Back on the checklist', tags: hidden, render: () => <OnboardingPage guided channelConnected /> });
