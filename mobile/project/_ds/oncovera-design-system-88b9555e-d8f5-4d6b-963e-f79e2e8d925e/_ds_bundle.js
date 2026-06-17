/* @ds-bundle: {"format":3,"namespace":"OncoveraDesignSystem_88b955","components":[{"name":"Illustration","sourcePath":"components/brand/Illustration.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"FeatureCard","sourcePath":"components/core/FeatureCard.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"RoleSelect","sourcePath":"components/forms/RoleSelect.jsx"}],"sourceHashes":{"components/brand/Illustration.jsx":"27037daf2cfa","components/brand/Logo.jsx":"4dd596ea99ac","components/core/Badge.jsx":"7f67e5cd7039","components/core/Card.jsx":"d60a61216733","components/core/FeatureCard.jsx":"1eb1ba68615c","components/forms/Button.jsx":"078349c14bf6","components/forms/Input.jsx":"b55a49a39b87","components/forms/RoleSelect.jsx":"01f33bf2824c","ui_kits/landing/sections.jsx":"3d33b848a449"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.OncoveraDesignSystem_88b955 = window.OncoveraDesignSystem_88b955 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Illustration.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Oncovera brand line-art illustrations.
 * Minimal, hand-drawn-feeling SVGs in terracotta + sage — the brand's whole
 * visual voice (no stock photos, no medical imagery). Color follows the
 * --accent / --calm tokens so they recolor with the theme.
 */
const A = 'var(--accent)'; // terracotta
const C = 'var(--calm)'; // sage

