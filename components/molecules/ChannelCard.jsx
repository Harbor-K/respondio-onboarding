import '../styles.css';
import { Badge } from '../atoms/Badge';
import { Button } from '../atoms/Button';
import { ChannelIcon } from '../atoms/ChannelIcon';

/**
 * One channel in the catalog: name, one line on what it does, logo and a connect action.
 * Built from Badge, ChannelIcon and Button.
 *
 * @param {object} props
 * @param {string} props.name Channel name, for example "Telegram".
 * @param {string} props.description One line on what the channel does.
 * @param {string} props.channel ChannelIcon key, for example "telegram".
 * @param {string} [props.badge] Badge text above the card, for example "Popular".
 * @param {'info' | 'success' | 'warning' | 'neutral'} [props.badgeTone='success']
 * @param {'idle' | 'recommended' | 'connected' | 'disabled'} [props.status='idle']
 * @param {string} [props.actionLabel='Connect']
 * @param {() => void} [props.onAction]
 * @param {'hover'} [props.forceState] For Storybook only.
 */
export const ChannelCard = ({
  name,
  description,
  channel,
  badge,
  badgeTone = 'success',
  status = 'idle',
  actionLabel,
  onAction,
  forceState,
}) => {
  const label = actionLabel ?? (status === 'connected' ? 'Manage' : 'Connect');
  return (
    <article className={`rio-channel-card rio-channel-card--${status}`} aria-label={name} data-force-state={forceState}>
      {badge && <span className="rio-channel-card__badge"><Badge tone={badgeTone}>{badge}</Badge></span>}
      <div className="rio-channel-card__body">
        <div className="rio-channel-card__text">
          <h3 className="rio-channel-card__name">{name}</h3>
          <p className="rio-channel-card__desc">{description}</p>
        </div>
        <ChannelIcon channel={channel} />
      </div>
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
