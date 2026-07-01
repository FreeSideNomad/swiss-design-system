import * as React from 'react';
export interface PipelineStatusProps {
  state?: 'running' | 'success' | 'failed' | 'queued' | 'skipped';
  /** Override the default state label. */
  label?: string;
  /** Trailing mono detail, e.g. duration "2m 14s". */
  detail?: string;
  size?: 'sm' | 'md';
  style?: React.CSSProperties;
}
/** Data-pipeline / job run status pill (running spins). */
export function PipelineStatus(props: PipelineStatusProps): JSX.Element;
