import * as React from 'react';
export interface IBANProps {
  value: string;
  /** Mask the middle, keeping first/last 4. */
  masked?: boolean;
  /** Show a copy-to-clipboard button. */
  copyable?: boolean;
  size?: 'sm' | 'md';
  style?: React.CSSProperties;
}
/** IBAN formatted into groups of four, tabular mono; optional mask & copy. */
export function IBAN(props: IBANProps): JSX.Element;