const ART = {
  handshake: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M4 32 Q4 20 14 20 L22 20 Q24 20 24 22 L24 32 Z",
    stroke: A,
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14 20 L14 12",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 20 L19 10",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M44 32 Q44 20 34 20 L26 20 Q24 20 24 22 L24 32 Z",
    stroke: A,
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M34 20 L34 12",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M29 20 L29 10",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "24",
    cy: "35",
    r: "2.5",
    fill: C
  })),
  'palm-light': /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M10 42 Q10 30 20 30 L30 30 Q34 30 34 34 L34 42 Z",
    stroke: A,
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 30 L20 24",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M26 30 L26 22",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M32 30 L32 24",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "22",
    cy: "15",
    r: "4",
    fill: A
  }), /*#__PURE__*/React.createElement("g", {
    stroke: A,
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "22",
    y1: "5",
    x2: "22",
    y2: "8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "13",
    y1: "15",
    x2: "10",
    y2: "15"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "31",
    y1: "15",
    x2: "34",
    y2: "15"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "16",
    y1: "9",
    x2: "14",
    y2: "7"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "28",
    y1: "9",
    x2: "30",
    y2: "7"
  }))),
  'path-together': /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "38",
    cy: "12",
    r: "4",
    fill: C,
    fillOpacity: "0.6"
  }), /*#__PURE__*/React.createElement("g", {
    stroke: C,
    strokeWidth: "1.5",
    strokeLinecap: "round",
    opacity: "0.75"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "38",
    y1: "3",
    x2: "38",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "46",
    y1: "12",
    x2: "43",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "32",
    y1: "6",
    x2: "34",
    y2: "8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "38",
    y1: "18",
    x2: "38",
    y2: "20"
  })), /*#__PURE__*/React.createElement("path", {
    d: "M4 42 Q20 36 38 16",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeDasharray: "2 3",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "14",
    cy: "30",
    r: "2.5",
    stroke: A,
    strokeWidth: "2",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14 32.5 L14 38",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "22",
    cy: "26",
    r: "2.5",
    stroke: A,
    strokeWidth: "2",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 28.5 L22 36",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  'heart-palm': /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M8 42 Q8 30 18 30 L30 30 Q36 30 36 34 L36 42 Z",
    stroke: A,
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18 30 L18 24",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M24 30 L24 22",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M30 30 L30 24",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 22 C22 17, 16 13, 13 16 C10 19, 13 24, 22 30 C31 24, 34 19, 31 16 C28 13, 22 17, 22 22 Z",
    fill: A
  }), /*#__PURE__*/React.createElement("g", {
    stroke: A,
    strokeWidth: "1.6",
    strokeLinecap: "round",
    opacity: "0.6"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "22",
    y1: "4",
    x2: "22",
    y2: "8"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "10",
    y1: "10",
    x2: "13",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "34",
    y1: "10",
    x2: "31",
    y2: "13"
  }))),
  envelope: /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    x: "20",
    y: "22",
    width: "24",
    height: "18",
    rx: "2.5",
    stroke: A,
    strokeWidth: "2",
    fill: "var(--surface-page)",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 24 L32 33 L44 24",
    stroke: A,
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M32 35 C32 33.5, 30.5 32.5, 29.5 33.5 C28.5 34.5, 29.5 36, 32 38 C34.5 36, 35.5 34.5, 34.5 33.5 C33.5 32.5, 32 33.5, 32 35 Z",
    fill: A
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 46 Q4 34 14 34 L20 34",
    stroke: A,
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 46 L20 46",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 34 L10 28",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 34 L15 26",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M60 46 Q60 34 50 34 L44 34",
    stroke: A,
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M60 46 L44 46",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M54 34 L54 28",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M49 34 L49 26",
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  })),
  'heart-in-hands': /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "105",
    r: "52",
    fill: C,
    fillOpacity: "0.28"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "38",
    cy: "48",
    r: "3",
    fill: A,
    fillOpacity: "0.45"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "202",
    cy: "38",
    r: "2.5",
    fill: A,
    fillOpacity: "0.45"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "48",
    cy: "184",
    r: "2.5",
    fill: A,
    fillOpacity: "0.45"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "200",
    cy: "172",
    r: "3",
    fill: A,
    fillOpacity: "0.45"
  }), /*#__PURE__*/React.createElement("g", {
    transform: "translate(200 72)"
  }, /*#__PURE__*/React.createElement("circle", {
    r: "5.5",
    fill: "none",
    stroke: A,
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("g", {
    stroke: A,
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "-11",
    x2: "0",
    y2: "-8.5"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "8.5",
    x2: "0",
    y2: "11"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "-11",
    y1: "0",
    x2: "-8.5",
    y2: "0"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8.5",
    y1: "0",
    x2: "11",
    y2: "0"
  }))), /*#__PURE__*/React.createElement("g", {
    transform: "translate(34 132)"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0 0 Q6 -10 14 -6 Q10 4 0 0 Z",
    fill: C,
    fillOpacity: "0.55"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14",
    y1: "-6",
    x2: "22",
    y2: "-12",
    stroke: C,
    strokeWidth: "1.8",
    strokeLinecap: "round"
  })), /*#__PURE__*/React.createElement("path", {
    d: "M120 132 C120 112, 102 94, 88 102 C72 110, 70 130, 84 144 L120 178 L156 144 C170 130, 168 110, 152 102 C138 94, 120 112, 120 132 Z",
    fill: A
  }), /*#__PURE__*/React.createElement("g", {
    stroke: A,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    opacity: "0.4"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "120",
    y1: "58",
    x2: "120",
    y2: "74"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "78",
    y1: "72",
    x2: "88",
    y2: "84"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "162",
    y1: "72",
    x2: "152",
    y2: "84"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "58",
    y1: "118",
    x2: "74",
    y2: "120"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "182",
    y1: "118",
    x2: "166",
    y2: "120"
  })), /*#__PURE__*/React.createElement("path", {
    d: "M40 218 C34 178, 60 162, 90 172 Q100 176, 104 184 L104 212 L40 218 Z",
    stroke: A,
    strokeWidth: "3",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M58 172 C56 162, 62 158, 66 162",
    stroke: A,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M74 165 C72 154, 78 150, 82 154",
    stroke: A,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M90 165 C88 155, 94 152, 98 156",
    stroke: A,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M200 218 C206 178, 180 162, 150 172 Q140 176, 136 184 L136 212 L200 218 Z",
    stroke: A,
    strokeWidth: "3",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M182 172 C184 162, 178 158, 174 162",
    stroke: A,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M166 165 C168 154, 162 150, 158 154",
    stroke: A,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M150 165 C152 155, 146 152, 142 156",
    stroke: A,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    fill: "none"
  }))
};
const VIEWBOX = {
  handshake: '0 0 48 48',
  'palm-light': '0 0 48 48',
  'path-together': '0 0 48 48',
  'heart-palm': '0 0 48 48',
  envelope: '0 0 64 64',
  'heart-in-hands': '0 0 240 240'
};
function Illustration({
  name = 'handshake',
  size,
  style,
  ...rest
}) {
  const art = ART[name] || ART.handshake;
  const resolved = size ?? (name === 'heart-in-hands' ? 240 : 48);
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: VIEWBOX[name] || '0 0 48 48',
    width: resolved,
    height: resolved,
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    style: {
      display: 'block',
      ...style
    }
  }, rest), art);
}
Object.assign(__ds_scope, { Illustration });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Illustration.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Oncovera logo — heart mark + Fraunces wordmark in terracotta.
 * `mark` renders just the heart; otherwise the full lockup.
 */
