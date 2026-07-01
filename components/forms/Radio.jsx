import React from 'react';

/** Radio — circular, red dot when selected. Use within a group by name. */
export function Radio({ checked = false, onChange, label, name, value, disabled = false, id, style = {}, ...rest }) {
  const fid = id || React.useId();
  return (
    <label htmlFor={fid} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style }}>
      <span style={{
        width: 20, height: 20, flex: 'none', borderRadius: '50%',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        border: `1.5px solid ${checked ? 'var(--brand)' : 'var(--border-strong)'}`,
        background: 'var(--surface-card)', transition: 'border-color var(--dur-fast)',
      }}>
        {checked && <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--brand)' }} />}
      </span>
      <input id={fid} type="radio" name={name} value={value} checked={checked} onChange={onChange} disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} {...rest} />
      {label && <span style={{ font: 'var(--fw-regular) var(--fs-body)/1.3 var(--font-sans)', color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
