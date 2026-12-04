import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { ProgressBar } from '../../components/atoms/ProgressBar';

const meta = preview.meta({ title: 'Atoms/ProgressBar', component: ProgressBar, args: { max: 4 }, decorators: [onDark()] });

export const NotStarted = meta.story({ args: { value: 0 } });
export const InProgress = meta.story({
  args: { value: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar', { name: 'Onboarding progress' })).toHaveAttribute('aria-valuenow', '1');
  },
});
export const Complete = meta.story({ args: { value: 4 } });
