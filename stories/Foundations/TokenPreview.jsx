import { useEffect, useState } from 'react';
import '../../tokens/tokens.css';

// Reads a token's current value from tokens/tokens.css, so these pages never
// repeat a value by hand.
const useTokenValue = (name) => {
  const [value, setValue] = useState('');
  useEffect(() => {
    setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
  }, [name]);
  return value;
};

const cell = { padding: '10px 12px', borderBottom: '1px solid #e5e5e5', verticalAlign: 'middle', fontSize: 14 };
const mono = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 13 };

const Table = ({ head, children }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse', margin: '16px 0 32px' }}>
    <thead>
      <tr>{head.map((h) => <th key={h} style={{ ...cell, textAlign: 'left', fontWeight: 600, color: '#525252' }}>{h}</th>)}</tr>
    </thead>
    <tbody>{children}</tbody>
  </table>
);

const ColorRow = ({ name, use }) => {
  const value = useTokenValue(name);
  return (
    <tr>
      <td style={cell}>
        <span style={{ display: 'inline-block', width: 40, height: 40, borderRadius: 8, background: `var(${name})`, border: '1px solid #d4d4d4' }} />
      </td>
      <td style={{ ...cell, ...mono }}>{name}</td>
      <td style={{ ...cell, ...mono }}>{value}</td>
      <td style={cell}>{use}</td>
    </tr>
  );
};

/** Colour swatches. tokens: [{ name: '--rio-color-primary', use: 'Main action' }] */
export const ColorTable = ({ tokens }) => (
  <Table head={['', 'Token', 'Value', 'Use it for']}>
    {tokens.map((t) => <ColorRow key={t.name} {...t} />)}
  </Table>
);

const TypeRow = ({ name, use }) => {
  const value = useTokenValue(name);
  return (
    <tr>
      <td style={{ ...cell, ...mono }}>{name}</td>
      <td style={{ ...cell, ...mono }}>{value}</td>
      <td style={cell}>
        <span style={{ fontFamily: 'var(--rio-font-family)', fontSize: `var(${name})`, lineHeight: 'var(--rio-line-height-tight)' }}>
          Connect your first channel
        </span>
      </td>
      <td style={cell}>{use}</td>
    </tr>
  );
};

/** Type scale with a live sample. */
export const TypeTable = ({ tokens }) => (
  <Table head={['Token', 'Value', 'Sample', 'Use it for']}>
    {tokens.map((t) => <TypeRow key={t.name} {...t} />)}
  </Table>
);

/** Any token shown as a plain name / value / use row (weights, line heights). */
const ValueRow = ({ name, use }) => {
  const value = useTokenValue(name);
  return (
    <tr>
      <td style={{ ...cell, ...mono }}>{name}</td>
      <td style={{ ...cell, ...mono }}>{value}</td>
      <td style={cell}>{use}</td>
    </tr>
  );
};

export const ValueTable = ({ tokens }) => (
  <Table head={['Token', 'Value', 'Use it for']}>
    {tokens.map((t) => <ValueRow key={t.name} {...t} />)}
  </Table>
);

const SpaceRow = ({ name, use }) => {
  const value = useTokenValue(name);
  return (
    <tr>
      <td style={{ ...cell, ...mono }}>{name}</td>
      <td style={{ ...cell, ...mono }}>{value}</td>
      <td style={cell}>
        <span style={{ display: 'inline-block', height: 16, width: `var(${name})`, background: "#6ba4ff", borderRadius: 2 }} />
      </td>
      <td style={cell}>{use}</td>
    </tr>
  );
};

/** Spacing scale drawn as bars. */
export const SpaceTable = ({ tokens }) => (
  <Table head={['Token', 'Value', 'Size', 'Use it for']}>
    {tokens.map((t) => <SpaceRow key={t.name} {...t} />)}
  </Table>
);

const RadiusRow = ({ name, use }) => {
  const value = useTokenValue(name);
  return (
    <tr>
      <td style={{ ...cell, ...mono }}>{name}</td>
      <td style={{ ...cell, ...mono }}>{value}</td>
      <td style={cell}>
        <span style={{ display: 'inline-block', width: 64, height: 40, border: "2px solid #6ba4ff", borderRadius: `var(${name})` }} />
      </td>
      <td style={cell}>{use}</td>
    </tr>
  );
};

/** Corner radius samples. */
export const RadiusTable = ({ tokens }) => (
  <Table head={['Token', 'Value', 'Shape', 'Use it for']}>
    {tokens.map((t) => <RadiusRow key={t.name} {...t} />)}
  </Table>
);
