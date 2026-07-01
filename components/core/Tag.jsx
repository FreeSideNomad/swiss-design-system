import React from 'react';
import { Icon } from './Icon.jsx';

/**
 * Tag — filter/attribute chip. Optionally removable or selectable.
 */
export function Tag({ children, selected = false, onRemove, onClick, style = {}, ...rest }) {
  const clickable = !!onClick;
  return (
    <span
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        height: 30, padding: onRemove ? '0 6px 0 12px' : '0 12px',
        background: selected ? 'var(--brand-subtle)' : 'var(--surface-card)',
        color: selected ? 'var(--brand)' : 'var(--text-body)',
        border: `1px solid ${selected ? 'var(--navy-100)' : 'var(--border-default)'}`,
        fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-body-s)',
        fontWeight: 'var(--fw-medium)', lineHeight: 1,
        borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap',
        cursor: clickable ? 'pointer' : 'default',
        transition: 'background var(--dur-fast), border-color var(--dur-fast)',
        ...style,
      }}
      {...rest}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label="Remove"
          onClick={(e) => { e.stopPropagation(); onRemove(e); }}
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 18, height: 18, borderRadius: '50%', border: 'none',
            background: 'transparent', color: 'inherit', cursor: 'pointer', padding: 0,
          }}
        >
          <Icon name="x" size={13} />
        </button>
      )}
    </span>
  );
}
