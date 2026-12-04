import preview from '../../.storybook/preview';
import { onSurface } from '../decorators';
import { NavItem } from '../../components/molecules/NavItem';

const meta = preview.meta({ title: 'Molecules/NavItem', component: NavItem, args: { icon: 'message', label: 'Channels' }, decorators: [onSurface(240)] });

export const Default = meta.story({});
export const Active = meta.story({ args: { active: true } });
export const WithBadge = meta.story({ args: { icon: 'phone', label: 'Calls', badge: 'New' } });
