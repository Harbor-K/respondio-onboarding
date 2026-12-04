import './components.css';

/**
 * Action button. Uses tokens only.
 *
 * @param {object} props
 * @param {'primary' | 'secondary' | 'ghost'} [props.variant='primary'] Visual weight: primary for the one main action on a screen.
 * @param {'md' | 'sm'} [props.size='md'] Height: md (40px) or sm (32px).
 * @param {boolean} [props.loading=false] Shows a spinner and blocks clicks while an action runs.
 * @param {boolean} [props.disabled=false] Blocks the action.
 * @param {React.ReactNode} props.children Button label.
 * @param {() => void} [props.onClick] Click handler.
 */
export const Button = ({ variant = 'primary', size = 'md', loading = false, disabled = false, children, onClick, ...rest }) => (
  <button
    type="button"
    className={`rio-root rio-button rio-button--${variant} rio-button--${size}`}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    onClick={onClick}
    {...rest}
  >
    {loading && <span className="rio-button__spinner" aria-hidden="true" />}
    {children}
  </button>
);
