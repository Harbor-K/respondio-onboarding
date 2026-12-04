import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { WHATSAPP_REQUIREMENTS } from '../../components/sample-data';
import { RequirementChecklist } from '../../components/RequirementChecklist';

const meta = preview.meta({
  component: RequirementChecklist,
  args: { items: WHATSAPP_REQUIREMENTS, onStart: fn() },
  decorators: [onDark(560)],
});

export const Empty = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Start setup' })).toBeDisabled();
    await expect(canvas.getByText('0 of 3 checked')).toBeVisible();
  },
});

export const Partial = meta.story({
  args: { defaultChecked: ['app', 'otp'] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Start setup' })).toBeDisabled();
  },
});

export const AllChecked = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    for (const checkbox of canvas.getAllByRole('checkbox')) {
      await userEvent.click(checkbox);
    }
    const start = canvas.getByRole('button', { name: 'Start setup' });
    await expect(start).toBeEnabled();
    await userEvent.click(start);
    await expect(args.onStart).toHaveBeenCalledTimes(1);
  },
});
