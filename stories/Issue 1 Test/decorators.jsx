import './Components/issue1.css';

/** Puts a single component on the dark surface it is designed for. */
export const onDark = (maxWidth) => (Story) => (
  <div className="i1-root i1-canvas" style={maxWidth ? { maxWidth } : undefined}>
    <Story />
  </div>
);
