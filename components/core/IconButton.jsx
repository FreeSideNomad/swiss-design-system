import React from 'react';
import { Icon } from './Icon.jsx';

/**
 * IconButton — square, icon-only action. Used in toolbars, cards, nav.
 */
export function IconButton({
  icon,
  name,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  onClick,
  style = {},
  ...rest
}) {
  const dims = { sm: 32, md: 40, lg: 48 };
  const iconSize = { sm: 16, md: 20, lg: 24 };
  const d = dims[size] || dims.md;

  const variants = {
    ghost: { background: 'transparent', color: 'var(--text-body)', border: '1px solid transparent' },
    solid: { background: 'var(--brand)', color: 'var(--on-brand)', border: '1px solid var(--brand)' },
    outline: { background: 'var(--surface-card)', color: 'var(--text-strong)', border: '1px solid var(--border-default)' },
  };
  const v = variants[variant] || variants.ghost;
  const [hover, setHover] = React.useState(false);
  const hoverStyle = !disabled && hover ? (
    variant === 'solid'
      ? { background: 'var(--brand-hover)', borderColor: 'var(--brand-hover)' }
      : { background: 'var(--surface-sunken)' }
  ) : {};

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: d, height: d,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        transition: 'background var(--dur-fast) var(--ease-standard)',
        ...v, ...hoverStyle, ...style,
      }}
      {...rest}
    >
      {icon || <Icon name={name} size={iconSize[size] || 20} />}
    </button>
  );
}
