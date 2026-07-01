/* @ds-bundle: {"format":3,"namespace":"SWISSDesignSystem_06a3a3","components":[{"name":"AccountCard","sourcePath":"components/banking/AccountCard.jsx"},{"name":"IBAN","sourcePath":"components/banking/IBAN.jsx"},{"name":"PaymentCard","sourcePath":"components/banking/PaymentCard.jsx"},{"name":"TransactionRow","sourcePath":"components/banking/TransactionRow.jsx"},{"name":"TransferSummary","sourcePath":"components/banking/TransferSummary.jsx"},{"name":"SwissLogo","sourcePath":"components/brand/SwissLogo.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Divider","sourcePath":"components/core/Divider.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"StatusPill","sourcePath":"components/core/StatusPill.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"CurrencyValue","sourcePath":"components/data/CurrencyValue.jsx"},{"name":"DataTable","sourcePath":"components/data/DataTable.jsx"},{"name":"DeltaIndicator","sourcePath":"components/data/DeltaIndicator.jsx"},{"name":"FreshnessBadge","sourcePath":"components/data/FreshnessBadge.jsx"},{"name":"PipelineStatus","sourcePath":"components/data/PipelineStatus.jsx"},{"name":"ProgressMeter","sourcePath":"components/data/ProgressMeter.jsx"},{"name":"Sparkline","sourcePath":"components/data/Sparkline.jsx"},{"name":"Stat","sourcePath":"components/data/Stat.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"Dialog","sourcePath":"components/surfaces/Dialog.jsx"},{"name":"Tabs","sourcePath":"components/surfaces/Tabs.jsx"},{"name":"Toast","sourcePath":"components/surfaces/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/surfaces/Tooltip.jsx"}],"sourceHashes":{"components/banking/AccountCard.jsx":"b37265547618","components/banking/IBAN.jsx":"a0d2125bc9cb","components/banking/PaymentCard.jsx":"0512c9a88353","components/banking/TransactionRow.jsx":"a7ebee436842","components/banking/TransferSummary.jsx":"0c79c14f706f","components/brand/SwissLogo.jsx":"3872bc62d019","components/core/Avatar.jsx":"b97678b626ca","components/core/Badge.jsx":"69b8b14291d2","components/core/Button.jsx":"57322e0e8250","components/core/Divider.jsx":"3d6dcb444257","components/core/Icon.jsx":"19173c80f65a","components/core/IconButton.jsx":"05a0f83f9c3a","components/core/StatusPill.jsx":"081c8c539868","components/core/Tag.jsx":"0273284496ae","components/data/CurrencyValue.jsx":"78b8862b10a2","components/data/DataTable.jsx":"3661a0526177","components/data/DeltaIndicator.jsx":"40929e82502a","components/data/FreshnessBadge.jsx":"87000bce6666","components/data/PipelineStatus.jsx":"96d76dadb967","components/data/ProgressMeter.jsx":"8c160459f619","components/data/Sparkline.jsx":"184a7c3b9c40","components/data/Stat.jsx":"2c8815b9c659","components/forms/Checkbox.jsx":"1790c7facfd4","components/forms/Input.jsx":"f7f76469b38b","components/forms/Radio.jsx":"44dffc907d72","components/forms/SegmentedControl.jsx":"4b673a318738","components/forms/Select.jsx":"afc8170bb8b5","components/forms/Switch.jsx":"879f4e7ac043","components/surfaces/Card.jsx":"bc0df4d094ce","components/surfaces/Dialog.jsx":"4dbb739a7688","components/surfaces/Tabs.jsx":"4706e034f2d5","components/surfaces/Toast.jsx":"fe99f90ce482","components/surfaces/Tooltip.jsx":"7abeaa0bcbc2","ui_kits/banking/app.jsx":"43e715ab08cc","ui_kits/data-console/app.jsx":"b538cf0d9fb9"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SWISSDesignSystem_06a3a3 = window.SWISSDesignSystem_06a3a3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/banking/IBAN.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IBAN — formats an IBAN into groups of four, tabular mono. Optionally masks
 * the middle digits and offers a copy button.
 */
function IBAN({
  value = '',
  masked = false,
  copyable = false,
  size = 'md',
  style = {},
  ...rest
}) {
  const raw = value.replace(/\s+/g, '').toUpperCase();
  const shown = masked && raw.length > 8 ? raw.slice(0, 4) + '•'.repeat(raw.length - 8) + raw.slice(-4) : raw;
  const grouped = shown.replace(/(.{4})/g, '$1 ').trim();
  const [copied, setCopied] = React.useState(false);
  const fs = size === 'sm' ? 'var(--fs-body-s)' : 'var(--fs-body)';
  const copy = () => {
    try {
      navigator.clipboard.writeText(raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch (e) {}
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 600,
      fontSize: fs,
      letterSpacing: '0.06em',
      color: 'var(--text-strong)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, grouped), copyable && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: copy,
    "aria-label": "Copy IBAN",
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      font: 'var(--fw-semibold) var(--fs-caption)/1 var(--font-sans)',
      color: copied ? 'var(--green-600)' : 'var(--text-link)',
      padding: 0
    }
  }, copied ? 'Copied' : 'Copy'));
}
Object.assign(__ds_scope, { IBAN });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/banking/IBAN.jsx", error: String((e && e.message) || e) }); }

// components/banking/PaymentCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PaymentCard — a physical/virtual card visual. Solid brand fields (no
 * gradients), a low-contrast geometric watermark, masked PAN in tabular mono,
 * holder + expiry + network. `tone`: red (default) or ink. 1.586 card aspect.
 */
