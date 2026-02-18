import {
  a8 as Ie,
  i as q,
  g as _,
  a9 as Te,
  s as j,
  u as _t,
  d as mt,
  O as ke,
  m as St,
  v as Jt,
  c as It,
  a5 as Qt,
  a6 as Zt,
  t as ft,
  o as Ct,
  k as et,
  q as Me,
} from './TextField-Dj_9_nie.js';
import {
  A as Re,
  bk as te,
  r as p,
  j as v,
  m as P,
  n as it,
  bl as Tt,
  bm as ee,
  bn as Vt,
  bo as wt,
  bp as $e,
  bq as Pe,
  br as Ee,
  bs as Ut,
  i as J,
  t as We,
  v as oe,
} from './index-C1Nx7B1r.js';
const kt = Ie();
function je(t) {
  const { theme: e, name: o, props: n } = t;
  return !e ||
    !e.components ||
    !e.components[o] ||
    !e.components[o].defaultProps
    ? n
    : Re(e.components[o].defaultProps, n);
}
function Mt({
  props: t,
  name: e,
  defaultTheme: o,
  themeId: n,
}) {
  let r = te(o);
  return (
    n && (r = r[n] || r),
    je({ theme: r, name: e, props: t })
  );
}
const ze = Tt(),
  Le = kt('div', {
    name: 'MuiContainer',
    slot: 'Root',
    overridesResolver: (t, e) => {
      const { ownerState: o } = t;
      return [
        e.root,
        e[`maxWidth${it(String(o.maxWidth))}`],
        o.fixed && e.fixed,
        o.disableGutters && e.disableGutters,
      ];
    },
  }),
  Ge = (t) =>
    Mt({
      props: t,
      name: 'MuiContainer',
      defaultTheme: ze,
    }),
  Ne = (t, e) => {
    const o = (c) => _(e, c),
      {
        classes: n,
        fixed: r,
        disableGutters: s,
        maxWidth: i,
      } = t,
      u = {
        root: [
          'root',
          i && `maxWidth${it(String(i))}`,
          r && 'fixed',
          s && 'disableGutters',
        ],
      };
    return q(u, o, n);
  };
function Ae(t = {}) {
  const {
      createStyledComponent: e = Le,
      useThemeProps: o = Ge,
      componentName: n = 'MuiContainer',
    } = t,
    r = e(
      ({ theme: i, ownerState: u }) => ({
        width: '100%',
        marginLeft: 'auto',
        boxSizing: 'border-box',
        marginRight: 'auto',
        ...(!u.disableGutters && {
          paddingLeft: i.spacing(2),
          paddingRight: i.spacing(2),
          [i.breakpoints.up('sm')]: {
            paddingLeft: i.spacing(3),
            paddingRight: i.spacing(3),
          },
        }),
      }),
      ({ theme: i, ownerState: u }) =>
        u.fixed &&
        Object.keys(i.breakpoints.values).reduce((c, d) => {
          const f = d,
            g = i.breakpoints.values[f];
          return (
            g !== 0 &&
              (c[i.breakpoints.up(f)] = {
                maxWidth: `${g}${i.breakpoints.unit}`,
              }),
            c
          );
        }, {}),
      ({ theme: i, ownerState: u }) => ({
        ...(u.maxWidth === 'xs' && {
          [i.breakpoints.up('xs')]: {
            maxWidth: Math.max(
              i.breakpoints.values.xs,
              444,
            ),
          },
        }),
        ...(u.maxWidth &&
          u.maxWidth !== 'xs' && {
            [i.breakpoints.up(u.maxWidth)]: {
              maxWidth: `${i.breakpoints.values[u.maxWidth]}${i.breakpoints.unit}`,
            },
          }),
      }),
    );
  return p.forwardRef(function (u, c) {
    const d = o(u),
      {
        className: f,
        component: g = 'div',
        disableGutters: b = !1,
        fixed: y = !1,
        maxWidth: h = 'lg',
        classes: w,
        ...C
      } = d,
      T = {
        ...d,
        component: g,
        disableGutters: b,
        fixed: y,
        maxWidth: h,
      },
      I = Ne(T, n);
    return v.jsx(r, {
      as: g,
      ownerState: T,
      className: P(I.root, f),
      ref: c,
      ...C,
    });
  });
}
const De = (t, e) => t.filter((o) => e.includes(o)),
  nt = (t, e, o) => {
    const n = t.keys[0];
    Array.isArray(e)
      ? e.forEach((r, s) => {
          o((i, u) => {
            s <= t.keys.length - 1 &&
              (s === 0
                ? Object.assign(i, u)
                : (i[t.up(t.keys[s])] = u));
          }, r);
        })
      : e && typeof e == 'object'
        ? (Object.keys(e).length > t.keys.length
            ? t.keys
            : De(t.keys, Object.keys(e))
          ).forEach((s) => {
            if (t.keys.includes(s)) {
              const i = e[s];
              i !== void 0 &&
                o((u, c) => {
                  n === s
                    ? Object.assign(u, c)
                    : (u[t.up(s)] = c);
                }, i);
            }
          })
        : (typeof e == 'number' || typeof e == 'string') &&
          o((r, s) => {
            Object.assign(r, s);
          }, e);
  };
