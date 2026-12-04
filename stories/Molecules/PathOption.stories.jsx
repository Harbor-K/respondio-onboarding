import preview from '../../.storybook/preview';
import { fn } from 'storybook/test';
import { onDark } from '../decorators';
import { PathOption } from '../../components/molecules/PathOption';
import { WHATSAPP_PATHS } from '../../components/data';

const meta = preview.meta({
  title: 'Molecules/PathOption',
  component: PathOption,
  args: { name: 'path', ...WHATSAPP_PATHS[0], checked: false, onChange: fn() },
  decorators: [onDark(640)],
});

export const Default = meta.story({});
export const Hover = meta.story({ args: { forceState: 'hover' } });
export const Focus = meta.story({ args: { forceState: 'focus' } });
export const Selected = meta.story({ args: { checked: true } });
export const Recommended = meta.story({ args: { ...WHATSAPP_PATHS[1], recommended: true } });
