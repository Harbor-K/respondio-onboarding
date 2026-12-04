import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Before } from './Before';

const meta = preview.meta({
  component: Before,
  args: { onConnect: fn(), onContinue: fn() },
  parameters: { layout: 'fullscreen' },
});

export const Catalog = meta.story({
  args: { step: 'catalog' },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('article')).toHaveLength(8);
    await expect(canvas.queryByText('Start here')).not.toBeInTheDocument();
  },
});

export const MetaResult = meta.story({
  args: { step: 'metaResult' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Continue to feature setup' })).toBeVisible();
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
});