function bt(t) {
  return `--Grid-${t}Spacing`;
}
function gt(t) {
  return `--Grid-parent-${t}Spacing`;
}
const Xt = '--Grid-columns',
  ot = '--Grid-parent-columns',
  Fe = ({ theme: t, ownerState: e }) => {
    const o = {};
    return (
      nt(t.breakpoints, e.size, (n, r) => {
        let s = {};
        (r === 'grow' &&
          (s = {
            flexBasis: 0,
            flexGrow: 1,
            maxWidth: '100%',
          }),
          r === 'auto' &&
            (s = {
              flexBasis: 'auto',
              flexGrow: 0,
              flexShrink: 0,
              maxWidth: 'none',
              width: 'auto',
            }),
          typeof r == 'number' &&
            (s = {
              flexGrow: 0,
              flexBasis: 'auto',
              width: `calc(100% * ${r} / var(${ot}) - (var(${ot}) - ${r}) * (var(${gt('column')}) / var(${ot})))`,
            }),
          n(o, s));
      }),
      o
    );
  },
  Oe = ({ theme: t, ownerState: e }) => {
    const o = {};
    return (
      nt(t.breakpoints, e.offset, (n, r) => {
        let s = {};
        (r === 'auto' && (s = { marginLeft: 'auto' }),
          typeof r == 'number' &&
            (s = {
              marginLeft:
                r === 0
                  ? '0px'
                  : `calc(100% * ${r} / var(${ot}) + var(${gt('column')}) * ${r} / var(${ot}))`,
            }),
          n(o, s));
      }),
      o
    );
  },
  He = ({ theme: t, ownerState: e }) => {
    if (!e.container) return {};
    const o = { [Xt]: 12 };
    return (
      nt(t.breakpoints, e.columns, (n, r) => {
        const s = r ?? 12;
        n(o, { [Xt]: s, '> *': { [ot]: s } });
      }),
      o
    );
  },
  Ve = ({ theme: t, ownerState: e }) => {
    if (!e.container) return {};
    const o = {};
    return (
      nt(t.breakpoints, e.rowSpacing, (n, r) => {
        var i;
        const s =
          typeof r == 'string'
            ? r
            : (i = t.spacing) == null
              ? void 0
              : i.call(t, r);
        n(o, { [bt('row')]: s, '> *': { [gt('row')]: s } });
      }),
      o
    );
  },
  Ue = ({ theme: t, ownerState: e }) => {
    if (!e.container) return {};
    const o = {};
    return (
      nt(t.breakpoints, e.columnSpacing, (n, r) => {
        var i;
        const s =
          typeof r == 'string'
            ? r
            : (i = t.spacing) == null
              ? void 0
              : i.call(t, r);
        n(o, {
          [bt('column')]: s,
          '> *': { [gt('column')]: s },
        });
      }),
      o
    );
  },
  Xe = ({ theme: t, ownerState: e }) => {
    if (!e.container) return {};
    const o = {};
    return (
      nt(t.breakpoints, e.direction, (n, r) => {
        n(o, { flexDirection: r });
      }),
      o
    );
  },
  Ke = ({ ownerState: t }) => ({
    minWidth: 0,
    boxSizing: 'border-box',
    ...(t.container && {
      display: 'flex',
      flexWrap: 'wrap',
      ...(t.wrap &&
        t.wrap !== 'wrap' && { flexWrap: t.wrap }),
      gap: `var(${bt('row')}) var(${bt('column')})`,
    }),
  }),
  Ye = (t) => {
    const e = [];
    return (
      Object.entries(t).forEach(([o, n]) => {
        n !== !1 &&
          n !== void 0 &&
          e.push(`grid-${o}-${String(n)}`);
      }),
      e
    );
  },
  qe = (t, e = 'xs') => {
    function o(n) {
      return n === void 0
        ? !1
        : (typeof n == 'string' &&
            !Number.isNaN(Number(n))) ||
            (typeof n == 'number' && n > 0);
    }
    if (o(t)) return [`spacing-${e}-${String(t)}`];
    if (typeof t == 'object' && !Array.isArray(t)) {
      const n = [];
      return (
        Object.entries(t).forEach(([r, s]) => {
          o(s) && n.push(`spacing-${r}-${String(s)}`);
        }),
        n
      );
    }
    return [];
  },
  _e = (t) =>
    t === void 0
      ? []
      : typeof t == 'object'
        ? Object.entries(t).map(
            ([e, o]) => `direction-${e}-${o}`,
          )
        : [`direction-xs-${String(t)}`];
function Je(t, e) {
  (t.item !== void 0 && delete t.item,
    t.zeroMinWidth !== void 0 && delete t.zeroMinWidth,
    e.keys.forEach((o) => {
      t[o] !== void 0 && delete t[o];
    }));
}
const Qe = Tt(),
  Ze = kt('div', { name: 'MuiGrid', slot: 'Root' });
function to(t) {
  return Mt({
    props: t,
    name: 'MuiGrid',
    defaultTheme: Qe,
  });
}
function eo(t = {}) {
  const {
      createStyledComponent: e = Ze,
      useThemeProps: o = to,
      useTheme: n = te,
      componentName: r = 'MuiGrid',
    } = t,
    s = (d, f) => {
      const {
          container: g,
          direction: b,
          spacing: y,
          wrap: h,
          size: w,
        } = d,
        C = {
          root: [
            'root',
            g && 'container',
            h !== 'wrap' && `wrap-xs-${String(h)}`,
            ..._e(b),
            ...Ye(w),
            ...(g ? qe(y, f.breakpoints.keys[0]) : []),
          ],
        };
      return q(C, (T) => _(r, T), {});
    };
  function i(d, f, g = () => !0) {
    const b = {};
    return (
      d === null ||
        (Array.isArray(d)
          ? d.forEach((y, h) => {
              y !== null &&
                g(y) &&
                f.keys[h] &&
                (b[f.keys[h]] = y);
            })
          : typeof d == 'object'
            ? Object.keys(d).forEach((y) => {
                const h = d[y];
                h != null && g(h) && (b[y] = h);
              })
            : (b[f.keys[0]] = d)),
      b
    );
  }
  const u = e(He, Ue, Ve, Fe, Xe, Ke, Oe),
    c = p.forwardRef(function (f, g) {
      const b = n(),
        y = o(f),
        h = ee(y);
      Je(h, b.breakpoints);
      const {
          className: w,
          children: C,
          columns: T = 12,
          container: I = !1,
          component: O = 'div',
          direction: k = 'row',
          wrap: z = 'wrap',
          size: H = {},
          offset: V = {},
          spacing: A = 0,
          rowSpacing: D = A,
          columnSpacing: E = A,
          unstable_level: L = 0,
          ...ht
        } = h,
        R = i(H, b.breakpoints, (B) => B !== !1),
        M = i(V, b.breakpoints),
        U = f.columns ?? (L ? void 0 : T),
        Q = f.spacing ?? (L ? void 0 : A),
        Z = f.rowSpacing ?? f.spacing ?? (L ? void 0 : D),
        rt =
          f.columnSpacing ?? f.spacing ?? (L ? void 0 : E),
        F = {
          ...h,
          level: L,
          columns: U,
          container: I,
          direction: k,
          wrap: z,
          spacing: Q,
          rowSpacing: Z,
          columnSpacing: rt,
          size: R,
          offset: M,
        },
        W = s(F, b);
      return v.jsx(u, {
        ref: g,
        as: O,
        ownerState: F,
        className: P(W.root, w),
        ...ht,
        children: p.Children.map(C, (B) => {
          var at;
          return p.isValidElement(B) &&
            Te(B, ['Grid']) &&
            I &&
            B.props.container
            ? p.cloneElement(B, {
                unstable_level:
                  ((at = B.props) == null
                    ? void 0
                    : at.unstable_level) ?? L + 1,
              })
            : B;
        }),
      });
    });
  return ((c.muiName = 'Grid'), c);
}
const oo = Tt(),
  no = kt('div', { name: 'MuiStack', slot: 'Root' });
