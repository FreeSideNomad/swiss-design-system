import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * TransactionRow — a single ledger entry: category glyph, description +
 * counterparty, date, and a signed amount (credit green / debit ink). Optional
 * running balance and status (pending). Designed for statement lists.
 */
export function TransactionRow({
  description = '', counterparty, date, category = 'card',
  amount = 0, currency = 'CHF', balance, pending = false, style = {}, ...rest
}) {
  const credit = amount > 0;
  const icons = {
    card: 'credit-card', transfer: 'arrow-left-right', salary: 'briefcase',
    fee: 'receipt', direct_debit: 'repeat', atm: 'banknote', fx: 'globe',
  };
  const abs = Math.abs(amount).toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)', ...style,
    }} {...rest}>
      <span style={{ width: 38, height: 38, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-md)', background: 'var(--surface-sunken)', color: 'var(--text-muted)' }}>
        <Icon name={icons[category] || 'circle'} size={18} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ font: 'var(--fw-semibold) var(--fs-body)/1.2 var(--font-sans)', color: 'var(--text-strong)', letterSpacing: 'var(--ls-tight)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{description}</span>
          {pending && <span style={{ font: 'var(--fw-semibold) 10px/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--amber-600)', background: 'var(--amber-100)', padding: '2px 6px', borderRadius: 'var(--radius-sm)' }}>Pending</span>}
        </div>
        <div style={{ font: 'var(--fw-regular) var(--fs-caption)/1.3 var(--font-sans)', color: 'var(--text-muted)', marginTop: 2 }}>
          {counterparty ? counterparty + ' · ' : ''}{date}
        </div>
      </div>
      <div style={{ textAlign: 'right', flex: 'none' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--fs-body)', color: credit ? 'var(--green-600)' : 'var(--text-strong)', fontVariantNumeric: 'tabular-nums', letterSpacing: '0.01em' }}>
          {credit ? '+' : '−'}{currency} {abs}
        </div>
        {balance != null && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-caption)', color: 'var(--text-subtle)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>
            {balance.toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        )}
      </div>
    </div>
  );
}
