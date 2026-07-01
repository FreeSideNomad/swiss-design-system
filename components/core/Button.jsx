import React from 'react';

/**
 * SWISS primary action button. Neo-grotesque label, small radius, crisp
 * hover→darker-red, no bounce. Reference tokens only.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  disabled = false,
  iconLeft = null,
  iconRight = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { height: 36, padding: '0 14px', font: 'var(--fs-body-s)' },
    md: { height: 44, padding: '0 20px', font: 'var(--fs-body)' },
    lg: { height: 54, padding: '0 28px', font: 'var(--fs-body-l)' },
  };
  const s = sizes[size] || sizes.md;

  const variants = {
    primary: {
      background: 'var(--brand)',
      color: 'var(--on-brand)',
      border: '1px solid var(--brand)',
    },
    secondary: {
      background: 'var(--surface-card)',
      color: 'var(--text-strong)',
      border: '1px solid var(--border-default)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-strong)',
      border: '1px solid transparent',
    },
    danger: {
      background: 'var(--surface-card)',
      color: 'var(--brand)',
      border: '1px solid var(--red-200)',
    },
  };
  const v = variants[variant] || variants.primary;

  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const hoverStyle = !disabled && hover ? (
    variant === 'primary'
      ? { background: active ? 'var(--brand-active)' : 'var(--brand-hover)', borderColor: active ? 'var(--brand-active)' : 'var(--brand-hover)' }
      : variant === 'danger'
        ? { background: 'var(--brand-subtle)' }
        : { background: 'var(--surface-sunken)' }
  ) : {};

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: block ? 'flex' : 'inline-flex',
        width: block ? '100%' : 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-2)',
        height: s.height,
        padding: s.padding,
        fontFamily: 'var(--font-sans)',
        fontSize: s.font,
        fontWeight: 'var(--fw-semibold)',
        letterSpacing: 'var(--ls-tight)',
        lineHeight: 1,
        borderRadius: 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        transition: 'background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard)',
        whiteSpace: 'nowrap',
        ...v,
        ...hoverStyle,
        ...style,
      }}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
