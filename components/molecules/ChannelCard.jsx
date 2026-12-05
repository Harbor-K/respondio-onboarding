import '../styles.css';
import { Badge } from '../atoms/Badge';
import { Button } from '../atoms/Button';
import { ChannelIcon } from '../atoms/ChannelIcon';
import { Icon } from '../atoms/Icon';

// The brand-coloured glow in each card's top-right corner, as on respond.io's catalog.
const TINT = {
  whatsapp: 'rgba(33, 211, 102, 0.08)', tiktok: 'rgba(0, 0, 0, 0.1)', messenger: 'rgba(0, 132, 255, 0.08)',
  instagram: 'rgba(191, 1, 162, 0.08)', telegram: 'rgba(39, 165, 231, 0.08)', viber: 'rgba(102, 92, 172, 0.08)',
  line: 'rgba(0, 185, 0, 0.08)', wechat: 'rgba(26, 173, 25, 0.08)', meta: 'rgba(0, 129, 251, 0.08)', custom: 'rgba(255, 160, 36, 0.1)',
  calls: 'rgba(81, 210, 113, 0.08)',
};

/**
 * A channel, or a way to connect one, shown as a card. Built from Badge, ChannelIcon and Button.
 *
 * Two modes:
 * - action (default): a card in the catalog with a Connect or Manage button.
 * - selectable: the whole card is an option. A radio by default (the "Do you reply from the
 *   WhatsApp Business app now?" answers); a checkbox with `multiple` (the "Where do customers
 *   message you now?" answers). `compact` shows one line: box, small logo, name.
 *
 * @param {object} props
 * @param {string} props.name Title, for example "Telegram".
 * @param {string} props.description One line on what it does.
 * @param {string} props.channel ChannelIcon key, for example "telegram".
 * @param {string} [props.badge] Badge text above the card, for example "Popular".
 * @param {'info' | 'success' | 'warning' | 'neutral'} [props.badgeTone='success']
 * @param {string} [props.badgeIcon] Icon in the badge, for example "medal-star" on Popular.
 * @param {'idle' | 'recommended' | 'connected' | 'disabled'} [props.status='idle']
 * @param {string} [props.actionLabel] Defaults to "Connect", or "Manage" when connected.
 * @param {() => void} [props.onAction]
 * @param {boolean} [props.selectable=false] Renders the card as an option.
 * @param {boolean} [props.multiple=false] Checkbox instead of radio (selectable mode).
 * @param {boolean} [props.compact=false] One line: box, small logo, name (selectable mode).
 * @param {string} [props.group] Radio group name (selectable mode).
 * @param {boolean} [props.checked=false] Selected (selectable mode).
 * @param {() => void} [props.onSelect] Called when chosen (selectable mode).
 * @param {'hover' | 'focus'} [props.forceState] Shows a state without interaction. For Storybook only.
 */
export const ChannelCard = ({
  name,
  description,
  channel,
  badge,
  badgeTone = 'success',
  badgeIcon,
  status = 'idle',
  actionLabel,
  onAction,
  selectable = false,
  multiple = false,
  compact = false,
  group,
  checked = false,
  onSelect,
  forceState,
}) => {
  const head = (
    <>
      {badge && <span className="rio-channel-card__badge"><Badge tone={badgeTone} icon={badgeIcon}>{badge}</Badge></span>}
      <span className="rio-channel-card__body">
        <span className="rio-channel-card__text">
          <span className="rio-channel-card__name">{name}</span>
          <span className="rio-channel-card__desc">{description}</span>
        </span>
        <ChannelIcon channel={channel} />
      </span>
    </>
  );

  if (selectable) {
    const classes = ['rio-channel-card', 'rio-channel-card--selectable', compact && 'rio-channel-card--compact', checked && 'rio-channel-card--checked'];
    return (
      <label className={classes.filter(Boolean).join(' ')} data-force-state={forceState}>
        <input type={multiple ? 'checkbox' : 'radio'} className="rio-channel-card__input" name={group} checked={checked} onChange={onSelect} />
        {multiple ? (
          <span className="rio-channel-card__box" aria-hidden="true">{checked && <Icon name="check" size={16} />}</span>
        ) : (
          <span className="rio-channel-card__radio" aria-hidden="true" />
        )}
        {compact ? (
          <>
            {channel && <ChannelIcon channel={channel} size="sm" />}
            <span className="rio-channel-card__name">{name}</span>
          </>
        ) : head}
      </label>
    );
  }

  const label = actionLabel ?? (status === 'connected' ? 'Manage' : 'Connect');
  return (
    <article className={`rio-channel-card rio-channel-card--${status}`} aria-label={name} data-force-state={forceState} style={{ '--rio-card-tint': TINT[channel] }}>
      {head}
      <span className="rio-channel-card__spacer" />
      <div className="rio-channel-card__foot">
        {status === 'connected' && <Badge tone="success" icon="check">Connected</Badge>}
        <Button
          size="sm"
          variant={status === 'recommended' ? 'primary' : 'secondary'}
          disabled={status === 'disabled'}
          onClick={onAction}
          aria-label={`${label} ${name}`}
        >
          {label}
        </Button>
      </div>
    </article>
  );
};
