import '../styles.css';
import { useContext } from 'react';
import { BannerSlot } from './BannerSlot';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';

/**
 * The trial banner across the top of respond.io during the 7-day trial.
 * Hidden on phones, as in the app. If a prototype puts a control in the banner (BannerSlot),
 * phones show only that control, in a thin bar.
 *
 * @param {object} props
 * @param {number} props.daysLeft
 * @param {string} props.endDate For example "Dec 09, 2026".
 * @param {() => void} [props.onChecklist]
 */
export const TrialBanner = ({ daysLeft, endDate, onChecklist }) => {
  const slot = useContext(BannerSlot);
  return (
  <div className={`rio-banner${slot ? ' rio-banner--slot' : ''}`} role="region" aria-label="Trial">
    <Icon name="info-circle-bold" size={20} />
    <p className="rio-banner__text">
      <span className="rio-banner__long">Your Growth Plan trial ends in {daysLeft} days on {endDate}. Upgrade now to avoid service disruption!</span>
      <span className="rio-banner__short">Trial ends in {daysLeft} days</span>
    </p>
    {slot && <div className="rio-banner__slot">{slot}</div>}
    <div className="rio-banner__actions">
      <Button size="sm" variant="secondary" onClick={onChecklist} className="rio-banner__checklist">Onboarding checklist</Button>
      <Button size="sm">Upgrade now</Button>
    </div>
  </div>
  );
};
