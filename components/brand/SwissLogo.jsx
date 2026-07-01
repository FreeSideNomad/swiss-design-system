import React from 'react';

/**
 * Logotype — the system's brand mark in the International Typographic Style:
 * a solid red square (the quintessential Swiss-Style geometric element) locked
 * to a heavy neo-grotesque wordmark. Purely typographic + geometric, no
 * illustration. `word` lets you set the wordmark text.
 *
 * variant: lockup (mark + word) · wordmark (text only) · mark (red square only)
 * tone:    default (ink word) · inverse (white word, for dark/red grounds)
 */
export function SwissLogo({ variant = 'lockup', tone = 'default', word = 'SWISS', height = 40, style = {}, ...rest }) {
  const wordColor = tone === 'inverse' ? '#FFFFFF' : 'var(--neutral-900)';

  const Mark = ({ s }) => (
    <span style={{ width: s, height: s, background: 'var(--brand)', flex: 'none', display: 'inline-block', borderRadius: 1 }} aria-hidden="true" />
  );

  const Word = () => (
    <span style={{
      fontFamily: 'var(--font-sans)', fontWeight: 900,
      fontSize: height * 0.62, lineHeight: 1, letterSpacing: '-0.03em',
      color: wordColor, textTransform: 'uppercase',
    }}>{word}</span>
  );

  if (variant === 'mark') {
    return <span style={{ display: 'inline-flex', ...style }} {...rest}><Mark s={height} /></span>;
  }
  if (variant === 'wordmark') {
    return <span style={{ display: 'inline-flex', alignItems: 'center', ...style }} {...rest}><Word /></span>;
  }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: height * 0.28, ...style }} {...rest}>
      <Mark s={height * 0.82} />
      <Word />
    </span>
  );
}
