import * as React from 'react';
export interface StatProps {
  label: string;
  value: React.ReactNode;
  unit?: string;
  /** Signed change value; renders a DeltaIndicator. */
  delta?: number;
  deltaSuffix?: string;
  /** Reverse delta colour semantics (down-is-good). */
  invertDelta?: boolean;
  /** Numeric series for an inline sparkline. */
  trend?: number[];
  trendColor?: string;
  caption?: string;
  style?: React.CSSProperties;
}
/**
 * KPI tile: label + large tabular value + optional delta & sparkline.
 * @startingPoint section="Data" subtitle="KPI tiles for dashboards" viewport="700x160"
 */
export function Stat(props: StatProps): JSX.Element;
