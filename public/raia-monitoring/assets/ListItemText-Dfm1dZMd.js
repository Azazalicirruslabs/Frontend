import {
  r as p,
  i as z,
  j as a,
  m as N,
} from './index-C1Nx7B1r.js';
import {
  g as G,
  d as U,
  O as C,
  s as $,
  i as H,
  a9 as J,
  h as K,
  U as W,
  m as Q,
  k as E,
  T as w,
  F as Y,
} from './TextField-Dj_9_nie.js';
function X(e) {
  return G('MuiListItem', e);
}
U('MuiListItem', [
  'root',
  'container',
  'dense',
  'alignItemsFlexStart',
  'divider',
  'gutters',
  'padding',
  'secondaryAction',
]);
function pt(e) {
  return G('MuiListItemButton', e);
}
const Z = U('MuiListItemButton', [
  'root',
  'focusVisible',
  'dense',
  'alignItemsFlexStart',
  'disabled',
  'divider',
  'gutters',
  'selected',
]);
function _(e) {
  return G('MuiListItemSecondaryAction', e);
}
U('MuiListItemSecondaryAction', ['root', 'disableGutters']);
const tt = (e) => {
    const { disableGutters: t, classes: s } = e;
    return H(
      { root: ['root', t && 'disableGutters'] },
      _,
      s,
    );
  },
  et = $('div', {
    name: 'MuiListItemSecondaryAction',
    slot: 'Root',
    overridesResolver: (e, t) => {
      const { ownerState: s } = e;
      return [t.root, s.disableGutters && t.disableGutters];
    },
  })({
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: 'translateY(-50%)',
    variants: [
      {
        props: ({ ownerState: e }) => e.disableGutters,
        style: { right: 0 },
      },
    ],
  }),
  q = p.forwardRef(function (t, s) {
    const o = z({
        props: t,
        name: 'MuiListItemSecondaryAction',
      }),
      { className: n, ...d } = o,
      i = p.useContext(C),
      l = { ...o, disableGutters: i.disableGutters },
      u = tt(l);
    return a.jsx(et, {
      className: N(u.root, n),
      ownerState: l,
      ref: s,
      ...d,
    });
  });
q.muiName = 'ListItemSecondaryAction';
const st = (e, t) => {
    const { ownerState: s } = e;
    return [
      t.root,
      s.dense && t.dense,
      s.alignItems === 'flex-start' &&
        t.alignItemsFlexStart,
      s.divider && t.divider,
      !s.disableGutters && t.gutters,
      !s.disablePadding && t.padding,
      s.hasSecondaryAction && t.secondaryAction,
    ];
  },
  ot = (e) => {
    const {
      alignItems: t,
      classes: s,
      dense: o,
      disableGutters: n,
      disablePadding: d,
      divider: i,
      hasSecondaryAction: l,
    } = e;
    return H(
      {
        root: [
          'root',
          o && 'dense',
          !n && 'gutters',
          !d && 'padding',
          i && 'divider',
          t === 'flex-start' && 'alignItemsFlexStart',
          l && 'secondaryAction',
        ],
        container: ['container'],
      },
      X,
      s,
    );
  },
  nt = $('div', {
    name: 'MuiListItem',
    slot: 'Root',
    overridesResolver: st,
  })(
    Q(({ theme: e }) => ({
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      position: 'relative',
      textDecoration: 'none',
      width: '100%',
      boxSizing: 'border-box',
      textAlign: 'left',
      variants: [
        {
          props: ({ ownerState: t }) => !t.disablePadding,
          style: { paddingTop: 8, paddingBottom: 8 },
        },
        {
          props: ({ ownerState: t }) =>
            !t.disablePadding && t.dense,
          style: { paddingTop: 4, paddingBottom: 4 },
        },
        {
          props: ({ ownerState: t }) =>
            !t.disablePadding && !t.disableGutters,
          style: { paddingLeft: 16, paddingRight: 16 },
        },
        {
          props: ({ ownerState: t }) =>
            !t.disablePadding && !!t.secondaryAction,
          style: { paddingRight: 48 },
        },
        {
          props: ({ ownerState: t }) => !!t.secondaryAction,
          style: {
            [`& > .${Z.root}`]: { paddingRight: 48 },
          },
        },
        {
          props: { alignItems: 'flex-start' },
          style: { alignItems: 'flex-start' },
        },
        {
          props: ({ ownerState: t }) => t.divider,
          style: {
            borderBottom: `1px solid ${(e.vars || e).palette.divider}`,
            backgroundClip: 'padding-box',
          },
        },
        {
          props: ({ ownerState: t }) => t.button,
          style: {
            transition: e.transitions.create(
              'background-color',
              { duration: e.transitions.duration.shortest },
            ),
            '&:hover': {
              textDecoration: 'none',
              backgroundColor: (e.vars || e).palette.action
                .hover,
              '@media (hover: none)': {
                backgroundColor: 'transparent',
              },
            },
          },
        },
        {
          props: ({ ownerState: t }) =>
            t.hasSecondaryAction,
          style: { paddingRight: 48 },
        },
      ],
    })),
  ),
  rt = $('li', { name: 'MuiListItem', slot: 'Container' })({
    position: 'relative',
  }),
  mt = p.forwardRef(function (t, s) {
    const o = z({ props: t, name: 'MuiListItem' }),
      {
        alignItems: n = 'center',
        children: d,
        className: i,
        component: l,
        components: u = {},
        componentsProps: B = {},
        ContainerComponent: S = 'li',
        ContainerProps: { className: k, ...F } = {},
        dense: P = !1,
        disableGutters: f = !1,
        disablePadding: R = !1,
        divider: m = !1,
        secondaryAction: c,
        slotProps: y = {},
        slots: I = {},
        ...h
      } = o,
      A = p.useContext(C),
      b = p.useMemo(
        () => ({
          dense: P || A.dense || !1,
          alignItems: n,
          disableGutters: f,
        }),
        [n, A.dense, P, f],
      ),
      D = p.useRef(null),
      r = p.Children.toArray(d),
      T =
        r.length &&
        J(r[r.length - 1], ['ListItemSecondaryAction']),
      g = {
        ...o,
        alignItems: n,
        dense: b.dense,
        disableGutters: f,
        disablePadding: R,
        divider: m,
        hasSecondaryAction: T,
      },
      O = ot(g),
      V = K(D, s),
      M = I.root || u.Root || nt,
      v = y.root || B.root || {},
      L = { className: N(O.root, v.className, i), ...h };
    let x = l || 'li';
    return T
      ? ((x = !L.component && !l ? 'div' : x),
        S === 'li' &&
          (x === 'li'
            ? (x = 'div')
            : L.component === 'li' &&
              (L.component = 'div')),
        a.jsx(C.Provider, {
          value: b,
          children: a.jsxs(rt, {
            as: S,
            className: N(O.container, k),
            ref: V,
            ownerState: g,
            ...F,
            children: [
              a.jsx(M, {
                ...v,
                ...(!W(M) && {
                  as: x,
                  ownerState: { ...g, ...v.ownerState },
                }),
                ...L,
                children: r,
              }),
              r.pop(),
            ],
          }),
        }))
      : a.jsx(C.Provider, {
          value: b,
          children: a.jsxs(M, {
            ...v,
            as: x,
            ref: V,
            ...(!W(M) && {
              ownerState: { ...g, ...v.ownerState },
            }),
            ...L,
            children: [r, c && a.jsx(q, { children: c })],
          }),
        });
  });
