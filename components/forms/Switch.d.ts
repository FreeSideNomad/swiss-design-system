import * as React from 'react';
export interface SwitchProps {
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}
/** Toggle switch; track turns red when on. */
export function Switch(props: SwitchProps): JSX.Element;
