import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { Button } from '../../components/atoms/Button';

const meta = preview.meta({
  title: 'Atoms/Button',
  component: Button,
  args: { children: 'Continue to Meta', onClick: fn() },
  decorators: [onDark()],
});

export const Primary = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Continue to Meta' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});
export const Hover = meta.story({ args: { forceState: 'hover' } });
export const Focus = meta.story({ args: { forceState: 'focus' } });
export const Pressed = meta.story({ args: { forceState: 'active' } });
export const Secondary = meta.story({ args: { variant: 'secondary', children: 'Connect' } });
export const SecondaryHover = meta.story({ args: { variant: 'secondary', children: 'Connect', forceState: 'hover' } });
export const Tertiary = meta.story({ args: { variant: 'tertiary', children: 'Change' } });
export const Small = meta.story({ args: { size: 'sm', children: 'Upgrade now' } });
export const LargeTouch = meta.story({ name: 'Large (touch)', args: { size: 'lg', fullWidth: true } });
export const WithIcon = meta.story({ args: { variant: 'secondary', icon: 'plus', children: 'Connect another channel' } });
export const Loading = meta.story({
  args: { loading: true, children: 'Opening Meta…' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Opening Meta…' });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  },
});
export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
  },
});
