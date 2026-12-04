import '../styles.css';
import { useState } from 'react';
import { AppLayout } from '../templates/AppLayout';
import { ChecklistTask } from '../molecules/ChecklistTask';
import { ProgressBar } from '../atoms/ProgressBar';
import { Button } from '../atoms/Button';
import { ChannelIcon } from '../atoms/ChannelIcon';
import { Icon } from '../atoms/Icon';
import { ONBOARDING_TASKS } from '../data';

const RESOURCES = [
  { icon: 'external', label: 'Watch Inbox intro' },
  { icon: 'message', label: 'Contact support' },
  { icon: 'contacts', label: 'Book a demo' },
  { icon: 'help', label: 'Help center' },
  { icon: 'book', label: 'Video guides' },
];

/**
 * respond.io's "Let's get started" page with the onboarding checklist.
 *
 * @param {object} props
 * @param {boolean} [props.channelConnected=false] Marks the first task done.
 * @param {() => void} [props.onConnectChannel] Called by the first task's button.
 */
export const OnboardingPage = ({ channelConnected = false, onConnectChannel }) => {
  const [open, setOpen] = useState(channelConnected ? 'lifecycle' : 'channels');
  const done = channelConnected ? 1 : 0;
  return (
    <AppLayout active="Onboarding">
      <div className="rio-onboarding">
        <main className="rio-onboarding__main">
          <header className="rio-onboarding__head">
            <h1 className="rio-onboarding__title"><span aria-hidden="true">👋</span> Hello! Let’s get started.</h1>
            <ProgressBar value={done} max={ONBOARDING_TASKS.length} />
          </header>
          {ONBOARDING_TASKS.map((t, i) => (
            <ChecklistTask
              key={t.id}
              title={t.title}
              done={i === 0 && channelConnected}
              open={open === t.id}
              onToggle={() => setOpen(open === t.id ? null : t.id)}
            >
              {t.id === 'channels' ? (
                channelConnected ? (
                  <div className="rio-task__content">
                    <p className="rio-connected-row"><ChannelIcon channel="whatsapp" size="sm" /> WhatsApp is connected. New messages arrive in your Inbox.</p>
                    <Button variant="secondary" icon="plus">Connect another channel</Button>
                  </div>
                ) : (
                  <div className="rio-task__content">
                    <p>Chat and call customers from apps like WhatsApp, Messenger, and TikTok, connected as Channels in one unified inbox.</p>
                    <Button onClick={onConnectChannel}>Connect Channel</Button>
                  </div>
                )
              ) : (
                <div className="rio-task__content"><p>Not part of this prototype.</p></div>
              )}
            </ChecklistTask>
          ))}
        </main>
        <aside className="rio-onboarding__aside" aria-labelledby="rio-resources">
          <h2 id="rio-resources" className="rio-onboarding__aside-title">Resources</h2>
          <ul className="rio-resource-list">
            {RESOURCES.map((r) => (
              <li key={r.label}><a href="#" onClick={(e) => e.preventDefault()}><Icon name={r.icon} />{r.label}</a></li>
            ))}
          </ul>
        </aside>
      </div>
    </AppLayout>
  );
};
