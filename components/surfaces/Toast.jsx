import React from 'react';
import { Icon } from '../core/Icon.jsx';

/** Toast — transient notification. Leading status icon + message. */
export function Toast({ tone = 'neutral', title, message, onClose, style = {}, ...rest }) {
  const map = {
    neutral: { icon: 'info', color: 'var(--neutral-700)' },
    success: { icon: 'check-circle', color: 'var(--green-500)' },
    warning: { icon: 'alert-triangle', color: 'var(--amber-500)' },
    error:   { icon: 'x-circle', color: 'var(--red-500)' },
  };
  const t = map[tone] || map.neutral;
  return (
    <div
      role="status"
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)',
        minWidth: 300, maxWidth: 420, padding: 'var(--space-4)',
        background: 'var(--surface-card)', border: '1px solid var(--border-subtle)',
        borderLeft: `3px solid ${t.color}`,
        borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)',
        ...style,
      }}
      {...rest}
    >
      <span style={{ color: t.color, display: 'flex', paddingTop: 1 }}><Icon name={t.icon} size={20} /></span>
      <div style={{ flex: 1 }}>
        {title && <div style={{ font: 'var(--fw-semibold) var(--fs-body-s)/1.3 var(--font-sans)', color: 'var(--text-strong)' }}>{title}</div>}
        {message && <div style={{ font: 'var(--fw-regular) var(--fs-body-s)/1.4 var(--font-sans)', color: 'var(--text-muted)', marginTop: title ? 2 : 0 }}>{message}</div>}
      </div>
      {onClose && (
        <button type="button" aria-label="Dismiss" onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-subtle)', display: 'flex', padding: 0 }}>
          <Icon name="x" size={16} />
        </button>
      )}
    </div>
  );
}
