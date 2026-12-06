import '../styles.css';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';

const ICON = { error: 'alert', success: 'check-circle', info: 'info', warning: 'alert' };

/**
 * Result of a setup step: what happened, why, and what to do next.
 * Errors are announced with role="alert"; other tones with role="status".
 * Only success uses the accent colour: it's the goal of the flow. Errors stay calm, with one next action.
 *
 * @param {object} props
 * @param {'error' | 'success' | 'info' | 'warning'} [props.tone='info']
 * @param {string} props.title One-line result.
 * @param {string} [props.reason] Why it happened, in plain words.
 * @param {string[]} [props.steps] Next steps, in order.
 * @param {string} [props.actionLabel] Main action.
 * @param {() => void} [props.onAction]
 * @param {string} [props.secondaryLabel] Second action.
 * @param {() => void} [props.onSecondary]
 * @param {import('react').ReactNode} [props.children] Extra detail under the reason, such as what was connected.
 */
export const SetupAlert = ({ tone = 'info', title, reason, steps, actionLabel, onAction, secondaryLabel, onSecondary, children }) => (
  <div className={`rio-alert rio-alert--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
    <span className="rio-alert__icon"><Icon name={ICON[tone]} size={20} /></span>
    <div className="rio-alert__body">
      <h3 className="rio-alert__title">{title}</h3>
      {reason && <p className="rio-alert__reason">{reason}</p>}
      {steps?.length > 0 && (
        <ol className="rio-alert__steps">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      )}
      {children}
      {(actionLabel || secondaryLabel) && (
        <div className="rio-alert__actions">
          {actionLabel && <Button onClick={onAction}>{actionLabel}</Button>}
          {secondaryLabel && <Button variant="secondary" onClick={onSecondary}>{secondaryLabel}</Button>}
        </div>
      )}
    </div>
  </div>
);
