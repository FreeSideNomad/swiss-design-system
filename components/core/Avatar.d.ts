import * as React from 'react';
export interface AvatarProps {
  name?: string;
  src?: string;
  size?: number;
  tone?: 'neutral' | 'brand' | 'ink';
  style?: React.CSSProperties;
}
/** Circular avatar — image, else initials from `name`. */
export function Avatar(props: AvatarProps): JSX.Element;
