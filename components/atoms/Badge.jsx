import '../styles.css';
import { Icon } from './Icon';

/**
 * Small label, as on respond.io's channel catalog ("Popular", "Beta") and settings menu ("New").
 *
 * @param {object} props
 * @param {'info' | 'success' | 'warning' | 'danger' | 'neutral'} [props.tone='neutral'] Colour.
 * @param {string} [props.icon] Optional icon name before the text.
 */
export const Badge = ({ tone = 'neutral', icon, children }) => (
  <span className={`rio-badge rio-badge--${tone}`}>
    {icon && <Icon name={icon} size={12} />}
    {children}
  </span>
);
