import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * DeltaIndicator — period-over-period change chip. Up = positive (green),
 * down = negative (red), flat = neutral. `invert` for metrics where down is good
 * (e.g. cost, error rate, latency).
 */
export function DeltaIndicator({ value = 0, suffix = '%', showArrow = true, invert = false, size = 'md', style = {}, ...rest }) {
  const up = value > 0, down = value < 0;
  const good = invert ? down : up;
  const bad = invert ? up : down;
  const color = good ? 'var(--green-600)' : bad ? 'var(--red-600)' : 'var(--text-muted)';
  const bg = good ? 'var(--green-100)' : bad ? 'var(--red-50)' : 'var(--neutral-100)';
  const arrow = up ? 'arrow-up-right' : down ? 'arrow-down-right' : 'minus';
  const fs = size === 'sm' ? 'var(--fs-caption)' : 'var(--fs-body-s)';
  const abs = Math.abs(value);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      padding: '2px 7px 2px 5px', background: bg, color,
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: fs,
      lineHeight: 1, fontVariantNumeric: 'tabular-nums', ...style,
    }} {...rest}>
      {showArrow && <Icon name={arrow} size={size === 'sm' ? 12 : 14} strokeWidth={2.5} />}
      {value > 0 ? '+' : value < 0 ? '−' : ''}{abs}{suffix}
    </span>
  );
}