function ro(t) {
  return Mt({
    props: t,
    name: 'MuiStack',
    defaultTheme: oo,
  });
}
function so(t, e) {
  const o = p.Children.toArray(t).filter(Boolean);
  return o.reduce(
    (n, r, s) => (
      n.push(r),
      s < o.length - 1 &&
        n.push(
          p.cloneElement(e, { key: `separator-${s}` }),
        ),
      n
    ),
    [],
  );
}
const lo = (t) =>
    ({
      row: 'Left',
      'row-reverse': 'Right',
      column: 'Top',
      'column-reverse': 'Bottom',
    })[t],
  io = ({ ownerState: t, theme: e }) => {
    let o = {
      display: 'flex',
      flexDirection: 'column',
      ...Vt(
        { theme: e },
        wt({
          values: t.direction,
          breakpoints: e.breakpoints.values,
        }),
        (n) => ({ flexDirection: n }),
      ),
    };
    if (t.spacing) {
      const n = $e(e),
        r = Object.keys(e.breakpoints.values).reduce(
          (c, d) => (
            ((typeof t.spacing == 'object' &&
              t.spacing[d] != null) ||
              (typeof t.direction == 'object' &&
                t.direction[d] != null)) &&
              (c[d] = !0),
            c
          ),
          {},
        ),
        s = wt({ values: t.direction, base: r }),
        i = wt({ values: t.spacing, base: r });
      (typeof s == 'object' &&
        Object.keys(s).forEach((c, d, f) => {
          if (!s[c]) {
            const b = d > 0 ? s[f[d - 1]] : 'column';
            s[c] = b;
          }
        }),
        (o = Pe(
          o,
          Vt({ theme: e }, i, (c, d) =>
            t.useFlexGap
              ? { gap: Ut(n, c) }
              : {
                  '& > :not(style):not(style)': {
                    margin: 0,
                  },
                  '& > :not(style) ~ :not(style)': {
                    [`margin${lo(d ? s[d] : t.direction)}`]:
                      Ut(n, c),
                  },
                },
          ),
        )));
    }
    return ((o = Ee(e.breakpoints, o)), o);
  };
function ao(t = {}) {
  const {
      createStyledComponent: e = no,
      useThemeProps: o = ro,
      componentName: n = 'MuiStack',
    } = t,
    r = () => q({ root: ['root'] }, (c) => _(n, c), {}),
    s = e(io);
  return p.forwardRef(function (c, d) {
    const f = o(c),
      g = ee(f),
      {
        component: b = 'div',
        direction: y = 'column',
        spacing: h = 0,
        divider: w,
        children: C,
        className: T,
        useFlexGap: I = !1,
        ...O
      } = g,
      k = { direction: y, spacing: h, useFlexGap: I },
      z = r();
    return v.jsx(s, {
      as: b,
      ownerState: k,
      ref: d,
      className: P(z.root, T),
      ...O,
      children: w ? so(C, w) : C,
    });
  });
}
const Lo = Ae({
    createStyledComponent: j('div', {
      name: 'MuiContainer',
      slot: 'Root',
      overridesResolver: (t, e) => {
        const { ownerState: o } = t;
        return [
          e.root,
          e[`maxWidth${it(String(o.maxWidth))}`],
          o.fixed && e.fixed,
          o.disableGutters && e.disableGutters,
        ];
      },
    }),
    useThemeProps: (t) =>
      J({ props: t, name: 'MuiContainer' }),
  }),
  Go = eo({
    createStyledComponent: j('div', {
      name: 'MuiGrid',
      slot: 'Root',
      overridesResolver: (t, e) => {
        const { ownerState: o } = t;
        return [e.root, o.container && e.container];
      },
    }),
    componentName: 'MuiGrid',
    useThemeProps: (t) => J({ props: t, name: 'MuiGrid' }),
    useTheme: _t,
  });
