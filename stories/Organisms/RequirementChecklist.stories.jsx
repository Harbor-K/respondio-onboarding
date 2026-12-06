import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { RequirementChecklist } from '../../components/organisms/RequirementChecklist';
import { GOOD_TO_KNOW, REQUIREMENTS, WHAT_HAPPENS } from '../../components/data';

const meta = preview.meta({
  title: 'Organisms/RequirementChecklist',
  component: RequirementChecklist,
  args: { items: REQUIREMENTS.coexistence, onStart: fn(), onBack: fn() },
  decorators: [onDark(640)],
});

export const Empty = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Continue to Meta' })).toBeDisabled();
    await expect(canvas.getByText('0 of 2 ready')).toBeVisible();
    await expect(canvas.getByText('The code comes by SMS.')).toBeVisible();
  },
});
export const Partial = meta.story({
  name: 'Partial (fixes shown for unchecked items)',
  args: { defaultChecked: ['update'] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('1 of 2 ready')).toBeVisible();
    await expect(canvas.queryByText('Just update it in the App Store or Google Play.')).toBeNull();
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
export const Loading = meta.story({ args: { defaultChecked: ['update', 'otp'], loading: true } });
export const NewNumberPath = meta.story({ name: 'New number (API) path', args: { items: REQUIREMENTS.api } });
export const WithNotes = meta.story({
  name: 'With “Good to know” and “What happens next”',
  args: { title: 'Check 2 things before you connect', intro: '', notes: GOOD_TO_KNOW.coexistence, whatHappens: WHAT_HAPPENS },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('What happens next')).toBeVisible();
    await expect(canvas.getByText(/The WhatsApp app won’t open/)).toBeVisible();
    await userEvent.click(canvas.getByText('Good to know (2)'));
    await expect(canvas.getByText(/every 2 weeks/)).toBeVisible();
  },
});
