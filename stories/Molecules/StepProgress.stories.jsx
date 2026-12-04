import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { StepProgress } from '../../components/molecules/StepProgress';
import { FLOW_STEPS } from '../../components/data';

const meta = preview.meta({ title: 'Molecules/StepProgress', component: StepProgress, args: { steps: FLOW_STEPS, current: 0 }, decorators: [onDark()] });

export const FirstStep = meta.story({});
export const SecondStep = meta.story({
  args: { current: 1 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Check/).closest('li')).toHaveAttribute('aria-current', 'step');
  },
});
export const Failed = meta.story({ args: { current: 2, failed: true } });
export const Completed = meta.story({ args: { current: 2, complete: true } });
