import '../styles.css';
import { useId } from 'react';
import { BRAND_PATHS } from './brand-paths';
import { Icon } from './Icon';

// How each logo sits on respond.io's channel catalog cards (5 Dec 2026):
// some are a bare coloured glyph, some sit on a coloured disc or tile.
const LOOK = {
  whatsapp: { fg: '#25D366' },
  messenger: { fg: 'gradient', from: '#00B2FF', to: '#A033FF' },
  instagram: { bg: 'linear-gradient(45deg, #FEC053 0%, #F2203E 45%, #B729A8 75%, #5342D6 100%)', fg: '#ffffff', shape: 'tile', scale: 0.6 },
  tiktok: { bg: '#000000', fg: '#ffffff', scale: 0.55 },
  telegram: { fg: '#26A5E4' },
  viber: { bg: '#ffffff', fg: '#7360F2', shape: 'tile', scale: 0.7 },
  line: { bg: '#06C755', fg: '#ffffff', scale: 0.62 },
  wechat: { fg: '#07C160' },
  meta: { fg: '#0081FB' },
  email: { bg: '#ffffff', fg: '#EA4335', icon: 'message' },
  sms: { bg: '#F0434F', fg: '#ffffff', icon: 'message-text' },
  custom: { bg: '#FFA024', fg: '#ffffff', icon: 'workflow' },
  calls: { bg: '#ffffff', fg: '#3B5BDB', icon: 'call' },
};

/**
 * A channel's logo, drawn the way respond.io's channel catalog shows it (48px on cards).
 * Brand glyphs come from Simple Icons (CC0); the brands belong to their owners.
 *
 * @param {object} props
 * @param {'whatsapp' | 'messenger' | 'instagram' | 'tiktok' | 'telegram' | 'viber' | 'line' | 'wechat' | 'meta' | 'email' | 'sms' | 'custom' | 'calls'} props.channel
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] 28px, 48px, or 128px (channel page).
 * @param {boolean} [props.disc=false] White glyph on a brand-coloured disc, as in the onboarding picture.
 */
export const ChannelIcon = ({ channel, size = 'md', disc = false }) => {
  const id = useId();
  const base = LOOK[channel] ?? { bg: '#626f7f', fg: '#ffffff', icon: 'message' };
  const look = disc && !base.bg
    ? { ...base, bg: base.fg === 'gradient' ? `linear-gradient(45deg, ${base.from}, ${base.to})` : base.fg, fg: '#ffffff', scale: 0.58 }
    : base;
  const brand = BRAND_PATHS[channel];
  const px = { sm: 28, md: 48, lg: 128 }[size] ?? 48;
  const scale = look.scale ?? (look.bg ? 0.6 : 1);
  const gradId = id.replace(/:/g, '');
  return (
    <span
      className={`rio-channel-icon rio-channel-icon--${size}${look.shape === 'tile' ? ' rio-channel-icon--tile' : ''}`}
      style={{ background: look.bg, color: look.fg === 'gradient' ? look.from : look.fg }}
      aria-hidden="true"
    >
      {brand && !look.icon ? (
        <svg viewBox="0 0 24 24" width={px * scale} height={px * scale}>
          {look.fg === 'gradient' && (
            <defs>
              <linearGradient id={gradId} x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor={look.from} />
                <stop offset="1" stopColor={look.to} />
              </linearGradient>
            </defs>
          )}
          <path d={brand.path} fill={look.fg === 'gradient' ? `url(#${gradId})` : 'currentColor'} />
        </svg>
      ) : (
        <Icon name={look.icon ?? 'message'} size={Math.round(px * 0.5)} />
      )}
    </span>
  );
};
