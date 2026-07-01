import * as React from 'react';
export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title?: string;
  children?: React.ReactNode;
  /** Footer action row (e.g. buttons). */
  footer?: React.ReactNode;
  width?: number;
  style?: React.CSSProperties;
}
/** Centred modal over a scrim; Esc / backdrop closes. */
export function Dialog(props: DialogProps): JSX.Element | null;
