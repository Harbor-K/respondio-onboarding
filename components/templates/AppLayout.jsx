import '../styles.css';
import { NavRail } from '../organisms/NavRail';
import { TrialBanner } from '../organisms/TrialBanner';

/**
 * The respond.io app frame: icon rail on the left, trial banner on top, page content in the middle.
 *
 * @param {object} props
 * @param {string} [props.active] Active rail item.
 * @param {React.ReactNode} props.children
 */
export const AppLayout = ({ active, children, onChecklist }) => (
  <div className="rio-app">
    <NavRail active={active} />
    <div className="rio-app__main">
      <TrialBanner daysLeft={5} endDate="Dec 09, 2026" onChecklist={onChecklist} />
      <div className="rio-app__content">{children}</div>
    </div>
  </div>
);
