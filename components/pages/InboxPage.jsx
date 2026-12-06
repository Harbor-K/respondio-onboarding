import '../styles.css';
import { useState } from 'react';
import { AppLayout } from '../templates/AppLayout';
import { Button } from '../atoms/Button';
import { ChannelIcon } from '../atoms/ChannelIcon';
import { SetupAlert } from '../molecules/SetupAlert';
import { track } from '../analytics';

/**
 * After "Send a test message": the Inbox with the test message waiting, so the first
 * conversation happens right after connecting (Task 1's goal and guardrail).
 *
 * @param {object} props
 * @param {() => void} [props.onBackToChecklist]
 */
export const InboxPage = ({ onBackToChecklist }) => {
  const [draft, setDraft] = useState('');
  const [replies, setReplies] = useState([]);
  const send = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    if (replies.length === 0) track('first_reply_sent', { channel_type: 'whatsapp' });
    setReplies([...replies, draft.trim()]);
    setDraft('');
  };
  return (
    <AppLayout active="Inbox" onChecklist={onBackToChecklist}>
      <div className="rio-inbox">
        <aside className="rio-inbox__list" aria-label="Conversations">
          <h1 className="rio-inbox__title">Inbox</h1>
          <button type="button" className="rio-inbox__item rio-inbox__item--active" aria-current="true">
            <ChannelIcon channel="whatsapp" size="sm" />
            <span className="rio-inbox__item-text">
              <span className="rio-inbox__item-name">Test contact (you)</span>
              <span className="rio-inbox__item-preview">{replies.at(-1) ?? 'Hi! This is a test message.'}</span>
            </span>
          </button>
        </aside>
        <main className="rio-inbox__thread" aria-label="Test contact (you)">
          <header className="rio-inbox__thread-head">
            <ChannelIcon channel="whatsapp" size="sm" />
            <span>Test contact (you) · WhatsApp</span>
          </header>
          {replies.length === 0 && (
            <p className="rio-inbox__hint" role="note">
              This test message checks the connection. From now on, WhatsApp customer messages arrive here too, in the <strong>Inbox</strong> (in the main menu). Try sending a reply.
            </p>
          )}
          <ol className="rio-inbox__messages">
            <li className="rio-bubble rio-bubble--in">Hi! This is a test message.</li>
            {replies.map((r, i) => <li key={i} className="rio-bubble rio-bubble--out">{r}</li>)}
          </ol>
          {replies.length > 0 && (
            <SetupAlert
              tone="success"
              title="Your first conversation is done"
              reason="You can find customer messages any time in the Inbox, in the main menu."
              actionLabel="Back to checklist"
              onAction={onBackToChecklist}
            />
          )}
          <form className="rio-composer" onSubmit={send}>
            <label className="rio-visually-hidden" htmlFor="rio-reply">Reply</label>
            <input id="rio-reply" className="rio-composer__input" placeholder="Reply to the test message" value={draft} onChange={(e) => setDraft(e.target.value)} />
            <Button type="submit" disabled={!draft.trim()}>Send</Button>
          </form>
        </main>
      </div>
    </AppLayout>
  );
};
