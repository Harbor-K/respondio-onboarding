import '../styles.css';
import { Icon } from './Icon';

/**
 * Action button, styled like respond.io's buttons (8px radius, 14px medium label).
 *
 * @param {object} props
 * @param {'primary' | 'secondary' | 'tertiary'} [props.variant='primary'] Primary for the one main action on a screen;
 *   secondary is the outlined button used on cards; tertiary is text only.
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] Height: sm 28px, md 32px, lg 44px (touch).
 * @param {string} [props.icon] Icon name shown before the label.
 * @param {boolean} [props.fullWidth=false] Stretches to the container width.
 * @param {boolean} [props.loading=false] Shows a spinner and blocks clicks while an action runs.
 * @param {boolean} [props.disabled=false] Blocks the action.
 * @param {'hover' | 'focus' | 'active'} [props.forceState] Shows a state without interaction. For Storybook only.
 */
export const Button = ({
  variant = 'primary',
  size = 'md',
  icon,
  fullWidth = false,
  loading = false,
  disabled = false,
  forceState,
  children,
  type = 'button',
  className,
  ...rest
}) => (
  <button
    type={type}
    className={[
      'rio-button',
      `rio-button--${variant}`,
      `rio-button--${size}`,
      fullWidth && 'rio-button--full',
      className,
    ].filter(Boolean).join(' ')}
    data-force-state={forceState}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    {...rest}
  >
    {loading ? <span className="rio-button__spinner" aria-hidden="true" /> : icon && <Icon name={icon} />}
    {children}
  </button>
);
