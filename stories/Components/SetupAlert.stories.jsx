import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { SetupAlert } from '../../components/SetupAlert';

const meta = preview.meta({
  component: SetupAlert,
  args: { onAction: fn(), onSecondary: fn() },
  decorators: [onDark(560)],
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    tone: 'error',
    title: 'WhatsApp couldn’t be connected',
    reason: 'This number is still registered on the WhatsApp Business app.',
    steps: [
      'Remove this number from the WhatsApp Business app on your phone.',
      'Come back here and try again.',
    ],
    actionLabel: 'Try again',
    secondaryLabel: 'Use a different number',
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('alert')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }));
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
});

export const Success = meta.story({
  args: {
    tone: 'success',
    title: 'WhatsApp is connected',
    reason: 'New messages to this number will arrive in your Inbox.',
    actionLabel: 'Send a test message',
    secondaryLabel: 'Open Inbox',
  },
});

export const Info = meta.story({
  args: {
    tone: 'info',
    title: 'You’ll continue in a Meta pop-up',
    reason: 'Sign in with the Facebook account that manages your business. Keep this tab open.',
  },
});
