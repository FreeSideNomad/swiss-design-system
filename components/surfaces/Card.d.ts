import * as React from 'react';
export interface CardProps {
  children?: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Adds hover lift + shadow for clickable cards. */
  interactive?: boolean;
  style?: React.CSSProperties;
}
/** Surface container: hairline border + soft shadow. */
export function Card(props: CardProps): JSX.Element;