function PaymentCard({
  last4 = '4821',
  holder = 'E. ROTH',
  expiry = '09/28',
  network = 'Mastercard',
  label = 'Business Debit',
  tone = 'red',
  width = 320,
  style = {},
  ...rest
}) {
  const bg = tone === 'ink' ? 'var(--neutral-900)' : 'var(--brand)';
  const height = Math.round(width / 1.586);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      width,
      height,
      borderRadius: 'var(--radius-xl)',
      background: bg,
      color: '#fff',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-sans)',
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -height * 0.18,
      bottom: -height * 0.18,
      width: height * 0.9,
      height: height * 0.9,
      background: '#fff',
      opacity: 0.10,
      borderRadius: 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: width * 0.06,
      letterSpacing: '-0.02em'
    }
  }, "SWISS"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: width * 0.035,
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      opacity: 0.85,
      marginTop: 2
    }
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: width * 0.11,
      height: width * 0.085,
      borderRadius: 4,
      background: 'rgba(255,255,255,0.85)',
      marginTop: 2
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: width * 0.062,
      letterSpacing: '0.12em',
      fontVariantNumeric: 'tabular-nums'
    }
  }, "\u2022\u2022\u2022\u2022\xA0\xA0\u2022\u2022\u2022\u2022\xA0\xA0\u2022\u2022\u2022\u2022\xA0\xA0", last4), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: width * 0.028,
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      opacity: 0.75
    }
  }, "Holder"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: width * 0.042,
      letterSpacing: '0.04em'
    }
  }, holder)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: width * 0.028,
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      opacity: 0.75
    }
  }, "Valid"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: width * 0.042,
      letterSpacing: '0.04em'
    }
  }, expiry))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: width * 0.045,
      letterSpacing: '-0.01em'
    }
  }, network)));
}
Object.assign(__ds_scope, { PaymentCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/banking/PaymentCard.jsx", error: String((e && e.message) || e) }); }

// components/brand/SwissLogo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Logotype — the system's brand mark in the International Typographic Style:
 * a solid red square (the quintessential Swiss-Style geometric element) locked
 * to a heavy neo-grotesque wordmark. Purely typographic + geometric, no
 * illustration. `word` lets you set the wordmark text.
 *
 * variant: lockup (mark + word) · wordmark (text only) · mark (red square only)
 * tone:    default (ink word) · inverse (white word, for dark/red grounds)
 */
function SwissLogo({
  variant = 'lockup',
  tone = 'default',
  word = 'SWISS',
  height = 40,
  style = {},
  ...rest
}) {
  const wordColor = tone === 'inverse' ? '#FFFFFF' : 'var(--neutral-900)';
  const Mark = ({
    s
  }) => /*#__PURE__*/React.createElement("span", {
    style: {
      width: s,
      height: s,
      background: 'var(--brand)',
      flex: 'none',
      display: 'inline-block',
      borderRadius: 1
    },
    "aria-hidden": "true"
  });
  const Word = () => /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 900,
      fontSize: height * 0.62,
      lineHeight: 1,
      letterSpacing: '-0.03em',
      color: wordColor,
      textTransform: 'uppercase'
    }
  }, word);
  if (variant === 'mark') {
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        display: 'inline-flex',
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement(Mark, {
      s: height
    }));
  }
  if (variant === 'wordmark') {
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement(Word, null));
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: height * 0.28,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(Mark, {
    s: height * 0.82
  }), /*#__PURE__*/React.createElement(Word, null));
}
Object.assign(__ds_scope, { SwissLogo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/SwissLogo.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Avatar — initials or image, circular. Neutral by default, brand on request. */
function Avatar({
  name = '',
  src,
  size = 40,
  tone = 'neutral',
  style = {},
  ...rest
}) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(n => n[0]).join('').toUpperCase();
  const tones = {
    neutral: {
      bg: 'var(--neutral-200)',
      fg: 'var(--neutral-700)'
    },
    brand: {
      bg: 'var(--brand)',
      fg: 'var(--on-brand)'
    },
    ink: {
      bg: 'var(--neutral-900)',
      fg: '#fff'
    }
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
      borderRadius: '50%',
      overflow: 'hidden',
      background: t.bg,
      color: t.fg,
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--fw-bold)',
      fontSize: Math.round(size * 0.4),
      letterSpacing: '0.01em',
      flex: 'none',
      userSelect: 'none',
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials || '?');
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small emphasis label. `tone` sets colour; `solid` fills, else soft.
 */
function Badge({
  children,
  tone = 'neutral',
  solid = false,
  style = {},
  ...rest
}) {
  const map = {
    neutral: {
      soft: {
        bg: 'var(--neutral-100)',
        fg: 'var(--neutral-700)'
      },
      solid: {
        bg: 'var(--neutral-900)',
        fg: '#fff'
      }
    },
    brand: {
      soft: {
        bg: 'var(--brand-subtle)',
        fg: 'var(--brand)'
      },
      solid: {
        bg: 'var(--brand)',
        fg: 'var(--on-brand)'
      }
    },
    success: {
      soft: {
        bg: 'var(--green-100)',
        fg: 'var(--green-600)'
      },
      solid: {
        bg: 'var(--green-500)',
        fg: '#fff'
      }
    },
    warning: {
      soft: {
        bg: 'var(--amber-100)',
        fg: 'var(--amber-600)'
      },
      solid: {
        bg: 'var(--amber-500)',
        fg: '#fff'
      }
    },
    info: {
      soft: {
        bg: 'var(--blue-100)',
        fg: 'var(--blue-600)'
      },
      solid: {
        bg: 'var(--blue-500)',
        fg: '#fff'
      }
    }
  };
  const t = (map[tone] || map.neutral)[solid ? 'solid' : 'soft'];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      height: 22,
      padding: '0 8px',
      background: t.bg,
      color: t.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-overline)',
      fontWeight: 'var(--fw-semibold)',
      letterSpacing: 'var(--ls-wide)',
      textTransform: 'uppercase',
      lineHeight: 1,
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SWISS primary action button. Neo-grotesque label, small radius, crisp
 * hover→darker-red, no bounce. Reference tokens only.
 */
function Button({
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
    sm: {
      height: 36,
      padding: '0 14px',
      font: 'var(--fs-body-s)'
    },
    md: {
      height: 44,
      padding: '0 20px',
      font: 'var(--fs-body)'
    },
    lg: {
      height: 54,
      padding: '0 28px',
      font: 'var(--fs-body-l)'
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: 'var(--brand)',
      color: 'var(--on-brand)',
      border: '1px solid var(--brand)'
    },
    secondary: {
      background: 'var(--surface-card)',
      color: 'var(--text-strong)',
      border: '1px solid var(--border-default)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-strong)',
      border: '1px solid transparent'
    },
    danger: {
      background: 'var(--surface-card)',
      color: 'var(--brand)',
      border: '1px solid var(--red-200)'
    }
  };
  const v = variants[variant] || variants.primary;
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const hoverStyle = !disabled && hover ? variant === 'primary' ? {
    background: active ? 'var(--brand-active)' : 'var(--brand-hover)',
    borderColor: active ? 'var(--brand-active)' : 'var(--brand-hover)'
  } : variant === 'danger' ? {
    background: 'var(--brand-subtle)'
  } : {
    background: 'var(--surface-sunken)'
  } : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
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
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Divider — hairline rule. SWISS favours rules over boxes to separate content. */
function Divider({
  vertical = false,
  label,
  style = {},
  ...rest
}) {
  if (label) {
    return /*#__PURE__*/React.createElement("div", _extends({
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'var(--border-subtle)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--fs-overline)',
        fontWeight: 'var(--fw-semibold)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'var(--border-subtle)'
      }
    }));
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "separator",
    style: vertical ? {
      width: 1,
      alignSelf: 'stretch',
      background: 'var(--border-subtle)',
      ...style
    } : {
      height: 1,
      width: '100%',
      background: 'var(--border-subtle)',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Divider.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  lucidePromise = new Promise(resolve => {
    const existing = document.querySelector('script[data-lucide-cdn]');
    if (existing) {
      existing.addEventListener('load', () => resolve(window.lucide));
      return;
    }
    const s = document.createElement('script');
    s.src = LUCIDE_SRC;
    s.setAttribute('data-lucide-cdn', '');
    s.onload = () => resolve(window.lucide);
    document.head.appendChild(s);
  });
  return lucidePromise;
}
function toPascal(name) {
  return String(name).split(/[-_]/).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
}
function Icon({
  name,
  size = 20,
  strokeWidth = 2,
  color = 'currentColor',
  style = {},
  ...rest
}) {
  const [lib, setLib] = React.useState(typeof window !== 'undefined' ? window.lucide : null);
  React.useEffect(() => {
    let m = true;
    ensureLucide().then(l => m && setLib(l));
    return () => {
      m = false;
    };
  }, []);
  const node = lib && lib.icons && lib.icons[toPascal(name)];
  const base = {
    width: size,
    height: size,
    display: 'inline-block',
    flex: 'none',
    verticalAlign: 'text-bottom',
    ...style
  };
  if (!node) {
    // graceful placeholder while the library loads
    return /*#__PURE__*/React.createElement("span", _extends({
      "aria-hidden": true,
      style: {
        ...base,
        borderRadius: 2,
        background: 'transparent'
      }
    }, rest));
  }

  // Lucide icon node shape: ["svg", attrs, [ [tag, attrs], ... ]].
  // Children are in node[2]; fall back to treating node itself as a child list.
  const rawKids = Array.isArray(node[2]) ? node[2] : Array.isArray(node) && Array.isArray(node[0]) ? node : [];
  const children = rawKids.map((entry, i) => {
    if (!Array.isArray(entry)) return null;
    const [tag, attrs] = entry;
    return React.createElement(tag, {
      key: i,
      ...(attrs || {})
    });
  });
  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    style: base,
    'aria-hidden': true,
    ...rest
  }, children);
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/banking/TransactionRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TransactionRow — a single ledger entry: category glyph, description +
 * counterparty, date, and a signed amount (credit green / debit ink). Optional
 * running balance and status (pending). Designed for statement lists.
 */
function TransactionRow({
  description = '',
  counterparty,
  date,
  category = 'card',
  amount = 0,
  currency = 'CHF',
  balance,
  pending = false,
  style = {},
  ...rest
}) {
  const credit = amount > 0;
  const icons = {
    card: 'credit-card',
    transfer: 'arrow-left-right',
    salary: 'briefcase',
    fee: 'receipt',
    direct_debit: 'repeat',
    atm: 'banknote',
    fx: 'globe'
  };
  const abs = Math.abs(amount).toLocaleString('de-CH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-sunken)',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icons[category] || 'circle',
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-body)/1.2 var(--font-sans)',
      color: 'var(--text-strong)',
      letterSpacing: 'var(--ls-tight)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, description), pending && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) 10px/1 var(--font-sans)',
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      color: 'var(--amber-600)',
      background: 'var(--amber-100)',
      padding: '2px 6px',
      borderRadius: 'var(--radius-sm)'
    }
  }, "Pending")), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-regular) var(--fs-caption)/1.3 var(--font-sans)',
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, counterparty ? counterparty + ' · ' : '', date)), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 'var(--fs-body)',
      color: credit ? 'var(--green-600)' : 'var(--text-strong)',
      fontVariantNumeric: 'tabular-nums',
      letterSpacing: '0.01em'
    }
  }, credit ? '+' : '−', currency, " ", abs), balance != null && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-subtle)',
      marginTop: 2,
      fontVariantNumeric: 'tabular-nums'
    }
  }, balance.toLocaleString('de-CH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }))));
}
Object.assign(__ds_scope, { TransactionRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/banking/TransactionRow.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — square, icon-only action. Used in toolbars, cards, nav.
 */
function IconButton({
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
  const dims = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const iconSize = {
    sm: 16,
    md: 20,
    lg: 24
  };
  const d = dims[size] || dims.md;
  const variants = {
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)',
      border: '1px solid transparent'
    },
    solid: {
      background: 'var(--brand)',
      color: 'var(--on-brand)',
      border: '1px solid var(--brand)'
    },
    outline: {
      background: 'var(--surface-card)',
      color: 'var(--text-strong)',
      border: '1px solid var(--border-default)'
    }
  };
  const v = variants[variant] || variants.ghost;
  const [hover, setHover] = React.useState(false);
  const hoverStyle = !disabled && hover ? variant === 'solid' ? {
    background: 'var(--brand-hover)',
    borderColor: 'var(--brand-hover)'
  } : {
    background: 'var(--surface-sunken)'
  } : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: d,
      height: d,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'background var(--dur-fast) var(--ease-standard)',
      ...v,
      ...hoverStyle,
      ...style
    }
  }, rest), icon || /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: iconSize[size] || 20
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/StatusPill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * StatusPill — compact state indicator with a leading dot. Generic operational
 * states used across banking (account state) and data (service health).
 */
function StatusPill({
  status = 'active',
  children,
  style = {},
  ...rest
}) {
  const map = {
    active: {
      fg: 'var(--green-600)',
      bg: 'var(--green-100)',
      dot: 'var(--green-500)',
      label: 'Active'
    },
    pending: {
      fg: 'var(--blue-600)',
      bg: 'var(--blue-100)',
      dot: 'var(--blue-500)',
      label: 'Pending'
    },
    warning: {
      fg: 'var(--amber-600)',
      bg: 'var(--amber-100)',
      dot: 'var(--amber-500)',
      label: 'Attention'
    },
    error: {
      fg: 'var(--red-700)',
      bg: 'var(--red-50)',
      dot: 'var(--red-500)',
      label: 'Error'
    },
    inactive: {
      fg: 'var(--neutral-600)',
      bg: 'var(--neutral-100)',
      dot: 'var(--neutral-400)',
      label: 'Inactive'
    }
  };
  const t = map[status] || map.active;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 24,
      padding: '0 10px 0 8px',
      background: t.bg,
      color: t.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-caption)',
      fontWeight: 'var(--fw-semibold)',
      lineHeight: 1,
      borderRadius: 'var(--radius-full)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: t.dot,
      flex: 'none'
    }
  }), children || t.label);
}
Object.assign(__ds_scope, { StatusPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatusPill.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — filter/attribute chip. Optionally removable or selectable.
 */
function Tag({
  children,
  selected = false,
  onRemove,
  onClick,
  style = {},
  ...rest
}) {
  const clickable = !!onClick;
  return /*#__PURE__*/React.createElement("span", _extends({
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 30,
      padding: onRemove ? '0 6px 0 12px' : '0 12px',
      background: selected ? 'var(--brand-subtle)' : 'var(--surface-card)',
      color: selected ? 'var(--brand)' : 'var(--text-body)',
      border: `1px solid ${selected ? 'var(--navy-100)' : 'var(--border-default)'}`,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body-s)',
      fontWeight: 'var(--fw-medium)',
      lineHeight: 1,
      borderRadius: 'var(--radius-full)',
      whiteSpace: 'nowrap',
      cursor: clickable ? 'pointer' : 'default',
      transition: 'background var(--dur-fast), border-color var(--dur-fast)',
      ...style
    }
  }, rest), children, onRemove && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Remove",
    onClick: e => {
      e.stopPropagation();
      onRemove(e);
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 18,
      height: 18,
      borderRadius: '50%',
      border: 'none',
      background: 'transparent',
      color: 'inherit',
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 13
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/CurrencyValue.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * CurrencyValue — formatted monetary figure. Swiss convention: currency code
 * first, tabular figures, grouped thousands (de-CH). Optionally colours the
 * sign and shows a compact form (1.2M / 890k).
 */
function CurrencyValue({
  amount,
  currency = 'CHF',
  decimals,
  compact = false,
  colorSign = false,
  size = 'md',
  style = {},
  ...rest
}) {
  const sizes = {
    sm: 15,
    md: 20,
    lg: 30,
    xl: 44
  };
  const fs = sizes[size] || sizes.md;
  const neg = amount < 0;
  const abs = Math.abs(amount);
  let text;
  if (compact) {
    const fmt = (n, s) => (n % 1 === 0 ? n : n.toFixed(1)) + s;
    if (abs >= 1e9) text = fmt(abs / 1e9, 'B');else if (abs >= 1e6) text = fmt(abs / 1e6, 'M');else if (abs >= 1e3) text = fmt(abs / 1e3, 'k');else text = String(abs);
  } else {
    const d = decimals == null ? abs % 1 === 0 ? 0 : 2 : decimals;
    text = abs.toLocaleString('de-CH', {
      minimumFractionDigits: d,
      maximumFractionDigits: d
    });
  }
  const color = colorSign ? neg ? 'var(--red-600)' : 'var(--green-600)' : 'var(--text-strong)';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: 6,
      color,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: fs * 0.5,
      color: colorSign ? color : 'var(--text-muted)',
      letterSpacing: 'var(--ls-wide)'
    }
  }, currency), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: fs,
      lineHeight: 1,
      fontVariantNumeric: 'tabular-nums',
      letterSpacing: '0.005em'
    }
  }, neg ? '−' : '', text));
}
Object.assign(__ds_scope, { CurrencyValue });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/CurrencyValue.jsx", error: String((e && e.message) || e) }); }

