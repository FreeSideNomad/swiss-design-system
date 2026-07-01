import React from 'react';

/**
 * Icon — renders a Lucide line icon by name (kebab-case, e.g. "arrow-right").
 * Lucide is loaded once from CDN; geometry comes straight from the library so
 * we never hand-draw glyphs. Matches SWISS's thin geometric icon register.
 *
 * SUBSTITUTION: Lucide stands in for the licensed SWISS icon set.
 */
const LUCIDE_SRC = 'https://unpkg.com/lucide@0.454.0/dist/umd/lucide.js';
let lucidePromise = null;

function ensureLucide() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.lucide) return Promise.resolve(window.lucide);
  if (lucidePromise) return lucidePromise;
  lucidePromise = new Promise((resolve) => {
    const existing = document.querySelector('script[data-lucide-cdn]');
    if (existing) { existing.addEventListener('load', () => resolve(window.lucide)); return; }
    const s = document.createElement('script');
    s.src = LUCIDE_SRC;
    s.setAttribute('data-lucide-cdn', '');
    s.onload = () => resolve(window.lucide);
    document.head.appendChild(s);
  });
  return lucidePromise;
}

function toPascal(name) {
  return String(name).split(/[-_]/).map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('');
}

export function Icon({ name, size = 20, strokeWidth = 2, color = 'currentColor', style = {}, ...rest }) {
  const [lib, setLib] = React.useState(typeof window !== 'undefined' ? window.lucide : null);
  React.useEffect(() => { let m = true; ensureLucide().then((l) => m && setLib(l)); return () => { m = false; }; }, []);

  const node = lib && lib.icons && lib.icons[toPascal(name)];
  const base = {
    width: size, height: size, display: 'inline-block', flex: 'none',
    verticalAlign: 'text-bottom', ...style,
  };

  if (!node) {
    // graceful placeholder while the library loads
    return <span aria-hidden style={{ ...base, borderRadius: 2, background: 'transparent' }} {...rest} />;
  }

  // Lucide icon node shape: ["svg", attrs, [ [tag, attrs], ... ]].
  // Children are in node[2]; fall back to treating node itself as a child list.
  const rawKids = Array.isArray(node[2]) ? node[2] : (Array.isArray(node) && Array.isArray(node[0]) ? node : []);
  const children = rawKids.map((entry, i) => {
    if (!Array.isArray(entry)) return null;
    const [tag, attrs] = entry;
    return React.createElement(tag, { key: i, ...(attrs || {}) });
  });

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: color, strokeWidth,
    strokeLinecap: 'round', strokeLinejoin: 'round',
    style: base, 'aria-hidden': true, ...rest,
  }, children);
}
