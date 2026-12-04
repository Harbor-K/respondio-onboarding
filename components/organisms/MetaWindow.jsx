import '../styles.css';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { ChannelIcon } from '../atoms/ChannelIcon';

/**
 * Stand-in for Meta's sign-up pop-up. The real one is Meta's and is not redesigned here;
 * this dialog only lets a reviewer choose how it ends, to see respond.io's result screen.
 *
 * @param {object} props
 * @param {boolean} props.open
 * @param {(outcome: 'success' | 'failed') => void} props.onFinish
 * @param {() => void} props.onClose
 */
export const MetaWindow = ({ open, onFinish, onClose }) => {
  if (!open) return null;
  return (
    <div className="rio-dialog-backdrop">
      <div className="rio-dialog" role="dialog" aria-modal="true" aria-labelledby="rio-meta-title">
        <header className="rio-dialog__head">
          <ChannelIcon channel="meta" size="sm" />
          <h2 id="rio-meta-title" className="rio-dialog__title">Meta’s sign-up window</h2>
          <button type="button" className="rio-icon-button" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
        </header>
        <p className="rio-dialog__text">
          In the real product, Meta’s own window opens here. It is outside respond.io’s control and is not changed by this fix.
        </p>
        <p className="rio-dialog__note"><Icon name="info" size={14} /> Prototype: choose how Meta’s step ends.</p>
        <div className="rio-dialog__actions">
          <Button variant="secondary" onClick={() => onFinish('failed')}>Meta step fails</Button>
          <Button onClick={() => onFinish('success')} autoFocus>Meta step finishes</Button>
        </div>
      </div>
    </div>
  );
};