function co(t) {
  return _('MuiListItemIcon', t);
}
const No = mt('MuiListItemIcon', [
    'root',
    'alignItemsFlexStart',
  ]),
  uo = (t) => {
    const { alignItems: e, classes: o } = t;
    return q(
      {
        root: [
          'root',
          e === 'flex-start' && 'alignItemsFlexStart',
        ],
      },
      co,
      o,
    );
  },
  po = j('div', {
    name: 'MuiListItemIcon',
    slot: 'Root',
    overridesResolver: (t, e) => {
      const { ownerState: o } = t;
      return [
        e.root,
        o.alignItems === 'flex-start' &&
          e.alignItemsFlexStart,
      ];
    },
  })(
    St(({ theme: t }) => ({
      minWidth: 56,
      color: (t.vars || t).palette.action.active,
      flexShrink: 0,
      display: 'inline-flex',
      variants: [
        {
          props: { alignItems: 'flex-start' },
          style: { marginTop: 8 },
        },
      ],
    })),
  ),
  Ao = p.forwardRef(function (e, o) {
    const n = J({ props: e, name: 'MuiListItemIcon' }),
      { className: r, ...s } = n,
      i = p.useContext(ke),
      u = { ...n, alignItems: i.alignItems },
      c = uo(u);
    return v.jsx(po, {
      className: P(c.root, r),
      ownerState: u,
      ref: o,
      ...s,
    });
  }),
  Do = ao({
    createStyledComponent: j('div', {
      name: 'MuiStack',
      slot: 'Root',
    }),
    useThemeProps: (t) => J({ props: t, name: 'MuiStack' }),
  });
function fo(t) {
  return _('MuiTab', t);
}
const $ = mt('MuiTab', [
    'root',
    'labelIcon',
    'textColorInherit',
    'textColorPrimary',
    'textColorSecondary',
    'selected',
    'disabled',
    'fullWidth',
    'wrapped',
    'iconWrapper',
    'icon',
  ]),
  bo = (t) => {
    const {
        classes: e,
        textColor: o,
        fullWidth: n,
        wrapped: r,
        icon: s,
        label: i,
        selected: u,
        disabled: c,
      } = t,
      d = {
        root: [
          'root',
          s && i && 'labelIcon',
          `textColor${it(o)}`,
          n && 'fullWidth',
          r && 'wrapped',
          u && 'selected',
          c && 'disabled',
        ],
        icon: ['iconWrapper', 'icon'],
      };
    return q(d, fo, e);
  },
  mo = j(Jt, {
    name: 'MuiTab',
    slot: 'Root',
    overridesResolver: (t, e) => {
      const { ownerState: o } = t;
      return [
        e.root,
        o.label && o.icon && e.labelIcon,
        e[`textColor${it(o.textColor)}`],
        o.fullWidth && e.fullWidth,
        o.wrapped && e.wrapped,
        { [`& .${$.iconWrapper}`]: e.iconWrapper },
        { [`& .${$.icon}`]: e.icon },
      ];
    },
  })(
    St(({ theme: t }) => ({
      ...t.typography.button,
      maxWidth: 360,
      minWidth: 90,
      position: 'relative',
      minHeight: 48,
      flexShrink: 0,
      padding: '12px 16px',
      overflow: 'hidden',
      whiteSpace: 'normal',
      textAlign: 'center',
      lineHeight: 1.25,
      variants: [
        {
          props: ({ ownerState: e }) =>
            e.label &&
            (e.iconPosition === 'top' ||
              e.iconPosition === 'bottom'),
          style: { flexDirection: 'column' },
        },
        {
          props: ({ ownerState: e }) =>
            e.label &&
            e.iconPosition !== 'top' &&
            e.iconPosition !== 'bottom',
          style: { flexDirection: 'row' },
        },
        {
          props: ({ ownerState: e }) => e.icon && e.label,
          style: {
            minHeight: 72,
            paddingTop: 9,
            paddingBottom: 9,
          },
        },
        {
          props: ({ ownerState: e, iconPosition: o }) =>
            e.icon && e.label && o === 'top',
          style: {
            [`& > .${$.icon}`]: { marginBottom: 6 },
          },
        },
        {
          props: ({ ownerState: e, iconPosition: o }) =>
            e.icon && e.label && o === 'bottom',
          style: { [`& > .${$.icon}`]: { marginTop: 6 } },
        },
        {
          props: ({ ownerState: e, iconPosition: o }) =>
            e.icon && e.label && o === 'start',
          style: {
            [`& > .${$.icon}`]: {
              marginRight: t.spacing(1),
            },
          },
        },
        {
          props: ({ ownerState: e, iconPosition: o }) =>
            e.icon && e.label && o === 'end',
          style: {
            [`& > .${$.icon}`]: {
              marginLeft: t.spacing(1),
            },
          },
        },
        {
          props: { textColor: 'inherit' },
          style: {
            color: 'inherit',
            opacity: 0.6,
            [`&.${$.selected}`]: { opacity: 1 },
            [`&.${$.disabled}`]: {
              opacity: (t.vars || t).palette.action
                .disabledOpacity,
            },
          },
        },
        {
          props: { textColor: 'primary' },
          style: {
            color: (t.vars || t).palette.text.secondary,
            [`&.${$.selected}`]: {
              color: (t.vars || t).palette.primary.main,
            },
            [`&.${$.disabled}`]: {
              color: (t.vars || t).palette.text.disabled,
            },
          },
        },
        {
          props: { textColor: 'secondary' },
          style: {
            color: (t.vars || t).palette.text.secondary,
            [`&.${$.selected}`]: {
              color: (t.vars || t).palette.secondary.main,
            },
            [`&.${$.disabled}`]: {
              color: (t.vars || t).palette.text.disabled,
            },
          },
        },
        {
          props: ({ ownerState: e }) => e.fullWidth,
          style: {
            flexShrink: 1,
            flexGrow: 1,
            flexBasis: 0,
            maxWidth: 'none',
          },
        },
        {
          props: ({ ownerState: e }) => e.wrapped,
          style: { fontSize: t.typography.pxToRem(12) },
        },
      ],
    })),
  ),
  Fo = p.forwardRef(function (e, o) {
    const n = J({ props: e, name: 'MuiTab' }),
      {
        className: r,
        disabled: s = !1,
        disableFocusRipple: i = !1,
        fullWidth: u,
        icon: c,
        iconPosition: d = 'top',
        indicator: f,
        label: g,
        onChange: b,
        onClick: y,
        onFocus: h,
        selected: w,
        selectionFollowsFocus: C,
        textColor: T = 'inherit',
        value: I,
        wrapped: O = !1,
        ...k
      } = n,
      z = {
        ...n,
        disabled: s,
        disableFocusRipple: i,
        selected: w,
        icon: !!c,
        iconPosition: d,
        label: !!g,
        fullWidth: u,
        textColor: T,
        wrapped: O,
      },
      H = bo(z),
      V =
        c && g && p.isValidElement(c)
          ? p.cloneElement(c, {
              className: P(H.icon, c.props.className),
            })
          : c,
      A = (E) => {
        (!w && b && b(E, I), y && y(E));
      },
      D = (E) => {
        (C && !w && b && b(E, I), h && h(E));
      };
    return v.jsxs(mo, {
      focusRipple: !i,
      className: P(H.root, r),
      ref: o,
      role: 'tab',
      'aria-selected': w,
      disabled: s,
      onClick: A,
      onFocus: D,
      ownerState: z,
      tabIndex: w ? 0 : -1,
      ...k,
      children: [
        d === 'top' || d === 'start'
          ? v.jsxs(p.Fragment, { children: [V, g] })
          : v.jsxs(p.Fragment, { children: [g, V] }),
        f,
      ],
    });
  }),
  So = It(
    v.jsx('path', {
      d: 'M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z',
    }),
  ),
  go = It(
    v.jsx('path', {
      d: 'M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z',
    }),
  );
