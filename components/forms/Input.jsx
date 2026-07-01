import React from 'react';

/**
 * Input — labelled text field. Hairline border, red focus ring, optional
 * leading icon, helper/error text. Uppercase tracked label above.
 */
export function Input({
  label, value, onChange, placeholder, type = 'text',
  icon = null, helper, error, disabled = false, id,
  style = {}, inputStyle = {}, ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const borderColor = error ? 'var(--red-500)' : focus ? 'var(--focus-ring)' : 'var(--border-default)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && (
        <label htmlFor={fid} style={{ font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          {label}
        </label>
      )}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        height: 48, padding: '0 14px',
        background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
        border: `1px solid ${borderColor}`,
        boxShadow: focus && !error ? '0 0 0 3px rgba(11,37,69,0.12)' : 'none',
        borderRadius: 'var(--radius-md)',
        transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
      }}>
        {icon && <span style={{ color: 'var(--text-subtle)', display: 'flex' }}>{icon}</span>}
        <input
          id={fid} type={type} value={value} onChange={onChange}
          placeholder={placeholder} disabled={disabled}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent',
            font: 'var(--fw-regular) var(--fs-body)/1.4 var(--font-sans)',
            color: 'var(--text-strong)', width: '100%', ...inputStyle,
          }}
          {...rest}
        />
      </div>
      {(helper || error) && (
        <span style={{ font: 'var(--fw-regular) var(--fs-caption)/1.3 var(--font-sans)', color: error ? 'var(--red-600)' : 'var(--text-muted)' }}>
          {error || helper}
        </span>
      )}
    </div>
  );
}
