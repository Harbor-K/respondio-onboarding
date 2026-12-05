import { StrictMode, useCallback, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BannerSlot, BeforeResultPage, BeforeWhatsAppPage, CatalogPage, ChannelsPage, ConnectWhatsAppPage, InboxPage, MetaWindow, OnboardingPage } from '../../components';
import { Intro } from './Intro';

// Task 2 prototype. Before and After start on the same, recreated "Let's get started" page;
// they only differ from "Connect Channel" on.
// - After (default): checklist (Start here) → Channels (where do customers message you? your apps first)
//   → connect WhatsApp (question, check, Meta, result) → Inbox → checklist.
// - Before: checklist → today's Channel Catalog → today's WhatsApp page → Meta → today's result screen.
// - ?outcome=fail or ?outcome=success sets how Meta's step ends. Without it, the Meta mock asks.
// - Events are logged to the browser console as "[event] <time> <name>".
// - The invisible button in the bottom-left corner resets everything (facilitator only).
// - On every load, a short tip points at the Before / After switch and dims the rest; any click
//   closes it. ?intro=off hides it (for test sessions).
const params = new URLSearchParams(window.location.search);
const outcome = ['fail', 'success'].includes(params.get('outcome')) ? params.get('outcome') : undefined;

function After() {
  const [view, setView] = useState('onboarding');
  const [connected, setConnected] = useState(false);
  const exit = (where, isConnected) => {
    if (isConnected) setConnected(true);
    setView({ inbox: 'inbox', channels: 'channels' }[where] ?? 'onboarding');
  };
  if (view === 'channels') return <ChannelsPage onConnect={() => setView('connect')} onBack={() => setView('onboarding')} />;
  if (view === 'connect') return <ConnectWhatsAppPage outcome={outcome} onExit={exit} />;
  if (view === 'inbox') return <InboxPage onBackToChecklist={() => setView('onboarding')} />;
  return <OnboardingPage key={String(connected)} guided channelConnected={connected} onConnectChannel={() => setView('channels')} onNavigate={(l) => l === 'Inbox' && connected && setView('inbox')} />;
}

function Before() {
  const [view, setView] = useState('onboarding');
  const home = () => setView('onboarding');
  if (view === 'catalog') return <CatalogPage onBack={home} onConnect={(name) => name.startsWith('WhatsApp Business') && setView('whatsapp')} />;
  if (view === 'whatsapp' || view === 'meta') {
    return (
      <>
        <BeforeWhatsAppPage onBack={() => setView('catalog')} onStart={() => setView('meta')} onChecklist={home} />
        <div className="rio-scope">
          <MetaWindow open={view === 'meta'} outcome={outcome} onFinish={() => setView('result')} onClose={() => setView('whatsapp')} />
        </div>
      </>
    );
  }
  if (view === 'result') return <BeforeResultPage onBack={() => setView('whatsapp')} />;
  return <OnboardingPage onConnectChannel={() => setView('catalog')} onNavigate={(l) => l === 'Settings' && setView('catalog')} />;
}

function Prototype() {
  const [version, setVersion] = useState(params.get('version') === 'before' ? 'before' : 'after');
  const [run, setRun] = useState(0);
  const [intro, setIntro] = useState(params.get('intro') !== 'off');
  const switchRef = useRef(null);
  const closeIntro = useCallback(() => setIntro(false), []);
  const pick = (v) => {
    setVersion(v);
    setRun(run + 1);
    console.log(`[prototype] showing ${v}`);
  };
  // The switch sits inside the trial banner, between the message and its buttons, so it never
  // covers the page or pushes the recreated app down.
  const sw = (
    <div ref={switchRef} className="rio-proto-switch" role="group" aria-label="Prototype version">
      <span className="rio-proto-switch__label">Prototype</span>
      <button type="button" aria-pressed={version === 'before'} onClick={() => pick('before')}>Before</button>
      <button type="button" aria-pressed={version === 'after'} onClick={() => pick('after')}>After</button>
    </div>
  );
  return (
    <BannerSlot.Provider value={sw}>
      {version === 'before' ? <Before key={run} /> : <After key={run} />}
      <button
        type="button"
        className="rio-proto-reset"
        aria-label="Reset prototype"
        onClick={() => { setRun(run + 1); console.log('[prototype] reset'); }}
      />
      {intro && <Intro target={switchRef} onClose={closeIntro} />}
    </BannerSlot.Provider>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Prototype />
  </StrictMode>,
);
