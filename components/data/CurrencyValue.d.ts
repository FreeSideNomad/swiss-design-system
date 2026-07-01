import * as React from 'react';
export interface CurrencyValueProps {
  amount: number;
  currency?: string;
  /** Fixed decimal places; omit for auto (0 for integers, 2 otherwise). */
  decimals?: number;
  /** Compact form: 1.2M / 890k / 3.4B. */
  compact?: boolean;
  /** Colour negative red / positive green. */
  colorSign?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  style?: React.CSSProperties;
}
/** Monetary figure: currency-first, tabular mono, de-CH grouping. */
export function CurrencyValue(props: CurrencyValueProps): JSX.Element;
