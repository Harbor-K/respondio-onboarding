import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { ChannelCard } from '../../components/ChannelCard';

const meta = preview.meta({
  component: ChannelCard,
  args: {
    name: 'Telegram',
    description: 'Connect a Telegram bot to reply from the Inbox.',
    initial: 'T',
    onConnect: fn(),
  },
  decorators: [onDark(360)],
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Connect Telegram' }));
    await expect(args.onConnect).toHaveBeenCalledTimes(1);
  },
});

export const Recommended = meta.story({
  args: {
    name: 'WhatsApp Business Platform (API)',
    description: 'Most teams start here. Setup takes about 10 minutes with a phone number you can verify.',
    initial: 'W',
    badge: 'Start here',
    badgeTone: 'recommended',
    recommended: true,
    actionLabel: 'Connect WhatsApp',
  },
});

export const Connected = meta.story({
  args: { status: 'connected', badge: 'Connected', badgeTone: 'success' },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
});

export const Disabled = meta.story({
  args: { status: 'disabled', badge: 'Not on your plan', badgeTone: 'neutral' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Connect Telegram' })).toBeDisabled();
  },
});
