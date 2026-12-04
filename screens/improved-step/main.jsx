import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BeforeResultPage, CatalogPage, ConnectWhatsAppPage, InboxPage, OnboardingPage } from '../../components';

// Task 2 prototype.
// - After (default): checklist → connect WhatsApp (question, check, Meta, result) → Inbox → checklist.
// - Before: checklist → today's channel catalog → today's result screen.
// - ?outcome=fail or ?outcome=success sets how Meta's step ends. Without it, the Meta mock asks.
// - Events are logged to the browser console as "[event] <time> <name>".
// - The invisible button in the bottom-left corner resets everything (facilitator only).
const params = new URLSearchParams(window.location.search);
const outcome = ['fail', 'success'].includes(params.get('outcome')) ? params.get('outcome') : undefined;

function After() {
  const [view, setView] = useState('onboarding');
  const [connected, setConnected] = useState(false);
  const exit = (where, isConnected) => {
    if (isConnected) setConnected(true);
    setView(where === 'inbox' ? 'inbox' : 'onboarding');
  };
  if (view === 'connect') return <ConnectWhatsAppPage outcome={outcome} onExit={exit} />;
  if (view === 'inbox') return <InboxPage onBackToChecklist={() => setView('onboarding')} />;
  return <OnboardingPage key={String(connected)} channelConnected={connected} onConnectChannel={() => setView('connect')} />;
}

function Before() {
  const [view, setView] = useState('onboarding');
  if (view === 'catalog') return <CatalogPage onBack={() => setView('onboarding')} onConnect={(name) => name.startsWith('WhatsApp') && setView('result')} />;
  if (view === 'result') return <BeforeResultPage onBack={() => setView('catalog')} />;
  return <OnboardingPage onConnectChannel={() => setView('catalog')} />;
}

function Prototype() {
  const [version, setVersion] = useState(params.get('version') === 'before' ? 'before' : 'after');
  const [run, setRun] = useState(0);
  const pick = (v) => {
    setVersion(v);
    setRun(run + 1);
    console.log(`[prototype] showing ${v}`);
  };
  return (
    <>
      <div className="rio-scope rio-proto-bar">
        <span className="rio-proto-bar__label" id="proto-version">Prototype</span>
        <div className="rio-proto-bar__switch" role="group" aria-labelledby="proto-version">
          <button type="button" aria-pressed={version === 'before'} onClick={() => pick('before')}>Before</button>
          <button type="button" aria-pressed={version === 'after'} onClick={() => pick('after')}>After</button>
        </div>
      </div>
      {version === 'before' ? <Before key={run} /> : <After key={run} />}
      <button
        type="button"
        className="rio-proto-reset"
        aria-label="Reset prototype"
        onClick={() => { setRun(run + 1); console.log('[prototype] reset'); }}
      />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Prototype />
  </StrictMode>,
);
