import React from 'react';

/**
 * IBAN — formats an IBAN into groups of four, tabular mono. Optionally masks
 * the middle digits and offers a copy button.
 */
export function IBAN({ value = '', masked = false, copyable = false, size = 'md', style = {}, ...rest }) {
  const raw = value.replace(/\s+/g, '').toUpperCase();
  const shown = masked && raw.length > 8
    ? raw.slice(0, 4) + '•'.repeat(raw.length - 8) + raw.slice(-4)
    : raw;
  const grouped = shown.replace(/(.{4})/g, '$1 ').trim();
  const [copied, setCopied] = React.useState(false);
  const fs = size === 'sm' ? 'var(--fs-body-s)' : 'var(--fs-body)';
  const copy = () => {
    try { navigator.clipboard.writeText(raw); setCopied(true); setTimeout(() => setCopied(false), 1400); } catch (e) {}
  };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, ...style }} {...rest}>
      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: fs, letterSpacing: '0.06em', color: 'var(--text-strong)', fontVariantNumeric: 'tabular-nums' }}>{grouped}</span>
      {copyable && (
        <button type="button" onClick={copy} aria-label="Copy IBAN"
          style={{ border: 'none', background: 'none', cursor: 'pointer', font: 'var(--fw-semibold) var(--fs-caption)/1 var(--font-sans)', color: copied ? 'var(--green-600)' : 'var(--text-link)', padding: 0 }}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      )}
    </span>
  );
}
