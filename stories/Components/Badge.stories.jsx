import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { Badge } from '../../components/Badge';

const meta = preview.meta({
  component: Badge,
  decorators: [onDark()],
});

export const Recommended = meta.story({
  args: { tone: 'recommended', children: 'Start here' },
});

export const Popular = meta.story({
  args: { tone: 'popular', children: 'Popular' },
});

export const Neutral = meta.story({
  args: { tone: 'neutral', children: 'Beta' },
});

export const Success = meta.story({
  args: { tone: 'success', children: 'Connected' },
});
