import '../styles.css';
/**
 * Thin progress bar with a count, as on respond.io's onboarding checklist ("1 of 4").
 *
 * @param {object} props
 * @param {number} props.value Steps done.
 * @param {number} props.max Total steps.
 * @param {string} [props.label='Onboarding progress'] Accessible name.
 */
export const ProgressBar = ({ value, max, label = 'Onboarding progress' }) => (
  <div className="rio-progress">
    <div
      className="rio-progress__track"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <div className="rio-progress__fill" style={{ width: `${(value / max) * 100}%` }} />
    </div>
    <span className="rio-progress__count">{value} of {max}</span>
  </div>
);
