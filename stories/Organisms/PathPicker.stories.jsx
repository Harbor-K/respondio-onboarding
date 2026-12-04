import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { PathPicker } from '../../components/organisms/PathPicker';
import { WHATSAPP_PATHS } from '../../components/data';

const Controlled = (args) => {
  const [value, setValue] = useState(args.value);
  return <PathPicker {...args} value={value} onChange={setValue} />;
};

const meta = preview.meta({
  title: 'Organisms/PathPicker',
  component: PathPicker,
  render: Controlled,
  args: { options: WHATSAPP_PATHS, onContinue: fn() },
  decorators: [onDark(720)],
});

export const NoAnswer = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Continue' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('radio', { name: /already chat with customers/ }));
    await expect(canvas.getByRole('button', { name: 'Continue' })).toBeEnabled();
  },
});
export const Answered = meta.story({ args: { value: 'coexistence' } });
