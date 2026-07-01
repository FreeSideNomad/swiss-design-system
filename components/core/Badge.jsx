import React from 'react';

/**
 * Badge — small emphasis label. `tone` sets colour; `solid` fills, else soft.
 */
export function Badge({ children, tone = 'neutral', solid = false, style = {}, ...rest }) {
  const map = {
    neutral: { soft: { bg: 'var(--neutral-100)', fg: 'var(--neutral-700)' }, solid: { bg: 'var(--neutral-900)', fg: '#fff' } },
    brand:   { soft: { bg: 'var(--brand-subtle)', fg: 'var(--brand)' },   solid: { bg: 'var(--brand)', fg: 'var(--on-brand)' } },
    success: { soft: { bg: 'var(--green-100)', fg: 'var(--green-600)' },    solid: { bg: 'var(--green-500)', fg: '#fff' } },
    warning: { soft: { bg: 'var(--amber-100)', fg: 'var(--amber-600)' },    solid: { bg: 'var(--amber-500)', fg: '#fff' } },
    info:    { soft: { bg: 'var(--blue-100)', fg: 'var(--blue-600)' },      solid: { bg: 'var(--blue-500)', fg: '#fff' } },
  };
  const t = (map[tone] || map.neutral)[solid ? 'solid' : 'soft'];
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        height: 22, padding: '0 8px',
        background: t.bg, color: t.fg,
        fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-overline)',
        fontWeight: 'var(--fw-semibold)', letterSpacing: 'var(--ls-wide)',
        textTransform: 'uppercase', lineHeight: 1,
        borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
