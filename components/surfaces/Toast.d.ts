import * as React from 'react';
export interface ToastProps {
  tone?: 'neutral' | 'success' | 'warning' | 'error';
  title?: string;
  message?: string;
  onClose?: () => void;
  style?: React.CSSProperties;
}
/** Transient notification with a status accent bar and icon. */
export function Toast(props: ToastProps): JSX.Element;
