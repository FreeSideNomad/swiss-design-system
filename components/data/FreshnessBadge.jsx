import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * FreshnessBadge — data recency indicator. Tone shifts with staleness:
 * fresh (green) → aging (neutral) → stale (amber) → late (red). Pass
 * `ageMinutes` for auto tone/label, or a custom `label`.
 */
export function FreshnessBadge({ ageMinutes = 0, staleAfter = 60, lateAfter = 1440, label, style = {}, ...rest }) {
  const tone = ageMinutes >= lateAfter ? 'late' : ageMinutes >= staleAfter ? 'stale' : ageMinutes >= staleAfter / 2 ? 'aging' : 'fresh';
  const map = {
    fresh: { fg: 'var(--green-600)', dot: 'var(--green-500)' },
    aging: { fg: 'var(--neutral-600)', dot: 'var(--neutral-400)' },
    stale: { fg: 'var(--amber-600)', dot: 'var(--amber-500)' },
    late:  { fg: 'var(--red-700)', dot: 'var(--red-500)' },
  };
  const t = map[tone];
  const fmt = (m) => {
    if (m < 1) return 'just now';
    if (m < 60) return `${Math.round(m)}m ago`;
    if (m < 1440) return `${Math.round(m / 60)}h ago`;
    return `${Math.round(m / 1440)}d ago`;
  };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, color: t.fg,
      font: 'var(--fw-medium) var(--fs-caption)/1 var(--font-sans)', ...style,
    }} {...rest}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: t.dot, flex: 'none' }} />
      <Icon name="refresh-cw" size={12} />
      Updated {label || fmt(ageMinutes)}
    </span>
  );
}
