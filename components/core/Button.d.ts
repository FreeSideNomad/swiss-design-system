import * as React from 'react';

export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual role. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** Full-width. */
  block?: boolean;
  disabled?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

/**
 * SWISS button — primary red action with crisp hover/press. The single most
 * important interactive primitive; use `primary` for the one key action per view.
 *
 * @startingPoint section="Core" subtitle="Buttons, badges & status" viewport="700x220"
 */
export function Button(props: ButtonProps): JSX.Element;