function ho(t) {
  return (1 + Math.sin(Math.PI * t - Math.PI / 2)) / 2;
}
function yo(t, e, o, n = {}, r = () => {}) {
  const { ease: s = ho, duration: i = 300 } = n;
  let u = null;
  const c = e[t];
  let d = !1;
  const f = () => {
      d = !0;
    },
    g = (b) => {
      if (d) {
        r(new Error('Animation cancelled'));
        return;
      }
      u === null && (u = b);
      const y = Math.min(1, (b - u) / i);
      if (((e[t] = s(y) * (o - c) + c), y >= 1)) {
        requestAnimationFrame(() => {
          r(null);
        });
        return;
      }
      requestAnimationFrame(g);
    };
  return c === o
    ? (r(new Error('Element already at target position')),
      f)
    : (requestAnimationFrame(g), f);
}
const xo = {
  width: 99,
  height: 99,
  position: 'absolute',
  top: -9999,
  overflow: 'scroll',
};
function vo(t) {
  const { onChange: e, ...o } = t,
    n = p.useRef(),
    r = p.useRef(null),
    s = () => {
      n.current =
        r.current.offsetHeight - r.current.clientHeight;
    };
  return (
    We(() => {
      const i = Qt(() => {
          const c = n.current;
          (s(), c !== n.current && e(n.current));
        }),
        u = Zt(r.current);
      return (
        u.addEventListener('resize', i),
        () => {
          (i.clear(), u.removeEventListener('resize', i));
        }
      );
    }, [e]),
    p.useEffect(() => {
      (s(), e(n.current));
    }, [e]),
    v.jsx('div', { style: xo, ...o, ref: r })
  );
}
function Co(t) {
  return _('MuiTabScrollButton', t);
}
const wo = mt('MuiTabScrollButton', [
    'root',
    'vertical',
    'horizontal',
    'disabled',
  ]),
  Bo = (t) => {
    const { classes: e, orientation: o, disabled: n } = t;
    return q({ root: ['root', o, n && 'disabled'] }, Co, e);
  },
  Io = j(Jt, {
    name: 'MuiTabScrollButton',
    slot: 'Root',
    overridesResolver: (t, e) => {
      const { ownerState: o } = t;
      return [e.root, o.orientation && e[o.orientation]];
    },
  })({
    width: 40,
    flexShrink: 0,
    opacity: 0.8,
    [`&.${wo.disabled}`]: { opacity: 0 },
    variants: [
      {
        props: { orientation: 'vertical' },
        style: {
          width: '100%',
          height: 40,
          '& svg': {
            transform: 'var(--TabScrollButton-svgRotate)',
          },
        },
      },
    ],
  }),
  To = p.forwardRef(function (e, o) {
    const n = J({ props: e, name: 'MuiTabScrollButton' }),
      {
        className: r,
        slots: s = {},
        slotProps: i = {},
        direction: u,
        orientation: c,
        disabled: d,
        ...f
      } = n,
      g = oe(),
      b = { isRtl: g, ...n },
      y = Bo(b),
      h = s.StartScrollButtonIcon ?? So,
      w = s.EndScrollButtonIcon ?? go,
      C = ft({
        elementType: h,
        externalSlotProps: i.startScrollButtonIcon,
        additionalProps: { fontSize: 'small' },
        ownerState: b,
      }),
      T = ft({
        elementType: w,
        externalSlotProps: i.endScrollButtonIcon,
        additionalProps: { fontSize: 'small' },
        ownerState: b,
      });
    return v.jsx(Io, {
      component: 'div',
      className: P(y.root, r),
      ref: o,
      role: null,
      ownerState: b,
      tabIndex: null,
      ...f,
      style: {
        ...f.style,
        ...(c === 'vertical' && {
          '--TabScrollButton-svgRotate': `rotate(${g ? -90 : 90}deg)`,
        }),
      },
      children:
        u === 'left'
          ? v.jsx(h, { ...C })
          : v.jsx(w, { ...T }),
    });
  });
