import React from 'react';
import { CurrencyValue } from '../data/CurrencyValue.jsx';
import { IBAN } from './IBAN.jsx';
import { Icon } from '../core/Icon.jsx';

/**
 * AccountCard — commercial-banking account summary tile. Account name + type,
 * masked IBAN, primary balance and available balance. Composes CurrencyValue
 * and IBAN. `selected` gives it a red edge for account switchers.
 */
export function AccountCard({
  name = 'Business Current', type = 'CHF Account', iban = 'CH9300762011623852957',
  balance = 0, available, currency = 'CHF', icon = 'landmark',
  selected = false, onClick, style = {}, ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', flexDirection: 'column', gap: 16,
        padding: 'var(--space-5)', background: 'var(--surface-card)',
        border: `1px solid ${selected ? 'var(--brand)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-lg)',
        boxShadow: hover && onClick ? 'var(--shadow-md)' : 'var(--shadow-xs)',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'box-shadow var(--dur-base), border-color var(--dur-fast)',
        minWidth: 0, ...style,
      }}
      {...rest}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ width: 40, height: 40, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-md)', background: 'var(--brand-subtle)', color: 'var(--brand)' }}>
          <Icon name={icon} size={20} />
        </span>
        <div style={{ minWidth: 0 }}>
          <div style={{ font: 'var(--fw-bold) var(--fs-body)/1.2 var(--font-sans)', color: 'var(--text-strong)', letterSpacing: 'var(--ls-tight)' }}>{name}</div>
          <div style={{ font: 'var(--fw-regular) var(--fs-caption)/1 var(--font-sans)', color: 'var(--text-muted)', marginTop: 2 }}>{type}</div>
        </div>
      </div>
      <div>
        <div style={{ font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)', letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', color: 'var(--text-subtle)', marginBottom: 6 }}>Balance</div>
        <CurrencyValue amount={balance} currency={currency} size="lg" />
        {available != null && (
          <div style={{ font: 'var(--fw-regular) var(--fs-caption)/1 var(--font-sans)', color: 'var(--text-muted)', marginTop: 6 }}>
            {currency} {available.toLocaleString('de-CH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} available
          </div>
        )}
      </div>
      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 12 }}>
        <IBAN value={iban} masked size="sm" />
      </div>
    </div>
  );
}
