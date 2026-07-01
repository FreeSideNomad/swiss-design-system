import * as React from 'react';
export interface BadgeProps {
  children?: React.ReactNode;
  tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'info';
  /** Filled instead of soft tint. */
  solid?: boolean;
  style?: React.CSSProperties;
}
/** Small uppercase emphasis label (e.g. "SAVER", "NEW", "STAR ALLIANCE"). */
export function Badge(props: BadgeProps): JSX.Element;
