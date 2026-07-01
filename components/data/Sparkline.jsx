import React from 'react';

/**
 * Sparkline — compact trend line generated from a data array. Optional area
 * fill and end dot. Colour defaults to brand red; pass `color` for semantic use.
 * (Data-driven SVG, not decorative artwork.)
 */
export function Sparkline({
  data = [], width = 120, height = 32, color = 'var(--brand)',
  fill = true, dot = true, strokeWidth = 1.5, style = {}, ...rest
}) {
  if (!data.length) return <svg width={width} height={height} style={style} />;
  const min = Math.min(...data), max = Math.max(...data);
  const span = max - min || 1;
  const pad = strokeWidth + (dot ? 2 : 0);
  const x = (i) => (i / (data.length - 1)) * (width - pad * 2) + pad;
  const y = (v) => height - pad - ((v - min) / span) * (height - pad * 2);
  const pts = data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  const line = 'M' + pts.join(' L');
  const area = `${line} L${x(data.length - 1).toFixed(1)},${height} L${x(0).toFixed(1)},${height} Z`;
  const gid = React.useId().replace(/:/g, '');
  const lastX = x(data.length - 1), lastY = y(data[data.length - 1]);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block', overflow: 'visible', ...style }} {...rest}>
      {fill && (
        <>
          <defs>
            <linearGradient id={`sg${gid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.18" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#sg${gid})`} />
        </>
      )}
      <path d={line} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      {dot && <circle cx={lastX} cy={lastY} r={strokeWidth + 1} fill={color} />}
    </svg>
  );
}
