import * as React from 'react';
export interface SegOption { value: string; label: string; }
export interface SegmentedControlProps {
  options: (string | SegOption)[];
  value?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md';
  style?: React.CSSProperties;
}
/** Pill row of exclusive options; selected segment gets an ink fill. */
export function SegmentedControl(props: SegmentedControlProps): JSX.Element;
