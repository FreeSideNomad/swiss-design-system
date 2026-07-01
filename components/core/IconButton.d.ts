import * as React from 'react';
export interface IconButtonProps {
  /** Provide either a rendered `icon` node or a Lucide `name`. */
  icon?: React.ReactNode;
  name?: string;
  /** Accessible label (also the tooltip). */
  label: string;
  variant?: 'ghost' | 'solid' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}
/** Square icon-only button for toolbars, nav, and card actions. */
export function IconButton(props: IconButtonProps): JSX.Element;
