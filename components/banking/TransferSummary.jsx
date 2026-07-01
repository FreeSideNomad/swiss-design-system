import React from 'react';
import { CurrencyValue } from '../data/CurrencyValue.jsx';
import { Icon } from '../core/Icon.jsx';

/**
 * TransferSummary — payment/transfer confirmation panel. From → to, amount,
 * fee, total, value date, reference. The precise, reviewable summary shown
 * before a user authorises a payment.
 */
export function TransferSummary({
  fromName = 'Business Current', fromIban, toName = '', toIban,
  amount = 0, fee = 0, currency = 'CHF', valueDate, reference, style = {}, ...rest
}) {
  const total = amount + fee;
  const Row = ({ label, children, strong }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '10px 0', borderBottom: '1px solid var(--border-subtle)' }}>
      <span style={{ font: `${strong ? 'var(--fw-semibold)' : 'var(--fw-regular)'} var(--fs-body-s)/1 var(--font-sans)`, color: strong ? 'var(--text-strong)' : 'var(--text-muted)' }}>{label}</span>
      <span style={{ font: 'var(--fw-medium) var(--fs-body-s)/1.3 var(--font-sans)', color: 'var(--text-body)', textAlign: 'right' }}>{children}</span>
    </div>
  );
  return (
    <div style={{
      padding: 'var(--space-6)', background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)', maxWidth: 440, ...style,
    }} {...rest}>
      {/* from → to */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ font: 'var(--fw-semibold) 10px/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>From</div>
          <div style={{ font: 'var(--fw-bold) var(--fs-body)/1.2 var(--font-sans)', color: 'var(--text-strong)', marginTop: 4 }}>{fromName}</div>
          {fromIban && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-caption)', color: 'var(--text-muted)', marginTop: 2 }}>{fromIban}</div>}
        </div>
        <span style={{ color: 'var(--brand)', flex: 'none' }}><Icon name="arrow-right" size={20} /></span>
        <div style={{ flex: 1, minWidth: 0, textAlign: 'right' }}>
          <div style={{ font: 'var(--fw-semibold) 10px/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-subtle)' }}>To</div>
          <div style={{ font: 'var(--fw-bold) var(--fs-body)/1.2 var(--font-sans)', color: 'var(--text-strong)', marginTop: 4 }}>{toName}</div>
          {toIban && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-caption)', color: 'var(--text-muted)', marginTop: 2 }}>{toIban}</div>}
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border-default)' }}>
        <Row label="Amount"><CurrencyValue amount={amount} currency={currency} size="sm" /></Row>
        <Row label="Transfer fee"><CurrencyValue amount={fee} currency={currency} size="sm" /></Row>
        {valueDate && <Row label="Value date">{valueDate}</Row>}
        {reference && <Row label="Reference">{reference}</Row>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16 }}>
        <span style={{ font: 'var(--fw-bold) var(--fs-body)/1 var(--font-sans)', color: 'var(--text-strong)' }}>Total debit</span>
        <CurrencyValue amount={total} currency={currency} size="md" />
      </div>
    </div>
  );
}
