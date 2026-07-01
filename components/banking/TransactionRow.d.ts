import * as React from 'react';
export interface TransactionRowProps {
  description: string;
  counterparty?: string;
  date?: string;
  /** Category drives the leading glyph. */
  category?: 'card' | 'transfer' | 'salary' | 'fee' | 'direct_debit' | 'atm' | 'fx';
  /** Signed: positive = credit (green), negative = debit (ink). */
  amount: number;
  currency?: string;
  /** Optional running balance after this entry. */
  balance?: number;
  pending?: boolean;
  style?: React.CSSProperties;
}
/** A statement ledger row: glyph, description, date, signed amount, balance. */
export function TransactionRow(props: TransactionRowProps): JSX.Element;
