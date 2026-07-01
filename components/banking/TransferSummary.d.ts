import * as React from 'react';
export interface TransferSummaryProps {
  fromName?: string;
  fromIban?: string;
  toName?: string;
  toIban?: string;
  amount?: number;
  fee?: number;
  currency?: string;
  valueDate?: string;
  reference?: string;
  style?: React.CSSProperties;
}
/** Payment confirmation panel: from→to, amount, fee, total debit, value date. */
export function TransferSummary(props: TransferSummaryProps): JSX.Element;
