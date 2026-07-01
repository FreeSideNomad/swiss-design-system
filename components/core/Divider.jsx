import React from 'react';

/** Divider — hairline rule. SWISS favours rules over boxes to separate content. */
export function Divider({ vertical = false, label, style = {}, ...rest }) {
  if (label) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', ...style }} {...rest}>
        <span style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-overline)', fontWeight: 'var(--fw-semibold)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{label}</span>
        <span style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
      </div>
    );
  }
  return (
    <div
      role="separator"
      style={vertical
        ? { width: 1, alignSelf: 'stretch', background: 'var(--border-subtle)', ...style }
        : { height: 1, width: '100%', background: 'var(--border-subtle)', ...style }}
      {...rest}
    />
  );
}
