import React from 'react';
import { DeltaIndicator } from './DeltaIndicator.jsx';
import { Sparkline } from './Sparkline.jsx';

/**
 * Stat — a KPI tile: uppercase label, large tabular value, optional delta and
 * sparkline. The workhorse of finance / ops dashboards. Composes
 * DeltaIndicator + Sparkline.
 */
export function Stat({
  label, value, unit, delta, deltaSuffix = '%', invertDelta = false,
  trend, trendColor, caption, style = {}, ...rest
}) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 10,
      padding: 'var(--space-5)', background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)', minWidth: 0, ...style,
    }} {...rest}>
      <span style={{ font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
        <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 4, color: 'var(--text-strong)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 32, lineHeight: 1, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums' }}>{value}</span>
          {unit && <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 15, color: 'var(--text-muted)' }}>{unit}</span>}
        </span>
        {trend && trend.length > 0 && <Sparkline data={trend} width={92} height={30} color={trendColor || 'var(--brand)'} />}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {delta != null && <DeltaIndicator value={delta} suffix={deltaSuffix} invert={invertDelta} size="sm" />}
        {caption && <span style={{ font: 'var(--fw-regular) var(--fs-caption)/1.2 var(--font-sans)', color: 'var(--text-subtle)' }}>{caption}</span>}
      </div>
    </div>
  );
}
