import * as React from 'react';

export interface IconProps {
  /** Lucide icon name, kebab-case (e.g. "plane-takeoff", "arrow-right"). */
  name: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
  style?: React.CSSProperties;
}

/**
 * Line icon rendered from Lucide geometry (loaded from CDN). SWISS uses thin,
 * geometric line icons in `currentColor`. Substitutes for the licensed set.
 */
export function Icon(props: IconProps): JSX.Element;
