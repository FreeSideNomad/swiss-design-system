import * as React from 'react';
export interface SwissLogoProps {
  /** lockup = mark + word; wordmark = text only; mark = red square only. */
  variant?: 'lockup' | 'wordmark' | 'mark';
  tone?: 'default' | 'inverse';
  /** Wordmark text. */
  word?: string;
  /** Pixel height of the mark. */
  height?: number;
  style?: React.CSSProperties;
}
/**
 * Swiss-Style logotype: red square + heavy grotesque wordmark.
 * @startingPoint section="Brand" subtitle="Logotype: red block + wordmark" viewport="700x200"
 */
export function SwissLogo(props: SwissLogoProps): JSX.Element;
