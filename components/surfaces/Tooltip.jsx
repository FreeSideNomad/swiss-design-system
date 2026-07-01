import React from 'react';

/** Tooltip — hover/focus label on a target. Dark ink bubble, quick fade. */
export function Tooltip({ label, children, placement = 'top', style = {}, ...rest }) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top:    { bottom: '100%', left: '50%', transform: 'translateX(-50%) translateY(-6px)' },
    bottom: { top: '100%', left: '50%', transform: 'translateX(-50%) translateY(6px)' },
    left:   { right: '100%', top: '50%', transform: 'translateY(-50%) translateX(-6px)' },
    right:  { left: '100%', top: '50%', transform: 'translateY(-50%) translateX(6px)' },
  };
  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', ...style }}
      onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)} onBlur={() => setShow(false)}
      {...rest}
    >
      {children}
      {show && (
        <span
          role="tooltip"
          style={{
            position: 'absolute', zIndex: 900, ...pos[placement],
            padding: '6px 10px', whiteSpace: 'nowrap',
            background: 'var(--neutral-900)', color: '#fff',
            font: 'var(--fw-medium) var(--fs-caption)/1.3 var(--font-sans)',
            borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-md)',
            pointerEvents: 'none', animation: 'swissTip var(--dur-fast) var(--ease-out)',
          }}
        >
          {label}
          <style>{`@keyframes swissTip{from{opacity:0}to{opacity:1}}`}</style>
        </span>
      )}
    </span>
  );
}