function Logo({
  variant = 'full',
  size = 28,
  color = 'var(--accent)',
  style,
  ...rest
}) {
  const mark = /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 32 32",
    width: size,
    height: size,
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    style: {
      display: 'block',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M16 27 C16 19, 7 13, 5 18 C3 23, 9 28, 16 28 C23 28, 29 23, 27 18 C25 13, 16 19, 16 27 Z",
    fill: color
  }));
  if (variant === 'mark') {
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        display: 'inline-flex',
        ...style
      }
    }, rest), mark);
  }
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      ...style
    }
  }, rest), mark, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: size * 0.86,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      color,
      lineHeight: 1
    }
  }, "Oncovera"));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Oncovera Badge / Tag — small rounded pill for labels & statuses.
 */
function Badge({
  tone = 'neutral',
  children,
  style,
  ...rest
}) {
  const tones = {
    neutral: {
      background: 'var(--surface-tint)',
      color: 'var(--text-body)'
    },
    accent: {
      background: 'var(--accent-soft)',
      color: 'var(--color-on-primary-fixed)'
    },
    calm: {
      background: 'var(--calm-soft)',
      color: '#3d6155'
    },
    success: {
      background: 'var(--calm-soft)',
      color: '#3d6155'
    },
    error: {
      background: 'var(--color-error-container)',
      color: 'var(--color-on-error-container)'
    }
  };
  const p = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.03em',
      padding: '5px 12px',
      borderRadius: 'var(--radius-full)',
      ...p,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Oncovera Card — soft surface container with rounded corners + hairline border.
 * `interactive` adds a gentle shadow-lift on hover. `tone` shades the surface.
 */
function Card({
  tone = 'card',
  interactive = false,
  padding = 32,
  radius = 'card',
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const tones = {
    card: 'var(--surface-card)',
    page: 'var(--surface-page)',
    sunken: 'var(--surface-sunken)',
    tint: 'var(--surface-tint)',
    calm: 'var(--calm-soft)'
  };
  const radii = {
    md: 'var(--radius-lg)',
    card: 'var(--radius-card)',
    panel: 'var(--radius-panel)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      background: tones[tone] || tones.card,
      border: '1px solid var(--border-subtle)',
      borderRadius: radii[radius] || radii.card,
      padding,
      boxShadow: interactive && hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      transform: interactive && hover ? 'var(--lift-hover)' : 'none',
      transition: 'box-shadow var(--duration-base) var(--ease-soft), transform var(--duration-base) var(--ease-soft)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/FeatureCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Oncovera FeatureCard — icon medallion + title + body.
 * The product's signature feature tile: line-art illustration in a soft circle.
 */
function FeatureCard({
  icon,
  title,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 0,
      background: 'var(--surface-page)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-card)',
      padding: 32,
      boxShadow: hover ? 'var(--shadow-lg)' : 'none',
      transition: 'box-shadow var(--duration-slow) var(--ease-soft)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      marginBottom: 24,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-tint)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      display: 'inline-flex'
    }
  }, icon)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-headline-size)',
      lineHeight: 'var(--text-headline-line)',
      fontWeight: 'var(--text-headline-weight)',
      color: 'var(--text-strong)',
      margin: '0 0 12px'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-body-size)',
      lineHeight: 'var(--text-body-line)',
      color: 'var(--text-body)',
      margin: 0
    }
  }, children));
}
Object.assign(__ds_scope, { FeatureCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/FeatureCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Oncovera Button — soft, fully-rounded, warm.
 * Primary = terracotta fill; secondary = outline; ghost = quiet text.
 * Hover lifts gently (-2px) and deepens color. Never jarring.
 */
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  iconStart,
  iconEnd,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const sizes = {
    sm: {
      padding: '8px 18px',
      font: 14
    },
    md: {
      padding: '12px 28px',
      font: 16
    },
    lg: {
      padding: '16px 32px',
      font: 16
    }
  };
  const s = sizes[size] || sizes.md;
  const palettes = {
    primary: {
      background: hover && !disabled ? 'var(--accent-hover)' : 'var(--accent)',
      color: 'var(--text-on-accent)',
      border: '1px solid transparent',
      boxShadow: hover && !disabled ? 'var(--shadow-lift)' : 'var(--shadow-sm)'
    },
    secondary: {
      background: hover && !disabled ? 'var(--surface-tint)' : 'transparent',
      color: 'var(--text-strong)',
      border: '1px solid var(--border-strong)',
      boxShadow: 'none'
    },
    ghost: {
      background: hover && !disabled ? 'var(--calm-soft)' : 'transparent',
      color: 'var(--accent)',
      border: '1px solid transparent',
      boxShadow: 'none'
    }
  };
  const p = palettes[variant] || palettes.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      fontFamily: 'var(--font-body)',
      fontSize: s.font,
      fontWeight: 600,
      lineHeight: 1.25,
      padding: s.padding,
      width: fullWidth ? '100%' : 'auto',
      borderRadius: 'var(--radius-full)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transform: !disabled && active ? 'translateY(0)' : !disabled && hover ? 'var(--lift-hover)' : 'none',
      transition: 'background var(--duration-base) var(--ease-soft), transform var(--duration-base) var(--ease-soft), box-shadow var(--duration-base) var(--ease-soft)',
      ...p,
      ...style
    }
  }, rest), iconStart ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex'
    }
  }, iconStart) : null, children, iconEnd ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex'
    }
  }, iconEnd) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Oncovera text Input with label — rounded, soft border, terracotta focus ring.
 * Supports email/text, error state, helper text.
 */
