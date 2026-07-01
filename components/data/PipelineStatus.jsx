import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * PipelineStatus — data-engineering run/job state. Icon + label, semantic
 * colour, optional duration. States: running, success, failed, queued, skipped.
 */
export function PipelineStatus({ state = 'success', label, detail, size = 'md', style = {}, ...rest }) {
  const map = {
    running: { fg: 'var(--blue-600)', bg: 'var(--blue-100)', icon: 'loader', label: 'Running', spin: true },
    success: { fg: 'var(--green-600)', bg: 'var(--green-100)', icon: 'check', label: 'Succeeded' },
    failed:  { fg: 'var(--red-700)', bg: 'var(--red-50)', icon: 'x', label: 'Failed' },
    queued:  { fg: 'var(--neutral-600)', bg: 'var(--neutral-100)', icon: 'clock', label: 'Queued' },
    skipped: { fg: 'var(--neutral-500)', bg: 'var(--neutral-100)', icon: 'minus', label: 'Skipped' },
  };
  const t = map[state] || map.success;
  const h = size === 'sm' ? 22 : 26;
  const fs = size === 'sm' ? 'var(--fs-caption)' : 'var(--fs-body-s)';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, ...style }} {...rest}>
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 5, height: h, padding: '0 10px 0 8px',
        background: t.bg, color: t.fg, borderRadius: 'var(--radius-full)',
        font: `var(--fw-semibold) ${fs}/1 var(--font-sans)`,
      }}>
        <span style={{ display: 'flex', animation: t.spin ? 'swissSpin 0.9s linear infinite' : 'none' }}>
          <Icon name={t.icon} size={size === 'sm' ? 13 : 15} strokeWidth={2.5} />
        </span>
        {label || t.label}
      </span>
      {detail && <span style={{ fontFamily: 'var(--font-mono)', fontSize: fs, color: 'var(--text-subtle)', fontVariantNumeric: 'tabular-nums' }}>{detail}</span>}
      <style>{`@keyframes swissSpin{to{transform:rotate(360deg)}}`}</style>
    </span>
  );
}