function ko(t) {
  return _('MuiTabs', t);
}
const Bt = mt('MuiTabs', [
    'root',
    'vertical',
    'list',
    'flexContainer',
    'flexContainerVertical',
    'centered',
    'scroller',
    'fixed',
    'scrollableX',
    'scrollableY',
    'hideScrollbar',
    'scrollButtons',
    'scrollButtonsHideMobile',
    'indicator',
  ]),
  Kt = (t, e) =>
    t === e
      ? t.firstChild
      : e && e.nextElementSibling
        ? e.nextElementSibling
        : t.firstChild,
  Yt = (t, e) =>
    t === e
      ? t.lastChild
      : e && e.previousElementSibling
        ? e.previousElementSibling
        : t.lastChild,
  pt = (t, e, o) => {
    let n = !1,
      r = o(t, e);
    for (; r; ) {
      if (r === t.firstChild) {
        if (n) return;
        n = !0;
      }
      const s =
        r.disabled ||
        r.getAttribute('aria-disabled') === 'true';
      if (!r.hasAttribute('tabindex') || s) r = o(t, r);
      else {
        r.focus();
        return;
      }
    }
  },
  Mo = (t) => {
    const {
      vertical: e,
      fixed: o,
      hideScrollbar: n,
      scrollableX: r,
      scrollableY: s,
      centered: i,
      scrollButtonsHideMobile: u,
      classes: c,
    } = t;
    return q(
      {
        root: ['root', e && 'vertical'],
        scroller: [
          'scroller',
          o && 'fixed',
          n && 'hideScrollbar',
          r && 'scrollableX',
          s && 'scrollableY',
        ],
        list: [
          'list',
          'flexContainer',
          e && 'flexContainerVertical',
          e && 'vertical',
          i && 'centered',
        ],
        indicator: ['indicator'],
        scrollButtons: [
          'scrollButtons',
          u && 'scrollButtonsHideMobile',
        ],
        scrollableX: [r && 'scrollableX'],
        hideScrollbar: [n && 'hideScrollbar'],
      },
      ko,
      c,
    );
  },
  Ro = j('div', {
    name: 'MuiTabs',
    slot: 'Root',
    overridesResolver: (t, e) => {
      const { ownerState: o } = t;
      return [
        { [`& .${Bt.scrollButtons}`]: e.scrollButtons },
        {
          [`& .${Bt.scrollButtons}`]:
            o.scrollButtonsHideMobile &&
            e.scrollButtonsHideMobile,
        },
        e.root,
        o.vertical && e.vertical,
      ];
    },
  })(
    St(({ theme: t }) => ({
      overflow: 'hidden',
      minHeight: 48,
      WebkitOverflowScrolling: 'touch',
      display: 'flex',
      variants: [
        {
          props: ({ ownerState: e }) => e.vertical,
          style: { flexDirection: 'column' },
        },
        {
          props: ({ ownerState: e }) =>
            e.scrollButtonsHideMobile,
          style: {
            [`& .${Bt.scrollButtons}`]: {
              [t.breakpoints.down('sm')]: {
                display: 'none',
              },
            },
          },
        },
      ],
    })),
  ),
  $o = j('div', {
    name: 'MuiTabs',
    slot: 'Scroller',
    overridesResolver: (t, e) => {
      const { ownerState: o } = t;
      return [
        e.scroller,
        o.fixed && e.fixed,
        o.hideScrollbar && e.hideScrollbar,
        o.scrollableX && e.scrollableX,
        o.scrollableY && e.scrollableY,
      ];
    },
  })({
    position: 'relative',
    display: 'inline-block',
    flex: '1 1 auto',
    whiteSpace: 'nowrap',
    variants: [
      {
        props: ({ ownerState: t }) => t.fixed,
        style: { overflowX: 'hidden', width: '100%' },
      },
      {
        props: ({ ownerState: t }) => t.hideScrollbar,
        style: {
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        },
      },
      {
        props: ({ ownerState: t }) => t.scrollableX,
        style: { overflowX: 'auto', overflowY: 'hidden' },
      },
      {
        props: ({ ownerState: t }) => t.scrollableY,
        style: { overflowY: 'auto', overflowX: 'hidden' },
      },
    ],
  }),
  Po = j('div', {
    name: 'MuiTabs',
    slot: 'List',
    overridesResolver: (t, e) => {
      const { ownerState: o } = t;
      return [
        e.list,
        e.flexContainer,
        o.vertical && e.flexContainerVertical,
        o.centered && e.centered,
      ];
    },
  })({
    display: 'flex',
    variants: [
      {
        props: ({ ownerState: t }) => t.vertical,
        style: { flexDirection: 'column' },
      },
      {
        props: ({ ownerState: t }) => t.centered,
        style: { justifyContent: 'center' },
      },
    ],
  }),
  Eo = j('span', { name: 'MuiTabs', slot: 'Indicator' })(
    St(({ theme: t }) => ({
      position: 'absolute',
      height: 2,
      bottom: 0,
      width: '100%',
      transition: t.transitions.create(),
      variants: [
        {
          props: { indicatorColor: 'primary' },
          style: {
            backgroundColor: (t.vars || t).palette.primary
              .main,
          },
        },
        {
          props: { indicatorColor: 'secondary' },
          style: {
            backgroundColor: (t.vars || t).palette.secondary
              .main,
          },
        },
        {
          props: ({ ownerState: e }) => e.vertical,
          style: { height: '100%', width: 2, right: 0 },
        },
      ],
    })),
  ),
  Wo = j(vo)({
    overflowX: 'auto',
    overflowY: 'hidden',
    scrollbarWidth: 'none',
    '&::-webkit-scrollbar': { display: 'none' },
  }),
  qt = {},
  Oo = p.forwardRef(function (e, o) {
    const n = J({ props: e, name: 'MuiTabs' }),
      r = _t(),
      s = oe(),
      {
        'aria-label': i,
        'aria-labelledby': u,
        action: c,
        centered: d = !1,
        children: f,
        className: g,
        component: b = 'div',
        allowScrollButtonsMobile: y = !1,
        indicatorColor: h = 'primary',
        onChange: w,
        orientation: C = 'horizontal',
        ScrollButtonComponent: T,
        scrollButtons: I = 'auto',
        selectionFollowsFocus: O,
        slots: k = {},
        slotProps: z = {},
        TabIndicatorProps: H = {},
        TabScrollButtonProps: V = {},
        textColor: A = 'primary',
        value: D,
        variant: E = 'standard',
        visibleScrollbar: L = !1,
        ...ht
      } = n,
      R = E === 'scrollable',
      M = C === 'vertical',
      U = M ? 'scrollTop' : 'scrollLeft',
      Q = M ? 'top' : 'left',
      Z = M ? 'bottom' : 'right',
      rt = M ? 'clientHeight' : 'clientWidth',
      F = M ? 'height' : 'width',
      W = {
        ...n,
        component: b,
        allowScrollButtonsMobile: y,
        indicatorColor: h,
        orientation: C,
        vertical: M,
        scrollButtons: I,
        textColor: A,
        variant: E,
        visibleScrollbar: L,
        fixed: !R,
        hideScrollbar: R && !L,
        scrollableX: R && !M,
        scrollableY: R && M,
        centered: d && !R,
        scrollButtonsHideMobile: !y,
      },
      B = Mo(W),
      at = ft({
        elementType: k.StartScrollButtonIcon,
        externalSlotProps: z.startScrollButtonIcon,
        ownerState: W,
      }),
      ne = ft({
        elementType: k.EndScrollButtonIcon,
        externalSlotProps: z.endScrollButtonIcon,
        ownerState: W,
      }),
      [Rt, re] = p.useState(!1),
      [X, $t] = p.useState(qt),
      [Pt, se] = p.useState(!1),
      [Et, le] = p.useState(!1),
      [Wt, ie] = p.useState(!1),
      [jt, ae] = p.useState({
        overflow: 'hidden',
        scrollbarWidth: 0,
      }),
      zt = new Map(),
      N = p.useRef(null),
      K = p.useRef(null),
      tt = {
        slots: k,
        slotProps: { indicator: H, scrollButton: V, ...z },
      },
      Lt = () => {
        const l = N.current;
        let a;
        if (l) {
          const S = l.getBoundingClientRect();
          a = {
            clientWidth: l.clientWidth,
            scrollLeft: l.scrollLeft,
            scrollTop: l.scrollTop,
            scrollWidth: l.scrollWidth,
            top: S.top,
            bottom: S.bottom,
            left: S.left,
            right: S.right,
          };
        }
        let m;
        if (l && D !== !1) {
          const S = K.current.children;
          if (S.length > 0) {
            const x = S[zt.get(D)];
            m = x ? x.getBoundingClientRect() : null;
          }
        }
        return { tabsMeta: a, tabMeta: m };
      },
      st = Ct(() => {
        const { tabsMeta: l, tabMeta: a } = Lt();
        let m = 0,
          S;
        M
          ? ((S = 'top'),
            a && l && (m = a.top - l.top + l.scrollTop))
          : ((S = s ? 'right' : 'left'),
            a &&
              l &&
              (m =
                (s ? -1 : 1) *
                (a[S] - l[S] + l.scrollLeft)));
        const x = { [S]: m, [F]: a ? a[F] : 0 };
        if (
          typeof X[S] != 'number' ||
          typeof X[F] != 'number'
        )
          $t(x);
        else {
          const G = Math.abs(X[S] - x[S]),
            Y = Math.abs(X[F] - x[F]);
          (G >= 1 || Y >= 1) && $t(x);
        }
      }),
      yt = (l, { animation: a = !0 } = {}) => {
        a
          ? yo(U, N.current, l, {
              duration: r.transitions.duration.standard,
            })
          : (N.current[U] = l);
      },
      Gt = (l) => {
        let a = N.current[U];
        (M ? (a += l) : (a += l * (s ? -1 : 1)), yt(a));
      },
      Nt = () => {
        const l = N.current[rt];
        let a = 0;
        const m = Array.from(K.current.children);
        for (let S = 0; S < m.length; S += 1) {
          const x = m[S];
          if (a + x[rt] > l) {
            S === 0 && (a = l);
            break;
          }
          a += x[rt];
        }
        return a;
      },
      ce = () => {
        Gt(-1 * Nt());
      },
      ue = () => {
        Gt(Nt());
      },
      [de, { onChange: ct, ...pe }] = et('scrollbar', {
        className: P(B.scrollableX, B.hideScrollbar),
        elementType: Wo,
        shouldForwardComponentProp: !0,
        externalForwardedProps: tt,
        ownerState: W,
      }),
      fe = p.useCallback(
        (l) => {
          (ct == null || ct(l),
            ae({ overflow: null, scrollbarWidth: l }));
        },
        [ct],
      ),
      [At, Dt] = et('scrollButtons', {
        className: P(B.scrollButtons, V.className),
        elementType: To,
        externalForwardedProps: tt,
        ownerState: W,
        additionalProps: {
          orientation: C,
          slots: {
            StartScrollButtonIcon:
              k.startScrollButtonIcon ||
              k.StartScrollButtonIcon,
            EndScrollButtonIcon:
              k.endScrollButtonIcon ||
              k.EndScrollButtonIcon,
          },
          slotProps: {
            startScrollButtonIcon: at,
            endScrollButtonIcon: ne,
          },
        },
      }),
      be = () => {
        const l = {};
        l.scrollbarSizeListener = R
          ? v.jsx(de, { ...pe, onChange: fe })
          : null;
        const m =
          R && ((I === 'auto' && (Pt || Et)) || I === !0);
        return (
          (l.scrollButtonStart = m
            ? v.jsx(At, {
                direction: s ? 'right' : 'left',
                onClick: ce,
                disabled: !Pt,
                ...Dt,
              })
            : null),
          (l.scrollButtonEnd = m
            ? v.jsx(At, {
                direction: s ? 'left' : 'right',
                onClick: ue,
                disabled: !Et,
                ...Dt,
              })
            : null),
          l
        );
      },
      Ft = Ct((l) => {
        const { tabsMeta: a, tabMeta: m } = Lt();
        if (!(!m || !a)) {
          if (m[Q] < a[Q]) {
            const S = a[U] + (m[Q] - a[Q]);
            yt(S, { animation: l });
          } else if (m[Z] > a[Z]) {
            const S = a[U] + (m[Z] - a[Z]);
            yt(S, { animation: l });
          }
        }
      }),
      ut = Ct(() => {
        R && I !== !1 && ie(!Wt);
      });
    (p.useEffect(() => {
      const l = Qt(() => {
        N.current && st();
      });
      let a;
      const m = (G) => {
          (G.forEach((Y) => {
            (Y.removedNodes.forEach((lt) => {
              a == null || a.unobserve(lt);
            }),
              Y.addedNodes.forEach((lt) => {
                a == null || a.observe(lt);
              }));
          }),
            l(),
            ut());
        },
        S = Zt(N.current);
      S.addEventListener('resize', l);
      let x;
      return (
        typeof ResizeObserver < 'u' &&
          ((a = new ResizeObserver(l)),
          Array.from(K.current.children).forEach((G) => {
            a.observe(G);
          })),
        typeof MutationObserver < 'u' &&
          ((x = new MutationObserver(m)),
          x.observe(K.current, { childList: !0 })),
        () => {
          (l.clear(),
            S.removeEventListener('resize', l),
            x == null || x.disconnect(),
            a == null || a.disconnect());
        }
      );
    }, [st, ut]),
      p.useEffect(() => {
        const l = Array.from(K.current.children),
          a = l.length;
        if (
          typeof IntersectionObserver < 'u' &&
          a > 0 &&
          R &&
          I !== !1
        ) {
          const m = l[0],
            S = l[a - 1],
            x = { root: N.current, threshold: 0.99 },
            G = (vt) => {
              se(!vt[0].isIntersecting);
            },
            Y = new IntersectionObserver(G, x);
          Y.observe(m);
          const lt = (vt) => {
              le(!vt[0].isIntersecting);
            },
            Ht = new IntersectionObserver(lt, x);
          return (
            Ht.observe(S),
            () => {
              (Y.disconnect(), Ht.disconnect());
            }
          );
        }
      }, [R, I, Wt, f == null ? void 0 : f.length]),
      p.useEffect(() => {
        re(!0);
      }, []),
      p.useEffect(() => {
        st();
      }),
      p.useEffect(() => {
        Ft(qt !== X);
      }, [Ft, X]),
      p.useImperativeHandle(
        c,
        () => ({
          updateIndicator: st,
          updateScrollButtons: ut,
        }),
        [st, ut],
      ));
    const [me, Se] = et('indicator', {
        className: P(B.indicator, H.className),
        elementType: Eo,
        externalForwardedProps: tt,
        ownerState: W,
        additionalProps: { style: X },
      }),
      Ot = v.jsx(me, { ...Se });
    let dt = 0;
    const ge = p.Children.map(f, (l) => {
        if (!p.isValidElement(l)) return null;
        const a =
          l.props.value === void 0 ? dt : l.props.value;
        zt.set(a, dt);
        const m = a === D;
        return (
          (dt += 1),
          p.cloneElement(l, {
            fullWidth: E === 'fullWidth',
            indicator: m && !Rt && Ot,
            selected: m,
            selectionFollowsFocus: O,
            onChange: w,
            textColor: A,
            value: a,
            ...(dt === 1 && D === !1 && !l.props.tabIndex
              ? { tabIndex: 0 }
              : {}),
          })
        );
      }),
      he = (l) => {
        if (
          l.altKey ||
          l.shiftKey ||
          l.ctrlKey ||
          l.metaKey
        )
          return;
        const a = K.current,
          m = Me(a).activeElement;
        if (m.getAttribute('role') !== 'tab') return;
        let x =
            C === 'horizontal' ? 'ArrowLeft' : 'ArrowUp',
          G =
            C === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
        switch (
          (C === 'horizontal' &&
            s &&
            ((x = 'ArrowRight'), (G = 'ArrowLeft')),
          l.key)
        ) {
          case x:
            (l.preventDefault(), pt(a, m, Yt));
            break;
          case G:
            (l.preventDefault(), pt(a, m, Kt));
            break;
          case 'Home':
            (l.preventDefault(), pt(a, null, Kt));
            break;
          case 'End':
            (l.preventDefault(), pt(a, null, Yt));
            break;
        }
      },
      xt = be(),
      [ye, xe] = et('root', {
        ref: o,
        className: P(B.root, g),
        elementType: Ro,
        externalForwardedProps: {
          ...tt,
          ...ht,
          component: b,
        },
        ownerState: W,
      }),
      [ve, Ce] = et('scroller', {
        ref: N,
        className: B.scroller,
        elementType: $o,
        externalForwardedProps: tt,
        ownerState: W,
        additionalProps: {
          style: {
            overflow: jt.overflow,
            [M
              ? `margin${s ? 'Left' : 'Right'}`
              : 'marginBottom']: L
              ? void 0
              : -jt.scrollbarWidth,
          },
        },
      }),
      [we, Be] = et('list', {
        ref: K,
        className: P(B.list, B.flexContainer),
        elementType: Po,
        externalForwardedProps: tt,
        ownerState: W,
        getSlotProps: (l) => ({
          ...l,
          onKeyDown: (a) => {
            var m;
            (he(a),
              (m = l.onKeyDown) == null || m.call(l, a));
          },
        }),
      });
    return v.jsxs(ye, {
      ...xe,
      children: [
        xt.scrollButtonStart,
        xt.scrollbarSizeListener,
        v.jsxs(ve, {
          ...Ce,
          children: [
            v.jsx(we, {
              'aria-label': i,
              'aria-labelledby': u,
              'aria-orientation':
                C === 'vertical' ? 'vertical' : null,
              role: 'tablist',
              ...Be,
              children: ge,
            }),
            Rt && Ot,
          ],
        }),
        xt.scrollButtonEnd,
      ],
    });
  }),
  Ho = It(
    v.jsx('path', {
      d: 'M2 20h20v-4H2zm2-3h2v2H4zM2 4v4h20V4zm4 3H4V5h2zm-4 7h20v-4H2zm2-3h2v2H4z',
    }),
  );
export {
  Lo as C,
  Go as G,
  go as K,
  Ao as L,
  Do as S,
  Oo as T,
  Fo as a,
  Ho as b,
  So as c,
  je as g,
  No as l,
  Mt as u,
};