// components/banking/AccountCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountCard — commercial-banking account summary tile. Account name + type,
 * masked IBAN, primary balance and available balance. Composes CurrencyValue
 * and IBAN. `selected` gives it a red edge for account switchers.
 */
function AccountCard({
  name = 'Business Current',
  type = 'CHF Account',
  iban = 'CH9300762011623852957',
  balance = 0,
  available,
  currency = 'CHF',
  icon = 'landmark',
  selected = false,
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: 'var(--space-5)',
      background: 'var(--surface-card)',
      border: `1px solid ${selected ? 'var(--brand)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-lg)',
      boxShadow: hover && onClick ? 'var(--shadow-md)' : 'var(--shadow-xs)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'box-shadow var(--dur-base), border-color var(--dur-fast)',
      minWidth: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-md)',
      background: 'var(--brand-subtle)',
      color: 'var(--brand)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-body)/1.2 var(--font-sans)',
      color: 'var(--text-strong)',
      letterSpacing: 'var(--ls-tight)'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-regular) var(--fs-caption)/1 var(--font-sans)',
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, type))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)',
      marginBottom: 6
    }
  }, "Balance"), /*#__PURE__*/React.createElement(__ds_scope.CurrencyValue, {
    amount: balance,
    currency: currency,
    size: "lg"
  }), available != null && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-regular) var(--fs-caption)/1 var(--font-sans)',
      color: 'var(--text-muted)',
      marginTop: 6
    }
  }, currency, " ", available.toLocaleString('de-CH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }), " available")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: 12
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.IBAN, {
    value: iban,
    masked: true,
    size: "sm"
  })));
}
Object.assign(__ds_scope, { AccountCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/banking/AccountCard.jsx", error: String((e && e.message) || e) }); }

// components/banking/TransferSummary.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TransferSummary — payment/transfer confirmation panel. From → to, amount,
 * fee, total, value date, reference. The precise, reviewable summary shown
 * before a user authorises a payment.
 */
function TransferSummary({
  fromName = 'Business Current',
  fromIban,
  toName = '',
  toIban,
  amount = 0,
  fee = 0,
  currency = 'CHF',
  valueDate,
  reference,
  style = {},
  ...rest
}) {
  const total = amount + fee;
  const Row = ({
    label,
    children,
    strong
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      padding: '10px 0',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: `${strong ? 'var(--fw-semibold)' : 'var(--fw-regular)'} var(--fs-body-s)/1 var(--font-sans)`,
      color: strong ? 'var(--text-strong)' : 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) var(--fs-body-s)/1.3 var(--font-sans)',
      color: 'var(--text-body)',
      textAlign: 'right'
    }
  }, children));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      padding: 'var(--space-6)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)',
      maxWidth: 440,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) 10px/1 var(--font-sans)',
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, "From"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-body)/1.2 var(--font-sans)',
      color: 'var(--text-strong)',
      marginTop: 4
    }
  }, fromName), fromIban && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, fromIban)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--brand)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) 10px/1 var(--font-sans)',
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      color: 'var(--text-subtle)'
    }
  }, "To"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) var(--fs-body)/1.2 var(--font-sans)',
      color: 'var(--text-strong)',
      marginTop: 4
    }
  }, toName), toIban && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, toIban))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-default)'
    }
  }, /*#__PURE__*/React.createElement(Row, {
    label: "Amount"
  }, /*#__PURE__*/React.createElement(__ds_scope.CurrencyValue, {
    amount: amount,
    currency: currency,
    size: "sm"
  })), /*#__PURE__*/React.createElement(Row, {
    label: "Transfer fee"
  }, /*#__PURE__*/React.createElement(__ds_scope.CurrencyValue, {
    amount: fee,
    currency: currency,
    size: "sm"
  })), valueDate && /*#__PURE__*/React.createElement(Row, {
    label: "Value date"
  }, valueDate), reference && /*#__PURE__*/React.createElement(Row, {
    label: "Reference"
  }, reference)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-bold) var(--fs-body)/1 var(--font-sans)',
      color: 'var(--text-strong)'
    }
  }, "Total debit"), /*#__PURE__*/React.createElement(__ds_scope.CurrencyValue, {
    amount: total,
    currency: currency,
    size: "md"
  })));
}
Object.assign(__ds_scope, { TransferSummary });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/banking/TransferSummary.jsx", error: String((e && e.message) || e) }); }

// components/data/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * DataTable — dense tabular data for finance / data-engineering surfaces.
 * Numeric columns right-align with tabular mono figures. Hairline rows, no
 * heavy grid. Columns: { key, header, align, mono, width, render(row) }.
 * Click a sortable header to toggle sort (client-side).
 */
function DataTable({
  columns = [],
  rows = [],
  zebra = false,
  dense = false,
  sortable = true,
  style = {},
  ...rest
}) {
  const [sort, setSort] = React.useState(null); // { key, dir }
  const cellPad = dense ? '8px 12px' : '12px 16px';
  const sorted = React.useMemo(() => {
    if (!sort) return rows;
    const {
      key,
      dir
    } = sort;
    return [...rows].sort((a, b) => {
      const av = a[key],
        bv = b[key];
      const n = typeof av === 'number' && typeof bv === 'number';
      const cmp = n ? av - bv : String(av).localeCompare(String(bv));
      return dir === 'asc' ? cmp : -cmp;
    });
  }, [rows, sort]);
  const toggle = key => {
    if (!sortable) return;
    setSort(s => s && s.key === key ? s.dir === 'asc' ? {
      key,
      dir: 'desc'
    } : null : {
      key,
      dir: 'asc'
    });
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      overflowX: 'auto',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map(c => {
    const active = sort && sort.key === c.key;
    return /*#__PURE__*/React.createElement("th", {
      key: c.key,
      onClick: () => toggle(c.key),
      style: {
        textAlign: c.align || 'left',
        padding: cellPad,
        width: c.width,
        borderBottom: '1px solid var(--border-default)',
        background: 'var(--surface-page)',
        font: 'var(--fw-semibold) var(--fs-overline)/1.2 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: active ? 'var(--text-strong)' : 'var(--text-muted)',
        cursor: sortable ? 'pointer' : 'default',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        position: 'sticky',
        top: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        flexDirection: c.align === 'right' ? 'row-reverse' : 'row'
      }
    }, c.header, active && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: sort.dir === 'asc' ? 'chevron-up' : 'chevron-down',
      size: 13
    })));
  }))), /*#__PURE__*/React.createElement("tbody", null, sorted.map((row, ri) => /*#__PURE__*/React.createElement("tr", {
    key: row.id ?? ri,
    style: {
      background: zebra && ri % 2 ? 'var(--neutral-50)' : 'transparent'
    }
  }, columns.map(c => /*#__PURE__*/React.createElement("td", {
    key: c.key,
    style: {
      textAlign: c.align || 'left',
      padding: cellPad,
      borderBottom: '1px solid var(--border-subtle)',
      fontFamily: c.mono ? 'var(--font-mono)' : 'var(--font-sans)',
      fontWeight: c.mono ? 600 : 400,
      fontSize: 'var(--fs-body-s)',
      color: 'var(--text-body)',
      fontVariantNumeric: c.mono ? 'tabular-nums' : 'normal',
      whiteSpace: 'nowrap'
    }
  }, c.render ? c.render(row) : row[c.key])))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/data/DeltaIndicator.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * DeltaIndicator — period-over-period change chip. Up = positive (green),
 * down = negative (red), flat = neutral. `invert` for metrics where down is good
 * (e.g. cost, error rate, latency).
 */
function DeltaIndicator({
  value = 0,
  suffix = '%',
  showArrow = true,
  invert = false,
  size = 'md',
  style = {},
  ...rest
}) {
  const up = value > 0,
    down = value < 0;
  const good = invert ? down : up;
  const bad = invert ? up : down;
  const color = good ? 'var(--green-600)' : bad ? 'var(--red-600)' : 'var(--text-muted)';
  const bg = good ? 'var(--green-100)' : bad ? 'var(--red-50)' : 'var(--neutral-100)';
  const arrow = up ? 'arrow-up-right' : down ? 'arrow-down-right' : 'minus';
  const fs = size === 'sm' ? 'var(--fs-caption)' : 'var(--fs-body-s)';
  const abs = Math.abs(value);
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 3,
      padding: '2px 7px 2px 5px',
      background: bg,
      color,
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: fs,
      lineHeight: 1,
      fontVariantNumeric: 'tabular-nums',
      ...style
    }
  }, rest), showArrow && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: arrow,
    size: size === 'sm' ? 12 : 14,
    strokeWidth: 2.5
  }), value > 0 ? '+' : value < 0 ? '−' : '', abs, suffix);
}
Object.assign(__ds_scope, { DeltaIndicator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DeltaIndicator.jsx", error: String((e && e.message) || e) }); }

// components/data/FreshnessBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FreshnessBadge — data recency indicator. Tone shifts with staleness:
 * fresh (green) → aging (neutral) → stale (amber) → late (red). Pass
 * `ageMinutes` for auto tone/label, or a custom `label`.
 */
function FreshnessBadge({
  ageMinutes = 0,
  staleAfter = 60,
  lateAfter = 1440,
  label,
  style = {},
  ...rest
}) {
  const tone = ageMinutes >= lateAfter ? 'late' : ageMinutes >= staleAfter ? 'stale' : ageMinutes >= staleAfter / 2 ? 'aging' : 'fresh';
  const map = {
    fresh: {
      fg: 'var(--green-600)',
      dot: 'var(--green-500)'
    },
    aging: {
      fg: 'var(--neutral-600)',
      dot: 'var(--neutral-400)'
    },
    stale: {
      fg: 'var(--amber-600)',
      dot: 'var(--amber-500)'
    },
    late: {
      fg: 'var(--red-700)',
      dot: 'var(--red-500)'
    }
  };
  const t = map[tone];
  const fmt = m => {
    if (m < 1) return 'just now';
    if (m < 60) return `${Math.round(m)}m ago`;
    if (m < 1440) return `${Math.round(m / 60)}h ago`;
    return `${Math.round(m / 1440)}d ago`;
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      color: t.fg,
      font: 'var(--fw-medium) var(--fs-caption)/1 var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: t.dot,
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "refresh-cw",
    size: 12
  }), "Updated ", label || fmt(ageMinutes));
}
Object.assign(__ds_scope, { FreshnessBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/FreshnessBadge.jsx", error: String((e && e.message) || e) }); }

// components/data/PipelineStatus.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PipelineStatus — data-engineering run/job state. Icon + label, semantic
 * colour, optional duration. States: running, success, failed, queued, skipped.
 */
function PipelineStatus({
  state = 'success',
  label,
  detail,
  size = 'md',
  style = {},
  ...rest
}) {
  const map = {
    running: {
      fg: 'var(--blue-600)',
      bg: 'var(--blue-100)',
      icon: 'loader',
      label: 'Running',
      spin: true
    },
    success: {
      fg: 'var(--green-600)',
      bg: 'var(--green-100)',
      icon: 'check',
      label: 'Succeeded'
    },
    failed: {
      fg: 'var(--red-700)',
      bg: 'var(--red-50)',
      icon: 'x',
      label: 'Failed'
    },
    queued: {
      fg: 'var(--neutral-600)',
      bg: 'var(--neutral-100)',
      icon: 'clock',
      label: 'Queued'
    },
    skipped: {
      fg: 'var(--neutral-500)',
      bg: 'var(--neutral-100)',
      icon: 'minus',
      label: 'Skipped'
    }
  };
  const t = map[state] || map.success;
  const h = size === 'sm' ? 22 : 26;
  const fs = size === 'sm' ? 'var(--fs-caption)' : 'var(--fs-body-s)';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      height: h,
      padding: '0 10px 0 8px',
      background: t.bg,
      color: t.fg,
      borderRadius: 'var(--radius-full)',
      font: `var(--fw-semibold) ${fs}/1 var(--font-sans)`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      animation: t.spin ? 'swissSpin 0.9s linear infinite' : 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: size === 'sm' ? 13 : 15,
    strokeWidth: 2.5
  })), label || t.label), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: fs,
      color: 'var(--text-subtle)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, detail), /*#__PURE__*/React.createElement("style", null, `@keyframes swissSpin{to{transform:rotate(360deg)}}`));
}
Object.assign(__ds_scope, { PipelineStatus });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/PipelineStatus.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressMeter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProgressMeter — labelled horizontal bar for utilisation / load factor /
 * quota. Shows label + value; bar colour can be semantic or brand.
 */
function ProgressMeter({
  label,
  value = 0,
  max = 100,
  unit = '%',
  tone = 'brand',
  showValue = true,
  size = 'md',
  style = {},
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value / max * 100));
  const tones = {
    brand: 'var(--brand)',
    ink: 'var(--neutral-900)',
    success: 'var(--green-500)',
    warning: 'var(--amber-500)',
    info: 'var(--blue-500)'
  };
  const bar = tones[tone] || tones.brand;
  const h = size === 'sm' ? 6 : size === 'lg' ? 12 : 8;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, rest), (label || showValue) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)',
      color: 'var(--text-body)'
    }
  }, label), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 'var(--fs-body-s)',
      color: 'var(--text-strong)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, value.toLocaleString('de-CH'), unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: h,
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-sunken)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${pct}%`,
      height: '100%',
      background: bar,
      borderRadius: 'var(--radius-full)',
      transition: 'width var(--dur-slow) var(--ease-standard)'
    }
  })));
}
Object.assign(__ds_scope, { ProgressMeter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressMeter.jsx", error: String((e && e.message) || e) }); }

// components/data/Sparkline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Sparkline — compact trend line generated from a data array. Optional area
 * fill and end dot. Colour defaults to brand red; pass `color` for semantic use.
 * (Data-driven SVG, not decorative artwork.)
 */
function Sparkline({
  data = [],
  width = 120,
  height = 32,
  color = 'var(--brand)',
  fill = true,
  dot = true,
  strokeWidth = 1.5,
  style = {},
  ...rest
}) {
  if (!data.length) return /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    style: style
  });
  const min = Math.min(...data),
    max = Math.max(...data);
  const span = max - min || 1;
  const pad = strokeWidth + (dot ? 2 : 0);
  const x = i => i / (data.length - 1) * (width - pad * 2) + pad;
  const y = v => height - pad - (v - min) / span * (height - pad * 2);
  const pts = data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  const line = 'M' + pts.join(' L');
  const area = `${line} L${x(data.length - 1).toFixed(1)},${height} L${x(0).toFixed(1)},${height} Z`;
  const gid = React.useId().replace(/:/g, '');
  const lastX = x(data.length - 1),
    lastY = y(data[data.length - 1]);
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      display: 'block',
      overflow: 'visible',
      ...style
    }
  }, rest), fill && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: `sg${gid}`,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: color,
    stopOpacity: "0.18"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: color,
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("path", {
    d: area,
    fill: `url(#sg${gid})`
  })), /*#__PURE__*/React.createElement("path", {
    d: line,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), dot && /*#__PURE__*/React.createElement("circle", {
    cx: lastX,
    cy: lastY,
    r: strokeWidth + 1,
    fill: color
  }));
}
Object.assign(__ds_scope, { Sparkline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Sparkline.jsx", error: String((e && e.message) || e) }); }

// components/data/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stat — a KPI tile: uppercase label, large tabular value, optional delta and
 * sparkline. The workhorse of finance / ops dashboards. Composes
 * DeltaIndicator + Sparkline.
 */
function Stat({
  label,
  value,
  unit,
  delta,
  deltaSuffix = '%',
  invertDelta = false,
  trend,
  trendColor,
  caption,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      padding: 'var(--space-5)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-xs)',
      minWidth: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: 4,
      color: 'var(--text-strong)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 32,
      lineHeight: 1,
      letterSpacing: '-0.01em',
      fontVariantNumeric: 'tabular-nums'
    }
  }, value), unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 15,
      color: 'var(--text-muted)'
    }
  }, unit)), trend && trend.length > 0 && /*#__PURE__*/React.createElement(__ds_scope.Sparkline, {
    data: trend,
    width: 92,
    height: 30,
    color: trendColor || 'var(--brand)'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, delta != null && /*#__PURE__*/React.createElement(__ds_scope.DeltaIndicator, {
    value: delta,
    suffix: deltaSuffix,
    invert: invertDelta,
    size: "sm"
  }), caption && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-caption)/1.2 var(--font-sans)',
      color: 'var(--text-subtle)'
    }
  }, caption)));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Stat.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Checkbox — square, red when checked. */
