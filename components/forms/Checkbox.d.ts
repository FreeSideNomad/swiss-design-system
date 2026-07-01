import * as React from 'react';
export interface CheckboxProps {
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}
/** Square checkbox, red when checked, with optional inline label. */
export function Checkbox(props: CheckboxProps): JSX.Element;
