import '../styles.css';
import { useState } from 'react';
import { AppLayout } from '../templates/AppLayout';
import { ChecklistTask } from '../molecules/ChecklistTask';
import { SetupAlert } from '../molecules/SetupAlert';
import { ProgressBar } from '../atoms/ProgressBar';
import { Button } from '../atoms/Button';
import { ChannelIcon } from '../atoms/ChannelIcon';
import { Icon } from '../atoms/Icon';
import { ONBOARDING_TASKS } from '../data';

// The "Resources" column, with respond.io's icons.
const RESOURCES = [
  { icon: 'video-circle', label: 'Watch Inbox intro' },
  { icon: 'message-2', label: 'Contact support' },
  { icon: 'device-message', label: 'Book a demo' },
  { icon: 'help-circle', label: 'Help center' },
  { icon: 'book', label: 'Video guides' },
];

// Channel logos around the respond.io mark, as in the app's animated picture (positions in px on a 267px tile).
const COLLAGE = [
  ['calls', 101, 38], ['whatsapp', 155, 38], ['messenger', 198, 68], ['sms', 57, 68], ['email', 36, 115],
  ['tiktok', 220, 115], ['viber', 43, 166], ['wechat', 213, 166], ['line', 77, 206], ['telegram', 128, 222], ['instagram', 178, 206],
];

const ChannelCollage = () => (
  <div className="rio-collage" aria-hidden="true">
    {COLLAGE.map(([c, x, y]) => (
      <span key={c} className="rio-collage__dot" style={{ left: x, top: y }}><ChannelIcon channel={c} size="sm" disc /></span>
    ))}
    <span className="rio-collage__center">
      <svg width="30" height="22" viewBox="0 0 22 16" fill="none" stroke="#4d7cfe" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1.8 8.2l3.6 4.6L12.6 2.6" /><path d="M9.6 12.8L19.8 2.6" /><path d="M6.6 8.8l3 4" />
      </svg>
    </span>
  </div>
);

const STAGES = [['🆕', 'New Lead'], ['🔥', 'Hot Lead'], ['💵', 'Payment'], ['🤩', 'Customer']];

const LifecycleBody = () => (
  <div className="rio-task__row">
    <div className="rio-task__text">
      <p>Track and manage your customers throughout every stage of your sales process. We’ve set up default Lifecycle Stages to help you get started.</p>
      <div className="rio-stages">
        <p className="rio-stages__title">Lifecycle Stages</p>
        <p className="rio-stages__desc">Organize and track Contacts through key stages of their journey.</p>
        <div className="rio-stages__chips">{STAGES.map(([e, l]) => <span key={l} className="rio-stage"><span aria-hidden="true">{e}</span> {l}</span>)}</div>
        <p className="rio-stages__title">Lost Stages</p>
        <p className="rio-stages__desc">Track where Contacts go after exiting your sales process.</p>
        <div className="rio-stages__chips"><span className="rio-stage"><span aria-hidden="true">🧊</span> Cold Lead</span></div>
      </div>
      <div className="rio-task__actions">
        <Button size="sm">Got it!</Button>
        <Button size="sm" variant="secondary">Customize Lifecycle</Button>
      </div>
    </div>
    <div className="rio-task__media rio-task__media--video" aria-hidden="true"><span><Icon name="play" size={22} /></span></div>
  </div>
);

const AI_POINTS = [
  ['messages', 'Replies to messages instantly, 24/7'],
  ['refresh-circle', 'Updates Lifecycle Stages and Contact fields automatically'],
  ['profile-2user', 'Assigns conversations to other agents, teams and AI Agents'],
  ['book', 'Answers questions from uploaded business information'],
];

const AiAgentBody = () => (
  <div className="rio-task__row">
    <div className="rio-task__text">
      <ul className="rio-ai-points">
        {AI_POINTS.map(([icon, text]) => <li key={text}><span><Icon name={icon} size={16} /></span>{text}</li>)}
      </ul>
      <div className="rio-task__actions"><Button size="sm" className="rio-button--ai"><Icon name="ai-agent" size={16} />Set up AI Agent</Button></div>
    </div>
  </div>
);

