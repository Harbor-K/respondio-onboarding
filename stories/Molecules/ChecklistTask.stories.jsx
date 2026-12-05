import { useState } from 'react';
import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { ChecklistTask } from '../../components/molecules/ChecklistTask';
import { Button } from '../../components/atoms/Button';

const Toggle = (args) => {
  const [open, setOpen] = useState(args.open);
  return (
    <ChecklistTask {...args} open={open} onToggle={() => setOpen(!open)}>
      <div className="rio-task__content">
        <p>Chat and call customers from apps like WhatsApp, Messenger, and TikTok, connected as Channels in one unified inbox.</p>
        <Button>Connect Channel</Button>
      </div>
    </ChecklistTask>
  );
};

const meta = preview.meta({
  title: 'Molecules/ChecklistTask',
  component: ChecklistTask,
  render: Toggle,
  args: { title: 'Connect Channels to unify messaging and calls', open: false, done: false },
  decorators: [onDark(820)],
});

export const Collapsed = meta.story({
  play: async ({ canvas, userEvent }) => {
    const header = canvas.getByRole('button', { name: /Connect Channels/ });
    await expect(header).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(header);
    await expect(header).toHaveAttribute('aria-expanded', 'true');
  },
});
export const Open = meta.story({ args: { open: true } });
export const Done = meta.story({ args: { done: true } });
// After: tags say which task comes first.
export const StartHere = meta.story({
  args: { open: true, tag: { label: 'Start here', tone: 'success' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Start here')).toBeVisible();
  },
});
export const Next = meta.story({ args: { title: 'Learn how Lifecycle helps turn potential buyers into customers', tag: { label: 'Next' } } });
