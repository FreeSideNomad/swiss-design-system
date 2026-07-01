import * as React from 'react';
export interface ProgressMeterProps {
  label?: string;
  value?: number;
  max?: number;
  unit?: string;
  tone?: 'brand' | 'ink' | 'success' | 'warning' | 'info';
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}
/** Labelled progress bar for utilisation / load factor / quota. */
export function ProgressMeter(props: ProgressMeterProps): JSX.Element;
