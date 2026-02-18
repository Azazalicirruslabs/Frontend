import {
  j as l,
  r as f,
  i as y,
  m as b,
  n as I,
} from './index-C1Nx7B1r.js';
import {
  c as j,
  g as x,
  d as P,
  k as R,
  s as v,
  i as A,
  m as N,
  P as B,
  K as H,
  a4 as K,
  T as O,
} from './TextField-Dj_9_nie.js';
const _ = j(
  l.jsx('path', {
    d: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  }),
);
function G(t) {
  return x('MuiAvatar', t);
}
P('MuiAvatar', [
  'root',
  'colorDefault',
  'circular',
  'rounded',
  'square',
  'img',
  'fallback',
]);
const J = (t) => {
    const { classes: o, variant: e, colorDefault: s } = t;
    return A(
      {
        root: ['root', e, s && 'colorDefault'],
        img: ['img'],
        fallback: ['fallback'],
      },
      G,
      o,
    );
  },
  Q = v('div', {
    name: 'MuiAvatar',
    slot: 'Root',
    overridesResolver: (t, o) => {
      const { ownerState: e } = t;
      return [
        o.root,
        o[e.variant],
        e.colorDefault && o.colorDefault,
      ];
    },
  })(
    N(({ theme: t }) => ({
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: 40,
      height: 40,
      fontFamily: t.typography.fontFamily,
      fontSize: t.typography.pxToRem(20),
      lineHeight: 1,
      borderRadius: '50%',
      overflow: 'hidden',
      userSelect: 'none',
      variants: [
        {
          props: { variant: 'rounded' },
          style: {
            borderRadius: (t.vars || t).shape.borderRadius,
          },
        },
        {
          props: { variant: 'square' },
          style: { borderRadius: 0 },
        },
        {
          props: { colorDefault: !0 },
          style: {
            color: (t.vars || t).palette.background.default,
            ...(t.vars
              ? {
                  backgroundColor:
                    t.vars.palette.Avatar.defaultBg,
                }
              : {
                  backgroundColor: t.palette.grey[400],
                  ...t.applyStyles('dark', {
                    backgroundColor: t.palette.grey[600],
                  }),
                }),
          },
        },
      ],
    })),
  ),
  W = v('img', { name: 'MuiAvatar', slot: 'Img' })({
    width: '100%',
    height: '100%',
    textAlign: 'center',
    objectFit: 'cover',
    color: 'transparent',
    textIndent: 1e4,
  }),
  X = v(_, { name: 'MuiAvatar', slot: 'Fallback' })({
    width: '75%',
    height: '75%',
  });
function Y({
  crossOrigin: t,
  referrerPolicy: o,
  src: e,
  srcSet: s,
}) {
  const [n, r] = f.useState(!1);
  return (
    f.useEffect(() => {
      if (!e && !s) return;
      r(!1);
      let i = !0;
      const a = new Image();
      return (
        (a.onload = () => {
          i && r('loaded');
        }),
        (a.onerror = () => {
          i && r('error');
        }),
        (a.crossOrigin = t),
        (a.referrerPolicy = o),
        (a.src = e),
        s && (a.srcset = s),
        () => {
          i = !1;
        }
      );
    }, [t, o, e, s]),
    n
  );
}
const pt = f.forwardRef(function (o, e) {
  const s = y({ props: o, name: 'MuiAvatar' }),
    {
      alt: n,
      children: r,
      className: i,
      component: a = 'div',
      slots: c = {},
      slotProps: d = {},
      imgProps: g,
      sizes: M,
      src: p,
      srcSet: u,
      variant: h = 'circular',
      ...w
    } = s;
  let C = null;
  const m = { ...s, component: a, variant: h },
    L = Y({
      ...g,
      ...(typeof d.img == 'function' ? d.img(m) : d.img),
      src: p,
      srcSet: u,
    }),
    k = p || u,
    F = k && L !== 'error';
  ((m.colorDefault = !F), delete m.ownerState);
  const S = J(m),
    [U, T] = R('root', {
      ref: e,
      className: b(S.root, i),
      elementType: Q,
      externalForwardedProps: {
        slots: c,
        slotProps: d,
        component: a,
        ...w,
      },
      ownerState: m,
    }),
    [D, $] = R('img', {
      className: S.img,
      elementType: W,
      externalForwardedProps: {
        slots: c,
        slotProps: { img: { ...g, ...d.img } },
      },
      additionalProps: {
        alt: n,
        src: p,
        srcSet: u,
        sizes: M,
      },
      ownerState: m,
    }),
    [V, q] = R('fallback', {
      className: S.fallback,
      elementType: X,
      externalForwardedProps: { slots: c, slotProps: d },
      shouldForwardComponentProp: !0,
      ownerState: m,
    });
  return (
    F
      ? (C = l.jsx(D, { ...$ }))
      : r || r === 0
        ? (C = r)
        : k && n
          ? (C = n[0])
          : (C = l.jsx(V, { ...q })),
    l.jsx(U, { ...T, children: C })
  );
});
function Z(t) {
  return x('MuiCard', t);
}
P('MuiCard', ['root']);
const tt = (t) => {
    const { classes: o } = t;
    return A({ root: ['root'] }, Z, o);
  },
  ot = v(B, { name: 'MuiCard', slot: 'Root' })({
    overflow: 'hidden',
  }),
  ut = f.forwardRef(function (o, e) {
    const s = y({ props: o, name: 'MuiCard' }),
      { className: n, raised: r = !1, ...i } = s,
      a = { ...s, raised: r },
      c = tt(a);
    return l.jsx(ot, {
      className: b(c.root, n),
      elevation: r ? 8 : void 0,
      ref: e,
      ownerState: a,
      ...i,
    });
  });