function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-sm)',
      border: `1.5px solid ${checked ? 'var(--brand)' : 'var(--border-strong)'}`,
      background: checked ? 'var(--brand)' : 'var(--surface-card)',
      color: '#fff',
      transition: 'background var(--dur-fast), border-color var(--dur-fast)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    strokeWidth: 3
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-body)/1.3 var(--font-sans)',
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — labelled text field. Hairline border, red focus ring, optional
 * leading icon, helper/error text. Uppercase tracked label above.
 */
function Input({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  icon = null,
  helper,
  error,
  disabled = false,
  id,
  style = {},
  inputStyle = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  const borderColor = error ? 'var(--red-500)' : focus ? 'var(--focus-ring)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 48,
      padding: '0 14px',
      background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
      border: `1px solid ${borderColor}`,
      boxShadow: focus && !error ? '0 0 0 3px rgba(11,37,69,0.12)' : 'none',
      borderRadius: 'var(--radius-md)',
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-subtle)',
      display: 'flex'
    }
  }, icon), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'var(--fw-regular) var(--fs-body)/1.4 var(--font-sans)',
      color: 'var(--text-strong)',
      width: '100%',
      ...inputStyle
    }
  }, rest))), (helper || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-caption)/1.3 var(--font-sans)',
      color: error ? 'var(--red-600)' : 'var(--text-muted)'
    }
  }, error || helper));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Radio — circular, red dot when selected. Use within a group by name. */
function Radio({
  checked = false,
  onChange,
  label,
  name,
  value,
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flex: 'none',
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: `1.5px solid ${checked ? 'var(--brand)' : 'var(--border-strong)'}`,
      background: 'var(--surface-card)',
      transition: 'border-color var(--dur-fast)'
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--brand)'
    }
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-body)/1.3 var(--font-sans)',
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SegmentedControl — pill row of exclusive options (e.g. Return / One way).
 * Selected segment gets an ink fill; crisp transition.
 */
