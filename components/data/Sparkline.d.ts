import * as React from 'react';
export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fill?: boolean;
  dot?: boolean;
  strokeWidth?: number;
  style?: React.CSSProperties;
}
/** Compact data-driven trend line with optional area fill + end dot. */
export function Sparkline(props: SparklineProps): JSX.Element;
