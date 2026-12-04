import './issue1.css';
import { Button } from './Button';

const ICON = { error: '!', success: '✓', info: 'i' };

/**
 * Result of the Meta step: says what happened, why, and what to do next.
 *
 * @param {object} props
 * @param {'error' | 'success' | 'info'} [props.tone='info'] Result type.
 * @param {string} props.title One-line result.
 * @param {string} [props.reason] Why it happened, in plain words.
 * @param {string[]} [props.steps] Next steps, in order.
 * @param {string} [props.actionLabel] Main action label.
 * @param {() => void} [props.onAction] Main action handler.
 * @param {string} [props.secondaryLabel] Secondary action label.
 * @param {() => void} [props.onSecondary] Secondary action handler.
 */
export const SetupAlert = ({ tone = 'info', title, reason, steps, actionLabel, onAction, secondaryLabel, onSecondary }) => (
  <div className={`i1-root i1-alert i1-alert--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
    <span className="i1-alert__icon" aria-hidden="true">{ICON[tone]}</span>
    <div className="i1-alert__body">
      <h3 className="i1-alert__title">{title}</h3>
      {reason && <p className="i1-alert__reason">{reason}</p>}
      {steps?.length > 0 && (
        <ol className="i1-alert__steps">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      )}
      {(actionLabel || secondaryLabel) && (
        <div className="i1-alert__actions">
          {actionLabel && <Button size="sm" onClick={onAction}>{actionLabel}</Button>}
          {secondaryLabel && <Button size="sm" variant="ghost" onClick={onSecondary}>{secondaryLabel}</Button>}
        </div>
      )}
    </div>
  </div>
);