function et(t) {
  return x('MuiCardContent', t);
}
P('MuiCardContent', ['root']);
const st = (t) => {
    const { classes: o } = t;
    return A({ root: ['root'] }, et, o);
  },
  at = v('div', { name: 'MuiCardContent', slot: 'Root' })({
    padding: 16,
    '&:last-child': { paddingBottom: 24 },
  }),
  mt = f.forwardRef(function (o, e) {
    const s = y({ props: o, name: 'MuiCardContent' }),
      { className: n, component: r = 'div', ...i } = s,
      a = { ...s, component: r },
      c = st(a);
    return l.jsx(at, {
      as: r,
      className: b(c.root, n),
      ownerState: a,
      ref: e,
      ...i,
    });
  });
function rt(t) {
  return x('MuiInputAdornment', t);
}
const z = P('MuiInputAdornment', [
  'root',
  'filled',
  'standard',
  'outlined',
  'positionStart',
  'positionEnd',
  'disablePointerEvents',
  'hiddenLabel',
  'sizeSmall',
]);
var E;
const nt = (t, o) => {
    const { ownerState: e } = t;
    return [
      o.root,
      o[`position${I(e.position)}`],
      e.disablePointerEvents === !0 &&
        o.disablePointerEvents,
      o[e.variant],
    ];
  },
  it = (t) => {
    const {
        classes: o,
        disablePointerEvents: e,
        hiddenLabel: s,
        position: n,
        size: r,
        variant: i,
      } = t,
      a = {
        root: [
          'root',
          e && 'disablePointerEvents',
          n && `position${I(n)}`,
          i,
          s && 'hiddenLabel',
          r && `size${I(r)}`,
        ],
      };
    return A(a, rt, o);
  },
  lt = v('div', {
    name: 'MuiInputAdornment',
    slot: 'Root',
    overridesResolver: nt,
  })(
    N(({ theme: t }) => ({
      display: 'flex',
      maxHeight: '2em',
      alignItems: 'center',
      whiteSpace: 'nowrap',
      color: (t.vars || t).palette.action.active,
      variants: [
        {
          props: { variant: 'filled' },
          style: {
            [`&.${z.positionStart}&:not(.${z.hiddenLabel})`]:
              { marginTop: 16 },
          },
        },
        {
          props: { position: 'start' },
          style: { marginRight: 8 },
        },
        {
          props: { position: 'end' },
          style: { marginLeft: 8 },
        },
        {
          props: { disablePointerEvents: !0 },
          style: { pointerEvents: 'none' },
        },
      ],
    })),
  ),
  ft = f.forwardRef(function (o, e) {
    const s = y({ props: o, name: 'MuiInputAdornment' }),
      {
        children: n,
        className: r,
        component: i = 'div',
        disablePointerEvents: a = !1,
        disableTypography: c = !1,
        position: d,
        variant: g,
        ...M
      } = s,
      p = H() || {};
    let u = g;
    (g && p.variant, p && !u && (u = p.variant));
    const h = {
        ...s,
        hiddenLabel: p.hiddenLabel,
        size: p.size,
        disablePointerEvents: a,
        position: d,
        variant: u,
      },
      w = it(h);
    return l.jsx(K.Provider, {
      value: null,
      children: l.jsx(lt, {
        as: i,
        ownerState: h,
        className: b(w.root, r),
        ref: e,
        ...M,
        children:
          typeof n == 'string' && !c
            ? l.jsx(O, {
                color: 'textSecondary',
                children: n,
              })
            : l.jsxs(f.Fragment, {
                children: [
                  d === 'start'
                    ? E ||
                      (E = l.jsx('span', {
                        className: 'notranslate',
                        'aria-hidden': !0,
                        children: '​',
                      }))
                    : null,
                  n,
                ],
              }),
      }),
    });
  }),
  vt = j(
    l.jsx('path', {
      d: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5M12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5m0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3',
    }),
  ),
  gt = j(
    l.jsx('path', {
      d: 'M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7M2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2m4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3z',
    }),
  );
export {
  pt as A,
  ut as C,
  ft as I,
  vt as V,
  mt as a,
  gt as b,
};
