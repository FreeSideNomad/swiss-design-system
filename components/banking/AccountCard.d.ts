import * as React from 'react';
export interface AccountCardProps {
  name?: string;
  type?: string;
  iban?: string;
  balance?: number;
  /** Available balance shown beneath the primary balance. */
  available?: number;
  currency?: string;
  /** Lucide icon name for the account glyph. */
  icon?: string;
  /** Red edge for account switchers. */
  selected?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}
/**
 * Commercial-banking account summary tile (name, IBAN, balances).
 * @startingPoint section="Banking" subtitle="Account, transactions & cards" viewport="700x260"
 */
export function AccountCard(props: AccountCardProps): JSX.Element;
