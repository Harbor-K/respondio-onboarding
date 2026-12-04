import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { After } from './After';

const meta = preview.meta({
  component: After,
  args: { onChooseOther: fn(), onFinish: fn() },
  parameters: { layout: 'fullscreen' },
});

export const Choose = meta.story({
  args: { initialStep: 'choose' },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('article')).toHaveLength(1);
    await expect(canvas.getByText('Start here')).toBeVisible();
  },
});

export const Check = meta.story({
  args: { initialStep: 'check' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Start setup' })).toBeDisabled();
  },
});

export const Failed = meta.story({
  args: { initialStep: 'failed' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('still registered on the WhatsApp Business app');
  },
});

export const Connected = meta.story({
  args: { initialStep: 'connected' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open Inbox' }));
    await expect(args.onFinish).toHaveBeenCalledWith('inbox');
  },
});

export const FullFlow = meta.story({
  name: 'Full flow (fails, then connects)',
  args: { initialStep: 'choose', metaOutcome: 'failed' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Connect WhatsApp/ }));
    for (const checkbox of canvas.getAllByRole('checkbox')) {
      await userEvent.click(checkbox);
    }
    await userEvent.click(canvas.getByRole('button', { name: 'Start setup' }));
    await expect(canvas.getByRole('alert')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }));
    await expect(canvas.getByRole('button', { name: 'Start setup' })).toBeDisabled();
  },
});
