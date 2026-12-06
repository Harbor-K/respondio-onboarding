import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { SetupAlert } from '../../components/molecules/SetupAlert';
import { RESULTS } from '../../components/data';

const meta = preview.meta({
  title: 'Molecules/SetupAlert',
  component: SetupAlert,
  args: { onAction: fn(), onSecondary: fn() },
  decorators: [onDark(640)],
});

export const Error = meta.story({
  args: { tone: 'error', ...RESULTS.failed },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('expired');
    await expect(canvas.getAllByRole('button')).toHaveLength(1);
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }));
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
});
export const Success = meta.story({
  args: { tone: 'success', ...RESULTS.success },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Send a test message' }));
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
});
export const SuccessWithDetails = meta.story({
  name: 'Success with details',
  args: {
    tone: 'success',
    ...RESULTS.success,
    children: (
      <dl className="rio-alert__facts">
        <div><dt>Number</dt><dd>+65 •••• 4821</dd></div>
        <div><dt>Way</dt><dd>Keep using the app</dd></div>
        <div><dt>Status</dt><dd className="rio-path__good">Ready for messages</dd></div>
      </dl>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Ready for messages');
  },
});
export const Info = meta.story({ args: { tone: 'info', title: 'Meta’s window is open', reason: 'Finish the steps there. This page updates when Meta is done.' } });
export const Warning = meta.story({ args: { tone: 'warning', title: 'Open the WhatsApp Business app soon', reason: 'Coexistence needs the app to stay in use. Open it at least every 14 days.' } });
