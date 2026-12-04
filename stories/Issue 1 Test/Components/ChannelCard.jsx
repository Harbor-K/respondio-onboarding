import './issue1.css';
import { Badge } from './Badge';
import { Button } from './Button';

/**
 * One channel a new user can connect. The recommended card is the "start here" pick.
 *
 * @param {object} props
 * @param {string} props.name Channel name, for example "WhatsApp Business Platform (API)".
 * @param {string} props.description One line on what the channel does.
 * @param {string} [props.initial] One or two letters shown in the icon tile (no brand logos).
 * @param {string} [props.badge] Optional badge text.
 * @param {'recommended' | 'popular' | 'neutral' | 'success'} [props.badgeTone='neutral'] Badge colour.
 * @param {boolean} [props.recommended=false] Highlights the card as the "start here" pick.
 * @param {'idle' | 'connected' | 'disabled'} [props.status='idle'] Connection state of the channel.
 * @param {string} [props.actionLabel='Connect'] Label of the connect button.
 * @param {() => void} [props.onConnect] Called when the connect button is clicked.
 */
export const ChannelCard = ({
  name,
  description,
  initial,
  badge,
  badgeTone = 'neutral',
  recommended = false,
  status = 'idle',
  actionLabel = 'Connect',
  onConnect,
}) => (
  <article
    className={[
      'i1-root i1-channel',
      recommended && 'i1-channel--recommended',
      status === 'disabled' && 'i1-channel--disabled',
    ].filter(Boolean).join(' ')}
    aria-label={name}
  >
    <div className="i1-channel__head">
      <span className="i1-channel__icon" aria-hidden="true">{initial ?? name.slice(0, 1)}</span>
      <div className="i1-channel__titles">
        <h3 className="i1-channel__name">{name}</h3>
        <p className="i1-channel__desc">{description}</p>
      </div>
    </div>
    <div className="i1-channel__foot">
      {badge ? <Badge tone={badgeTone}>{badge}</Badge> : <span />}
      {status === 'connected' ? (
        <span className="i1-channel__status">Connected</span>
      ) : (
        <Button
          size="sm"
          variant={recommended ? 'primary' : 'secondary'}
          disabled={status === 'disabled'}
          onClick={onConnect}
          aria-label={`${actionLabel} ${name}`}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  </article>
);
