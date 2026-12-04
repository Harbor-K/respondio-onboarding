import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { RequirementChecklist } from '../../components/organisms/RequirementChecklist';
import { REQUIREMENTS } from '../../components/data';

const meta = preview.meta({
  title: 'Organisms/RequirementChecklist',
  component: RequirementChecklist,
  args: { items: REQUIREMENTS.coexistence, onStart: fn(), onBack: fn() },
  decorators: [onDark(640)],
});

export const Empty = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
    await expect(canvas.getByText('0 of 4 ready')).toBeVisible();
    await expect(canvas.getAllByText(/^Not yet\?/)).toHaveLength(4);
  },
});
export const Partial = meta.story({
  name: 'Partial (fixes shown for unchecked items)',
  args: { defaultChecked: ['version', 'agent'] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('2 of 4 ready')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
  },
});
export const AllChecked = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    for (const box of canvas.getAllByRole('checkbox')) await userEvent.click(box);
    const start = canvas.getByRole('button', { name: 'Continue to Meta' });
    await expect(start).toBeEnabled();
    await expect(canvas.getByText('All set. You can start.')).toBeVisible();
    await userEvent.click(start);
    await expect(args.onStart).toHaveBeenCalledTimes(1);
  },
});
export const Loading = meta.story({ args: { defaultChecked: ['version', 'agent', 'open', 'otp'], loading: true } });
export const NewNumberPath = meta.story({ name: 'New number (API) path', args: { items: REQUIREMENTS.api } });
