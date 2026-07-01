import React from 'react';

/**
 * ProgressMeter — labelled horizontal bar for utilisation / load factor /
 * quota. Shows label + value; bar colour can be semantic or brand.
 */
export function ProgressMeter({
  label, value = 0, max = 100, unit = '%', tone = 'brand',
  showValue = true, size = 'md', style = {}, ...rest
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const tones = { brand: 'var(--brand)', ink: 'var(--neutral-900)', success: 'var(--green-500)', warning: 'var(--amber-500)', info: 'var(--blue-500)' };
  const bar = tones[tone] || tones.brand;
  const h = size === 'sm' ? 6 : size === 'lg' ? 12 : 8;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }} {...rest}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          {label && <span style={{ font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)', color: 'var(--text-body)' }}>{label}</span>}
          {showValue && <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--fs-body-s)', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{value.toLocaleString('de-CH')}{unit}</span>}
        </div>
      )}
      <div style={{ height: h, borderRadius: 'var(--radius-full)', background: 'var(--surface-sunken)', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: bar, borderRadius: 'var(--radius-full)', transition: 'width var(--dur-slow) var(--ease-standard)' }} />
      </div>
    </div>
  );
}
