import * as React from 'react';
export interface PaymentCardProps {
  last4?: string;
  holder?: string;
  expiry?: string;
  network?: string;
  /** Product label, e.g. "Business Debit". */
  label?: string;
  tone?: 'red' | 'ink';
  /** Card width in px (height derives from 1.586 aspect). */
  width?: number;
  style?: React.CSSProperties;
}
/** Card visual: solid brand field, tailfin watermark, masked PAN, holder/expiry. */
export function PaymentCard(props: PaymentCardProps): JSX.Element;
