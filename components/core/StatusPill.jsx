import React from 'react';

/**
 * StatusPill — compact state indicator with a leading dot. Generic operational
 * states used across banking (account state) and data (service health).
 */
export function StatusPill({ status = 'active', children, style = {}, ...rest }) {
  const map = {
    active:   { fg: 'var(--green-600)',   bg: 'var(--green-100)',   dot: 'var(--green-500)',   label: 'Active' },
    pending:  { fg: 'var(--blue-600)',    bg: 'var(--blue-100)',    dot: 'var(--blue-500)',    label: 'Pending' },
    warning:  { fg: 'var(--amber-600)',   bg: 'var(--amber-100)',   dot: 'var(--amber-500)',   label: 'Attention' },
    error:    { fg: 'var(--red-700)',     bg: 'var(--red-50)',      dot: 'var(--red-500)',     label: 'Error' },
    inactive: { fg: 'var(--neutral-600)', bg: 'var(--neutral-100)', dot: 'var(--neutral-400)', label: 'Inactive' },
  };
  const t = map[status] || map.active;
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        height: 24, padding: '0 10px 0 8px',
        background: t.bg, color: t.fg,
        fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)',
        fontWeight: 'var(--fw-semibold)', lineHeight: 1,
        borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: t.dot, flex: 'none' }} />
      {children || t.label}
    </span>
  );
}
