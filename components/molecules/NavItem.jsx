import '../styles.css';
import { Icon } from '../atoms/Icon';
import { Badge } from '../atoms/Badge';

/**
 * One link in the Workspace settings sidebar: icon, label, optional "New" badge.
 *
 * @param {object} props
 * @param {string} props.icon Icon name.
 * @param {string} props.label
 * @param {boolean} [props.active=false]
 * @param {string} [props.badge]
 * @param {string} [props.href='#']
 */
export const NavItem = ({ icon, label, active = false, badge, href = '#', onClick }) => (
  <a className={`rio-nav-item${active ? ' rio-nav-item--active' : ''}`} href={href} aria-current={active ? 'page' : undefined} onClick={onClick}>
    <Icon name={icon} size={18} />
    <span className="rio-nav-item__label">{label}</span>
    {badge && <Badge tone="warning">{badge}</Badge>}
  </a>
);
