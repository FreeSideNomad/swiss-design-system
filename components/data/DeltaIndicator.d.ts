import * as React from 'react';
export interface DeltaIndicatorProps {
  /** Signed change; sign drives colour + arrow. */
  value?: number;
  suffix?: string;
  showArrow?: boolean;
  /** Reverse colour semantics (down-is-good) for cost/error/latency metrics. */
  invert?: boolean;
  size?: 'sm' | 'md';
  style?: React.CSSProperties;
}
/** Period-over-period change chip (green up / red down / neutral flat). */
export function DeltaIndicator(props: DeltaIndicatorProps): JSX.Element;
