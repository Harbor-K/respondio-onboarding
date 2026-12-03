import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Placeholder until the screen is built.
function Screen() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 48 }}>
      <h1>Second screen</h1>
      <p>Task 3: a screen built with an AI tool using the shared components.</p>
      <p>Coming soon.</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Screen />
  </StrictMode>,
);
