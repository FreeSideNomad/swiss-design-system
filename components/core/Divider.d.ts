import * as React from 'react';
export interface DividerProps {
  vertical?: boolean;
  /** Optional centred uppercase label between two rules. */
  label?: string;
  style?: React.CSSProperties;
}
/** Hairline separator; horizontal, vertical, or labelled. */
export function Divider(props: DividerProps): JSX.Element;
