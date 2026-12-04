import { useState } from 'react';
import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onSurface } from '../decorators';
import { Checkbox } from '../../components/atoms/Checkbox';

const Controlled = (args) => {
  const [checked, setChecked] = useState(args.checked);
  return <Checkbox {...args} checked={checked} onChange={setChecked} />;
};

const meta = preview.meta({
  title: 'Atoms/Checkbox',
  component: Checkbox,
  render: Controlled,
  args: {
    label: 'WhatsApp Business app is version 2.24.17 or later',
    description: 'Update it from the App Store or Google Play first.',
    checked: false,
  },
  decorators: [onSurface(520)],
});

export const Unchecked = meta.story({
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole('checkbox', { name: 'WhatsApp Business app is version 2.24.17 or later' });
    await expect(box).toHaveAccessibleDescription('Update it from the App Store or Google Play first.');
    await userEvent.click(box);
    await expect(box).toBeChecked();
  },
});
export const Hover = meta.story({ args: { forceState: 'hover' } });
export const Focus = meta.story({ args: { forceState: 'focus' } });
export const Checked = meta.story({ args: { checked: true } });
export const Disabled = meta.story({ args: { disabled: true } });
