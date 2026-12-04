import './issue1.css';

/**
 * Small label on a channel card, such as "Recommended" or "Popular".
 *
 * @param {object} props
 * @param {'recommended' | 'popular' | 'neutral' | 'success'} [props.tone='neutral'] Colour of the badge.
 * @param {React.ReactNode} props.children Badge text.
 */
export const Badge = ({ tone = 'neutral', children }) => (
  <span className={`i1-root i1-badge i1-badge--${tone}`}>{children}</span>
);
