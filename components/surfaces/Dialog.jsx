import React from 'react';
import { IconButton } from '../core/IconButton.jsx';

/**
 * Dialog — centred modal over a scrim. Crisp fade+rise, no bounce.
 * Controlled via `open`/`onClose`.
 */
export function Dialog({ open, onClose, title, children, footer, width = 480, style = {}, ...rest }) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6)',
        background: 'rgba(23,23,26,0.45)',
        animation: 'swissFade var(--dur-base) var(--ease-out)',
      }}
    >
      <div
        role="dialog" aria-modal="true" aria-label={title}
        onClick={(e) => e.stopPropagation()}
        style={{
          width, maxWidth: '100%', maxHeight: '90vh', overflow: 'auto',
          background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl)',
          animation: 'swissRise var(--dur-base) var(--ease-out)',
          ...style,
        }}
        {...rest}
      >
        {title && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)', padding: 'var(--space-6) var(--space-6) 0' }}>
            <h2 style={{ margin: 0, font: 'var(--fw-bold) var(--fs-title)/1.2 var(--font-sans)', letterSpacing: 'var(--ls-tight)', color: 'var(--text-strong)' }}>{title}</h2>
            <IconButton name="x" label="Close" onClick={onClose} />
          </div>
        )}
        <div style={{ padding: 'var(--space-5) var(--space-6)', color: 'var(--text-body)' }}>{children}</div>
        {footer && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)', padding: '0 var(--space-6) var(--space-6)' }}>{footer}</div>
        )}
      </div>
      <style>{`@keyframes swissFade{from{opacity:0}to{opacity:1}}@keyframes swissRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