function Input({
  label,
  id,
  type = 'text',
  error,
  helper,
  required = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const autoId = React.useId();
  const inputId = id || autoId;
  const hasError = Boolean(error);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      textAlign: 'left',
      width: '100%'
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-label-size)',
      lineHeight: 'var(--text-label-line)',
      letterSpacing: 'var(--text-label-tracking)',
      fontWeight: 'var(--text-label-weight)',
      color: 'var(--text-strong)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    required: required,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--text-strong)',
      background: 'var(--surface-card)',
      padding: '12px 16px',
      borderRadius: 'var(--radius-md)',
      border: `1px solid ${hasError ? 'var(--color-error)' : focus ? 'var(--accent)' : 'var(--border-subtle)'}`,
      boxShadow: focus ? `0 0 0 3px color-mix(in srgb, ${hasError ? 'var(--color-error)' : 'var(--accent)'} 22%, transparent)` : 'none',
      outline: 'none',
      transition: 'border-color var(--duration-fast) var(--ease-soft), box-shadow var(--duration-fast) var(--ease-soft)',
      width: '100%',
      ...style
    }
  }, rest)), hasError ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--color-error)'
    }
  }, error) : helper ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, helper) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/RoleSelect.jsx
try { (() => {
/**
 * Oncovera RoleSelect — segmented "Kim jesteś?" choice.
 * Large, rounded, tappable cards (min 44px hit target). Selected = terracotta tint + border.
 */
function RoleSelect({
  options,
  value,
  defaultValue,
  name = 'role',
  onChange,
  style
}) {
  const opts = options || [{
    value: 'patient',
    label: 'Pacjent'
  }, {
    value: 'family',
    label: 'Osoba bliska'
  }, {
    value: 'medical_professional',
    label: 'Specjalista'
  }];
  const [internal, setInternal] = React.useState(defaultValue ?? opts[0].value);
  const current = value !== undefined ? value : internal;
  const pick = v => {
    if (value === undefined) setInternal(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "radiogroup",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12,
      width: '100%',
      ...style
    }
  }, opts.map(o => {
    const selected = current === o.value;
    return /*#__PURE__*/React.createElement("label", {
      key: o.value,
      style: {
        flex: '1 1 auto',
        minWidth: 120,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        minHeight: 52,
        padding: '12px 18px',
        borderRadius: 'var(--radius-full)',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontSize: 16,
        fontWeight: selected ? 600 : 400,
        color: selected ? 'var(--accent-hover)' : 'var(--text-body)',
        background: selected ? 'var(--accent-soft)' : 'var(--surface-card)',
        border: `1.5px solid ${selected ? 'var(--accent)' : 'var(--border-subtle)'}`,
        transition: 'all var(--duration-base) var(--ease-soft)',
        userSelect: 'none'
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "radio",
      name: name,
      value: o.value,
      checked: selected,
      onChange: () => pick(o.value),
      style: {
        position: 'absolute',
        opacity: 0,
        width: 1,
        height: 1
      }
    }), o.label);
  }));
}
Object.assign(__ds_scope, { RoleSelect });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/RoleSelect.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/sections.jsx
try { (() => {
/* Oncovera landing page — section components.
   Recreates the real waitlist landing page using the design-system primitives.
   Each section is exported to window for the index app to compose. */

const DS = window.OncoveraDesignSystem_88b955;
const {
  Button,
  Input,
  RoleSelect,
  FeatureCard,
  Illustration,
  Logo,
  Card,
  Badge
} = DS;
const MAX = 1200;
function TopNav() {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'var(--color-surface)',
      borderBottom: '1px solid color-mix(in srgb, var(--color-surface-variant) 40%, transparent)',
      boxShadow: 'var(--shadow-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: MAX,
      margin: '0 auto',
      height: 80,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 clamp(16px, 5vw, 64px)'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 26
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: () => document.getElementById('signup')?.scrollIntoView({
      behavior: 'smooth'
    })
  }, "Zapisz si\u0119")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: MAX,
      margin: '0 auto',
      padding: 'clamp(48px,8vw,120px) clamp(16px,5vw,64px)',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 'clamp(32px,6vw,96px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 360px',
      minWidth: 300
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(32px, 5vw, 48px)',
      lineHeight: 1.12,
      letterSpacing: '-0.02em',
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Nie jeste\u015B w tym sam."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: '28px',
      color: 'var(--text-body)',
      maxWidth: 520,
      margin: '24px 0 0'
    }
  }, "Oncovera to cyfrowe wsparcie Twojego leczenia onkologicznego. Sta\u0142y kontakt z personelem medycznym i wsparcie na ka\u017Cdym etapie leczenia, dostosowane do Twojej terapii i Twoich symptom\xF3w."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap',
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: () => document.getElementById('signup')?.scrollIntoView({
      behavior: 'smooth'
    })
  }, "Do\u0142\u0105cz do nas"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    onClick: () => document.getElementById('features')?.scrollIntoView({
      behavior: 'smooth'
    })
  }, "Dowiedz si\u0119 wi\u0119cej"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 320px',
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 'min(400px, 80vw)',
      aspectRatio: '1',
      borderRadius: 'var(--radius-full)',
      background: 'var(--calm-soft)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40
    }
  }, /*#__PURE__*/React.createElement(Illustration, {
    name: "heart-in-hands",
    style: {
      width: '100%',
      height: 'auto'
    }
  }))));
}
const FEATURES = [{
  icon: 'handshake',
  title: 'Kontakt ze specjalistą',
  body: 'Bezpośredni dostęp do wykwalifikowanego personelu medycznego i całodobowego wsparcia.'
}, {
  icon: 'palm-light',
  title: 'Zarządzanie leczeniem',
  body: 'Uporządkuj swoje dokumenty, terminy wizyt i przypomnienia o lekach w jednym miejscu.'
}, {
  icon: 'path-together',
  title: 'Nawigacja przez system',
  body: 'Przewodnik krok po kroku przez procedury medyczne i wsparcie socjalne.'
}, {
  icon: 'heart-palm',
  title: 'Wsparcie każdego dnia',
  body: 'Codzienne porady, artykuły edukacyjne i społeczność, która rozumie przez co przechodzisz.'
}];
function Features() {
  return /*#__PURE__*/React.createElement("section", {
    id: "features",
    style: {
      background: 'var(--color-surface-container-lowest)',
      padding: 'clamp(48px,8vw,120px) 0',
      scrollMarginTop: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: MAX,
      margin: '0 auto',
      padding: '0 clamp(16px,5vw,64px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(28px,4vw,40px)',
      lineHeight: 1.15,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Jak Oncovera Ci pomaga"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: '28px',
      color: 'var(--text-body)',
      maxWidth: 640,
      margin: '16px auto 0'
    }
  }, "Kompleksowe narz\u0119dzia zaprojektowane z my\u015Bl\u0105 o Twoim komforcie i poczuciu bezpiecze\u0144stwa.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: 32
    }
  }, FEATURES.map(f => /*#__PURE__*/React.createElement(FeatureCard, {
    key: f.title,
    icon: /*#__PURE__*/React.createElement(Illustration, {
      name: f.icon
    }),
    title: f.title
  }, f.body)))));
}
function Waitlist() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [role, setRole] = React.useState('patient');
  const [status, setStatus] = React.useState('idle'); // idle | success | error
  const [emailErr, setEmailErr] = React.useState('');
  const submit = e => {
    e.preventDefault();
    setEmailErr('');
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      setEmailErr('Sprawdź adres e-mail.');
      return;
    }
    // Fake submit — demo only
    if (email.trim().toLowerCase() === 'anna@oncovera.pl') {
      setStatus('error');
      return;
    }
    setStatus('success');
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "signup",
    style: {
      maxWidth: MAX,
      margin: '0 auto',
      padding: 'clamp(48px,8vw,120px) clamp(16px,5vw,64px)',
      scrollMarginTop: 80
    }
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "calm",
    radius: "panel",
    padding: 0,
    style: {
      maxWidth: 760,
      margin: '0 auto',
      border: '1px solid color-mix(in srgb, var(--color-sage) 20%, transparent)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'clamp(32px,5vw,64px)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 80,
      height: 80,
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-card)',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement(Illustration, {
    name: "envelope",
    size: 40
  })), status === 'success' ? /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 220,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "calm",
    style: {
      marginBottom: 16
    }
  }, "Dodano do listy"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(26px,4vw,40px)',
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Dzi\u0119kujemy", name ? `, ${name}` : '', "!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: '28px',
      color: 'var(--text-body)',
      maxWidth: 440,
      marginTop: 16
    }
  }, "Damy Ci zna\u0107, gdy Oncovera b\u0119dzie gotowa. Trzymaj si\u0119 ciep\u0142o."), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    style: {
      marginTop: 20
    },
    onClick: () => {
      setStatus('idle');
      setName('');
      setEmail('');
    }
  }, "Zapisz kolejn\u0105 osob\u0119")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(26px,4vw,40px)',
      lineHeight: 1.15,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "B\u0105d\u017A pierwszy.", /*#__PURE__*/React.createElement("br", null), "Do\u0142\u0105cz do listy oczekuj\u0105cych."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: '28px',
      color: 'var(--text-body)',
      maxWidth: 480,
      margin: '16px 0 40px'
    }
  }, "Zostaw swoje dane, a poinformujemy Ci\u0119, gdy aplikacja b\u0119dzie gotowa. Tworzymy to z my\u015Bl\u0105 o Tobie."), /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      width: '100%',
      maxWidth: 420,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Imi\u0119",
    placeholder: "Wpisz swoje imi\u0119",
    value: name,
    onChange: e => setName(e.target.value),
    autoComplete: "given-name"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    placeholder: "twoj@email.com",
    value: email,
    onChange: e => setEmail(e.target.value),
    autoComplete: "email",
    error: status === 'error' ? 'Ten adres już jest na liście — damy Ci znać!' : emailErr
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.05em',
      color: 'var(--text-strong)',
      marginBottom: 12
    }
  }, "Kim jeste\u015B?"), /*#__PURE__*/React.createElement(RoleSelect, {
    value: role,
    onChange: setRole
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    fullWidth: true,
    type: "submit",
    style: {
      marginTop: 8
    }
  }, "Zapisuj\u0119 si\u0119"))))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--color-surface-container-low)',
      borderTop: '1px solid color-mix(in srgb, var(--color-outline-variant) 40%, transparent)',
      padding: 'clamp(40px,6vw,48px) clamp(16px,5vw,64px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: MAX,
      margin: '0 auto',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 24
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontStyle: 'italic',
      color: 'var(--text-body)'
    }
  }, "Tw\xF3j towarzysz w drodze do zdrowia.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      fontFamily: 'var(--font-body)',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--text-body)'
    }
  }, "Polityka prywatno\u015Bci"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--text-body)'
    }
  }, "Kontakt"))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: MAX,
      margin: '20px auto 0',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, "\xA9 2026 Oncovera \xB7 Projekt powstaje w Polsce"));
}
Object.assign(window, {
  OncoveraTopNav: TopNav,
  OncoveraHero: Hero,
  OncoveraFeatures: Features,
  OncoveraWaitlist: Waitlist,
  OncoveraFooter: Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/sections.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Illustration = __ds_scope.Illustration;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.FeatureCard = __ds_scope.FeatureCard;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.RoleSelect = __ds_scope.RoleSelect;

})();