function SegmentedControl({
  options = [],
  value,
  onChange,
  size = 'md',
  style = {},
  ...rest
}) {
  const h = size === 'sm' ? 34 : 42;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: 'inline-flex',
      padding: 3,
      gap: 2,
      background: 'var(--surface-sunken)',
      borderRadius: 'var(--radius-full)',
      ...style
    }
  }, rest), options.map(o => {
    const val = typeof o === 'string' ? o : o.value;
    const lbl = typeof o === 'string' ? o : o.label;
    const active = val === value;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      type: "button",
      role: "tab",
      "aria-selected": active,
      onClick: () => onChange && onChange(val),
      style: {
        height: h,
        padding: '0 18px',
        border: 'none',
        cursor: 'pointer',
        borderRadius: 'var(--radius-full)',
        background: active ? 'var(--neutral-900)' : 'transparent',
        color: active ? '#fff' : 'var(--text-body)',
        font: `var(--fw-semibold) ${size === 'sm' ? 'var(--fs-body-s)' : 'var(--fs-body)'}/1 var(--font-sans)`,
        letterSpacing: 'var(--ls-tight)',
        transition: 'background var(--dur-fast) var(--ease-standard), color var(--dur-fast)',
        whiteSpace: 'nowrap'
      }
    }, lbl);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Select — native dropdown styled to match Input. */
function Select({
  label,
  value,
  onChange,
  options = [],
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
      letterSpacing: 'var(--ls-overline)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      height: 48,
      padding: '0 14px',
      background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
      border: `1px solid ${focus ? 'var(--focus-ring)' : 'var(--border-default)'}`,
      boxShadow: focus ? '0 0 0 3px rgba(11,37,69,0.12)' : 'none',
      borderRadius: 'var(--radius-md)',
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'var(--fw-regular) var(--fs-body)/1.4 var(--font-sans)',
      color: 'var(--text-strong)',
      appearance: 'none',
      cursor: 'pointer',
      paddingRight: 20
    }
  }, rest), options.map(o => {
    const val = typeof o === 'string' ? o : o.value;
    const lbl = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: val,
      value: val
    }, lbl);
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      pointerEvents: 'none',
      color: 'var(--text-subtle)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Switch — toggle. Track turns red when on. Crisp, no bounce. */
function Switch({
  checked = false,
  onChange,
  label,
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 24,
      flex: 'none',
      borderRadius: 'var(--radius-full)',
      background: checked ? 'var(--brand)' : 'var(--neutral-300)',
      position: 'relative',
      transition: 'background var(--dur-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: checked ? 19 : 3,
      width: 18,
      height: 18,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'left var(--dur-base) var(--ease-standard)'
    }
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    type: "checkbox",
    role: "switch",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-regular) var(--fs-body)/1.3 var(--font-sans)',
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — surface container. Hairline border + soft shadow (SWISS favours
 * borders over heavy elevation). `interactive` adds hover lift.
 */
function Card({
  children,
  padding = 'md',
  interactive = false,
  style = {},
  ...rest
}) {
  const pads = {
    none: 0,
    sm: 'var(--space-4)',
    md: 'var(--space-6)',
    lg: 'var(--space-8)'
  };
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-xs)',
      padding: pads[padding] ?? pads.md,
      transition: 'box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-standard)',
      transform: hover ? 'translateY(-2px)' : 'none',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Dialog — centred modal over a scrim. Crisp fade+rise, no bounce.
 * Controlled via `open`/`onClose`.
 */
function Dialog({
  open,
  onClose,
  title,
  children,
  footer,
  width = 480,
  style = {},
  ...rest
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-6)',
      background: 'rgba(23,23,26,0.45)',
      animation: 'swissFade var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title,
    onClick: e => e.stopPropagation(),
    style: {
      width,
      maxWidth: '100%',
      maxHeight: '90vh',
      overflow: 'auto',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-xl)',
      animation: 'swissRise var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest), title && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      padding: 'var(--space-6) var(--space-6) 0'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      font: 'var(--fw-bold) var(--fs-title)/1.2 var(--font-sans)',
      letterSpacing: 'var(--ls-tight)',
      color: 'var(--text-strong)'
    }
  }, title), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    name: "x",
    label: "Close",
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-5) var(--space-6)',
      color: 'var(--text-body)'
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--space-3)',
      padding: '0 var(--space-6) var(--space-6)'
    }
  }, footer)), /*#__PURE__*/React.createElement("style", null, `@keyframes swissFade{from{opacity:0}to{opacity:1}}@keyframes swissRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tabs — underline tab bar. Active tab: ink label + red underline.
 * Controlled via `value`/`onChange`; renders the active panel from `items`.
 */
function Tabs({
  items = [],
  value,
  onChange,
  style = {},
  ...rest
}) {
  const [internal, setInternal] = React.useState(value ?? (items[0] && items[0].id));
  const active = value ?? internal;
  const set = id => {
    setInternal(id);
    onChange && onChange(id);
  };
  const current = items.find(i => i.id === active);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: style
  }, rest), /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, items.map(it => {
    const on = it.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      role: "tab",
      "aria-selected": on,
      onClick: () => set(it.id),
      style: {
        position: 'relative',
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        padding: '0 0 12px',
        font: `var(--fw-semibold) var(--fs-body)/1 var(--font-sans)`,
        letterSpacing: 'var(--ls-tight)',
        color: on ? 'var(--text-strong)' : 'var(--text-muted)',
        transition: 'color var(--dur-fast)'
      }
    }, it.label, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -1,
        height: 2,
        background: on ? 'var(--brand)' : 'transparent',
        transition: 'background var(--dur-fast)'
      }
    }));
  })), current && current.content != null && /*#__PURE__*/React.createElement("div", {
    role: "tabpanel",
    style: {
      paddingTop: 'var(--space-5)'
    }
  }, current.content));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Toast — transient notification. Leading status icon + message. */
function Toast({
  tone = 'neutral',
  title,
  message,
  onClose,
  style = {},
  ...rest
}) {
  const map = {
    neutral: {
      icon: 'info',
      color: 'var(--neutral-700)'
    },
    success: {
      icon: 'check-circle',
      color: 'var(--green-500)'
    },
    warning: {
      icon: 'alert-triangle',
      color: 'var(--amber-500)'
    },
    error: {
      icon: 'x-circle',
      color: 'var(--red-500)'
    }
  };
  const t = map[tone] || map.neutral;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-3)',
      minWidth: 300,
      maxWidth: 420,
      padding: 'var(--space-4)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderLeft: `3px solid ${t.color}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      color: t.color,
      display: 'flex',
      paddingTop: 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-semibold) var(--fs-body-s)/1.3 var(--font-sans)',
      color: 'var(--text-strong)'
    }
  }, title), message && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-regular) var(--fs-body-s)/1.4 var(--font-sans)',
      color: 'var(--text-muted)',
      marginTop: title ? 2 : 0
    }
  }, message)), onClose && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Dismiss",
    onClick: onClose,
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: 'var(--text-subtle)',
      display: 'flex',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Toast.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Tooltip — hover/focus label on a target. Dark ink bubble, quick fade. */
