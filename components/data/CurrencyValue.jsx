import React from 'react';

/**
 * CurrencyValue — formatted monetary figure. Swiss convention: currency code
 * first, tabular figures, grouped thousands (de-CH). Optionally colours the
 * sign and shows a compact form (1.2M / 890k).
 */
export function CurrencyValue({
  amount, currency = 'CHF', decimals, compact = false,
  colorSign = false, size = 'md', style = {}, ...rest
}) {
  const sizes = { sm: 15, md: 20, lg: 30, xl: 44 };
  const fs = sizes[size] || sizes.md;
  const neg = amount < 0;
  const abs = Math.abs(amount);

  let text;
  if (compact) {
    const fmt = (n, s) => (n % 1 === 0 ? n : n.toFixed(1)) + s;
    if (abs >= 1e9) text = fmt(abs / 1e9, 'B');
    else if (abs >= 1e6) text = fmt(abs / 1e6, 'M');
    else if (abs >= 1e3) text = fmt(abs / 1e3, 'k');
    else text = String(abs);
  } else {
    const d = decimals == null ? (abs % 1 === 0 ? 0 : 2) : decimals;
    text = abs.toLocaleString('de-CH', { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  const color = colorSign ? (neg ? 'var(--red-600)' : 'var(--green-600)') : 'var(--text-strong)';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6, color, ...style }} {...rest}>
      <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: fs * 0.5, color: colorSign ? color : 'var(--text-muted)', letterSpacing: 'var(--ls-wide)' }}>{currency}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: fs, lineHeight: 1, fontVariantNumeric: 'tabular-nums', letterSpacing: '0.005em' }}>
        {neg ? '−' : ''}{text}
      </span>
    </span>
  );
}
