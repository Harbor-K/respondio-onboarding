import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { Icon, ICON_NAMES } from '../../components/atoms/Icon';

const meta = preview.meta({ title: 'Atoms/Icon', component: Icon, args: { name: 'check-circle', size: 24 }, decorators: [onDark()] });

export const Single = meta.story({});
export const AllIcons = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      {ICON_NAMES.map((n) => (
        <div key={n} style={{ display: 'grid', justifyItems: 'center', gap: 6, width: 88, fontSize: 12 }}>
          <Icon name={n} size={24} />{n}
        </div>
      ))}
    </div>
  ),
});
