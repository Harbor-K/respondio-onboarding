import '../styles.css';
import { Icon } from '../atoms/Icon';

/**
 * Where the user is in the connect flow. Each step is done, current, upcoming or failed.
 *
 * @param {object} props
 * @param {string[]} props.steps Step labels.
 * @param {number} props.current Index of the current step (0-based).
 * @param {boolean} [props.failed=false] Marks the current step as failed.
 * @param {boolean} [props.complete=false] Marks every step as done.
 */
export const StepProgress = ({ steps, current, failed = false, complete = false }) => (
  <ol className="rio-steps" aria-label="Setup progress">
    {steps.map((label, i) => {
      const state = complete || i < current ? 'done' : i === current ? (failed ? 'failed' : 'current') : 'todo';
      return (
        <li key={label} className={`rio-steps__item rio-steps__item--${state}`} aria-current={state === 'current' || state === 'failed' ? 'step' : undefined}>
          <span className="rio-steps__marker" aria-hidden="true">
            {state === 'done' ? <Icon name="check" size={12} /> : state === 'failed' ? '!' : i + 1}
          </span>
          <span className="rio-steps__label">
            {label}
            <span className="rio-visually-hidden">
              {state === 'done' ? ' (done)' : state === 'failed' ? ' (needs attention)' : state === 'current' ? ' (current step)' : ''}
            </span>
          </span>
        </li>
      );
    })}
  </ol>
);
