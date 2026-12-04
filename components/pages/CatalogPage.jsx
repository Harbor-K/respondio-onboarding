import '../styles.css';
import { SettingsLayout } from '../templates/SettingsLayout';
import { ChannelCard } from '../molecules/ChannelCard';
import { CATALOG } from '../data';

/**
 * Before: respond.io's channel catalog today. Every channel has the same weight,
 * and two WhatsApp cards are named after Meta products.
 *
 * @param {object} props
 * @param {(name: string) => void} [props.onConnect]
 * @param {() => void} [props.onBack]
 */
export const CatalogPage = ({ onConnect, onBack = () => {} }) => (
  <SettingsLayout title="Channel Catalog" description="Manage your messaging channels and discover new ones to help you acquire more customers." onBack={onBack}>
    <h2 className="rio-section-label">Business Messaging</h2>
    <div className="rio-channel-grid">
      {CATALOG.map((c) => (
        <ChannelCard key={c.name} {...c} onAction={() => onConnect?.(c.name)} />
      ))}
    </div>
  </SettingsLayout>
);
