import '../styles.css';
import { Badge } from '../atoms/Badge';
import { Button } from '../atoms/Button';
import { ChannelIcon } from '../atoms/ChannelIcon';

/**
 * A channel, or a way to connect one, shown as a card. Built from Badge, ChannelIcon and Button.
 *
 * Two modes:
 * - action (default): a card in the catalog with a Connect or Manage button.
 * - selectable: the whole card is a radio option, used for the "How do you talk to customers?" answers.
 *
 * @param {object} props
 * @param {string} props.name Title, for example "Telegram".
 * @param {string} props.description One line on what it does.
 * @param {string} props.channel ChannelIcon key, for example "telegram".
 * @param {string} [props.badge] Badge text above the card, for example "Popular".
 * @param {'info' | 'success' | 'warning' | 'neutral'} [props.badgeTone='success']
 * @param {'idle' | 'recommended' | 'connected' | 'disabled'} [props.status='idle']
 * @param {string} [props.actionLabel] Defaults to "Connect", or "Manage" when connected.
 * @param {() => void} [props.onAction]
 * @param {boolean} [props.selectable=false] Renders the card as a radio option.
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
  status = 'idle',
  actionLabel,
  onAction,
  selectable = false,
  group,
  checked = false,
  onSelect,
  forceState,
}) => {
  const head = (
    <>
      {badge && <span className="rio-channel-card__badge"><Badge tone={badgeTone}>{badge}</Badge></span>}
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
    return (
      <label
        className={`rio-channel-card rio-channel-card--selectable${checked ? ' rio-channel-card--checked' : ''}`}
        data-force-state={forceState}
      >
        <input type="radio" className="rio-channel-card__input" name={group} checked={checked} onChange={onSelect} />
        <span className="rio-channel-card__radio" aria-hidden="true" />
        {head}
      </label>
    );
  }

  const label = actionLabel ?? (status === 'connected' ? 'Manage' : 'Connect');
  return (
    <article className={`rio-channel-card rio-channel-card--${status}`} aria-label={name} data-force-state={forceState}>
      {head}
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