const InviteBody = () => (
  <div className="rio-task__text">
    <p>Add teammates to respond.io to boost productivity and ensure no conversation is missed. Assign roles and access levels to keep data secure and workflows organized.</p>
    <div className="rio-task__actions"><Button size="sm" variant="secondary" icon="plus">Invite teammates</Button></div>
  </div>
);

/**
 * respond.io's "Let's get started" page with the onboarding checklist, laid out as in the app
 * (5 Dec 2026): greeting and progress, four expandable tasks, and the Resources column.
 * Before and After both start here. After (`guided`) marks Connect Channels "Start here" and the
 * other three "Next", so the first step is clear (Task 1, Issue 2).
 *
 * @param {object} props
 * @param {string} [props.name='Harbor'] Name in the greeting.
 * @param {boolean} [props.guided=false] After: "Start here" on the first task, "Next" on the others.
 * @param {boolean} [props.channelConnected=false] Marks the first task done.
 * @param {() => void} [props.onConnectChannel] Called by the first task's button.
 * @param {(label: string) => void} [props.onNavigate] Rail clicks.
 */
export const OnboardingPage = ({ name = 'Harbor', guided = false, channelConnected = false, onConnectChannel, onNavigate }) => {
  const [open, setOpen] = useState(channelConnected ? 'lifecycle' : 'channels');
  const done = channelConnected ? 1 : 0;
  return (
    <AppLayout active="Onboarding" onboardingDone={done} onNavigate={onNavigate}>
      <div className="rio-onboarding">
        <main className="rio-onboarding__main">
          <header className="rio-onboarding__head">
            <h1 className="rio-onboarding__title"><span className="rio-onboarding__wave" aria-hidden="true">👋</span> Hello, {name}! Let's get started.</h1>
            <ProgressBar value={done} max={ONBOARDING_TASKS.length} />
          </header>
          {/* Phones only, as respond.io shows it at 375px wide. */}
          <div className="rio-onboarding__phone-note">
            <SetupAlert tone="warning" title="Web app recommended" reason="Setup and checklist work best on a larger screen in the web app." />
          </div>
          <div className="rio-onboarding__tasks">
            {ONBOARDING_TASKS.map((t, i) => (
              <ChecklistTask
                key={t.id}
                title={t.title}
                done={i === 0 && channelConnected}
                tag={guided && !channelConnected ? (i === 0 ? { label: 'Start here', tone: 'success' } : { label: 'Next' }) : undefined}
                open={open === t.id}
                onToggle={() => setOpen(open === t.id ? null : t.id)}
              >
                {t.id === 'channels' && (
                  <div className="rio-task__row">
                    <div className="rio-task__text">
                      {channelConnected ? (
                        <p className="rio-connected-row"><ChannelIcon channel="whatsapp" size="sm" /> WhatsApp is connected. New messages arrive in your Inbox.</p>
                      ) : (
                        <p>Chat and call customers from apps like WhatsApp, Messenger, and TikTok—connected as Channels in one unified inbox.</p>
                      )}
                      <div className="rio-task__actions">
                        <Button onClick={onConnectChannel}>{channelConnected ? 'Connect another channel' : 'Connect Channel'}</Button>
                      </div>
                    </div>
                    <ChannelCollage />
                  </div>
                )}
                {t.id === 'lifecycle' && <LifecycleBody />}
                {t.id === 'ai' && <AiAgentBody />}
                {t.id === 'team' && <InviteBody />}
              </ChecklistTask>
            ))}
          </div>
        </main>
        <aside className="rio-onboarding__aside" aria-labelledby="rio-resources">
          <h2 id="rio-resources" className="rio-onboarding__aside-title">Resources</h2>
          <ul className="rio-resource-list">
            {RESOURCES.map((r) => (
              <li key={r.label}><a href="#" onClick={(e) => e.preventDefault()}><Icon name={r.icon} size={18} />{r.label}</a></li>
            ))}
          </ul>
        </aside>
      </div>
    </AppLayout>
  );
};
