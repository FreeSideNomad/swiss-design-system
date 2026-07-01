import * as React from 'react';
export interface TooltipProps {
  label: React.ReactNode;
  children: React.ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  style?: React.CSSProperties;
}
/** Hover/focus tooltip; dark ink bubble. Wrap the trigger element. */
export function Tooltip(props: TooltipProps): JSX.Element;
