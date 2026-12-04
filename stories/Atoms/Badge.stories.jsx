import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { Badge } from '../../components/atoms/Badge';

const meta = preview.meta({ title: 'Atoms/Badge', component: Badge, decorators: [onDark()] });

export const Info = meta.story({ args: { tone: 'info', children: 'Recommended' } });
export const Success = meta.story({ args: { tone: 'success', children: 'Popular' } });
export const Connected = meta.story({ args: { tone: 'success', icon: 'check', children: 'Connected' } });
export const Warning = meta.story({ args: { tone: 'warning', children: 'New' } });
export const Danger = meta.story({ args: { tone: 'danger', children: 'Failed' } });
export const Neutral = meta.story({ args: { tone: 'neutral', children: 'Beta' } });
