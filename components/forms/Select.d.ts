import * as React from 'react';
export interface SelectOption { value: string; label: string; }
export interface SelectProps {
  label?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  /** Array of strings or {value,label}. */
  options?: (string | SelectOption)[];
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}
/** Native select styled to match Input, with chevron affordance. */
export function Select(props: SelectProps): JSX.Element;
