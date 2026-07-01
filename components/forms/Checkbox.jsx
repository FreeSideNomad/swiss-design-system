import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Checkbox — square, red when checked. */
export function Checkbox({ checked = false, onChange, label, disabled = false, id, style = {}, ...rest }) {
  const fid = id || React.useId();
  return (
    <label htmlFor={fid} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style }}>
      <span style={{
        width: 20, height: 20, flex: 'none',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-sm)',
        border: `1.5px solid ${checked ? 'var(--brand)' : 'var(--border-strong)'}`,
        background: checked ? 'var(--brand)' : 'var(--surface-card)',
        color: '#fff', transition: 'background var(--dur-fast), border-color var(--dur-fast)',
      }}>
        {checked && <Icon name="check" size={14} strokeWidth={3} />}
      </span>
      <input id={fid} type="checkbox" checked={checked} onChange={onChange} disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} {...rest} />
      {label && <span style={{ font: 'var(--fw-regular) var(--fs-body)/1.3 var(--font-sans)', color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
