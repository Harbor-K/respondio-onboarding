import '../components/components.css';

/** Puts a single component on the dark surface it is designed for. */
export const onDark = (maxWidth) => (Story) => (
  <div className="rio-root rio-canvas" style={maxWidth ? { maxWidth } : undefined}>
    <Story />
  </div>
);
