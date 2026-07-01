import React from 'react';

/**
 * SegmentedControl — pill row of exclusive options (e.g. Return / One way).
 * Selected segment gets an ink fill; crisp transition.
 */
export function SegmentedControl({ options = [], value, onChange, size = 'md', style = {}, ...rest }) {
  const h = size === 'sm' ? 34 : 42;
  return (
    <div
      role="tablist"
      style={{
        display: 'inline-flex', padding: 3, gap: 2,
        background: 'var(--surface-sunken)', borderRadius: 'var(--radius-full)',
        ...style,
      }}
      {...rest}
    >
      {options.map((o) => {
        const val = typeof o === 'string' ? o : o.value;
        const lbl = typeof o === 'string' ? o : o.label;
        const active = val === value;
        return (
          <button
            key={val} type="button" role="tab" aria-selected={active}
            onClick={() => onChange && onChange(val)}
            style={{
              height: h, padding: '0 18px', border: 'none', cursor: 'pointer',
              borderRadius: 'var(--radius-full)',
              background: active ? 'var(--neutral-900)' : 'transparent',
              color: active ? '#fff' : 'var(--text-body)',
              font: `var(--fw-semibold) ${size === 'sm' ? 'var(--fs-body-s)' : 'var(--fs-body)'}/1 var(--font-sans)`,
              letterSpacing: 'var(--ls-tight)',
              transition: 'background var(--dur-fast) var(--ease-standard), color var(--dur-fast)',
              whiteSpace: 'nowrap',
            }}
          >
            {lbl}
          </button>
        );
      })}
    </div>
  );
}
