import * as React from 'react';
export interface InputProps {
  label?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  /** Leading icon node. */
  icon?: React.ReactNode;
  helper?: string;
  error?: string;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
}
/** Labelled text field with red focus ring and helper/error text. */
export function Input(props: InputProps): JSX.Element;