function it(e) {
  return G('MuiListItemText', e);
}
const j = U('MuiListItemText', [
    'root',
    'multiline',
    'dense',
    'inset',
    'primary',
    'secondary',
  ]),
  at = (e) => {
    const {
      classes: t,
      inset: s,
      primary: o,
      secondary: n,
      dense: d,
    } = e;
    return H(
      {
        root: [
          'root',
          s && 'inset',
          d && 'dense',
          o && n && 'multiline',
        ],
        primary: ['primary'],
        secondary: ['secondary'],
      },
      it,
      t,
    );
  },
  dt = $('div', {
    name: 'MuiListItemText',
    slot: 'Root',
    overridesResolver: (e, t) => {
      const { ownerState: s } = e;
      return [
        { [`& .${j.primary}`]: t.primary },
        { [`& .${j.secondary}`]: t.secondary },
        t.root,
        s.inset && t.inset,
        s.primary && s.secondary && t.multiline,
        s.dense && t.dense,
      ];
    },
  })({
    flex: '1 1 auto',
    minWidth: 0,
    marginTop: 4,
    marginBottom: 4,
    [`.${Y.root}:where(& .${j.primary})`]: {
      display: 'block',
    },
    [`.${Y.root}:where(& .${j.secondary})`]: {
      display: 'block',
    },
    variants: [
      {
        props: ({ ownerState: e }) =>
          e.primary && e.secondary,
        style: { marginTop: 6, marginBottom: 6 },
      },
      {
        props: ({ ownerState: e }) => e.inset,
        style: { paddingLeft: 56 },
      },
    ],
  }),
  ut = p.forwardRef(function (t, s) {
    const o = z({ props: t, name: 'MuiListItemText' }),
      {
        children: n,
        className: d,
        disableTypography: i = !1,
        inset: l = !1,
        primary: u,
        primaryTypographyProps: B,
        secondary: S,
        secondaryTypographyProps: k,
        slots: F = {},
        slotProps: P = {},
        ...f
      } = o,
      { dense: R } = p.useContext(C);
    let m = u ?? n,
      c = S;
    const y = {
        ...o,
        disableTypography: i,
        inset: l,
        primary: !!m,
        secondary: !!c,
        dense: R,
      },
      I = at(y),
      h = {
        slots: F,
        slotProps: { primary: B, secondary: k, ...P },
      },
      [A, b] = E('root', {
        className: N(I.root, d),
        elementType: dt,
        externalForwardedProps: { ...h, ...f },
        ownerState: y,
        ref: s,
      }),
      [D, r] = E('primary', {
        className: I.primary,
        elementType: w,
        externalForwardedProps: h,
        ownerState: y,
      }),
      [T, g] = E('secondary', {
        className: I.secondary,
        elementType: w,
        externalForwardedProps: h,
        ownerState: y,
      });
    return (
      m != null &&
        m.type !== w &&
        !i &&
        (m = a.jsx(D, {
          variant: R ? 'body2' : 'body1',
          component:
            r != null && r.variant ? void 0 : 'span',
          ...r,
          children: m,
        })),
      c != null &&
        c.type !== w &&
        !i &&
        (c = a.jsx(T, {
          variant: 'body2',
          color: 'textSecondary',
          ...g,
          children: c,
        })),
      a.jsxs(A, { ...b, children: [m, c] })
    );
  });
export { mt as L, ut as a, j as b, pt as g, Z as l };
