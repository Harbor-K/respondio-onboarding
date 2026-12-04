import { expect, fn, within } from 'storybook/test';
import preview from '../../.storybook/preview';
import { ConnectWhatsAppPage } from '../../components/pages/ConnectWhatsAppPage';
import { InboxPage } from '../../components/pages/InboxPage';
import { OnboardingPage } from '../../components/pages/OnboardingPage';

const meta = preview.meta({
  title: 'Pages/After',
  component: ConnectWhatsAppPage,
  args: { onExit: fn() },
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '680px' } } },
});

export const Question = meta.story({
  name: '1 · How do you talk to customers?',
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radiogroup')).toBeVisible();
    await expect(canvas.getByRole('heading', { name: 'Other channels' })).toBeVisible();
  },
});
export const Recommendation = meta.story({
  name: '2 · Recommendation with the reason',
  args: { initialAnswer: 'app' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Recommended for you')).toBeVisible();
    await expect(canvas.getByText(/so we recommend this/)).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Use this instead' })).toBeVisible();
  },
});
export const RecommendationNewNumber = meta.story({ name: '2 · Recommendation (not on WhatsApp yet)', args: { initialAnswer: 'none' } });
export const Check = meta.story({
  name: '3 · Check before Meta',
  args: { initialStep: 'check', initialAnswer: 'app' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
  },
});
export const MetaOpen = meta.story({ name: '4 · Meta’s window (mock)', args: { initialStep: 'meta', initialAnswer: 'app' } });
export const Failed = meta.story({
  name: '5a · Failed',
  args: { initialStep: 'failed', initialAnswer: 'app' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('expired');
    await expect(canvas.getByRole('button', { name: 'Try again' })).toBeVisible();
  },
});
export const Connected = meta.story({
  name: '5b · Connected',
  args: { initialStep: 'connected', initialAnswer: 'app' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Send a test message' }));
    await expect(args.onExit).toHaveBeenCalledWith('inbox', true);
  },
});
export const Inbox = meta.story({
  name: '6 · First conversation in the Inbox',
  render: () => <InboxPage onBackToChecklist={fn()} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Reply'), 'Hello!');
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await expect(canvas.getByText('Your first conversation is done')).toBeVisible();
  },
});
export const ChecklistDone = meta.story({ name: '7 · Back on the checklist', render: () => <OnboardingPage channelConnected /> });

export const FullFlowFail = meta.story({
  name: 'Full flow (?outcome=fail, then try again)',
  args: { outcome: 'fail' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('radio', { name: /In the WhatsApp Business app/ }));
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
