import * as React from 'react';
export interface StatusPillProps {
  status?: 'active' | 'pending' | 'warning' | 'error' | 'inactive';
  /** Override the default label text. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Operational state pill with a coloured leading dot (account/service state). */
export function StatusPill(props: StatusPillProps): JSX.Element;
