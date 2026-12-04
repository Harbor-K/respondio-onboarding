import '../components/styles.css';

/** Puts a component on respond.io's dark app background. */
export const onDark = (maxWidth) => (Story) => (
  <div className="rio-scope" style={{ background: 'var(--rio-color-bg)', padding: 24, borderRadius: 8, maxWidth }}>
    <Story />
  </div>
);

/** Same, on the lighter card surface. */
export const onSurface = (maxWidth) => (Story) => (
  <div className="rio-scope" style={{ background: 'var(--rio-color-surface)', padding: 24, borderRadius: 8, maxWidth }}>
    <Story />
  </div>
);
