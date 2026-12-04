import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { Button } from '../../components/Button';

const meta = preview.meta({
  component: Button,
  args: { children: 'Connect WhatsApp', onClick: fn() },
  decorators: [onDark()],
});

export const Primary = meta.story({
  args: { variant: 'primary' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Connect WhatsApp' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

export const Secondary = meta.story({
  args: { variant: 'secondary', children: 'Connect' },
});

export const Ghost = meta.story({
  args: { variant: 'ghost', children: 'Choose another channel' },
});

export const Small = meta.story({
  args: { size: 'sm', children: 'Connect' },
});

export const Loading = meta.story({
  args: { loading: true, children: 'Connecting…' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Connecting…' });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  },
});

export const Disabled = meta.story({
  args: { disabled: true, children: 'Start setup' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Start setup' })).toBeDisabled();
  },
});
