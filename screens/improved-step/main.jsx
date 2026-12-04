import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ConnectWhatsAppPage, OnboardingPage } from '../../components';

// Task 2 prototype: the onboarding checklist, the improved "connect WhatsApp" step,
// and the checklist again once the channel is connected.
function Prototype() {
  const [view, setView] = useState('onboarding');
  const [connected, setConnected] = useState(false);

  if (view === 'connect') {
    return (
      <ConnectWhatsAppPage
        key="connect"
        onExit={(_where, isConnected) => {
          if (isConnected) setConnected(true);
          setView('onboarding');
        }}
      />
    );
  }
  return <OnboardingPage key={String(connected)} channelConnected={connected} onConnectChannel={() => setView('connect')} />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Prototype />
  </StrictMode>,
);
