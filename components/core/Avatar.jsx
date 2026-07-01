import React from 'react';

/** Avatar — initials or image, circular. Neutral by default, brand on request. */
export function Avatar({ name = '', src, size = 40, tone = 'neutral', style = {}, ...rest }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0]).join('').toUpperCase();
  const tones = {
    neutral: { bg: 'var(--neutral-200)', fg: 'var(--neutral-700)' },
    brand:   { bg: 'var(--brand)', fg: 'var(--on-brand)' },
    ink:     { bg: 'var(--neutral-900)', fg: '#fff' },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: size, height: size, borderRadius: '50%', overflow: 'hidden',
        background: t.bg, color: t.fg,
        fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-bold)',
        fontSize: Math.round(size * 0.4), letterSpacing: '0.01em',
        flex: 'none', userSelect: 'none', ...style,
      }}
      {...rest}
    >
      {src ? <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (initials || '?')}
    </span>
  );
}
