import * as React from 'react';
export interface RadioProps {
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: React.ReactNode;
  name?: string;
  value?: string;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}
/** Circular radio, red dot when selected. Group by shared `name`. */
export function Radio(props: RadioProps): JSX.Element;
