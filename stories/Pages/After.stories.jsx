import { expect, fn, within } from 'storybook/test';
import preview from '../../.storybook/preview';
import { ConnectWhatsAppPage } from '../../components/pages/ConnectWhatsAppPage';
import { OnboardingPage } from '../../components/pages/OnboardingPage';

const meta = preview.meta({
  title: 'Pages/After',
  component: ConnectWhatsAppPage,
  args: { onExit: fn() },
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '680px' } } },
});

export const Choose = meta.story({ name: '1 · Your WhatsApp', args: { initialStep: 'choose' } });
export const Check = meta.story({
  name: '2 · Check',
  args: { initialStep: 'check', initialPath: 'coexistence' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
  },
});
export const Connecting = meta.story({ name: '3 · Meta’s window open', args: { initialStep: 'connecting', initialPath: 'coexistence' } });
export const Failed = meta.story({
  name: '4a · Failed',
  args: { initialStep: 'failed', initialPath: 'coexistence' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('2.24.17');
  },
});
export const Connected = meta.story({
  name: '4b · Connected',
  args: { initialStep: 'connected', initialPath: 'coexistence' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Send a test message' }));
    await expect(args.onExit).toHaveBeenCalledWith('inbox', true);
  },
});
export const ChecklistDone = meta.story({ name: '5 · Back on the checklist', render: () => <OnboardingPage channelConnected /> });

export const FullFlow = meta.story({
  name: 'Full flow (fails, then connects)',
  args: { initialStep: 'choose' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: /already chat with customers/ }));
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    for (const box of canvas.getAllByRole('checkbox')) await userEvent.click(box);
    await userEvent.click(canvas.getByRole('button', { name: 'Continue to Meta' }));
    const dialog = within(canvasElement.ownerDocument.body).getByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Meta step fails' }));
    await expect(canvas.getByRole('alert')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }));
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
  },
});
