import '../styles.css';
import { useState } from 'react';
import { SettingsLayout } from '../templates/SettingsLayout';
import { ChannelCard } from '../molecules/ChannelCard';
import { Icon } from '../atoms/Icon';
import { CATALOG } from '../data';

const TABS = ['All', 'Business Messaging', 'Calls', 'RCS', 'SMS', 'Email', 'Live Chat'];

/**
 * Before: respond.io's Channel Catalog today (Settings > Channels > Connect), where
 * "Connect Channel" on the checklist leads. Every channel has the same weight,
 * and two WhatsApp cards are named after Meta products.
 *
 * @param {object} props
 * @param {(name: string) => void} [props.onConnect]
 * @param {() => void} [props.onBack]
 */
export const CatalogPage = ({ onConnect, onBack = () => {} }) => {
  const [tab, setTab] = useState('All');
  return (
    <SettingsLayout title="Channel Catalog" description="Manage your messaging channels and discover new ones to help you acquire more customers." onBack={onBack} onChecklist={onBack}>
      <div className="rio-catalog-bar">
        <div className="rio-tabs" role="tablist" aria-label="Channel types">
          {TABS.map((t) => (
            <button key={t} type="button" role="tab" className="rio-tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <label className="rio-search">
          <Icon name="search" size={20} />
          <span className="rio-visually-hidden">Search Channel Catalog</span>
          <input type="search" placeholder="Search Channel Catalog" />
        </label>
      </div>
      <h2 className="rio-section-label">Business Messaging</h2>
      <div className="rio-channel-grid">
        {CATALOG.map((c) => (
          <ChannelCard key={c.name} {...c} onAction={() => onConnect?.(c.name)} />
        ))}
      </div>
    </SettingsLayout>
  );
};