function Tooltip({
  label,
  children,
  placement = 'top',
  style = {},
  ...rest
}) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top: {
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%) translateY(-6px)'
    },
    bottom: {
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%) translateY(6px)'
    },
    left: {
      right: '100%',
      top: '50%',
      transform: 'translateY(-50%) translateX(-6px)'
    },
    right: {
      left: '100%',
      top: '50%',
      transform: 'translateY(-50%) translateX(6px)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    onFocus: () => setShow(true),
    onBlur: () => setShow(false)
  }, rest), children, show && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      zIndex: 900,
      ...pos[placement],
      padding: '6px 10px',
      whiteSpace: 'nowrap',
      background: 'var(--neutral-900)',
      color: '#fff',
      font: 'var(--fw-medium) var(--fs-caption)/1.3 var(--font-sans)',
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-md)',
      pointerEvents: 'none',
      animation: 'swissTip var(--dur-fast) var(--ease-out)'
    }
  }, label, /*#__PURE__*/React.createElement("style", null, `@keyframes swissTip{from{opacity:0}to{opacity:1}}`)));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Tooltip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/banking/app.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  /* Commercial banking portal — Swiss International Typographic Style.
     Well-factored single-file app: shell (sidebar + topbar) and three screens
     (Dashboard, Account, New payment). Composes the design-system primitives. */
  const {
    SwissLogo,
    Icon,
    IconButton,
    Button,
    Input,
    Select,
    Card,
    AccountCard,
    TransactionRow,
    TransferSummary,
    IBAN,
    CurrencyValue,
    Stat,
    Sparkline,
    StatusPill,
    Badge,
    Tabs,
    Toast,
    Divider
  } = window.SWISSDesignSystem_06a3a3;

  /* ------------------------------------------------------------------ data */
  const ACCOUNTS = [{
    id: 'chf',
    name: 'Business Current',
    type: 'CHF Account',
    currency: 'CHF',
    iban: 'CH9300762011623852957',
    balance: 1284500.20,
    available: 1250000,
    icon: 'landmark',
    trend: [6, 7, 6.5, 8, 8.2, 9, 9.4]
  }, {
    id: 'usd',
    name: 'USD Operating',
    type: 'USD Account',
    currency: 'USD',
    iban: 'CH5604835012345678009',
    balance: 342100.00,
    available: 342100,
    icon: 'globe',
    trend: [5, 5.4, 5, 4.6, 4.8, 4.4, 4.2]
  }, {
    id: 'sav',
    name: 'Reserve',
    type: 'CHF Savings',
    currency: 'CHF',
    iban: 'CH2609000000123456789',
    balance: 5000000.00,
    available: 5000000,
    icon: 'piggy-bank',
    trend: [4, 4, 4, 4.2, 4.5, 4.8, 5]
  }];
  const TX = [{
    id: 1,
    description: 'Salary run — payroll',
    counterparty: 'SEPA batch',
    date: '28 Jun 2026',
    category: 'salary',
    amount: -184200.00,
    balance: 1284500.20
  }, {
    id: 2,
    description: 'Lieferant AG',
    counterparty: 'Transfer',
    date: '27 Jun 2026',
    category: 'transfer',
    amount: -12500.00,
    balance: 1468700.20
  }, {
    id: 3,
    description: 'Invoice 2026-0311 — Novara SA',
    counterparty: 'Incoming',
    date: '26 Jun 2026',
    category: 'transfer',
    amount: 88400.00,
    balance: 1481200.20
  }, {
    id: 4,
    description: 'SBB Business travel',
    counterparty: 'Card ••4821',
    date: '25 Jun 2026',
    category: 'card',
    amount: -2340.55,
    balance: 1392800.20
  }, {
    id: 5,
    description: 'Card fees — June',
    counterparty: 'Card ••4821',
    date: '25 Jun 2026',
    category: 'fee',
    amount: -49.00,
    balance: 1395140.75
  }, {
    id: 6,
    description: 'FX settlement EUR→CHF',
    counterparty: 'Treasury',
    date: '24 Jun 2026',
    category: 'fx',
    amount: 214900.00,
    balance: 1395189.75
  }, {
    id: 7,
    description: 'Direct debit — Swisscom',
    counterparty: 'DD mandate',
    date: '23 Jun 2026',
    category: 'direct_debit',
    amount: -1290.40,
    balance: 1180289.75
  }];
  const NAV = [{
    id: 'dashboard',
    label: 'Overview',
    icon: 'layout-dashboard'
  }, {
    id: 'accounts',
    label: 'Accounts',
    icon: 'wallet'
  }, {
    id: 'payments',
    label: 'Payments',
    icon: 'arrow-left-right'
  }, {
    id: 'cards',
    label: 'Cards',
    icon: 'credit-card'
  }, {
    id: 'statements',
    label: 'Statements',
    icon: 'file-text'
  }, {
    id: 'admin',
    label: 'Administration',
    icon: 'settings'
  }];

  /* --------------------------------------------------------------- sidebar */
  function Sidebar({
    screen,
    setScreen
  }) {
    return /*#__PURE__*/React.createElement("aside", {
      style: {
        width: 236,
        flex: 'none',
        background: 'var(--surface-card)',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '22px 20px',
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement(SwissLogo, {
      variant: "lockup",
      word: "LEDGER",
      height: 26
    })), /*#__PURE__*/React.createElement("nav", {
      style: {
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        flex: 1
      }
    }, NAV.map(n => {
      const active = screen === n.id || screen === 'account' && n.id === 'accounts' || screen === 'payment' && n.id === 'payments';
      return /*#__PURE__*/React.createElement("button", {
        key: n.id,
        onClick: () => setScreen(n.id),
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 11,
          padding: '10px 12px',
          border: 'none',
          cursor: 'pointer',
          background: active ? 'var(--brand-subtle)' : 'transparent',
          color: active ? 'var(--brand)' : 'var(--text-body)',
          borderRadius: 'var(--radius-md)',
          font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)',
          textAlign: 'left',
          borderLeft: active ? '2px solid var(--brand)' : '2px solid transparent',
          paddingLeft: 12
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: n.icon,
        size: 18
      }), n.label);
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 14,
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 34,
        height: 34,
        borderRadius: '50%',
        background: 'var(--neutral-900)',
        color: '#fff',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        font: '700 13px/1 var(--font-sans)'
      }
    }, "ER"), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--fw-semibold) var(--fs-body-s)/1.1 var(--font-sans)',
        color: 'var(--text-strong)'
      }
    }, "Elena Roth"), /*#__PURE__*/React.createElement("div", {
      style: {
        font: '400 11px/1.2 var(--font-mono)',
        color: 'var(--text-muted)'
      }
    }, "Treasury \xB7 Admin"))));
  }

  /* ---------------------------------------------------------------- topbar */
  function TopBar({
    title,
    onNewPayment
  }) {
    return /*#__PURE__*/React.createElement("header", {
      style: {
        height: 68,
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '0 28px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--surface-card)'
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        font: '900 24px/1 var(--font-sans)',
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)',
        flex: 1
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 260
      }
    }, /*#__PURE__*/React.createElement(Input, {
      placeholder: "Search payee, IBAN, reference\u2026",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "search",
        size: 17
      }),
      inputStyle: {
        fontSize: 'var(--fs-body-s)'
      },
      style: {
        '--h': '40px'
      }
    })), /*#__PURE__*/React.createElement(IconButton, {
      name: "bell",
      label: "Notifications",
      variant: "ghost"
    }), /*#__PURE__*/React.createElement(Button, {
      onClick: onNewPayment,
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 16
      })
    }, "New payment"));
  }

  /* ------------------------------------------------------------- dashboard */
  function Dashboard({
    openAccount
  }) {
    const total = ACCOUNTS.filter(a => a.currency === 'CHF').reduce((s, a) => s + a.balance, 0);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        maxWidth: 1120
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      label: "Total balance \xB7 CHF",
      value: /*#__PURE__*/React.createElement(CurrencyValue, {
        amount: total,
        currency: "CHF",
        size: "md"
      }),
      delta: 3.4,
      trend: [6, 7, 6.5, 8, 8.2, 9, 9.4],
      caption: "vs. last month"
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "Cash out (30d)",
      value: "212'480",
      unit: "CHF",
      delta: -6.1,
      invertDelta: true,
      trend: [9, 8, 8, 7, 7, 6, 6],
      trendColor: "var(--green-500)"
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "Pending payments",
      value: "4",
      delta: 0,
      trend: [2, 3, 2, 4, 3, 4, 4],
      caption: "CHF 26'380 total"
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "FX exposure",
      value: "0.34",
      unit: "M USD",
      delta: 1.2,
      trend: [3, 3.4, 3.2, 3, 3.3, 3.4, 3.4]
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, "Accounts")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 16
      }
    }, ACCOUNTS.map(a => /*#__PURE__*/React.createElement(AccountCard, {
      key: a.id,
      name: a.name,
      type: a.type,
      iban: a.iban,
      balance: a.balance,
      available: a.available,
      currency: a.currency,
      icon: a.icon,
      onClick: () => openAccount(a)
    })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, "Recent activity"), /*#__PURE__*/React.createElement("a", {
      href: "#",
      onClick: e => e.preventDefault(),
      style: {
        font: 'var(--fw-semibold) var(--fs-body-s)/1 var(--font-sans)',
        color: 'var(--text-link)'
      }
    }, "View all")), /*#__PURE__*/React.createElement("div", {
      style: {
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: 'var(--surface-card)'
      }
    }, TX.slice(0, 6).map(t => /*#__PURE__*/React.createElement(TransactionRow, _extends({
      key: t.id
    }, t, {
      currency: "CHF"
    }))))));
  }

  /* --------------------------------------------------------- account detail */
  function AccountScreen({
    account,
    back,
    openPayment
  }) {
    const [tab, setTab] = React.useState('statement');
    const a = account || ACCOUNTS[0];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        maxWidth: 1000
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: back,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        color: 'var(--text-muted)',
        font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)',
        padding: 0,
        width: 'fit-content'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 16
    }), " Back to overview"), /*#__PURE__*/React.createElement(Card, {
      padding: "lg"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 24,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: '900 24px/1 var(--font-sans)',
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, a.name), /*#__PURE__*/React.createElement(StatusPill, {
      status: "active"
    })), /*#__PURE__*/React.createElement(IBAN, {
      value: a.iban,
      copyable: true,
      size: "sm"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'right'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-subtle)',
        marginBottom: 6
      }
    }, "Available balance"), /*#__PURE__*/React.createElement(CurrencyValue, {
      amount: a.balance,
      currency: a.currency,
      size: "xl"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        marginTop: 20
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      onClick: openPayment,
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "arrow-up-right",
        size: 15
      })
    }, "Send money"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "secondary",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "download",
        size: 15
      })
    }, "Statement PDF"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "ghost",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "repeat",
        size: 15
      })
    }, "Standing orders"))), /*#__PURE__*/React.createElement(Tabs, {
      value: tab,
      onChange: setTab,
      items: [{
        id: 'statement',
        label: 'Statement'
      }, {
        id: 'details',
        label: 'Details'
      }, {
        id: 'standing',
        label: 'Standing orders'
      }]
    }), tab === 'statement' && /*#__PURE__*/React.createElement("div", {
      style: {
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: 'var(--surface-card)'
      }
    }, TX.map(t => /*#__PURE__*/React.createElement(TransactionRow, _extends({
      key: t.id
    }, t, {
      currency: a.currency
    })))), tab === 'details' && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px 40px',
        fontFamily: 'var(--font-sans)'
      }
    }, [['Account holder', 'ACME Holding AG'], ['IBAN', a.iban.replace(/(.{4})/g, '$1 ').trim()], ['BIC / SWIFT', 'UBSWCHZH80A'], ['Currency', a.currency], ['Type', a.type], ['Opened', '14:05 · 3 Mar 2019']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
      key: k
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-subtle)',
        marginBottom: 4
      }
    }, k), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 600,
        fontSize: 'var(--fs-body-s)',
        color: 'var(--text-strong)'
      }
    }, v))))), tab === 'standing' && /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-sans)'
      }
    }, "No standing orders on this account.")));
  }

  /* ------------------------------------------------------------ new payment */
  function PaymentScreen({
    back,
    onDone
  }) {
    const [step, setStep] = React.useState('form');
    const [form, setForm] = React.useState({
      from: 'Business Current — CHF',
      to: 'Lieferant AG',
      iban: 'CH5604835011043872210',
      amount: '12500',
      reference: 'Invoice 2026-0148'
    });
    const set = k => e => setForm({
      ...form,
      [k]: e.target.value
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        maxWidth: 560,
        display: 'flex',
        flexDirection: 'column',
        gap: 20
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: back,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        color: 'var(--text-muted)',
        font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)',
        padding: 0,
        width: 'fit-content'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 16
    }), " Cancel"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: 0,
        font: '900 24px/1 var(--font-sans)',
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "New payment"), step === 'form' && /*#__PURE__*/React.createElement(Card, {
      padding: "lg"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 18
      }
    }, /*#__PURE__*/React.createElement(Select, {
      label: "From account",
      value: form.from,
      onChange: set('from'),
      options: ['Business Current — CHF', 'USD Operating — USD', 'Reserve — CHF']
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Beneficiary",
      value: form.to,
      onChange: set('to')
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Beneficiary IBAN",
      value: form.iban,
      onChange: set('iban'),
      inputStyle: {
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.04em'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Amount (CHF)",
      value: form.amount,
      onChange: set('amount'),
      inputStyle: {
        fontFamily: 'var(--font-mono)'
      },
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "banknote",
        size: 17
      })
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Value date",
      value: "2 Jul 2026",
      onChange: () => {},
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "calendar",
        size: 17
      })
    })), /*#__PURE__*/React.createElement(Input, {
      label: "Reference",
      value: form.reference,
      onChange: set('reference')
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: back
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      onClick: () => setStep('review'),
      iconRight: /*#__PURE__*/React.createElement(Icon, {
        name: "arrow-right",
        size: 16
      })
    }, "Review")))), step === 'review' && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(TransferSummary, {
      fromName: "Business Current",
      fromIban: "CH93 \u2022\u2022\u2022\u2022 2957",
      toName: form.to,
      toIban: form.iban.replace(/(.{4})/g, '$1 ').trim(),
      amount: parseFloat(form.amount) || 0,
      fee: 2.50,
      valueDate: "2 Jul 2026",
      reference: form.reference,
      style: {
        maxWidth: '100%'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: () => setStep('form')
    }, "Back"), /*#__PURE__*/React.createElement(Button, {
      onClick: () => onDone(form),
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 16
      })
    }, "Confirm & sign"))));
  }

  /* ------------------------------------------------------------------- app */
  function App() {
    const [screen, setScreen] = React.useState('dashboard');
    const [account, setAccount] = React.useState(null);
    const [toast, setToast] = React.useState(null);
    const titles = {
      dashboard: 'Overview',
      accounts: 'Accounts',
      account: account ? account.name : 'Account',
      payments: 'Payments',
      payment: 'New payment',
      cards: 'Cards',
      statements: 'Statements',
      admin: 'Administration'
    };
    const nav = s => {
      setScreen(s === 'accounts' ? 'dashboard' : s);
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--surface-page)'
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      screen: screen,
      setScreen: nav
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement(TopBar, {
      title: titles[screen] || 'Overview',
      onNewPayment: () => setScreen('payment')
    }), /*#__PURE__*/React.createElement("main", {
      style: {
        flex: 1,
        overflowY: 'auto'
      }
    }, screen === 'dashboard' && /*#__PURE__*/React.createElement(Dashboard, {
      openAccount: a => {
        setAccount(a);
        setScreen('account');
      }
    }), screen === 'account' && /*#__PURE__*/React.createElement(AccountScreen, {
      account: account,
      back: () => setScreen('dashboard'),
      openPayment: () => setScreen('payment')
    }), screen === 'payment' && /*#__PURE__*/React.createElement(PaymentScreen, {
      back: () => setScreen('dashboard'),
      onDone: () => {
        setScreen('dashboard');
        setToast('Transfer executed — reference LX2026-0148');
        setTimeout(() => setToast(null), 3600);
      }
    }), ['payments', 'cards', 'statements', 'admin'].includes(screen) && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-sans)'
      }
    }, /*#__PURE__*/React.createElement(Card, {
      padding: "lg"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "construction",
      size: 18
    }), " ", titles[screen], " \u2014 section stub."))))), toast && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1000
      }
    }, /*#__PURE__*/React.createElement(Toast, {
      tone: "success",
      title: "Payment signed",
      message: toast,
      onClose: () => setToast(null)
    })));
  }
  ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/banking/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/data-console/app.jsx
