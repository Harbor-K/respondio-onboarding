import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Placeholder until the screen is built.
function Screen() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 48 }}>
      <h1>Improved onboarding step</h1>
      <p>Task 2 prototype: the redesigned onboarding step.</p>
      <p>Coming soon.</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Screen />
  </StrictMode>,
);
