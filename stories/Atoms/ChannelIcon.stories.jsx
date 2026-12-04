import preview from '../../.storybook/preview';
import { onDark } from '../decorators';
import { ChannelIcon } from '../../components/atoms/ChannelIcon';

const CHANNELS = ['whatsapp', 'messenger', 'instagram', 'tiktok', 'telegram', 'viber', 'line', 'wechat', 'meta', 'email', 'sms', 'custom', 'calls'];

const meta = preview.meta({ title: 'Atoms/ChannelIcon', component: ChannelIcon, args: { channel: 'whatsapp' }, decorators: [onDark()] });

export const WhatsApp = meta.story({});
export const Small = meta.story({ args: { size: 'sm' } });
export const AllChannels = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      {CHANNELS.map((c) => (
        <div key={c} style={{ display: 'grid', justifyItems: 'center', gap: 6, width: 64, fontSize: 12 }}>
          <ChannelIcon channel={c} />{c}
        </div>
      ))}
    </div>
  ),
});
