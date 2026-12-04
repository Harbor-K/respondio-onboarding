import '../styles.css';
import { SettingsLayout } from '../templates/SettingsLayout';
import { Button } from '../atoms/Button';

/**
 * Before: what the user sees after Meta's pop-up closes today. The same screen
 * whether setup worked or failed; the reason is only in Meta Business Suite.
 *
 * @param {object} props
 * @param {() => void} [props.onBack]
 */
export const BeforeResultPage = ({ onBack = () => {} }) => (
  <SettingsLayout title="WhatsApp Business Platform (API)" description="Connect WhatsApp Business API via Facebook." onBack={onBack}>
    <div className="rio-before-result">
      <p>Meta’s window closed.</p>
      <Button>Continue to feature setup</Button>
    </div>
  </SettingsLayout>
);
