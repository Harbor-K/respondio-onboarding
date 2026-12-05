import '../styles.css';
import { useId, useState } from 'react';
import { SettingsLayout } from '../templates/SettingsLayout';
import { ChannelCard } from '../molecules/ChannelCard';
import { SetupAlert } from '../molecules/SetupAlert';
import { Icon } from '../atoms/Icon';
import { track } from '../analytics';
import { APPS, MORE_CHANNELS, NO_APP } from '../data';

/**
 * After: the Channels page that "Connect Channel" opens, in the same tab. It asks one question,
 * "Where do customers message you now?", then shows those apps first. The full list stays one
 * click away. WhatsApp is one card here; its two Meta options come on the next screen.
 *
 * @param {object} props
 * @param {string[]} [props.initialApps=[]] Apps already picked (for stories).
 * @param {boolean} [props.initialShowAll] Opens the full list.
 * @param {(channel: string) => void} [props.onConnect] Called with the channel key, e.g. 'whatsapp'.
 * @param {() => void} [props.onBack] Back to the checklist.
 */
export const ChannelsPage = ({ initialApps = [], initialShowAll, onConnect, onBack }) => {
  const group = useId();
  const [apps, setApps] = useState(initialApps);
  const [none, setNone] = useState(false);
  const [showAll, setShowAll] = useState(initialShowAll ?? false);
  const [notBuilt, setNotBuilt] = useState(null);

  const picked = APPS.filter((a) => apps.includes(a.value));
  const rest = [...APPS.filter((a) => !apps.includes(a.value)), ...MORE_CHANNELS];
  const listOpen = showAll || none || picked.length === 0;

  const toggle = (value) => {
    const next = apps.includes(value) ? apps.filter((v) => v !== value) : [...apps, value];
    setApps(next);
    setNone(false);
    track('apps_selected', { apps: next });
  };
  const pickNone = () => {
    setApps([]);
    setNone(!none);
    track('apps_selected', { apps: [], none: !none });
  };
  const connect = (card, from) => {
    track('channel_option_selected', { channel: card.channel, from });
    if (card.channel === 'whatsapp') onConnect?.('whatsapp');
    else setNotBuilt(card.name);
  };

  return (
    <SettingsLayout
      title="Channels"
      description="Tell us where your customers message you. We’ll show those apps first."
      onBack={onBack}
      onChecklist={onBack}
    >
      <div className="rio-channels">
        <section className="rio-question" aria-labelledby={`${group}-q`}>
          <div className="rio-question__head">
            <h2 id={`${group}-q`} className="rio-question__title">Where do customers message you now?</h2>
            <p className="rio-question__hint">Pick all that apply.</p>
          </div>
          <div className="rio-answers" role="group" aria-labelledby={`${group}-q`}>
            {APPS.map((a) => (
              <ChannelCard key={a.value} selectable multiple compact name={a.name} channel={a.channel} checked={apps.includes(a.value)} onSelect={() => toggle(a.value)} />
            ))}
            <ChannelCard selectable multiple compact name={NO_APP.name} checked={none} onSelect={pickNone} />
          </div>
        </section>

        {notBuilt && (
          <SetupAlert
            tone="info"
            title={`${notBuilt} isn’t built in this prototype`}
            reason="Only WhatsApp is built. Other apps connect the same way as in respond.io today."
            actionLabel="Got it"
            onAction={() => setNotBuilt(null)}
          />
        )}

        {picked.length > 0 && (
          <section className="rio-channels__group" aria-labelledby={`${group}-yours`}>
            <h2 id={`${group}-yours`} className="rio-channels__label">Your apps <span>{picked.length}</span></h2>
            <div className="rio-channel-grid">
              {picked.map((a) => (
                <ChannelCard key={a.value} {...a} status="recommended" onAction={() => connect(a, 'your_apps')} />
              ))}
            </div>
          </section>
        )}

        <section className="rio-channels__group" aria-labelledby={`${group}-all`}>
          {picked.length > 0 ? (
            <button type="button" className="rio-channels__toggle" aria-expanded={listOpen} aria-controls={`${group}-list`} onClick={() => setShowAll(!showAll)}>
              <span id={`${group}-all`} className="rio-channels__label">Other channels <span>{rest.length}</span></span>
              <span className="rio-channels__toggle-action">{listOpen ? 'Hide' : 'Show all'}<Icon name={listOpen ? 'arrow-up' : 'arrow-down'} size={16} /></span>
            </button>
          ) : (
            <h2 id={`${group}-all`} className="rio-channels__label">All channels <span>{rest.length}</span></h2>
          )}
          <div id={`${group}-list`} className="rio-channel-grid" hidden={!listOpen}>
            {rest.map((c) => (
              <ChannelCard key={c.name} {...c} onAction={() => connect(c, 'all_channels')} />
            ))}
          </div>
        </section>
      </div>
    </SettingsLayout>
  );
};
