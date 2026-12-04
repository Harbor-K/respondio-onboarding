import '../styles.css';
import { BRAND_PATHS } from './brand-paths';
import { Icon } from './Icon';

const FALLBACK = {
  email: { color: '#ea4335', icon: 'message' },
  sms: { color: '#ff5f57', icon: 'message' },
  custom: { color: '#ffa024', icon: 'workflow' },
  calls: { color: '#51d271', icon: 'phone' },
};

/**
 * Channel logo in a circle, as on respond.io's channel catalog cards.
 *
 * @param {object} props
 * @param {'whatsapp' | 'messenger' | 'instagram' | 'tiktok' | 'telegram' | 'viber' | 'line' | 'wechat' | 'meta' | 'email' | 'sms' | 'custom' | 'calls'} props.channel
 * @param {'sm' | 'md'} [props.size='md'] 32px or 44px.
 */
export const ChannelIcon = ({ channel, size = 'md' }) => {
  const brand = BRAND_PATHS[channel];
  const fallback = FALLBACK[channel];
  const color = brand?.color ?? fallback?.color ?? '#626f7f';
  return (
    <span className={`rio-channel-icon rio-channel-icon--${size}`} style={{ '--rio-brand': color }} aria-hidden="true">
      {brand ? (
        <svg viewBox="0 0 24 24" fill="currentColor"><path d={brand.path} /></svg>
      ) : (
        <Icon name={fallback?.icon ?? 'message'} size={size === 'sm' ? 16 : 20} />
      )}
    </span>
  );
};
