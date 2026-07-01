import React from 'react';

/**
 * PaymentCard — a physical/virtual card visual. Solid brand fields (no
 * gradients), a low-contrast geometric watermark, masked PAN in tabular mono,
 * holder + expiry + network. `tone`: red (default) or ink. 1.586 card aspect.
 */
export function PaymentCard({
  last4 = '4821', holder = 'E. ROTH', expiry = '09/28',
  network = 'Mastercard', label = 'Business Debit',
  tone = 'red', width = 320, style = {}, ...rest
}) {
  const bg = tone === 'ink' ? 'var(--neutral-900)' : 'var(--brand)';
  const height = Math.round(width / 1.586);
  return (
    <div style={{
      position: 'relative', width, height, borderRadius: 'var(--radius-xl)',
      background: bg, color: '#fff', overflow: 'hidden',
      boxShadow: 'var(--shadow-lg)', fontFamily: 'var(--font-sans)',
      padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      ...style,
    }} {...rest}>
      {/* subtle geometric watermark (Swiss-Style square block) */}
      <div style={{ position: 'absolute', right: -height * 0.18, bottom: -height * 0.18, width: height * 0.9, height: height * 0.9, background: '#fff', opacity: 0.10, borderRadius: 2 }} />
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative' }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: width * 0.06, letterSpacing: '-0.02em' }}>SWISS</div>
          <div style={{ fontSize: width * 0.035, letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', opacity: 0.85, marginTop: 2 }}>{label}</div>
        </div>
        {/* chip */}
        <div style={{ width: width * 0.11, height: width * 0.085, borderRadius: 4, background: 'rgba(255,255,255,0.85)', marginTop: 2 }} />
      </div>
      <div style={{ position: 'relative', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: width * 0.062, letterSpacing: '0.12em', fontVariantNumeric: 'tabular-nums' }}>
        ••••&nbsp;&nbsp;••••&nbsp;&nbsp;••••&nbsp;&nbsp;{last4}
      </div>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 22 }}>
          <div>
            <div style={{ fontSize: width * 0.028, letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', opacity: 0.75 }}>Holder</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: width * 0.042, letterSpacing: '0.04em' }}>{holder}</div>
          </div>
          <div>
            <div style={{ fontSize: width * 0.028, letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase', opacity: 0.75 }}>Valid</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: width * 0.042, letterSpacing: '0.04em' }}>{expiry}</div>
          </div>
        </div>
        <div style={{ fontWeight: 700, fontSize: width * 0.045, letterSpacing: '-0.01em' }}>{network}</div>
      </div>
    </div>
  );
}
