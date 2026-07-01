import * as React from 'react';
export interface TagProps {
  children?: React.ReactNode;
  selected?: boolean;
  /** If provided, shows a remove (×) button. */
  onRemove?: (e: React.MouseEvent) => void;
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}
/** Rounded filter/attribute chip; selectable and/or removable. */
export function Tag(props: TagProps): JSX.Element;
