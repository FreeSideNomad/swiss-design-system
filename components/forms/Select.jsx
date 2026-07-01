import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Select — native dropdown styled to match Input. */
export function Select({ label, value, onChange, options = [], disabled = false, id, style = {}, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && (
        <label htmlFor={fid} style={{ font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          {label}
        </label>
      )}
      <div style={{
        position: 'relative', display: 'flex', alignItems: 'center',
        height: 48, padding: '0 14px',
        background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
        border: `1px solid ${focus ? 'var(--focus-ring)' : 'var(--border-default)'}`,
        boxShadow: focus ? '0 0 0 3px rgba(11,37,69,0.12)' : 'none',
        borderRadius: 'var(--radius-md)',
        transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
      }}>
        <select
          id={fid} value={value} onChange={onChange} disabled={disabled}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent',
            font: 'var(--fw-regular) var(--fs-body)/1.4 var(--font-sans)',
            color: 'var(--text-strong)', appearance: 'none', cursor: 'pointer',
            paddingRight: 20,
          }}
          {...rest}
        >
          {options.map((o) => {
            const val = typeof o === 'string' ? o : o.value;
            const lbl = typeof o === 'string' ? o : o.label;
            return <option key={val} value={val}>{lbl}</option>;
          })}
        </select>
        <span style={{ position: 'absolute', right: 12, pointerEvents: 'none', color: 'var(--text-subtle)', display: 'flex' }}>
          <Icon name="chevron-down" size={18} />
        </span>
      </div>
    </div>
  );
}
