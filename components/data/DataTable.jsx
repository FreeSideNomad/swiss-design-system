import React from 'react';
import { Icon } from '../core/Icon.jsx';

/**
 * DataTable — dense tabular data for finance / data-engineering surfaces.
 * Numeric columns right-align with tabular mono figures. Hairline rows, no
 * heavy grid. Columns: { key, header, align, mono, width, render(row) }.
 * Click a sortable header to toggle sort (client-side).
 */
export function DataTable({ columns = [], rows = [], zebra = false, dense = false, sortable = true, style = {}, ...rest }) {
  const [sort, setSort] = React.useState(null); // { key, dir }
  const cellPad = dense ? '8px 12px' : '12px 16px';

  const sorted = React.useMemo(() => {
    if (!sort) return rows;
    const { key, dir } = sort;
    return [...rows].sort((a, b) => {
      const av = a[key], bv = b[key];
      const n = typeof av === 'number' && typeof bv === 'number';
      const cmp = n ? av - bv : String(av).localeCompare(String(bv));
      return dir === 'asc' ? cmp : -cmp;
    });
  }, [rows, sort]);

  const toggle = (key) => {
    if (!sortable) return;
    setSort((s) => s && s.key === key ? (s.dir === 'asc' ? { key, dir: 'desc' } : null) : { key, dir: 'asc' });
  };

  return (
    <div style={{ overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', ...style }} {...rest}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)' }}>
        <thead>
          <tr>
            {columns.map((c) => {
              const active = sort && sort.key === c.key;
              return (
                <th key={c.key}
                  onClick={() => toggle(c.key)}
                  style={{
                    textAlign: c.align || 'left', padding: cellPad, width: c.width,
                    borderBottom: '1px solid var(--border-default)',
                    background: 'var(--surface-page)',
                    font: 'var(--fw-semibold) var(--fs-overline)/1.2 var(--font-sans)',
                    letterSpacing: 'var(--ls-overline)', textTransform: 'uppercase',
                    color: active ? 'var(--text-strong)' : 'var(--text-muted)',
                    cursor: sortable ? 'pointer' : 'default', whiteSpace: 'nowrap', userSelect: 'none',
                    position: 'sticky', top: 0,
                  }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flexDirection: c.align === 'right' ? 'row-reverse' : 'row' }}>
                    {c.header}
                    {active && <Icon name={sort.dir === 'asc' ? 'chevron-up' : 'chevron-down'} size={13} />}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, ri) => (
            <tr key={row.id ?? ri} style={{ background: zebra && ri % 2 ? 'var(--neutral-50)' : 'transparent' }}>
              {columns.map((c) => (
                <td key={c.key} style={{
                  textAlign: c.align || 'left', padding: cellPad,
                  borderBottom: '1px solid var(--border-subtle)',
                  fontFamily: c.mono ? 'var(--font-mono)' : 'var(--font-sans)',
                  fontWeight: c.mono ? 600 : 400,
                  fontSize: 'var(--fs-body-s)',
                  color: 'var(--text-body)',
                  fontVariantNumeric: c.mono ? 'tabular-nums' : 'normal',
                  whiteSpace: 'nowrap',
                }}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