try { (() => {
(() => {
  /* Data engineering console — Swiss International Typographic Style.
     Shell + four screens (Monitoring, Warehouse, Pipelines, Run detail).
     Heavy use of the fixed-width face for every value. */
  const {
    SwissLogo,
    Icon,
    IconButton,
    Button,
    Input,
    Card,
    Tabs,
    Badge,
    DataTable,
    PipelineStatus,
    FreshnessBadge,
    Stat,
    Sparkline,
    ProgressMeter,
    StatusPill,
    DeltaIndicator,
    CurrencyValue,
    Divider
  } = window.SWISSDesignSystem_06a3a3;

  /* --------------------------------------------------------------- data */
  const TABLES = [{
    id: 1,
    name: 'fct_payments',
    schema: 'core',
    rows: 48210293,
    size: 12.4,
    owner: 'treasury',
    fresh: 4,
    state: 'success'
  }, {
    id: 2,
    name: 'dim_customer',
    schema: 'core',
    rows: 2841192,
    size: 1.1,
    owner: 'crm',
    fresh: 9,
    state: 'success'
  }, {
    id: 3,
    name: 'stg_transactions',
    schema: 'staging',
    rows: 91238471,
    size: 31.8,
    owner: 'ingest',
    fresh: 2,
    state: 'running'
  }, {
    id: 4,
    name: 'fct_ledger_entries',
    schema: 'core',
    rows: 184920377,
    size: 64.2,
    owner: 'treasury',
    fresh: 1,
    state: 'success'
  }, {
    id: 5,
    name: 'mart_fx_positions',
    schema: 'marts',
    rows: 412083,
    size: 0.4,
    owner: 'treasury',
    fresh: 95,
    state: 'failed'
  }, {
    id: 6,
    name: 'stg_kyc_events',
    schema: 'staging',
    rows: 12894410,
    size: 5.6,
    owner: 'risk',
    fresh: 1440,
    state: 'skipped'
  }];
  const PIPELINES = [{
    id: 'p1',
    name: 'payments_daily',
    schedule: '0 5 * * *',
    last: '2m 14s',
    state: 'success',
    when: '05:02',
    freq: 'Daily',
    owner: 'ingest'
  }, {
    id: 'p2',
    name: 'ledger_close',
    schedule: '0 */2 * * *',
    last: '8m 41s',
    state: 'running',
    when: 'now',
    freq: '2-hourly',
    owner: 'treasury'
  }, {
    id: 'p3',
    name: 'fx_positions_hourly',
    schedule: '0 * * * *',
    last: '52s',
    state: 'failed',
    when: '06:00',
    freq: 'Hourly',
    owner: 'treasury'
  }, {
    id: 'p4',
    name: 'kyc_stream_compact',
    schedule: '@daily',
    last: '—',
    state: 'queued',
    when: '—',
    freq: 'Daily',
    owner: 'risk'
  }, {
    id: 'p5',
    name: 'customer_dim_scd2',
    schedule: '0 4 * * *',
    last: '3m 08s',
    state: 'success',
    when: '04:03',
    freq: 'Daily',
    owner: 'crm'
  }];
  const TASKS = [{
    id: 1,
    task: 'extract.postgres.payments',
    state: 'success',
    dur: '41s',
    rows: '48.2M'
  }, {
    id: 2,
    task: 'validate.schema',
    state: 'success',
    dur: '6s',
    rows: '—'
  }, {
    id: 3,
    task: 'transform.dedupe',
    state: 'success',
    dur: '1m 02s',
    rows: '48.2M'
  }, {
    id: 4,
    task: 'transform.enrich_fx',
    state: 'running',
    dur: '28s',
    rows: '12.9M'
  }, {
    id: 5,
    task: 'load.warehouse.fct_payments',
    state: 'queued',
    dur: '—',
    rows: '—'
  }, {
    id: 6,
    task: 'test.dbt.not_null',
    state: 'queued',
    dur: '—',
    rows: '—'
  }];
  const NAV = [{
    id: 'monitoring',
    label: 'Monitoring',
    icon: 'activity'
  }, {
    id: 'warehouse',
    label: 'Warehouse',
    icon: 'database'
  }, {
    id: 'pipelines',
    label: 'Pipelines',
    icon: 'git-branch'
  }, {
    id: 'lineage',
    label: 'Lineage',
    icon: 'workflow'
  }, {
    id: 'query',
    label: 'Query',
    icon: 'terminal'
  }];

  /* ------------------------------------------------------------ sidebar */
  function Sidebar({
    screen,
    setScreen
  }) {
    return /*#__PURE__*/React.createElement("aside", {
      style: {
        width: 232,
        flex: 'none',
        background: 'var(--neutral-900)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '22px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }
    }, /*#__PURE__*/React.createElement(SwissLogo, {
      variant: "lockup",
      word: "DELTA",
      height: 26,
      tone: "inverse"
    })), /*#__PURE__*/React.createElement("nav", {
      style: {
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        flex: 1
      }
    }, NAV.map(n => {
      const active = screen === n.id || screen === 'run' && n.id === 'pipelines';
      return /*#__PURE__*/React.createElement("button", {
        key: n.id,
        onClick: () => setScreen(n.id),
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 11,
          padding: '10px 12px',
          border: 'none',
          cursor: 'pointer',
          background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
          color: active ? '#fff' : 'rgba(255,255,255,0.62)',
          borderRadius: 'var(--radius-md)',
          font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)',
          textAlign: 'left',
          borderLeft: active ? '2px solid var(--brand)' : '2px solid transparent',
          paddingLeft: 12
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: n.icon,
        size: 18
      }), n.label);
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 16,
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        color: 'rgba(255,255,255,0.7)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: 'var(--green-500)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: '400 11px/1.3 var(--font-mono)'
      }
    }, "cluster: eu-central-1"))));
  }

  /* ------------------------------------------------------------- topbar */
  function TopBar({
    title,
    subtitle
  }) {
    return /*#__PURE__*/React.createElement("header", {
      style: {
        height: 68,
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '0 28px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--surface-card)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        font: '900 22px/1 var(--font-sans)',
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, title), subtitle && /*#__PURE__*/React.createElement("div", {
      style: {
        font: '400 12px/1.3 var(--font-mono)',
        color: 'var(--text-muted)',
        marginTop: 4
      }
    }, subtitle)), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 240
      }
    }, /*#__PURE__*/React.createElement(Input, {
      placeholder: "Search tables, models\u2026",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "search",
        size: 17
      }),
      inputStyle: {
        fontSize: 'var(--fs-body-s)',
        fontFamily: 'var(--font-mono)'
      }
    })), /*#__PURE__*/React.createElement(IconButton, {
      name: "refresh-cw",
      label: "Refresh",
      variant: "outline"
    }));
  }

  /* -------------------------------------------------------- monitoring */
  function Monitoring({
    openRun
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        maxWidth: 1180
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4,1fr)',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      label: "Rows processed (24h)",
      value: "1.42",
      unit: "B",
      delta: 5.2,
      trend: [6, 7, 6.5, 8, 8.2, 9, 9.4]
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "Pipeline SLA",
      value: "99.4",
      unit: "%",
      delta: 0.3,
      trend: [97, 98, 98, 99, 99, 99, 99]
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "Warehouse spend",
      value: /*#__PURE__*/React.createElement(CurrencyValue, {
        amount: 4820,
        currency: "$",
        size: "md"
      }),
      delta: -8.2,
      invertDelta: true,
      trend: [9, 8, 8, 7, 7, 6, 6],
      trendColor: "var(--green-500)",
      caption: "\u2193 month to date"
    }), /*#__PURE__*/React.createElement(Stat, {
      label: "Failed runs (24h)",
      value: "2",
      delta: -1,
      invertDelta: true,
      trend: [4, 3, 3, 2, 3, 2, 2],
      trendColor: "var(--green-500)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr',
        gap: 16,
        alignItems: 'start'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-muted)'
      }
    }, "Active & recent runs"), /*#__PURE__*/React.createElement(FreshnessBadge, {
      ageMinutes: 1
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: 'var(--surface-card)'
      }
    }, PIPELINES.map(p => /*#__PURE__*/React.createElement("button", {
      key: p.id,
      onClick: () => openRun(p),
      style: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '13px 16px',
        border: 'none',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'transparent',
        cursor: 'pointer',
        textAlign: 'left'
      }
    }, /*#__PURE__*/React.createElement(PipelineStatus, {
      state: p.state,
      size: "sm"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontFamily: 'var(--font-mono)',
        fontWeight: 600,
        fontSize: 'var(--fs-body-s)',
        color: 'var(--text-strong)'
      }
    }, p.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-caption)',
        color: 'var(--text-muted)'
      }
    }, p.schedule), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-caption)',
        color: 'var(--text-subtle)',
        width: 64,
        textAlign: 'right'
      }
    }, p.last), /*#__PURE__*/React.createElement(Icon, {
      name: "chevron-right",
      size: 16
    }))))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: 16
      }
    }, "Resource utilisation"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(ProgressMeter, {
      label: "Warehouse storage",
      value: 45.3,
      max: 64,
      unit: " TB",
      tone: "brand"
    }), /*#__PURE__*/React.createElement(ProgressMeter, {
      label: "Compute (DBU/hr)",
      value: 72,
      tone: "ink"
    }), /*#__PURE__*/React.createElement(ProgressMeter, {
      label: "Slot utilisation",
      value: 88,
      tone: "warning"
    }), /*#__PURE__*/React.createElement(ProgressMeter, {
      label: "Queue depth",
      value: 12,
      max: 100,
      unit: " jobs",
      tone: "info"
    })), /*#__PURE__*/React.createElement(Divider, {
      style: {
        margin: '18px 0'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)',
        color: 'var(--text-body)'
      }
    }, "Ingest throughput"), /*#__PURE__*/React.createElement(Sparkline, {
      data: [4, 6, 5, 8, 7, 9, 8, 11, 10, 12],
      width: 120,
      height: 30
    })))));
  }

  /* --------------------------------------------------------- warehouse */
  function Warehouse() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        maxWidth: 1180
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: "neutral"
    }, "core"), /*#__PURE__*/React.createElement(Badge, {
      tone: "neutral"
    }, "staging"), /*#__PURE__*/React.createElement(Badge, {
      tone: "neutral"
    }, "marts"), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement(FreshnessBadge, {
      ageMinutes: 4
    })), /*#__PURE__*/React.createElement(DataTable, {
      columns: [{
        key: 'name',
        header: 'Table',
        mono: true,
        render: r => /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
          style: {
            color: 'var(--text-subtle)'
          }
        }, r.schema, "."), /*#__PURE__*/React.createElement("span", {
          style: {
            color: 'var(--text-strong)',
            fontWeight: 700
          }
        }, r.name))
      }, {
        key: 'rows',
        header: 'Rows',
        align: 'right',
        mono: true,
        render: r => r.rows.toLocaleString('de-CH')
      }, {
        key: 'size',
        header: 'Size',
        align: 'right',
        mono: true,
        render: r => r.size + ' GB'
      }, {
        key: 'owner',
        header: 'Owner',
        mono: true
      }, {
        key: 'fresh',
        header: 'Freshness',
        render: r => /*#__PURE__*/React.createElement(FreshnessBadge, {
          ageMinutes: r.fresh
        })
      }, {
        key: 'state',
        header: 'Last run',
        render: r => /*#__PURE__*/React.createElement(PipelineStatus, {
          state: r.state,
          size: "sm"
        })
      }],
      rows: TABLES
    }));
  }

  /* --------------------------------------------------------- pipelines */
  function Pipelines({
    openRun
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        maxWidth: 1180
      }
    }, /*#__PURE__*/React.createElement(DataTable, {
      columns: [{
        key: 'name',
        header: 'Pipeline',
        mono: true,
        render: r => /*#__PURE__*/React.createElement("span", {
          style: {
            color: 'var(--text-strong)',
            fontWeight: 700
          }
        }, r.name)
      }, {
        key: 'freq',
        header: 'Frequency'
      }, {
        key: 'schedule',
        header: 'Schedule (cron)',
        mono: true
      }, {
        key: 'owner',
        header: 'Owner',
        mono: true
      }, {
        key: 'last',
        header: 'Duration',
        align: 'right',
        mono: true
      }, {
        key: 'when',
        header: 'Last run',
        align: 'right',
        mono: true
      }, {
        key: 'state',
        header: 'Status',
        render: r => /*#__PURE__*/React.createElement(PipelineStatus, {
          state: r.state,
          size: "sm"
        })
      }],
      rows: PIPELINES,
      sortable: false
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "git-branch",
        size: 15
      }),
      onClick: () => openRun(PIPELINES[0])
    }, "Open payments_daily")));
  }

  /* -------------------------------------------------------- run detail */
  function RunDetail({
    pipeline,
    back
  }) {
    const p = pipeline || PIPELINES[0];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        maxWidth: 1000
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: back,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        color: 'var(--text-muted)',
        font: 'var(--fw-medium) var(--fs-body-s)/1 var(--font-sans)',
        padding: 0,
        width: 'fit-content'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 16
    }), " Pipelines"), /*#__PURE__*/React.createElement(Card, {
      padding: "lg"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 20,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 700,
        fontSize: 20,
        color: 'var(--text-strong)'
      }
    }, p.name), /*#__PURE__*/React.createElement(PipelineStatus, {
      state: p.state
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-caption)',
        color: 'var(--text-muted)'
      }
    }, "run #4821 \xB7 trigger: schedule \xB7 ", p.schedule)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "secondary",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "rotate-cw",
        size: 15
      })
    }, "Re-run"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "danger",
      iconLeft: /*#__PURE__*/React.createElement(Icon, {
        name: "square",
        size: 15
      })
    }, "Abort"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4,1fr)',
        gap: 20,
        marginTop: 22
      }
    }, [['Started', '06:00:02'], ['Duration', p.last], ['Rows', '48.2M'], ['Cost', '$0.84']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
      key: k
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-subtle)',
        marginBottom: 4
      }
    }, k), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontWeight: 700,
        fontSize: 16,
        color: 'var(--text-strong)'
      }
    }, v))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--fw-semibold) var(--fs-overline)/1 var(--font-sans)',
        letterSpacing: 'var(--ls-overline)',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: 12
      }
    }, "Task graph"), /*#__PURE__*/React.createElement("div", {
      style: {
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: 'var(--surface-card)'
      }
    }, TASKS.map((t, i) => /*#__PURE__*/React.createElement("div", {
      key: t.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '13px 16px',
        borderBottom: i < TASKS.length - 1 ? '1px solid var(--border-subtle)' : 'none'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 22,
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-caption)',
        color: 'var(--text-subtle)'
      }
    }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement(PipelineStatus, {
      state: t.state,
      size: "sm"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontFamily: 'var(--font-mono)',
        fontWeight: 600,
        fontSize: 'var(--fs-body-s)',
        color: 'var(--text-strong)'
      }
    }, t.task), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-caption)',
        color: 'var(--text-muted)',
        width: 70,
        textAlign: 'right'
      }
    }, t.rows), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-caption)',
        color: 'var(--text-subtle)',
        width: 64,
        textAlign: 'right'
      }
    }, t.dur))))));
  }

  /* ------------------------------------------------------------- app */
  function ConsoleApp() {
    const [screen, setScreen] = React.useState('monitoring');
    const [pipeline, setPipeline] = React.useState(null);
    const openRun = p => {
      setPipeline(p);
      setScreen('run');
    };
    const subtitles = {
      monitoring: 'delta.eu-central-1 · 5 pipelines · 6 tables',
      warehouse: '6 tables · 3 schemas · 115.5 GB',
      pipelines: '5 pipelines scheduled',
      run: pipeline ? `pipeline: ${pipeline.name}` : '',
      lineage: '',
      query: ''
    };
    const titles = {
      monitoring: 'Monitoring',
      warehouse: 'Warehouse',
      pipelines: 'Pipelines',
      run: 'Run detail',
      lineage: 'Lineage',
      query: 'Query'
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--surface-page)'
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      screen: screen,
      setScreen: setScreen
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement(TopBar, {
      title: titles[screen],
      subtitle: subtitles[screen]
    }), /*#__PURE__*/React.createElement("main", {
      style: {
        flex: 1,
        overflowY: 'auto'
      }
    }, screen === 'monitoring' && /*#__PURE__*/React.createElement(Monitoring, {
      openRun: openRun
    }), screen === 'warehouse' && /*#__PURE__*/React.createElement(Warehouse, null), screen === 'pipelines' && /*#__PURE__*/React.createElement(Pipelines, {
      openRun: openRun
    }), screen === 'run' && /*#__PURE__*/React.createElement(RunDetail, {
      pipeline: pipeline,
      back: () => setScreen('pipelines')
    }), ['lineage', 'query'].includes(screen) && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28
      }
    }, /*#__PURE__*/React.createElement(Card, {
      padding: "lg"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-sans)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "construction",
      size: 18
    }), " ", titles[screen], " \u2014 section stub."))))));
  }
  ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(ConsoleApp, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/data-console/app.jsx", error: String((e && e.message) || e) }); }

__ds_ns.AccountCard = __ds_scope.AccountCard;

__ds_ns.IBAN = __ds_scope.IBAN;

__ds_ns.PaymentCard = __ds_scope.PaymentCard;

__ds_ns.TransactionRow = __ds_scope.TransactionRow;

__ds_ns.TransferSummary = __ds_scope.TransferSummary;

__ds_ns.SwissLogo = __ds_scope.SwissLogo;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.StatusPill = __ds_scope.StatusPill;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.CurrencyValue = __ds_scope.CurrencyValue;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.DeltaIndicator = __ds_scope.DeltaIndicator;

__ds_ns.FreshnessBadge = __ds_scope.FreshnessBadge;

__ds_ns.PipelineStatus = __ds_scope.PipelineStatus;

__ds_ns.ProgressMeter = __ds_scope.ProgressMeter;

__ds_ns.Sparkline = __ds_scope.Sparkline;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

})();
