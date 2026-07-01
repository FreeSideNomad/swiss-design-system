import React from 'react';

/** Switch — toggle. Track turns red when on. Crisp, no bounce. */
export function Switch({ checked = false, onChange, label, disabled = false, id, style = {}, ...rest }) {
  const fid = id || React.useId();
  return (
    <label htmlFor={fid} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style }}>
      <span style={{
        width: 40, height: 24, flex: 'none', borderRadius: 'var(--radius-full)',
        background: checked ? 'var(--brand)' : 'var(--neutral-300)',
        position: 'relative', transition: 'background var(--dur-base) var(--ease-standard)',
      }}>
        <span style={{
          position: 'absolute', top: 3, left: checked ? 19 : 3,
          width: 18, height: 18, borderRadius: '50%', background: '#fff',
          boxShadow: 'var(--shadow-sm)',
          transition: 'left var(--dur-base) var(--ease-standard)',
        }} />
      </span>
      <input id={fid} type="checkbox" role="switch" checked={checked} onChange={onChange} disabled={disabled}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} {...rest} />
      {label && <span style={{ font: 'var(--fw-regular) var(--fs-body)/1.3 var(--font-sans)', color: 'var(--text-body)' }}>{label}</span>}
    </label>
  );
}
