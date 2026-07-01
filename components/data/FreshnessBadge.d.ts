import * as React from 'react';
export interface FreshnessBadgeProps {
  /** Data age in minutes; drives tone + auto label. */
  ageMinutes?: number;
  /** Minutes after which data is "stale" (amber). Default 60. */
  staleAfter?: number;
  /** Minutes after which data is "late" (red). Default 1440. */
  lateAfter?: number;
  /** Override the relative-time label. */
  label?: string;
  style?: React.CSSProperties;
}
/** Data-recency indicator; tone shifts fresh→aging→stale→late. */
export function FreshnessBadge(props: FreshnessBadgeProps): JSX.Element;
