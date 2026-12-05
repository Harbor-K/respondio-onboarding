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
// Selectable: the answers to "Do you reply to customers from the WhatsApp Business app now?" are ChannelCards too.
const selectable = { selectable: true, group: 'situation', name: 'Yes, from the app on my phone', channel: 'whatsapp', description: 'Keep my number and chats.' };
export const Selectable = meta.story({
  args: { ...selectable, onSelect: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: /Yes, from the app on my phone/ }));
    await expect(args.onSelect).toHaveBeenCalledTimes(1);
  },
});
export const Selected = meta.story({
  args: { ...selectable, checked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radio')).toBeChecked();
  },
});
export const SelectableFocus = meta.story({ name: 'Selectable (focus)', args: { ...selectable, forceState: 'focus' } });
// Answer (multiple, compact): one line per app for "Where do customers message you now?".
const answer = { selectable: true, multiple: true, compact: true, name: 'WhatsApp', channel: 'whatsapp' };
export const Answer = meta.story({
  args: { ...answer, onSelect: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'WhatsApp' }));
    await expect(args.onSelect).toHaveBeenCalledTimes(1);
  },
});
export const AnswerChecked = meta.story({
  name: 'Answer (checked)',
  args: { ...answer, checked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'WhatsApp' })).toBeChecked();
  },
});
export const AnswerNone = meta.story({ name: 'Answer (no logo)', args: { ...answer, name: 'None of these yet', channel: undefined } });
export const AnswerFocus = meta.story({ name: 'Answer (focus)', args: { ...answer, forceState: 'focus' } });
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
