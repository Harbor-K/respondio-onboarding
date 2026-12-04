import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { ChannelCard } from '../../components/molecules/ChannelCard';

const meta = preview.meta({
  title: 'Molecules/ChannelCard',
  component: ChannelCard,
  args: { name: 'Telegram', channel: 'telegram', description: 'Connect a Telegram Bot to support customers in real time.', onAction: fn() },
  decorators: [onDark(320)],
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Connect Telegram' }));
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
});
export const Hover = meta.story({ args: { forceState: 'hover' } });
export const WithBadge = meta.story({
  args: { name: 'Facebook Messenger', channel: 'messenger', badge: 'Popular', description: 'Connect Facebook Messenger to engage with your customers.' },
});
export const Recommended = meta.story({
  args: { name: 'WhatsApp', channel: 'whatsapp', badge: 'Recommended', badgeTone: 'info', status: 'recommended', description: 'Answer one question and we’ll pick the right setup.' },
});
export const Connected = meta.story({
  args: { status: 'connected' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Manage Telegram' })).toBeVisible();
  },
});
export const Disabled = meta.story({
  args: { status: 'disabled' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Connect Telegram' })).toBeDisabled();
  },
});
