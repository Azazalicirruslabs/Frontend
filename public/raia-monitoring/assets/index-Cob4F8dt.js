import {
  bi as ui,
  r as Z,
  bj as ci,
  t as ar,
  j as T,
  n as re,
  i as pn,
  m as Qe,
  w as Pe,
  v as pi,
  p as fi,
  o as hi,
  x as Wn,
  y as Xn,
  T as di,
  aq as Ee,
  g as sr,
} from './index-C1Nx7B1r.js';
import {
  g as Ke,
  d as Je,
  n as mi,
  K as gi,
  k as An,
  s as xe,
  i as Ze,
  v as ur,
  I as Yn,
  c as le,
  J as yi,
  m as Ce,
  l as Te,
  u as cr,
  e as xi,
  h as pr,
  X as bi,
  a5 as ki,
  a6 as fr,
  j as mt,
  a7 as wi,
  O as gt,
  B as mn,
  Y as Si,
  T as gn,
  L as Ci,
} from './TextField-Dj_9_nie.js';
import {
  g as vi,
  l as yt,
  S as Ii,
  L as Ei,
} from './Storage-DjoiZ9s0.js';
import {
  b as xt,
  L as Pi,
  a as Ti,
} from './ListItemText-Dfm1dZMd.js';
function zi(e, n, t, r, i) {
  const [l, o] = Z.useState(() =>
    i && t ? t(e).matches : r ? r(e).matches : n,
  );
  return (
    ar(() => {
      if (!t) return;
      const a = t(e),
        c = () => {
          o(a.matches);
        };
      return (
        c(),
        a.addEventListener('change', c),
        () => {
          a.removeEventListener('change', c);
        }
      );
    }, [e, t]),
    l
  );
}
const Li = { ...ci },
  hr = Li.useSyncExternalStore;
function Ai(e, n, t, r, i) {
  const l = Z.useCallback(() => n, [n]),
    o = Z.useMemo(() => {
      if (i && t) return () => t(e).matches;
      if (r !== null) {
        const { matches: u } = r(e);
        return () => u;
      }
      return l;
    }, [l, e, r, i, t]),
    [a, c] = Z.useMemo(() => {
      if (t === null) return [l, () => () => {}];
      const u = t(e);
      return [
        () => u.matches,
        (p) => (
          u.addEventListener('change', p),
          () => {
            u.removeEventListener('change', p);
          }
        ),
      ];
    }, [l, t, e]);
  return hr(c, a, o);
}
function dr(e = {}) {
  const { themeId: n } = e;
  return function (r, i = {}) {
    let l = ui();
    l && n && (l = l[n] || l);
    const o =
        typeof window < 'u' &&
        typeof window.matchMedia < 'u',
      {
        defaultMatches: a = !1,
        matchMedia: c = o ? window.matchMedia : null,
        ssrMatchMedia: s = null,
        noSsr: u = !1,
      } = vi({
        name: 'MuiUseMediaQuery',
        props: i,
        theme: l,
      });
    let p = typeof r == 'function' ? r(l) : r;
    return (
      (p = p.replace(/^@media( ?)/m, '')),
      p.includes('print') &&
        console.warn(
          [
            'MUI: You have provided a `print` query to the `useMediaQuery` hook.',
            'Using the print media query to modify print styles can lead to unexpected results.',
            'Consider using the `displayPrint` field in the `sx` prop instead.',
            'More information about `displayPrint` on our docs: https://mui.com/system/display/#display-in-print.',
          ].join(`
`),
        ),
      (hr !== void 0 ? Ai : zi)(p, a, c, s, u)
    );
  };
}
dr();
function Ri(e) {
  return Ke('PrivateSwitchBase', e);
}
Je('PrivateSwitchBase', [
  'root',
  'checked',
  'disabled',
  'input',
  'edgeStart',
  'edgeEnd',
]);
const Mi = (e) => {
    const {
        classes: n,
        checked: t,
        disabled: r,
        edge: i,
      } = e,
      l = {
        root: [
          'root',
          t && 'checked',
          r && 'disabled',
          i && `edge${re(i)}`,
        ],
        input: ['input'],
      };
    return Ze(l, Ri, n);
  },
  Di = xe(ur, { name: 'MuiSwitchBase' })({
    padding: 9,
    borderRadius: '50%',
    variants: [
      {
        props: { edge: 'start', size: 'small' },
        style: { marginLeft: -3 },
      },
      {
        props: ({ edge: e, ownerState: n }) =>
          e === 'start' && n.size !== 'small',
        style: { marginLeft: -12 },
      },
      {
        props: { edge: 'end', size: 'small' },
        style: { marginRight: -3 },
      },
      {
        props: ({ edge: e, ownerState: n }) =>
          e === 'end' && n.size !== 'small',
        style: { marginRight: -12 },
      },
    ],
  }),
  Oi = xe('input', {
    name: 'MuiSwitchBase',
    shouldForwardProp: Yn,
  })({
    cursor: 'inherit',
    position: 'absolute',
    opacity: 0,
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    margin: 0,
    padding: 0,
    zIndex: 1,
  }),
  Fi = Z.forwardRef(function (n, t) {
    const {
        autoFocus: r,
        checked: i,
        checkedIcon: l,
        defaultChecked: o,
        disabled: a,
        disableFocusRipple: c = !1,
        edge: s = !1,
        icon: u,
        id: p,
        inputProps: d,
        inputRef: f,
        name: k,
        onBlur: y,
        onChange: I,
        onFocus: b,
        readOnly: P,
        required: C = !1,
        tabIndex: N,
        type: _,
        value: x,
        slots: R = {},
        slotProps: q = {},
        ...B
      } = n,
      [$, L] = mi({
        controlled: i,
        default: !!o,
        name: 'SwitchBase',
        state: 'checked',
      }),
      v = gi(),
      z = (H) => {
        (b && b(H), v && v.onFocus && v.onFocus(H));
      },
      E = (H) => {
        (y && y(H), v && v.onBlur && v.onBlur(H));
      },
      A = (H) => {
        if (H.nativeEvent.defaultPrevented) return;
        const U = H.target.checked;
        (L(U), I && I(H, U));
      };
    let X = a;
    v && typeof X > 'u' && (X = v.disabled);
    const K = _ === 'checkbox' || _ === 'radio',
      D = {
        ...n,
        checked: $,
        disabled: X,
        disableFocusRipple: c,
        edge: s,
      },
      Y = Mi(D),
      h = { slots: R, slotProps: { input: d, ...q } },
      [ae, he] = An('root', {
        ref: t,
        elementType: Di,
        className: Y.root,
        shouldForwardComponentProp: !0,
        externalForwardedProps: {
          ...h,
          component: 'span',
          ...B,
        },
        getSlotProps: (H) => ({
          ...H,
          onFocus: (U) => {
            var ne;
            ((ne = H.onFocus) == null || ne.call(H, U),
              z(U));
          },
          onBlur: (U) => {
            var ne;
            ((ne = H.onBlur) == null || ne.call(H, U),
              E(U));
          },
        }),
        ownerState: D,
        additionalProps: {
          centerRipple: !0,
          focusRipple: !c,
          disabled: X,
          role: void 0,
          tabIndex: null,
        },
      }),
      [m, se] = An('input', {
        ref: f,
        elementType: Oi,
        className: Y.input,
        externalForwardedProps: h,
        getSlotProps: (H) => ({
          ...H,
          onChange: (U) => {
            var ne;
            ((ne = H.onChange) == null || ne.call(H, U),
              A(U));
          },
        }),
        ownerState: D,
        additionalProps: {
          autoFocus: r,
          checked: i,
          defaultChecked: o,
          disabled: X,
          id: K ? p : void 0,
          name: k,
          readOnly: P,
          required: C,
          tabIndex: N,
          type: _,
          ...(_ === 'checkbox' && x === void 0
            ? {}
            : { value: x }),
        },
      });
    return T.jsxs(ae, {
      ...he,
      children: [T.jsx(m, { ...se }), $ ? l : u],
    });
  }),
  Ni = le(
    T.jsx('path', {
      d: 'M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z',
    }),
  ),
  Bi = le(
    T.jsx('path', {
      d: 'M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
    }),
  ),
  _i = le(
    T.jsx('path', {
      d: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2z',
    }),
  );
function ji(e) {
  return Ke('MuiCheckbox', e);
}
const yn = Je('MuiCheckbox', [
    'root',
    'checked',
    'disabled',
    'indeterminate',
    'colorPrimary',
    'colorSecondary',
    'sizeSmall',
    'sizeMedium',
  ]),
  $i = (e) => {
    const {
        classes: n,
        indeterminate: t,
        color: r,
        size: i,
      } = e,
      l = {
        root: [
          'root',
          t && 'indeterminate',
          `color${re(r)}`,
          `size${re(i)}`,
        ],
      },
      o = Ze(l, ji, n);
    return { ...n, ...o };
  },
  Vi = xe(Fi, {
    shouldForwardProp: (e) => Yn(e) || e === 'classes',
    name: 'MuiCheckbox',
    slot: 'Root',
    overridesResolver: (e, n) => {
      const { ownerState: t } = e;
      return [
        n.root,
        t.indeterminate && n.indeterminate,
        n[`size${re(t.size)}`],
        t.color !== 'default' && n[`color${re(t.color)}`],
      ];
    },
  })(
    Ce(({ theme: e }) => ({
      color: (e.vars || e).palette.text.secondary,
      variants: [
        {
          props: { color: 'default', disableRipple: !1 },
          style: {
            '&:hover': {
              backgroundColor: e.vars
                ? `rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})`
                : Pe(
                    e.palette.action.active,
                    e.palette.action.hoverOpacity,
                  ),
            },
          },
        },
        ...Object.entries(e.palette)
          .filter(Te())
          .map(([n]) => ({
            props: { color: n, disableRipple: !1 },
            style: {
              '&:hover': {
                backgroundColor: e.vars
                  ? `rgba(${e.vars.palette[n].mainChannel} / ${e.vars.palette.action.hoverOpacity})`
                  : Pe(
                      e.palette[n].main,
                      e.palette.action.hoverOpacity,
                    ),
              },
            },
          })),
        ...Object.entries(e.palette)
          .filter(Te())
          .map(([n]) => ({
            props: { color: n },
            style: {
              [`&.${yn.checked}, &.${yn.indeterminate}`]: {
                color: (e.vars || e).palette[n].main,
              },
              [`&.${yn.disabled}`]: {
                color: (e.vars || e).palette.action
                  .disabled,
              },
            },
          })),
        {
          props: { disableRipple: !1 },
          style: {
            '&:hover': {
              '@media (hover: none)': {
                backgroundColor: 'transparent',
              },
            },
          },
        },
      ],
    })),
  ),
  Hi = T.jsx(Bi, {}),
  Ui = T.jsx(Ni, {}),
  qi = T.jsx(_i, {}),
  $u = Z.forwardRef(function (n, t) {
    const r = pn({ props: n, name: 'MuiCheckbox' }),
      {
        checkedIcon: i = Hi,
        color: l = 'primary',
        icon: o = Ui,
        indeterminate: a = !1,
        indeterminateIcon: c = qi,
        inputProps: s,
        size: u = 'medium',
        disableRipple: p = !1,
        className: d,
        slots: f = {},
        slotProps: k = {},
        ...y
      } = r,
      I = a ? c : o,
      b = a ? c : i,
      P = {
        ...r,
        disableRipple: p,
        color: l,
        indeterminate: a,
        size: u,
      },
      C = $i(P),
      N = k.input ?? s,
      [_, x] = An('root', {
        ref: t,
        elementType: Vi,
        className: Qe(C.root, d),
        shouldForwardComponentProp: !0,
        externalForwardedProps: {
          slots: f,
          slotProps: k,
          ...y,
        },
        ownerState: P,
        additionalProps: {
          type: 'checkbox',
          icon: Z.cloneElement(I, {
            fontSize: I.props.fontSize ?? u,
          }),
          checkedIcon: Z.cloneElement(b, {
            fontSize: b.props.fontSize ?? u,
          }),
          disableRipple: p,
          slots: f,
          slotProps: {
            input: yi(typeof N == 'function' ? N(P) : N, {
              'data-indeterminate': a,
            }),
          },
        },
      });
    return T.jsx(_, { ...x, classes: C });
  });
function Wi(e) {
  return Ke('MuiDivider', e);
}
const bt = Je('MuiDivider', [
    'root',
    'absolute',
    'fullWidth',
    'inset',
    'middle',
    'flexItem',
    'light',
    'vertical',
    'withChildren',
    'withChildrenVertical',
    'textAlignRight',
    'textAlignLeft',
    'wrapper',
    'wrapperVertical',
  ]),
  Xi = (e) => {
    const {
      absolute: n,
      children: t,
      classes: r,
      flexItem: i,
      light: l,
      orientation: o,
      textAlign: a,
      variant: c,
    } = e;
    return Ze(
      {
        root: [
          'root',
          n && 'absolute',
          c,
          l && 'light',
          o === 'vertical' && 'vertical',
          i && 'flexItem',
          t && 'withChildren',
          t && o === 'vertical' && 'withChildrenVertical',
          a === 'right' &&
            o !== 'vertical' &&
            'textAlignRight',
          a === 'left' &&
            o !== 'vertical' &&
            'textAlignLeft',
        ],
        wrapper: [
          'wrapper',
          o === 'vertical' && 'wrapperVertical',
        ],
      },
      Wi,
      r,
    );
  },
  Yi = xe('div', {
    name: 'MuiDivider',
    slot: 'Root',
    overridesResolver: (e, n) => {
      const { ownerState: t } = e;
      return [
        n.root,
        t.absolute && n.absolute,
        n[t.variant],
        t.light && n.light,
        t.orientation === 'vertical' && n.vertical,
        t.flexItem && n.flexItem,
        t.children && n.withChildren,
        t.children &&
          t.orientation === 'vertical' &&
          n.withChildrenVertical,
        t.textAlign === 'right' &&
          t.orientation !== 'vertical' &&
          n.textAlignRight,
        t.textAlign === 'left' &&
          t.orientation !== 'vertical' &&
          n.textAlignLeft,
      ];
    },
  })(
    Ce(({ theme: e }) => ({
      margin: 0,
      flexShrink: 0,
      borderWidth: 0,
      borderStyle: 'solid',
      borderColor: (e.vars || e).palette.divider,
      borderBottomWidth: 'thin',
      variants: [
        {
          props: { absolute: !0 },
          style: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
          },
        },
        {
          props: { light: !0 },
          style: {
            borderColor: e.vars
              ? `rgba(${e.vars.palette.dividerChannel} / 0.08)`
              : Pe(e.palette.divider, 0.08),
          },
        },
        {
          props: { variant: 'inset' },
          style: { marginLeft: 72 },
        },
        {
          props: {
            variant: 'middle',
            orientation: 'horizontal',
          },
          style: {
            marginLeft: e.spacing(2),
            marginRight: e.spacing(2),
          },
        },
        {
          props: {
            variant: 'middle',
            orientation: 'vertical',
          },
          style: {
            marginTop: e.spacing(1),
            marginBottom: e.spacing(1),
          },
        },
        {
          props: { orientation: 'vertical' },
          style: {
            height: '100%',
            borderBottomWidth: 0,
            borderRightWidth: 'thin',
          },
        },
        {
          props: { flexItem: !0 },
          style: { alignSelf: 'stretch', height: 'auto' },
        },
        {
          props: ({ ownerState: n }) => !!n.children,
          style: {
            display: 'flex',
            textAlign: 'center',
            border: 0,
            borderTopStyle: 'solid',
            borderLeftStyle: 'solid',
            '&::before, &::after': {
              content: '""',
              alignSelf: 'center',
            },
          },
        },
        {
          props: ({ ownerState: n }) =>
            n.children && n.orientation !== 'vertical',
          style: {
            '&::before, &::after': {
              width: '100%',
              borderTop: `thin solid ${(e.vars || e).palette.divider}`,
              borderTopStyle: 'inherit',
            },
          },
        },
        {
          props: ({ ownerState: n }) =>
            n.orientation === 'vertical' && n.children,
          style: {
            flexDirection: 'column',
            '&::before, &::after': {
              height: '100%',
              borderLeft: `thin solid ${(e.vars || e).palette.divider}`,
              borderLeftStyle: 'inherit',
            },
          },
        },
        {
          props: ({ ownerState: n }) =>
            n.textAlign === 'right' &&
            n.orientation !== 'vertical',
          style: {
            '&::before': { width: '90%' },
            '&::after': { width: '10%' },
          },
        },
        {
          props: ({ ownerState: n }) =>
            n.textAlign === 'left' &&
            n.orientation !== 'vertical',
          style: {
            '&::before': { width: '10%' },
            '&::after': { width: '90%' },
          },
        },
      ],
    })),
  ),
  Qi = xe('span', {
    name: 'MuiDivider',
    slot: 'Wrapper',
    overridesResolver: (e, n) => {
      const { ownerState: t } = e;
      return [
        n.wrapper,
        t.orientation === 'vertical' && n.wrapperVertical,
      ];
    },
  })(
    Ce(({ theme: e }) => ({
      display: 'inline-block',
      paddingLeft: `calc(${e.spacing(1)} * 1.2)`,
      paddingRight: `calc(${e.spacing(1)} * 1.2)`,
      whiteSpace: 'nowrap',
      variants: [
        {
          props: { orientation: 'vertical' },
          style: {
            paddingTop: `calc(${e.spacing(1)} * 1.2)`,
            paddingBottom: `calc(${e.spacing(1)} * 1.2)`,
          },
        },
      ],
    })),
  ),
  kt = Z.forwardRef(function (n, t) {
    const r = pn({ props: n, name: 'MuiDivider' }),
      {
        absolute: i = !1,
        children: l,
        className: o,
        orientation: a = 'horizontal',
        component: c = l || a === 'vertical' ? 'div' : 'hr',
        flexItem: s = !1,
        light: u = !1,
        role: p = c !== 'hr' ? 'separator' : void 0,
        textAlign: d = 'center',
        variant: f = 'fullWidth',
        ...k
      } = r,
      y = {
        ...r,
        absolute: i,
        component: c,
        flexItem: s,
        light: u,
        orientation: a,
        role: p,
        textAlign: d,
        variant: f,
      },
      I = Xi(y);
    return T.jsx(Yi, {
      as: c,
      className: Qe(I.root, o),
      role: p,
      ref: t,
      ownerState: y,
      'aria-orientation':
        p === 'separator' &&
        (c !== 'hr' || a === 'vertical')
          ? a
          : void 0,
      ...k,
      children: l
        ? T.jsx(Qi, {
            className: I.wrapper,
            ownerState: y,
            children: l,
          })
        : null,
    });
  });
kt && (kt.muiSkipListHighlight = !0);
function Gi(e, n, t) {
  const r = n.getBoundingClientRect(),
    i = t && t.getBoundingClientRect(),
    l = fr(n);
  let o;
  if (n.fakeTransform) o = n.fakeTransform;
  else {
    const s = l.getComputedStyle(n);
    o =
      s.getPropertyValue('-webkit-transform') ||
      s.getPropertyValue('transform');
  }
  let a = 0,
    c = 0;
  if (o && o !== 'none' && typeof o == 'string') {
    const s = o.split('(')[1].split(')')[0].split(',');
    ((a = parseInt(s[4], 10)), (c = parseInt(s[5], 10)));
  }
  return e === 'left'
    ? i
      ? `translateX(${i.right + a - r.left}px)`
      : `translateX(${l.innerWidth + a - r.left}px)`
    : e === 'right'
      ? i
        ? `translateX(-${r.right - i.left - a}px)`
        : `translateX(-${r.left + r.width - a}px)`
      : e === 'up'
        ? i
          ? `translateY(${i.bottom + c - r.top}px)`
          : `translateY(${l.innerHeight + c - r.top}px)`
        : i
          ? `translateY(-${r.top - i.top + r.height - c}px)`
          : `translateY(-${r.top + r.height - c}px)`;
}
function Ki(e) {
  return typeof e == 'function' ? e() : e;
}
function rn(e, n, t) {
  const r = Ki(t),
    i = Gi(e, n, r);
  i &&
    ((n.style.webkitTransform = i),
    (n.style.transform = i));
}
const wt = Z.forwardRef(function (n, t) {
  const r = cr(),
    i = {
      enter: r.transitions.easing.easeOut,
      exit: r.transitions.easing.sharp,
    },
    l = {
      enter: r.transitions.duration.enteringScreen,
      exit: r.transitions.duration.leavingScreen,
    },
    {
      addEndListener: o,
      appear: a = !0,
      children: c,
      container: s,
      direction: u = 'down',
      easing: p = i,
      in: d,
      onEnter: f,
      onEntered: k,
      onEntering: y,
      onExit: I,
      onExited: b,
      onExiting: P,
      style: C,
      timeout: N = l,
      TransitionComponent: _ = xi,
      ...x
    } = n,
    R = Z.useRef(null),
    q = pr(bi(c), R, t),
    B = (D) => (Y) => {
      D && (Y === void 0 ? D(R.current) : D(R.current, Y));
    },
    $ = B((D, Y) => {
      (rn(u, D, s), wi(D), f && f(D, Y));
    }),
    L = B((D, Y) => {
      const h = mt(
        { timeout: N, style: C, easing: p },
        { mode: 'enter' },
      );
      ((D.style.webkitTransition = r.transitions.create(
        '-webkit-transform',
        { ...h },
      )),
        (D.style.transition = r.transitions.create(
          'transform',
          { ...h },
        )),
        (D.style.webkitTransform = 'none'),
        (D.style.transform = 'none'),
        y && y(D, Y));
    }),
    v = B(k),
    z = B(P),
    E = B((D) => {
      const Y = mt(
        { timeout: N, style: C, easing: p },
        { mode: 'exit' },
      );
      ((D.style.webkitTransition = r.transitions.create(
        '-webkit-transform',
        Y,
      )),
        (D.style.transition = r.transitions.create(
          'transform',
          Y,
        )),
        rn(u, D, s),
        I && I(D));
    }),
    A = B((D) => {
      ((D.style.webkitTransition = ''),
        (D.style.transition = ''),
        b && b(D));
    }),
    X = (D) => {
      o && o(R.current, D);
    },
    K = Z.useCallback(() => {
      R.current && rn(u, R.current, s);
    }, [u, s]);
  return (
    Z.useEffect(() => {
      if (d || u === 'down' || u === 'right') return;
      const D = ki(() => {
          R.current && rn(u, R.current, s);
        }),
        Y = fr(R.current);
      return (
        Y.addEventListener('resize', D),
        () => {
          (D.clear(), Y.removeEventListener('resize', D));
        }
      );
    }, [u, d, s]),
    Z.useEffect(() => {
      d || K();
    }, [d, K]),
    T.jsx(_, {
      nodeRef: R,
      onEnter: $,
      onEntered: v,
      onEntering: L,
      onExit: E,
      onExited: A,
      onExiting: z,
      addEndListener: X,
      appear: a,
      in: d,
      timeout: N,
      ...x,
      children: (D, { ownerState: Y, ...h }) =>
        Z.cloneElement(c, {
          ref: q,
          style: {
            visibility:
              D === 'exited' && !d ? 'hidden' : void 0,
            ...C,
            ...c.props.style,
          },
          ...h,
        }),
    })
  );
});
function Ji(e) {
  return Ke('MuiLinearProgress', e);
}
Je('MuiLinearProgress', [
  'root',
  'colorPrimary',
  'colorSecondary',
  'determinate',
  'indeterminate',
  'buffer',
  'query',
  'dashed',
  'dashedColorPrimary',
  'dashedColorSecondary',
  'bar',
  'bar1',
  'bar2',
  'barColorPrimary',
  'barColorSecondary',
  'bar1Indeterminate',
  'bar1Determinate',
  'bar1Buffer',
  'bar2Indeterminate',
  'bar2Buffer',
]);
const Rn = 4,
  Mn = Xn`
  0% {
    left: -35%;
    right: 100%;
  }

  60% {
    left: 100%;
    right: -90%;
  }

  100% {
    left: 100%;
    right: -90%;
  }
`,
  Zi =
    typeof Mn != 'string'
      ? Wn`
        animation: ${Mn} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
      `
      : null,
  Dn = Xn`
  0% {
    left: -200%;
    right: 100%;
  }

  60% {
    left: 107%;
    right: -8%;
  }

  100% {
    left: 107%;
    right: -8%;
  }
`,
  el =
    typeof Dn != 'string'
      ? Wn`
        animation: ${Dn} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
      `
      : null,
  On = Xn`
  0% {
    opacity: 1;
    background-position: 0 -23px;
  }

  60% {
    opacity: 0;
    background-position: 0 -23px;
  }

  100% {
    opacity: 1;
    background-position: -200px -23px;
  }
`,
  nl =
    typeof On != 'string'
      ? Wn`
        animation: ${On} 3s infinite linear;
      `
      : null,
  tl = (e) => {
    const { classes: n, variant: t, color: r } = e,
      i = {
        root: ['root', `color${re(r)}`, t],
        dashed: ['dashed', `dashedColor${re(r)}`],
        bar1: [
          'bar',
          'bar1',
          `barColor${re(r)}`,
          (t === 'indeterminate' || t === 'query') &&
            'bar1Indeterminate',
          t === 'determinate' && 'bar1Determinate',
          t === 'buffer' && 'bar1Buffer',
        ],
        bar2: [
          'bar',
          'bar2',
          t !== 'buffer' && `barColor${re(r)}`,
          t === 'buffer' && `color${re(r)}`,
          (t === 'indeterminate' || t === 'query') &&
            'bar2Indeterminate',
          t === 'buffer' && 'bar2Buffer',
        ],
      };
    return Ze(i, Ji, n);
  },
  Qn = (e, n) =>
    e.vars
      ? e.vars.palette.LinearProgress[`${n}Bg`]
      : e.palette.mode === 'light'
        ? fi(e.palette[n].main, 0.62)
        : hi(e.palette[n].main, 0.5),
  rl = xe('span', {
    name: 'MuiLinearProgress',
    slot: 'Root',
    overridesResolver: (e, n) => {
      const { ownerState: t } = e;
      return [
        n.root,
        n[`color${re(t.color)}`],
        n[t.variant],
      ];
    },
  })(
    Ce(({ theme: e }) => ({
      position: 'relative',
      overflow: 'hidden',
      display: 'block',
      height: 4,
      zIndex: 0,
      '@media print': { colorAdjust: 'exact' },
      variants: [
        ...Object.entries(e.palette)
          .filter(Te())
          .map(([n]) => ({
            props: { color: n },
            style: { backgroundColor: Qn(e, n) },
          })),
        {
          props: ({ ownerState: n }) =>
            n.color === 'inherit' && n.variant !== 'buffer',
          style: {
            '&::before': {
              content: '""',
              position: 'absolute',
              left: 0,
              top: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'currentColor',
              opacity: 0.3,
            },
          },
        },
        {
          props: { variant: 'buffer' },
          style: { backgroundColor: 'transparent' },
        },
        {
          props: { variant: 'query' },
          style: { transform: 'rotate(180deg)' },
        },
      ],
    })),
  ),
  il = xe('span', {
    name: 'MuiLinearProgress',
    slot: 'Dashed',
    overridesResolver: (e, n) => {
      const { ownerState: t } = e;
      return [n.dashed, n[`dashedColor${re(t.color)}`]];
    },
  })(
    Ce(({ theme: e }) => ({
      position: 'absolute',
      marginTop: 0,
      height: '100%',
      width: '100%',
      backgroundSize: '10px 10px',
      backgroundPosition: '0 -23px',
      variants: [
        {
          props: { color: 'inherit' },
          style: {
            opacity: 0.3,
            backgroundImage:
              'radial-gradient(currentColor 0%, currentColor 16%, transparent 42%)',
          },
        },
        ...Object.entries(e.palette)
          .filter(Te())
          .map(([n]) => {
            const t = Qn(e, n);
            return {
              props: { color: n },
              style: {
                backgroundImage: `radial-gradient(${t} 0%, ${t} 16%, transparent 42%)`,
              },
            };
          }),
      ],
    })),
    nl || { animation: `${On} 3s infinite linear` },
  ),
  ll = xe('span', {
    name: 'MuiLinearProgress',
    slot: 'Bar1',
    overridesResolver: (e, n) => {
      const { ownerState: t } = e;
      return [
        n.bar,
        n.bar1,
        n[`barColor${re(t.color)}`],
        (t.variant === 'indeterminate' ||
          t.variant === 'query') &&
          n.bar1Indeterminate,
        t.variant === 'determinate' && n.bar1Determinate,
        t.variant === 'buffer' && n.bar1Buffer,
      ];
    },
  })(
    Ce(({ theme: e }) => ({
      width: '100%',
      position: 'absolute',
      left: 0,
      bottom: 0,
      top: 0,
      transition: 'transform 0.2s linear',
      transformOrigin: 'left',
      variants: [
        {
          props: { color: 'inherit' },
          style: { backgroundColor: 'currentColor' },
        },
        ...Object.entries(e.palette)
          .filter(Te())
          .map(([n]) => ({
            props: { color: n },
            style: {
              backgroundColor: (e.vars || e).palette[n]
                .main,
            },
          })),
        {
          props: { variant: 'determinate' },
          style: { transition: `transform .${Rn}s linear` },
        },
        {
          props: { variant: 'buffer' },
          style: {
            zIndex: 1,
            transition: `transform .${Rn}s linear`,
          },
        },
        {
          props: ({ ownerState: n }) =>
            n.variant === 'indeterminate' ||
            n.variant === 'query',
          style: { width: 'auto' },
        },
        {
          props: ({ ownerState: n }) =>
            n.variant === 'indeterminate' ||
            n.variant === 'query',
          style: Zi || {
            animation: `${Mn} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite`,
          },
        },
      ],
    })),
  ),
  ol = xe('span', {
    name: 'MuiLinearProgress',
    slot: 'Bar2',
    overridesResolver: (e, n) => {
      const { ownerState: t } = e;
      return [
        n.bar,
        n.bar2,
        n[`barColor${re(t.color)}`],
        (t.variant === 'indeterminate' ||
          t.variant === 'query') &&
          n.bar2Indeterminate,
        t.variant === 'buffer' && n.bar2Buffer,
      ];
    },
  })(
    Ce(({ theme: e }) => ({
      width: '100%',
      position: 'absolute',
      left: 0,
      bottom: 0,
      top: 0,
      transition: 'transform 0.2s linear',
      transformOrigin: 'left',
      variants: [
        ...Object.entries(e.palette)
          .filter(Te())
          .map(([n]) => ({
            props: { color: n },
            style: {
              '--LinearProgressBar2-barColor': (e.vars || e)
                .palette[n].main,
            },
          })),
        {
          props: ({ ownerState: n }) =>
            n.variant !== 'buffer' && n.color !== 'inherit',
          style: {
            backgroundColor:
              'var(--LinearProgressBar2-barColor, currentColor)',
          },
        },
        {
          props: ({ ownerState: n }) =>
            n.variant !== 'buffer' && n.color === 'inherit',
          style: { backgroundColor: 'currentColor' },
        },
        {
          props: { color: 'inherit' },
          style: { opacity: 0.3 },
        },
        ...Object.entries(e.palette)
          .filter(Te())
          .map(([n]) => ({
            props: { color: n, variant: 'buffer' },
            style: {
              backgroundColor: Qn(e, n),
              transition: `transform .${Rn}s linear`,
            },
          })),
        {
          props: ({ ownerState: n }) =>
            n.variant === 'indeterminate' ||
            n.variant === 'query',
          style: { width: 'auto' },
        },
        {
          props: ({ ownerState: n }) =>
            n.variant === 'indeterminate' ||
            n.variant === 'query',
          style: el || {
            animation: `${Dn} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite`,
          },
        },
      ],
    })),
  ),
  al = Z.forwardRef(function (n, t) {
    const r = pn({ props: n, name: 'MuiLinearProgress' }),
      {
        className: i,
        color: l = 'primary',
        value: o,
        valueBuffer: a,
        variant: c = 'indeterminate',
        ...s
      } = r,
      u = { ...r, color: l, variant: c },
      p = tl(u),
      d = pi(),
      f = {},
      k = { bar1: {}, bar2: {} };
    if (
      (c === 'determinate' || c === 'buffer') &&
      o !== void 0
    ) {
      ((f['aria-valuenow'] = Math.round(o)),
        (f['aria-valuemin'] = 0),
        (f['aria-valuemax'] = 100));
      let y = o - 100;
      (d && (y = -y),
        (k.bar1.transform = `translateX(${y}%)`));
    }
    if (c === 'buffer' && a !== void 0) {
      let y = (a || 0) - 100;
      (d && (y = -y),
        (k.bar2.transform = `translateX(${y}%)`));
    }
    return T.jsxs(rl, {
      className: Qe(p.root, i),
      ownerState: u,
      role: 'progressbar',
      ...f,
      ref: t,
      ...s,
      children: [
        c === 'buffer'
          ? T.jsx(il, {
              className: p.dashed,
              ownerState: u,
            })
          : null,
        T.jsx(ll, {
          className: p.bar1,
          ownerState: u,
          style: k.bar1,
        }),
        c === 'determinate'
          ? null
          : T.jsx(ol, {
              className: p.bar2,
              ownerState: u,
              style: k.bar2,
            }),
      ],
    });
  });
function sl(e) {
  return Ke('MuiMenuItem', e);
}
const $e = Je('MuiMenuItem', [
    'root',
    'focusVisible',
    'dense',
    'disabled',
    'divider',
    'gutters',
    'selected',
  ]),
  ul = (e, n) => {
    const { ownerState: t } = e;
    return [
      n.root,
      t.dense && n.dense,
      t.divider && n.divider,
      !t.disableGutters && n.gutters,
    ];
  },
  cl = (e) => {
    const {
        disabled: n,
        dense: t,
        divider: r,
        disableGutters: i,
        selected: l,
        classes: o,
      } = e,
      c = Ze(
        {
          root: [
            'root',
            t && 'dense',
            n && 'disabled',
            !i && 'gutters',
            r && 'divider',
            l && 'selected',
          ],
        },
        sl,
        o,
      );
    return { ...o, ...c };
  },
  pl = xe(ur, {
    shouldForwardProp: (e) => Yn(e) || e === 'classes',
    name: 'MuiMenuItem',
    slot: 'Root',
    overridesResolver: ul,
  })(
    Ce(({ theme: e }) => ({
      ...e.typography.body1,
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      position: 'relative',
      textDecoration: 'none',
      minHeight: 48,
      paddingTop: 6,
      paddingBottom: 6,
      boxSizing: 'border-box',
      whiteSpace: 'nowrap',
      '&:hover': {
        textDecoration: 'none',
        backgroundColor: (e.vars || e).palette.action.hover,
        '@media (hover: none)': {
          backgroundColor: 'transparent',
        },
      },
      [`&.${$e.selected}`]: {
        backgroundColor: e.vars
          ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})`
          : Pe(
              e.palette.primary.main,
              e.palette.action.selectedOpacity,
            ),
        [`&.${$e.focusVisible}`]: {
          backgroundColor: e.vars
            ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))`
            : Pe(
                e.palette.primary.main,
                e.palette.action.selectedOpacity +
                  e.palette.action.focusOpacity,
              ),
        },
      },
      [`&.${$e.selected}:hover`]: {
        backgroundColor: e.vars
          ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.hoverOpacity}))`
          : Pe(
              e.palette.primary.main,
              e.palette.action.selectedOpacity +
                e.palette.action.hoverOpacity,
            ),
        '@media (hover: none)': {
          backgroundColor: e.vars
            ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})`
            : Pe(
                e.palette.primary.main,
                e.palette.action.selectedOpacity,
              ),
        },
      },
      [`&.${$e.focusVisible}`]: {
        backgroundColor: (e.vars || e).palette.action.focus,
      },
      [`&.${$e.disabled}`]: {
        opacity: (e.vars || e).palette.action
          .disabledOpacity,
      },
      [`& + .${bt.root}`]: {
        marginTop: e.spacing(1),
        marginBottom: e.spacing(1),
      },
      [`& + .${bt.inset}`]: { marginLeft: 52 },
      [`& .${xt.root}`]: { marginTop: 0, marginBottom: 0 },
      [`& .${xt.inset}`]: { paddingLeft: 36 },
      [`& .${yt.root}`]: { minWidth: 36 },
      variants: [
        {
          props: ({ ownerState: n }) => !n.disableGutters,
          style: { paddingLeft: 16, paddingRight: 16 },
        },
        {
          props: ({ ownerState: n }) => n.divider,
          style: {
            borderBottom: `1px solid ${(e.vars || e).palette.divider}`,
            backgroundClip: 'padding-box',
          },
        },
        {
          props: ({ ownerState: n }) => !n.dense,
          style: {
            [e.breakpoints.up('sm')]: { minHeight: 'auto' },
          },
        },
        {
          props: ({ ownerState: n }) => n.dense,
          style: {
            minHeight: 32,
            paddingTop: 4,
            paddingBottom: 4,
            ...e.typography.body2,
            [`& .${yt.root} svg`]: { fontSize: '1.25rem' },
          },
        },
      ],
    })),
  ),
  Vu = Z.forwardRef(function (n, t) {
    const r = pn({ props: n, name: 'MuiMenuItem' }),
      {
        autoFocus: i = !1,
        component: l = 'li',
        dense: o = !1,
        divider: a = !1,
        disableGutters: c = !1,
        focusVisibleClassName: s,
        role: u = 'menuitem',
        tabIndex: p,
        className: d,
        ...f
      } = r,
      k = Z.useContext(gt),
      y = Z.useMemo(
        () => ({
          dense: o || k.dense || !1,
          disableGutters: c,
        }),
        [k.dense, o, c],
      ),
      I = Z.useRef(null);
    ar(() => {
      i && I.current && I.current.focus();
    }, [i]);
    const b = {
        ...r,
        dense: y.dense,
        divider: a,
        disableGutters: c,
      },
      P = cl(r),
      C = pr(I, t);
    let N;
    return (
      r.disabled || (N = p !== void 0 ? p : -1),
      T.jsx(gt.Provider, {
        value: y,
        children: T.jsx(pl, {
          ref: C,
          role: u,
          tabIndex: N,
          component: l,
          focusVisibleClassName: Qe(P.focusVisible, s),
          className: Qe(P.root, d),
          ...f,
          ownerState: b,
          classes: P,
        }),
      })
    );
  }),
  Hu = dr({ themeId: di }),
  Uu = le(T.jsx('path', { d: 'm7 10 5 5 5-5z' })),
  qu = le(T.jsx('path', { d: 'm7 14 5-5 5 5z' })),
  mr = le(
    T.jsx('path', {
      d: 'M15 4v2h3v12h-3v2h5V4zM4 20h5v-2H6V6h3V4H4z',
    }),
  ),
  fl = le(
    T.jsx('path', {
      d: 'M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41z',
    }),
  ),
  hl = le([
    T.jsx(
      'path',
      {
        d: 'M21 8c-1.45 0-2.26 1.44-1.93 2.51l-3.55 3.56c-.3-.09-.74-.09-1.04 0l-2.55-2.55C12.27 10.45 11.46 9 10 9c-1.45 0-2.27 1.44-1.93 2.52l-4.56 4.55C2.44 15.74 1 16.55 1 18c0 1.1.9 2 2 2 1.45 0 2.26-1.44 1.93-2.51l4.55-4.56c.3.09.74.09 1.04 0l2.55 2.55C12.73 16.55 13.54 18 15 18c1.45 0 2.27-1.44 1.93-2.52l3.56-3.55c1.07.33 2.51-.48 2.51-1.93 0-1.1-.9-2-2-2',
      },
      '0',
    ),
    T.jsx(
      'path',
      {
        d: 'm15 9 .94-2.07L18 6l-2.06-.93L15 3l-.92 2.07L12 6l2.08.93zM3.5 11 4 9l2-.5L4 8l-.5-2L3 8l-2 .5L3 9z',
      },
      '1',
    ),
  ]),
  dl = le(
    T.jsx('path', {
      d: 'M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7',
    }),
  ),
  ml = le(
    T.jsx('path', {
      d: 'M15 9H9v6h6zm-2 4h-2v-2h2zm8-2V9h-2V7c0-1.1-.9-2-2-2h-2V3h-2v2h-2V3H9v2H7c-1.1 0-2 .9-2 2v2H3v2h2v2H3v2h2v2c0 1.1.9 2 2 2h2v2h2v-2h2v2h2v-2h2c1.1 0 2-.9 2-2v-2h2v-2h-2v-2zm-4 6H7V7h10z',
    }),
  ),
  gr = le(
    T.jsx('path', {
      d: 'M15.5 13.5c0 2-2.5 3.5-2.5 5h-2c0-1.5-2.5-3-2.5-5 0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5m-2.5 6h-2V21h2zm6-6.5c0 1.68-.59 3.21-1.58 4.42l1.42 1.42C20.18 17.27 21 15.23 21 13c0-2.74-1.23-5.19-3.16-6.84l-1.42 1.42C17.99 8.86 19 10.82 19 13m-3-8-4-4v3c-4.97 0-9 4.03-9 9 0 2.23.82 4.27 2.16 5.84l1.42-1.42C5.59 16.21 5 14.68 5 13c0-3.86 3.14-7 7-7v3z',
    }),
  ),
  yr = le(
    T.jsx('path', {
      d: 'M12 14.67 3.41 6.09 2 7.5l8.5 8.5H4v2h16v-2h-6.5l5.15-5.15c.26.1.55.15.85.15 1.38 0 2.5-1.12 2.5-2.5S20.88 6 19.5 6 17 7.12 17 8.5c0 .35.07.67.2.97z',
    }),
  ),
  xr = le(
    T.jsx('path', {
      d: 'M19.88 18.47c.44-.7.7-1.51.7-2.39 0-2.49-2.01-4.5-4.5-4.5s-4.5 2.01-4.5 4.5 2.01 4.5 4.49 4.5c.88 0 1.7-.26 2.39-.7L21.58 23 23 21.58zm-3.8.11c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5m-.36-8.5c-.74.02-1.45.18-2.1.45l-.55-.83-3.8 6.18-3.01-3.52-3.63 5.81L1 17l5-8 3 3.5L13 6zm2.59.5c-.64-.28-1.33-.45-2.05-.49L21.38 2 23 3.18z',
    }),
  ),
  Wu = le(
    T.jsx('path', {
      d: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8zm4 18H6V4h7v5h5zM8 15.01l1.41 1.41L11 14.84V19h2v-4.16l1.59 1.59L16 15.01 12.01 11z',
    }),
  ),
  gl = {
    recordCount: 'vast amounts of',
    mainFeatures: [
      'complex variables',
      'interconnected attributes',
    ],
    targetVariable: 'key outcomes',
  },
  St = [
    T.jsx(ml, {}),
    T.jsx(yr, {}),
    T.jsx(gr, {}),
    T.jsx(xr, {}),
    T.jsx(mr, {}),
  ],
  Xu = ({ datasetInfo: e = gl }) => {
    const n = cr(),
      [t, r] = Ee.useState(0),
      [i, l] = Ee.useState(0),
      o = Ee.useMemo(
        () => [
          {
            icon: T.jsx(mr, { color: 'primary' }),
            text: `Ingesting and structuring ${e.recordCount} data points.`,
          },
          {
            icon: T.jsx(xr, { color: 'secondary' }),
            text: 'Performing deep-dive statistical analysis and pattern recognition.',
          },
          {
            icon: T.jsx(gr, { color: 'info' }),
            text: `Training advanced machine learning models for ${e.targetVariable} prediction.`,
          },
          {
            icon: T.jsx(dl, { color: 'success' }),
            text: `Uncovering latent correlations between ${e.mainFeatures[0]} and ${e.mainFeatures[1]}.`,
          },
          {
            icon: T.jsx(yr, { color: 'warning' }),
            text: 'Validating model integrity and ensuring robust performance.',
          },
          {
            icon: T.jsx(fl, { color: 'error' }),
            text: 'Calibrating parameters for optimal predictive accuracy.',
          },
          {
            icon: T.jsx(hl, { color: 'primary' }),
            text: 'Synthesizing actionable insights from complex data structures.',
          },
        ],
        [e],
      );
    (Ee.useEffect(() => {
      const s = setInterval(() => {
        r((u) => (u + 1) % o.length);
      }, 4500);
      return () => clearInterval(s);
    }, [o]),
      Ee.useEffect(() => {
        const s = setInterval(() => {
          l((u) => (u + 1) % St.length);
        }, 2500);
        return () => clearInterval(s);
      }, []));
    const a = o[t],
      c = St[i];
    return T.jsx(mn, {
      sx: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '75vh',
        p: { xs: 2, sm: 4 },
        bgcolor: 'transparent',
        color: n.palette.text.primary,
        borderRadius: n.shape.borderRadius,
        boxShadow: n.shadows[6],
        mx: 'auto',
        my: { xs: 2, md: 4 },
        textAlign: 'center',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1,
        background: `linear-gradient(135deg, ${n.palette.primary.dark} 0%, ${n.palette.secondary.dark} 100%)`,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `repeating-linear-gradient(
                        45deg,
                        rgba(255,255,255,0.02) 0px,
                        rgba(255,255,255,0.02) 2px,
                        transparent 2px,
                        transparent 20px
                    ),
                    repeating-linear-gradient(
                        -45deg,
                        rgba(255,255,255,0.02) 0px,
                        rgba(255,255,255,0.02) 2px,
                        transparent 2px,
                        transparent 20px
                    )`,
          opacity: 0.8,
          zIndex: -1,
        },
      },
      children: T.jsx(Si, {
        in: !0,
        timeout: 1e3,
        children: T.jsxs(Ii, {
          spacing: 3,
          alignItems: 'center',
          sx: { width: '100%', zIndex: 2 },
          children: [
            T.jsx(mn, {
              sx: {
                position: 'relative',
                width: 120,
                height: 120,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                boxShadow: `0 0 15px ${n.palette.info.main}, 0 0 30px ${n.palette.info.dark}`,
                transition: 'box-shadow 0.5s ease-in-out',
              },
              children: T.jsx(
                wt,
                {
                  direction: 'down',
                  in: !0,
                  timeout: 500,
                  appear: !1,
                  children: Ee.cloneElement(c, {
                    sx: {
                      fontSize: 90,
                      color: n.palette.info.light,
                    },
                  }),
                },
                i,
              ),
            }),
            T.jsx(gn, {
              variant: 'h4',
              component: 'h2',
              sx: {
                fontWeight: 700,
                color: n.palette.common.white,
                mt: 3,
                textShadow: `0 0 8px ${n.palette.info.main}`,
              },
              children: 'RAIA Initiating Deep Analysis...',
            }),
            T.jsx(al, {
              sx: {
                width: '80%',
                height: 10,
                borderRadius: 5,
                bgcolor: 'rgba(255,255,255,0.1)',
                '& .MuiLinearProgress-bar': {
                  bgcolor: n.palette.success.light,
                  transition: 'transform 0.5s linear',
                },
              },
            }),
            T.jsx(mn, {
              sx: {
                minHeight: 140,
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                justifyContent: 'center',
                py: 2,
              },
              children: T.jsx(Ci, {
                dense: !0,
                disablePadding: !0,
                sx: { width: '80%' },
                children: T.jsx(
                  wt,
                  {
                    direction: 'up',
                    in: !0,
                    timeout: 600,
                    appear: !1,
                    children: T.jsxs(Pi, {
                      sx: { py: 1 },
                      children: [
                        T.jsxs(Ei, {
                          sx: {
                            minWidth: 45,
                            color: a.icon.props.color
                              ? n.palette[
                                  a.icon.props.color
                                ].light
                              : n.palette.info.light,
                          },
                          children: [
                            Ee.cloneElement(a.icon, {
                              sx: { fontSize: 28 },
                            }),
                            ' ',
                          ],
                        }),
                        T.jsx(Ti, {
                          primary: T.jsx(gn, {
                            variant: 'body1',
                            sx: {
                              fontWeight: 500,
                              color: n.palette.grey[200],
                              fontStyle: 'italic',
                            },
                            children: a.text,
                          }),
                        }),
                      ],
                    }),
                  },
                  t,
                ),
              }),
            }),
            T.jsx(gn, {
              variant: 'body2',
              color: 'text.secondary',
              sx: { mt: 3, color: n.palette.grey[300] },
              children:
                'Please allow the system to complete its computations.',
            }),
          ],
        }),
      }),
    });
  };
function yl(e, n) {
  const t = {};
  return (e[e.length - 1] === '' ? [...e, ''] : e)
    .join(
      (t.padRight ? ' ' : '') +
        ',' +
        (t.padLeft === !1 ? '' : ' '),
    )
    .trim();
}
const xl =
    /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
  bl =
    /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
  kl = {};
function Ct(e, n) {
  return (kl.jsx ? bl : xl).test(e);
}
const wl = /[ \t\n\f\r]/g;
function Sl(e) {
  return typeof e == 'object'
    ? e.type === 'text'
      ? vt(e.value)
      : !1
    : vt(e);
}
function vt(e) {
  return e.replace(wl, '') === '';
}
class en {
  constructor(n, t, r) {
    ((this.normal = t),
      (this.property = n),
      r && (this.space = r));
  }
}
en.prototype.normal = {};
en.prototype.property = {};
en.prototype.space = void 0;
function br(e, n) {
  const t = {},
    r = {};
  for (const i of e)
    (Object.assign(t, i.property),
      Object.assign(r, i.normal));
  return new en(t, r, n);
}
function Fn(e) {
  return e.toLowerCase();
}
class oe {
  constructor(n, t) {
    ((this.attribute = t), (this.property = n));
  }
}
oe.prototype.attribute = '';
oe.prototype.booleanish = !1;
oe.prototype.boolean = !1;
oe.prototype.commaOrSpaceSeparated = !1;
oe.prototype.commaSeparated = !1;
oe.prototype.defined = !1;
oe.prototype.mustUseProperty = !1;
oe.prototype.number = !1;
oe.prototype.overloadedBoolean = !1;
oe.prototype.property = '';
oe.prototype.spaceSeparated = !1;
oe.prototype.space = void 0;
let Cl = 0;
const F = ze(),
  J = ze(),
  Nn = ze(),
  w = ze(),
  Q = ze(),
  Oe = ze(),
  ce = ze();
function ze() {
  return 2 ** ++Cl;
}
const Bn = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        boolean: F,
        booleanish: J,
        commaOrSpaceSeparated: ce,
        commaSeparated: Oe,
        number: w,
        overloadedBoolean: Nn,
        spaceSeparated: Q,
      },
      Symbol.toStringTag,
      { value: 'Module' },
    ),
  ),
  xn = Object.keys(Bn);
class Gn extends oe {
  constructor(n, t, r, i) {
    let l = -1;
    if (
      (super(n, t),
      It(this, 'space', i),
      typeof r == 'number')
    )
      for (; ++l < xn.length; ) {
        const o = xn[l];
        It(this, xn[l], (r & Bn[o]) === Bn[o]);
      }
  }
}
Gn.prototype.defined = !0;
function It(e, n, t) {
  t && (e[n] = t);
}
function Ne(e) {
  const n = {},
    t = {};
  for (const [r, i] of Object.entries(e.properties)) {
    const l = new Gn(
      r,
      e.transform(e.attributes || {}, r),
      i,
      e.space,
    );
    (e.mustUseProperty &&
      e.mustUseProperty.includes(r) &&
      (l.mustUseProperty = !0),
      (n[r] = l),
      (t[Fn(r)] = r),
      (t[Fn(l.attribute)] = r));
  }
  return new en(n, t, e.space);
}
const kr = Ne({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: J,
    ariaAutoComplete: null,
    ariaBusy: J,
    ariaChecked: J,
    ariaColCount: w,
    ariaColIndex: w,
    ariaColSpan: w,
    ariaControls: Q,
    ariaCurrent: null,
    ariaDescribedBy: Q,
    ariaDetails: null,
    ariaDisabled: J,
    ariaDropEffect: Q,
    ariaErrorMessage: null,
    ariaExpanded: J,
    ariaFlowTo: Q,
    ariaGrabbed: J,
    ariaHasPopup: null,
    ariaHidden: J,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: Q,
    ariaLevel: w,
    ariaLive: null,
    ariaModal: J,
    ariaMultiLine: J,
    ariaMultiSelectable: J,
    ariaOrientation: null,
    ariaOwns: Q,
    ariaPlaceholder: null,
    ariaPosInSet: w,
    ariaPressed: J,
    ariaReadOnly: J,
    ariaRelevant: null,
    ariaRequired: J,
    ariaRoleDescription: Q,
    ariaRowCount: w,
    ariaRowIndex: w,
    ariaRowSpan: w,
    ariaSelected: J,
    ariaSetSize: w,
    ariaSort: null,
    ariaValueMax: w,
    ariaValueMin: w,
    ariaValueNow: w,
    ariaValueText: null,
    role: null,
  },
  transform(e, n) {
    return n === 'role'
      ? n
      : 'aria-' + n.slice(4).toLowerCase();
  },
});
function wr(e, n) {
  return n in e ? e[n] : n;
}
function Sr(e, n) {
  return wr(e, n.toLowerCase());
}
const vl = Ne({
    attributes: {
      acceptcharset: 'accept-charset',
      classname: 'class',
      htmlfor: 'for',
      httpequiv: 'http-equiv',
    },
    mustUseProperty: [
      'checked',
      'multiple',
      'muted',
      'selected',
    ],
    properties: {
      abbr: null,
      accept: Oe,
      acceptCharset: Q,
      accessKey: Q,
      action: null,
      allow: null,
      allowFullScreen: F,
      allowPaymentRequest: F,
      allowUserMedia: F,
      alt: null,
      as: null,
      async: F,
      autoCapitalize: null,
      autoComplete: Q,
      autoFocus: F,
      autoPlay: F,
      blocking: Q,
      capture: null,
      charSet: null,
      checked: F,
      cite: null,
      className: Q,
      cols: w,
      colSpan: null,
      content: null,
      contentEditable: J,
      controls: F,
      controlsList: Q,
      coords: w | Oe,
      crossOrigin: null,
      data: null,
      dateTime: null,
      decoding: null,
      default: F,
      defer: F,
      dir: null,
      dirName: null,
      disabled: F,
      download: Nn,
      draggable: J,
      encType: null,
      enterKeyHint: null,
      fetchPriority: null,
      form: null,
      formAction: null,
      formEncType: null,
      formMethod: null,
      formNoValidate: F,
      formTarget: null,
      headers: Q,
      height: w,
      hidden: Nn,
      high: w,
      href: null,
      hrefLang: null,
      htmlFor: Q,
      httpEquiv: Q,
      id: null,
      imageSizes: null,
      imageSrcSet: null,
      inert: F,
      inputMode: null,
      integrity: null,
      is: null,
      isMap: F,
      itemId: null,
      itemProp: Q,
      itemRef: Q,
      itemScope: F,
      itemType: Q,
      kind: null,
      label: null,
      lang: null,
      language: null,
      list: null,
      loading: null,
      loop: F,
      low: w,
      manifest: null,
      max: null,
      maxLength: w,
      media: null,
      method: null,
      min: null,
      minLength: w,
      multiple: F,
      muted: F,
      name: null,
      nonce: null,
      noModule: F,
      noValidate: F,
      onAbort: null,
      onAfterPrint: null,
      onAuxClick: null,
      onBeforeMatch: null,
      onBeforePrint: null,
      onBeforeToggle: null,
      onBeforeUnload: null,
      onBlur: null,
      onCancel: null,
      onCanPlay: null,
      onCanPlayThrough: null,
      onChange: null,
      onClick: null,
      onClose: null,
      onContextLost: null,
      onContextMenu: null,
      onContextRestored: null,
      onCopy: null,
      onCueChange: null,
      onCut: null,
      onDblClick: null,
      onDrag: null,
      onDragEnd: null,
      onDragEnter: null,
      onDragExit: null,
      onDragLeave: null,
      onDragOver: null,
      onDragStart: null,
      onDrop: null,
      onDurationChange: null,
      onEmptied: null,
      onEnded: null,
      onError: null,
      onFocus: null,
      onFormData: null,
      onHashChange: null,
      onInput: null,
      onInvalid: null,
      onKeyDown: null,
      onKeyPress: null,
      onKeyUp: null,
      onLanguageChange: null,
      onLoad: null,
      onLoadedData: null,
      onLoadedMetadata: null,
      onLoadEnd: null,
      onLoadStart: null,
      onMessage: null,
      onMessageError: null,
      onMouseDown: null,
      onMouseEnter: null,
      onMouseLeave: null,
      onMouseMove: null,
      onMouseOut: null,
      onMouseOver: null,
      onMouseUp: null,
      onOffline: null,
      onOnline: null,
      onPageHide: null,
      onPageShow: null,
      onPaste: null,
      onPause: null,
      onPlay: null,
      onPlaying: null,
      onPopState: null,
      onProgress: null,
      onRateChange: null,
      onRejectionHandled: null,
      onReset: null,
      onResize: null,
      onScroll: null,
      onScrollEnd: null,
      onSecurityPolicyViolation: null,
      onSeeked: null,
      onSeeking: null,
      onSelect: null,
      onSlotChange: null,
      onStalled: null,
      onStorage: null,
      onSubmit: null,
      onSuspend: null,
      onTimeUpdate: null,
      onToggle: null,
      onUnhandledRejection: null,
      onUnload: null,
      onVolumeChange: null,
      onWaiting: null,
      onWheel: null,
      open: F,
      optimum: w,
      pattern: null,
      ping: Q,
      placeholder: null,
      playsInline: F,
      popover: null,
      popoverTarget: null,
      popoverTargetAction: null,
      poster: null,
      preload: null,
      readOnly: F,
      referrerPolicy: null,
      rel: Q,
      required: F,
      reversed: F,
      rows: w,
      rowSpan: w,
      sandbox: Q,
      scope: null,
      scoped: F,
      seamless: F,
      selected: F,
      shadowRootClonable: F,
      shadowRootDelegatesFocus: F,
      shadowRootMode: null,
      shape: null,
      size: w,
      sizes: null,
      slot: null,
      span: w,
      spellCheck: J,
      src: null,
      srcDoc: null,
      srcLang: null,
      srcSet: null,
      start: w,
      step: null,
      style: null,
      tabIndex: w,
      target: null,
      title: null,
      translate: null,
      type: null,
      typeMustMatch: F,
      useMap: null,
      value: J,
      width: w,
      wrap: null,
      writingSuggestions: null,
      align: null,
      aLink: null,
      archive: Q,
      axis: null,
      background: null,
      bgColor: null,
      border: w,
      borderColor: null,
      bottomMargin: w,
      cellPadding: null,
      cellSpacing: null,
      char: null,
      charOff: null,
      classId: null,
      clear: null,
      code: null,
      codeBase: null,
      codeType: null,
      color: null,
      compact: F,
      declare: F,
      event: null,
      face: null,
      frame: null,
      frameBorder: null,
      hSpace: w,
      leftMargin: w,
      link: null,
      longDesc: null,
      lowSrc: null,
      marginHeight: w,
      marginWidth: w,
      noResize: F,
      noHref: F,
      noShade: F,
      noWrap: F,
      object: null,
      profile: null,
      prompt: null,
      rev: null,
      rightMargin: w,
      rules: null,
      scheme: null,
      scrolling: J,
      standby: null,
      summary: null,
      text: null,
      topMargin: w,
      valueType: null,
      version: null,
      vAlign: null,
      vLink: null,
      vSpace: w,
      allowTransparency: null,
      autoCorrect: null,
      autoSave: null,
      disablePictureInPicture: F,
      disableRemotePlayback: F,
      prefix: null,
      property: null,
      results: w,
      security: null,
      unselectable: null,
    },
    space: 'html',
    transform: Sr,
  }),
  Il = Ne({
    attributes: {
      accentHeight: 'accent-height',
      alignmentBaseline: 'alignment-baseline',
      arabicForm: 'arabic-form',
      baselineShift: 'baseline-shift',
      capHeight: 'cap-height',
      className: 'class',
      clipPath: 'clip-path',
      clipRule: 'clip-rule',
      colorInterpolation: 'color-interpolation',
      colorInterpolationFilters:
        'color-interpolation-filters',
      colorProfile: 'color-profile',
      colorRendering: 'color-rendering',
      crossOrigin: 'crossorigin',
      dataType: 'datatype',
      dominantBaseline: 'dominant-baseline',
      enableBackground: 'enable-background',
      fillOpacity: 'fill-opacity',
      fillRule: 'fill-rule',
      floodColor: 'flood-color',
      floodOpacity: 'flood-opacity',
      fontFamily: 'font-family',
      fontSize: 'font-size',
      fontSizeAdjust: 'font-size-adjust',
      fontStretch: 'font-stretch',
      fontStyle: 'font-style',
      fontVariant: 'font-variant',
      fontWeight: 'font-weight',
      glyphName: 'glyph-name',
      glyphOrientationHorizontal:
        'glyph-orientation-horizontal',
      glyphOrientationVertical:
        'glyph-orientation-vertical',
      hrefLang: 'hreflang',
      horizAdvX: 'horiz-adv-x',
      horizOriginX: 'horiz-origin-x',
      horizOriginY: 'horiz-origin-y',
      imageRendering: 'image-rendering',
      letterSpacing: 'letter-spacing',
      lightingColor: 'lighting-color',
      markerEnd: 'marker-end',
      markerMid: 'marker-mid',
      markerStart: 'marker-start',
      navDown: 'nav-down',
      navDownLeft: 'nav-down-left',
      navDownRight: 'nav-down-right',
      navLeft: 'nav-left',
      navNext: 'nav-next',
      navPrev: 'nav-prev',
      navRight: 'nav-right',
      navUp: 'nav-up',
      navUpLeft: 'nav-up-left',
      navUpRight: 'nav-up-right',
      onAbort: 'onabort',
      onActivate: 'onactivate',
      onAfterPrint: 'onafterprint',
      onBeforePrint: 'onbeforeprint',
      onBegin: 'onbegin',
      onCancel: 'oncancel',
      onCanPlay: 'oncanplay',
      onCanPlayThrough: 'oncanplaythrough',
      onChange: 'onchange',
      onClick: 'onclick',
      onClose: 'onclose',
      onCopy: 'oncopy',
      onCueChange: 'oncuechange',
      onCut: 'oncut',
      onDblClick: 'ondblclick',
      onDrag: 'ondrag',
      onDragEnd: 'ondragend',
      onDragEnter: 'ondragenter',
      onDragExit: 'ondragexit',
      onDragLeave: 'ondragleave',
      onDragOver: 'ondragover',
      onDragStart: 'ondragstart',
      onDrop: 'ondrop',
      onDurationChange: 'ondurationchange',
      onEmptied: 'onemptied',
      onEnd: 'onend',
      onEnded: 'onended',
      onError: 'onerror',
      onFocus: 'onfocus',
      onFocusIn: 'onfocusin',
      onFocusOut: 'onfocusout',
      onHashChange: 'onhashchange',
      onInput: 'oninput',
      onInvalid: 'oninvalid',
      onKeyDown: 'onkeydown',
      onKeyPress: 'onkeypress',
      onKeyUp: 'onkeyup',
      onLoad: 'onload',
      onLoadedData: 'onloadeddata',
      onLoadedMetadata: 'onloadedmetadata',
      onLoadStart: 'onloadstart',
      onMessage: 'onmessage',
      onMouseDown: 'onmousedown',
      onMouseEnter: 'onmouseenter',
      onMouseLeave: 'onmouseleave',
      onMouseMove: 'onmousemove',
      onMouseOut: 'onmouseout',
      onMouseOver: 'onmouseover',
      onMouseUp: 'onmouseup',
      onMouseWheel: 'onmousewheel',
      onOffline: 'onoffline',
      onOnline: 'ononline',
      onPageHide: 'onpagehide',
      onPageShow: 'onpageshow',
      onPaste: 'onpaste',
      onPause: 'onpause',
      onPlay: 'onplay',
      onPlaying: 'onplaying',
      onPopState: 'onpopstate',
      onProgress: 'onprogress',
      onRateChange: 'onratechange',
      onRepeat: 'onrepeat',
      onReset: 'onreset',
      onResize: 'onresize',
      onScroll: 'onscroll',
      onSeeked: 'onseeked',
      onSeeking: 'onseeking',
      onSelect: 'onselect',
      onShow: 'onshow',
      onStalled: 'onstalled',
      onStorage: 'onstorage',
      onSubmit: 'onsubmit',
      onSuspend: 'onsuspend',
      onTimeUpdate: 'ontimeupdate',
      onToggle: 'ontoggle',
      onUnload: 'onunload',
      onVolumeChange: 'onvolumechange',
      onWaiting: 'onwaiting',
      onZoom: 'onzoom',
      overlinePosition: 'overline-position',
      overlineThickness: 'overline-thickness',
      paintOrder: 'paint-order',
      panose1: 'panose-1',
      pointerEvents: 'pointer-events',
      referrerPolicy: 'referrerpolicy',
      renderingIntent: 'rendering-intent',
      shapeRendering: 'shape-rendering',
      stopColor: 'stop-color',
      stopOpacity: 'stop-opacity',
      strikethroughPosition: 'strikethrough-position',
      strikethroughThickness: 'strikethrough-thickness',
      strokeDashArray: 'stroke-dasharray',
      strokeDashOffset: 'stroke-dashoffset',
      strokeLineCap: 'stroke-linecap',
      strokeLineJoin: 'stroke-linejoin',
      strokeMiterLimit: 'stroke-miterlimit',
      strokeOpacity: 'stroke-opacity',
      strokeWidth: 'stroke-width',
      tabIndex: 'tabindex',
      textAnchor: 'text-anchor',
      textDecoration: 'text-decoration',
      textRendering: 'text-rendering',
      transformOrigin: 'transform-origin',
      typeOf: 'typeof',
      underlinePosition: 'underline-position',
      underlineThickness: 'underline-thickness',
      unicodeBidi: 'unicode-bidi',
      unicodeRange: 'unicode-range',
      unitsPerEm: 'units-per-em',
      vAlphabetic: 'v-alphabetic',
      vHanging: 'v-hanging',
      vIdeographic: 'v-ideographic',
      vMathematical: 'v-mathematical',
      vectorEffect: 'vector-effect',
      vertAdvY: 'vert-adv-y',
      vertOriginX: 'vert-origin-x',
      vertOriginY: 'vert-origin-y',
      wordSpacing: 'word-spacing',
      writingMode: 'writing-mode',
      xHeight: 'x-height',
      playbackOrder: 'playbackorder',
      timelineBegin: 'timelinebegin',
    },
    properties: {
      about: ce,
      accentHeight: w,
      accumulate: null,
      additive: null,
      alignmentBaseline: null,
      alphabetic: w,
      amplitude: w,
      arabicForm: null,
      ascent: w,
      attributeName: null,
      attributeType: null,
      azimuth: w,
      bandwidth: null,
      baselineShift: null,
      baseFrequency: null,
      baseProfile: null,
      bbox: null,
      begin: null,
      bias: w,
      by: null,
      calcMode: null,
      capHeight: w,
      className: Q,
      clip: null,
      clipPath: null,
      clipPathUnits: null,
      clipRule: null,
      color: null,
      colorInterpolation: null,
      colorInterpolationFilters: null,
      colorProfile: null,
      colorRendering: null,
      content: null,
      contentScriptType: null,
      contentStyleType: null,
      crossOrigin: null,
      cursor: null,
      cx: null,
      cy: null,
      d: null,
      dataType: null,
      defaultAction: null,
      descent: w,
      diffuseConstant: w,
      direction: null,
      display: null,
      dur: null,
      divisor: w,
      dominantBaseline: null,
      download: F,
      dx: null,
      dy: null,
      edgeMode: null,
      editable: null,
      elevation: w,
      enableBackground: null,
      end: null,
      event: null,
      exponent: w,
      externalResourcesRequired: null,
      fill: null,
      fillOpacity: w,
      fillRule: null,
      filter: null,
      filterRes: null,
      filterUnits: null,
      floodColor: null,
      floodOpacity: null,
      focusable: null,
      focusHighlight: null,
      fontFamily: null,
      fontSize: null,
      fontSizeAdjust: null,
      fontStretch: null,
      fontStyle: null,
      fontVariant: null,
      fontWeight: null,
      format: null,
      fr: null,
      from: null,
      fx: null,
      fy: null,
      g1: Oe,
      g2: Oe,
      glyphName: Oe,
      glyphOrientationHorizontal: null,
      glyphOrientationVertical: null,
      glyphRef: null,
      gradientTransform: null,
      gradientUnits: null,
      handler: null,
      hanging: w,
      hatchContentUnits: null,
      hatchUnits: null,
      height: null,
      href: null,
      hrefLang: null,
      horizAdvX: w,
      horizOriginX: w,
      horizOriginY: w,
      id: null,
      ideographic: w,
      imageRendering: null,
      initialVisibility: null,
      in: null,
      in2: null,
      intercept: w,
      k: w,
      k1: w,
      k2: w,
      k3: w,
      k4: w,
      kernelMatrix: ce,
      kernelUnitLength: null,
      keyPoints: null,
      keySplines: null,
      keyTimes: null,
      kerning: null,
      lang: null,
      lengthAdjust: null,
      letterSpacing: null,
      lightingColor: null,
      limitingConeAngle: w,
      local: null,
      markerEnd: null,
      markerMid: null,
      markerStart: null,
      markerHeight: null,
      markerUnits: null,
      markerWidth: null,
      mask: null,
      maskContentUnits: null,
      maskUnits: null,
      mathematical: null,
      max: null,
      media: null,
      mediaCharacterEncoding: null,
      mediaContentEncodings: null,
      mediaSize: w,
      mediaTime: null,
      method: null,
      min: null,
      mode: null,
      name: null,
      navDown: null,
      navDownLeft: null,
      navDownRight: null,
      navLeft: null,
      navNext: null,
      navPrev: null,
      navRight: null,
      navUp: null,
      navUpLeft: null,
      navUpRight: null,
      numOctaves: null,
      observer: null,
      offset: null,
      onAbort: null,
      onActivate: null,
      onAfterPrint: null,
      onBeforePrint: null,
      onBegin: null,
      onCancel: null,
      onCanPlay: null,
      onCanPlayThrough: null,
      onChange: null,
      onClick: null,
      onClose: null,
      onCopy: null,
      onCueChange: null,
      onCut: null,
      onDblClick: null,
      onDrag: null,
      onDragEnd: null,
      onDragEnter: null,
      onDragExit: null,
      onDragLeave: null,
      onDragOver: null,
      onDragStart: null,
      onDrop: null,
      onDurationChange: null,
      onEmptied: null,
      onEnd: null,
      onEnded: null,
      onError: null,
      onFocus: null,
      onFocusIn: null,
      onFocusOut: null,
      onHashChange: null,
      onInput: null,
      onInvalid: null,
      onKeyDown: null,
      onKeyPress: null,
      onKeyUp: null,
      onLoad: null,
      onLoadedData: null,
      onLoadedMetadata: null,
      onLoadStart: null,
      onMessage: null,
      onMouseDown: null,
      onMouseEnter: null,
      onMouseLeave: null,
      onMouseMove: null,
      onMouseOut: null,
      onMouseOver: null,
      onMouseUp: null,
      onMouseWheel: null,
      onOffline: null,
      onOnline: null,
      onPageHide: null,
      onPageShow: null,
      onPaste: null,
      onPause: null,
      onPlay: null,
      onPlaying: null,
      onPopState: null,
      onProgress: null,
      onRateChange: null,
      onRepeat: null,
      onReset: null,
      onResize: null,
      onScroll: null,
      onSeeked: null,
      onSeeking: null,
      onSelect: null,
      onShow: null,
      onStalled: null,
      onStorage: null,
      onSubmit: null,
      onSuspend: null,
      onTimeUpdate: null,
      onToggle: null,
      onUnload: null,
      onVolumeChange: null,
      onWaiting: null,
      onZoom: null,
      opacity: null,
      operator: null,
      order: null,
      orient: null,
      orientation: null,
      origin: null,
      overflow: null,
      overlay: null,
      overlinePosition: w,
      overlineThickness: w,
      paintOrder: null,
      panose1: null,
      path: null,
      pathLength: w,
      patternContentUnits: null,
      patternTransform: null,
      patternUnits: null,
      phase: null,
      ping: Q,
      pitch: null,
      playbackOrder: null,
      pointerEvents: null,
      points: null,
      pointsAtX: w,
      pointsAtY: w,
      pointsAtZ: w,
      preserveAlpha: null,
      preserveAspectRatio: null,
      primitiveUnits: null,
      propagate: null,
      property: ce,
      r: null,
      radius: null,
      referrerPolicy: null,
      refX: null,
      refY: null,
      rel: ce,
      rev: ce,
      renderingIntent: null,
      repeatCount: null,
      repeatDur: null,
      requiredExtensions: ce,
      requiredFeatures: ce,
      requiredFonts: ce,
      requiredFormats: ce,
      resource: null,
      restart: null,
      result: null,
      rotate: null,
      rx: null,
      ry: null,
      scale: null,
      seed: null,
      shapeRendering: null,
      side: null,
      slope: null,
      snapshotTime: null,
      specularConstant: w,
      specularExponent: w,
      spreadMethod: null,
      spacing: null,
      startOffset: null,
      stdDeviation: null,
      stemh: null,
      stemv: null,
      stitchTiles: null,
      stopColor: null,
      stopOpacity: null,
      strikethroughPosition: w,
      strikethroughThickness: w,
      string: null,
      stroke: null,
      strokeDashArray: ce,
      strokeDashOffset: null,
      strokeLineCap: null,
      strokeLineJoin: null,
      strokeMiterLimit: w,
      strokeOpacity: w,
      strokeWidth: null,
      style: null,
      surfaceScale: w,
      syncBehavior: null,
      syncBehaviorDefault: null,
      syncMaster: null,
      syncTolerance: null,
      syncToleranceDefault: null,
      systemLanguage: ce,
      tabIndex: w,
      tableValues: null,
      target: null,
      targetX: w,
      targetY: w,
      textAnchor: null,
      textDecoration: null,
      textRendering: null,
      textLength: null,
      timelineBegin: null,
      title: null,
      transformBehavior: null,
      type: null,
      typeOf: ce,
      to: null,
      transform: null,
      transformOrigin: null,
      u1: null,
      u2: null,
      underlinePosition: w,
      underlineThickness: w,
      unicode: null,
      unicodeBidi: null,
      unicodeRange: null,
      unitsPerEm: w,
      values: null,
      vAlphabetic: w,
      vMathematical: w,
      vectorEffect: null,
      vHanging: w,
      vIdeographic: w,
      version: null,
      vertAdvY: w,
      vertOriginX: w,
      vertOriginY: w,
      viewBox: null,
      viewTarget: null,
      visibility: null,
      width: null,
      widths: null,
      wordSpacing: null,
      writingMode: null,
      x: null,
      x1: null,
      x2: null,
      xChannelSelector: null,
      xHeight: w,
      y: null,
      y1: null,
      y2: null,
      yChannelSelector: null,
      z: null,
      zoomAndPan: null,
    },
    space: 'svg',
    transform: wr,
  }),
  Cr = Ne({
    properties: {
      xLinkActuate: null,
      xLinkArcRole: null,
      xLinkHref: null,
      xLinkRole: null,
      xLinkShow: null,
      xLinkTitle: null,
      xLinkType: null,
    },
    space: 'xlink',
    transform(e, n) {
      return 'xlink:' + n.slice(5).toLowerCase();
    },
  }),
  vr = Ne({
    attributes: { xmlnsxlink: 'xmlns:xlink' },
    properties: { xmlnsXLink: null, xmlns: null },
    space: 'xmlns',
    transform: Sr,
  }),
  Ir = Ne({
    properties: {
      xmlBase: null,
      xmlLang: null,
      xmlSpace: null,
    },
    space: 'xml',
    transform(e, n) {
      return 'xml:' + n.slice(3).toLowerCase();
    },
  }),
  El = {
    classId: 'classID',
    dataType: 'datatype',
    itemId: 'itemID',
    strokeDashArray: 'strokeDasharray',
    strokeDashOffset: 'strokeDashoffset',
    strokeLineCap: 'strokeLinecap',
    strokeLineJoin: 'strokeLinejoin',
    strokeMiterLimit: 'strokeMiterlimit',
    typeOf: 'typeof',
    xLinkActuate: 'xlinkActuate',
    xLinkArcRole: 'xlinkArcrole',
    xLinkHref: 'xlinkHref',
    xLinkRole: 'xlinkRole',
    xLinkShow: 'xlinkShow',
    xLinkTitle: 'xlinkTitle',
    xLinkType: 'xlinkType',
    xmlnsXLink: 'xmlnsXlink',
  },
  Pl = /[A-Z]/g,
  Et = /-[a-z]/g,
  Tl = /^data[-\w.:]+$/i;
function zl(e, n) {
  const t = Fn(n);
  let r = n,
    i = oe;
  if (t in e.normal) return e.property[e.normal[t]];
  if (
    t.length > 4 &&
    t.slice(0, 4) === 'data' &&
    Tl.test(n)
  ) {
    if (n.charAt(4) === '-') {
      const l = n.slice(5).replace(Et, Al);
      r = 'data' + l.charAt(0).toUpperCase() + l.slice(1);
    } else {
      const l = n.slice(4);
      if (!Et.test(l)) {
        let o = l.replace(Pl, Ll);
        (o.charAt(0) !== '-' && (o = '-' + o),
          (n = 'data' + o));
      }
    }
    i = Gn;
  }
  return new i(r, n);
}
function Ll(e) {
  return '-' + e.toLowerCase();
}
function Al(e) {
  return e.charAt(1).toUpperCase();
}
const Rl = br([kr, vl, Cr, vr, Ir], 'html'),
  Kn = br([kr, Il, Cr, vr, Ir], 'svg');
function Ml(e) {
  return e.join(' ').trim();
}
var Me = {},
  bn,
  Pt;
function Dl() {
  if (Pt) return bn;
  Pt = 1;
  var e = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
    n = /\n/g,
    t = /^\s*/,
    r = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
    i = /^:\s*/,
    l =
      /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
    o = /^[;\s]*/,
    a = /^\s+|\s+$/g,
    c = `
`,
    s = '/',
    u = '*',
    p = '',
    d = 'comment',
    f = 'declaration';
  bn = function (y, I) {
    if (typeof y != 'string')
      throw new TypeError(
        'First argument must be a string',
      );
    if (!y) return [];
    I = I || {};
    var b = 1,
      P = 1;
    function C(z) {
      var E = z.match(n);
      E && (b += E.length);
      var A = z.lastIndexOf(c);
      P = ~A ? z.length - A : P + z.length;
    }
    function N() {
      var z = { line: b, column: P };
      return function (E) {
        return ((E.position = new _(z)), q(), E);
      };
    }
    function _(z) {
      ((this.start = z),
        (this.end = { line: b, column: P }),
        (this.source = I.source));
    }
    _.prototype.content = y;
    function x(z) {
      var E = new Error(
        I.source + ':' + b + ':' + P + ': ' + z,
      );
      if (
        ((E.reason = z),
        (E.filename = I.source),
        (E.line = b),
        (E.column = P),
        (E.source = y),
        !I.silent)
      )
        throw E;
    }
    function R(z) {
      var E = z.exec(y);
      if (E) {
        var A = E[0];
        return (C(A), (y = y.slice(A.length)), E);
      }
    }
    function q() {
      R(t);
    }
    function B(z) {
      var E;
      for (z = z || []; (E = $()); ) E !== !1 && z.push(E);
      return z;
    }
    function $() {
      var z = N();
      if (!(s != y.charAt(0) || u != y.charAt(1))) {
        for (
          var E = 2;
          p != y.charAt(E) &&
          (u != y.charAt(E) || s != y.charAt(E + 1));
        )
          ++E;
        if (((E += 2), p === y.charAt(E - 1)))
          return x('End of comment missing');
        var A = y.slice(2, E - 2);
        return (
          (P += 2),
          C(A),
          (y = y.slice(E)),
          (P += 2),
          z({ type: d, comment: A })
        );
      }
    }
    function L() {
      var z = N(),
        E = R(r);
      if (E) {
        if (($(), !R(i))) return x("property missing ':'");
        var A = R(l),
          X = z({
            type: f,
            property: k(E[0].replace(e, p)),
            value: A ? k(A[0].replace(e, p)) : p,
          });
        return (R(o), X);
      }
    }
    function v() {
      var z = [];
      B(z);
      for (var E; (E = L()); )
        E !== !1 && (z.push(E), B(z));
      return z;
    }
    return (q(), v());
  };
  function k(y) {
    return y ? y.replace(a, p) : p;
  }
  return bn;
}
var Tt;
function Ol() {
  if (Tt) return Me;
  Tt = 1;
  var e =
    (Me && Me.__importDefault) ||
    function (r) {
      return r && r.__esModule ? r : { default: r };
    };
  (Object.defineProperty(Me, '__esModule', { value: !0 }),
    (Me.default = t));
  var n = e(Dl());
  function t(r, i) {
    var l = null;
    if (!r || typeof r != 'string') return l;
    var o = (0, n.default)(r),
      a = typeof i == 'function';
    return (
      o.forEach(function (c) {
        if (c.type === 'declaration') {
          var s = c.property,
            u = c.value;
          a ? i(s, u, c) : u && ((l = l || {}), (l[s] = u));
        }
      }),
      l
    );
  }
  return Me;
}
var Ve = {},
  zt;
function Fl() {
  if (zt) return Ve;
  ((zt = 1),
    Object.defineProperty(Ve, '__esModule', { value: !0 }),
    (Ve.camelCase = void 0));
  var e = /^--[a-zA-Z0-9_-]+$/,
    n = /-([a-z])/g,
    t = /^[^-]+$/,
    r = /^-(webkit|moz|ms|o|khtml)-/,
    i = /^-(ms)-/,
    l = function (s) {
      return !s || t.test(s) || e.test(s);
    },
    o = function (s, u) {
      return u.toUpperCase();
    },
    a = function (s, u) {
      return ''.concat(u, '-');
    },
    c = function (s, u) {
      return (
        u === void 0 && (u = {}),
        l(s)
          ? s
          : ((s = s.toLowerCase()),
            u.reactCompat
              ? (s = s.replace(i, a))
              : (s = s.replace(r, a)),
            s.replace(n, o))
      );
    };
  return ((Ve.camelCase = c), Ve);
}
var He, Lt;
function Nl() {
  if (Lt) return He;
  Lt = 1;
  var e =
      (He && He.__importDefault) ||
      function (i) {
        return i && i.__esModule ? i : { default: i };
      },
    n = e(Ol()),
    t = Fl();
  function r(i, l) {
    var o = {};
    return (
      !i ||
        typeof i != 'string' ||
        (0, n.default)(i, function (a, c) {
          a && c && (o[(0, t.camelCase)(a, l)] = c);
        }),
      o
    );
  }
  return ((r.default = r), (He = r), He);
}
var Bl = Nl();
const _l = sr(Bl),
  Er = Pr('end'),
  Jn = Pr('start');
function Pr(e) {
  return n;
  function n(t) {
    const r = (t && t.position && t.position[e]) || {};
    if (
      typeof r.line == 'number' &&
      r.line > 0 &&
      typeof r.column == 'number' &&
      r.column > 0
    )
      return {
        line: r.line,
        column: r.column,
        offset:
          typeof r.offset == 'number' && r.offset > -1
            ? r.offset
            : void 0,
      };
  }
}
function jl(e) {
  const n = Jn(e),
    t = Er(e);
  if (n && t) return { start: n, end: t };
}
function We(e) {
  return !e || typeof e != 'object'
    ? ''
    : 'position' in e || 'type' in e
      ? At(e.position)
      : 'start' in e || 'end' in e
        ? At(e)
        : 'line' in e || 'column' in e
          ? _n(e)
          : '';
}
function _n(e) {
  return Rt(e && e.line) + ':' + Rt(e && e.column);
}
function At(e) {
  return _n(e && e.start) + '-' + _n(e && e.end);
}
function Rt(e) {
  return e && typeof e == 'number' ? e : 1;
}
class ee extends Error {
  constructor(n, t, r) {
    (super(),
      typeof t == 'string' && ((r = t), (t = void 0)));
    let i = '',
      l = {},
      o = !1;
    if (
      (t &&
        ('line' in t && 'column' in t
          ? (l = { place: t })
          : 'start' in t && 'end' in t
            ? (l = { place: t })
            : 'type' in t
              ? (l = { ancestors: [t], place: t.position })
              : (l = { ...t })),
      typeof n == 'string'
        ? (i = n)
        : !l.cause &&
          n &&
          ((o = !0), (i = n.message), (l.cause = n)),
      !l.ruleId && !l.source && typeof r == 'string')
    ) {
      const c = r.indexOf(':');
      c === -1
        ? (l.ruleId = r)
        : ((l.source = r.slice(0, c)),
          (l.ruleId = r.slice(c + 1)));
    }
    if (!l.place && l.ancestors && l.ancestors) {
      const c = l.ancestors[l.ancestors.length - 1];
      c && (l.place = c.position);
    }
    const a =
      l.place && 'start' in l.place
        ? l.place.start
        : l.place;
    ((this.ancestors = l.ancestors || void 0),
      (this.cause = l.cause || void 0),
      (this.column = a ? a.column : void 0),
      (this.fatal = void 0),
      this.file,
      (this.message = i),
      (this.line = a ? a.line : void 0),
      (this.name = We(l.place) || '1:1'),
      (this.place = l.place || void 0),
      (this.reason = this.message),
      (this.ruleId = l.ruleId || void 0),
      (this.source = l.source || void 0),
      (this.stack =
        o && l.cause && typeof l.cause.stack == 'string'
          ? l.cause.stack
          : ''),
      this.actual,
      this.expected,
      this.note,
      this.url);
  }
}
ee.prototype.file = '';
ee.prototype.name = '';
ee.prototype.reason = '';
ee.prototype.message = '';
ee.prototype.stack = '';
ee.prototype.column = void 0;
ee.prototype.line = void 0;
ee.prototype.ancestors = void 0;
ee.prototype.cause = void 0;
ee.prototype.fatal = void 0;
ee.prototype.place = void 0;
ee.prototype.ruleId = void 0;
ee.prototype.source = void 0;
const Zn = {}.hasOwnProperty,
  $l = new Map(),
  Vl = /[A-Z]/g,
  Hl = new Set(['table', 'tbody', 'thead', 'tfoot', 'tr']),
  Ul = new Set(['td', 'th']),
  Tr =
    'https://github.com/syntax-tree/hast-util-to-jsx-runtime';
function ql(e, n) {
  if (!n || n.Fragment === void 0)
    throw new TypeError('Expected `Fragment` in options');
  const t = n.filePath || void 0;
  let r;
  if (n.development) {
    if (typeof n.jsxDEV != 'function')
      throw new TypeError(
        'Expected `jsxDEV` in options when `development: true`',
      );
    r = Zl(t, n.jsxDEV);
  } else {
    if (typeof n.jsx != 'function')
      throw new TypeError(
        'Expected `jsx` in production options',
      );
    if (typeof n.jsxs != 'function')
      throw new TypeError(
        'Expected `jsxs` in production options',
      );
    r = Jl(t, n.jsx, n.jsxs);
  }
  const i = {
      Fragment: n.Fragment,
      ancestors: [],
      components: n.components || {},
      create: r,
      elementAttributeNameCase:
        n.elementAttributeNameCase || 'react',
      evaluater: n.createEvaluater
        ? n.createEvaluater()
        : void 0,
      filePath: t,
      ignoreInvalidStyle: n.ignoreInvalidStyle || !1,
      passKeys: n.passKeys !== !1,
      passNode: n.passNode || !1,
      schema: n.space === 'svg' ? Kn : Rl,
      stylePropertyNameCase:
        n.stylePropertyNameCase || 'dom',
      tableCellAlignToStyle: n.tableCellAlignToStyle !== !1,
    },
    l = zr(i, e, void 0);
  return l && typeof l != 'string'
    ? l
    : i.create(
        e,
        i.Fragment,
        { children: l || void 0 },
        void 0,
      );
}
function zr(e, n, t) {
  if (n.type === 'element') return Wl(e, n, t);
  if (
    n.type === 'mdxFlowExpression' ||
    n.type === 'mdxTextExpression'
  )
    return Xl(e, n);
  if (
    n.type === 'mdxJsxFlowElement' ||
    n.type === 'mdxJsxTextElement'
  )
    return Ql(e, n, t);
  if (n.type === 'mdxjsEsm') return Yl(e, n);
  if (n.type === 'root') return Gl(e, n, t);
  if (n.type === 'text') return Kl(e, n);
}
function Wl(e, n, t) {
  const r = e.schema;
  let i = r;
  (n.tagName.toLowerCase() === 'svg' &&
    r.space === 'html' &&
    ((i = Kn), (e.schema = i)),
    e.ancestors.push(n));
  const l = Ar(e, n.tagName, !1),
    o = eo(e, n);
  let a = nt(e, n);
  return (
    Hl.has(n.tagName) &&
      (a = a.filter(function (c) {
        return typeof c == 'string' ? !Sl(c) : !0;
      })),
    Lr(e, o, l, n),
    et(o, a),
    e.ancestors.pop(),
    (e.schema = r),
    e.create(n, l, o, t)
  );
}
function Xl(e, n) {
  if (n.data && n.data.estree && e.evaluater) {
    const r = n.data.estree.body[0];
    return (
      r.type,
      e.evaluater.evaluateExpression(r.expression)
    );
  }
  Ge(e, n.position);
}
function Yl(e, n) {
  if (n.data && n.data.estree && e.evaluater)
    return e.evaluater.evaluateProgram(n.data.estree);
  Ge(e, n.position);
}
function Ql(e, n, t) {
  const r = e.schema;
  let i = r;
  (n.name === 'svg' &&
    r.space === 'html' &&
    ((i = Kn), (e.schema = i)),
    e.ancestors.push(n));
  const l =
      n.name === null ? e.Fragment : Ar(e, n.name, !0),
    o = no(e, n),
    a = nt(e, n);
  return (
    Lr(e, o, l, n),
    et(o, a),
    e.ancestors.pop(),
    (e.schema = r),
    e.create(n, l, o, t)
  );
}
function Gl(e, n, t) {
  const r = {};
  return (et(r, nt(e, n)), e.create(n, e.Fragment, r, t));
}
function Kl(e, n) {
  return n.value;
}
function Lr(e, n, t, r) {
  typeof t != 'string' &&
    t !== e.Fragment &&
    e.passNode &&
    (n.node = r);
}
function et(e, n) {
  if (n.length > 0) {
    const t = n.length > 1 ? n : n[0];
    t && (e.children = t);
  }
}
function Jl(e, n, t) {
  return r;
  function r(i, l, o, a) {
    const s = Array.isArray(o.children) ? t : n;
    return a ? s(l, o, a) : s(l, o);
  }
}
function Zl(e, n) {
  return t;
  function t(r, i, l, o) {
    const a = Array.isArray(l.children),
      c = Jn(r);
    return n(
      i,
      l,
      o,
      a,
      {
        columnNumber: c ? c.column - 1 : void 0,
        fileName: e,
        lineNumber: c ? c.line : void 0,
      },
      void 0,
    );
  }
}
function eo(e, n) {
  const t = {};
  let r, i;
  for (i in n.properties)
    if (i !== 'children' && Zn.call(n.properties, i)) {
      const l = to(e, i, n.properties[i]);
      if (l) {
        const [o, a] = l;
        e.tableCellAlignToStyle &&
        o === 'align' &&
        typeof a == 'string' &&
        Ul.has(n.tagName)
          ? (r = a)
          : (t[o] = a);
      }
    }
  if (r) {
    const l = t.style || (t.style = {});
    l[
      e.stylePropertyNameCase === 'css'
        ? 'text-align'
        : 'textAlign'
    ] = r;
  }
  return t;
}
function no(e, n) {
  const t = {};
  for (const r of n.attributes)
    if (r.type === 'mdxJsxExpressionAttribute')
      if (r.data && r.data.estree && e.evaluater) {
        const l = r.data.estree.body[0];
        l.type;
        const o = l.expression;
        o.type;
        const a = o.properties[0];
        (a.type,
          Object.assign(
            t,
            e.evaluater.evaluateExpression(a.argument),
          ));
      } else Ge(e, n.position);
    else {
      const i = r.name;
      let l;
      if (r.value && typeof r.value == 'object')
        if (
          r.value.data &&
          r.value.data.estree &&
          e.evaluater
        ) {
          const a = r.value.data.estree.body[0];
          (a.type,
            (l = e.evaluater.evaluateExpression(
              a.expression,
            )));
        } else Ge(e, n.position);
      else l = r.value === null ? !0 : r.value;
      t[i] = l;
    }
  return t;
}
function nt(e, n) {
  const t = [];
  let r = -1;
  const i = e.passKeys ? new Map() : $l;
  for (; ++r < n.children.length; ) {
    const l = n.children[r];
    let o;
    if (e.passKeys) {
      const c =
        l.type === 'element'
          ? l.tagName
          : l.type === 'mdxJsxFlowElement' ||
              l.type === 'mdxJsxTextElement'
            ? l.name
            : void 0;
      if (c) {
        const s = i.get(c) || 0;
        ((o = c + '-' + s), i.set(c, s + 1));
      }
    }
    const a = zr(e, l, o);
    a !== void 0 && t.push(a);
  }
  return t;
}
function to(e, n, t) {
  const r = zl(e.schema, n);
  if (
    !(
      t == null ||
      (typeof t == 'number' && Number.isNaN(t))
    )
  ) {
    if (
      (Array.isArray(t) &&
        (t = r.commaSeparated ? yl(t) : Ml(t)),
      r.property === 'style')
    ) {
      let i = typeof t == 'object' ? t : ro(e, String(t));
      return (
        e.stylePropertyNameCase === 'css' && (i = io(i)),
        ['style', i]
      );
    }
    return [
      e.elementAttributeNameCase === 'react' && r.space
        ? El[r.property] || r.property
        : r.attribute,
      t,
    ];
  }
}
function ro(e, n) {
  try {
    return _l(n, { reactCompat: !0 });
  } catch (t) {
    if (e.ignoreInvalidStyle) return {};
    const r = t,
      i = new ee('Cannot parse `style` attribute', {
        ancestors: e.ancestors,
        cause: r,
        ruleId: 'style',
        source: 'hast-util-to-jsx-runtime',
      });
    throw (
      (i.file = e.filePath || void 0),
      (i.url = Tr + '#cannot-parse-style-attribute'),
      i
    );
  }
}
function Ar(e, n, t) {
  let r;
  if (!t) r = { type: 'Literal', value: n };
  else if (n.includes('.')) {
    const i = n.split('.');
    let l = -1,
      o;
    for (; ++l < i.length; ) {
      const a = Ct(i[l])
        ? { type: 'Identifier', name: i[l] }
        : { type: 'Literal', value: i[l] };
      o = o
        ? {
            type: 'MemberExpression',
            object: o,
            property: a,
            computed: !!(l && a.type === 'Literal'),
            optional: !1,
          }
        : a;
    }
    r = o;
  } else
    r =
      Ct(n) && !/^[a-z]/.test(n)
        ? { type: 'Identifier', name: n }
        : { type: 'Literal', value: n };
  if (r.type === 'Literal') {
    const i = r.value;
    return Zn.call(e.components, i) ? e.components[i] : i;
  }
  if (e.evaluater) return e.evaluater.evaluateExpression(r);
  Ge(e);
}
function Ge(e, n) {
  const t = new ee(
    'Cannot handle MDX estrees without `createEvaluater`',
    {
      ancestors: e.ancestors,
      place: n,
      ruleId: 'mdx-estree',
      source: 'hast-util-to-jsx-runtime',
    },
  );
  throw (
    (t.file = e.filePath || void 0),
    (t.url =
      Tr +
      '#cannot-handle-mdx-estrees-without-createevaluater'),
    t
  );
}
function io(e) {
  const n = {};
  let t;
  for (t in e) Zn.call(e, t) && (n[lo(t)] = e[t]);
  return n;
}
function lo(e) {
  let n = e.replace(Vl, oo);
  return (n.slice(0, 3) === 'ms-' && (n = '-' + n), n);
}
function oo(e) {
  return '-' + e.toLowerCase();
}
const kn = {
    action: ['form'],
    cite: ['blockquote', 'del', 'ins', 'q'],
    data: ['object'],
    formAction: ['button', 'input'],
    href: ['a', 'area', 'base', 'link'],
    icon: ['menuitem'],
    itemId: null,
    manifest: ['html'],
    ping: ['a', 'area'],
    poster: ['video'],
    src: [
      'audio',
      'embed',
      'iframe',
      'img',
      'input',
      'script',
      'source',
      'track',
      'video',
    ],
  },
  ao = {};
function so(e, n) {
  const t = ao,
    r =
      typeof t.includeImageAlt == 'boolean'
        ? t.includeImageAlt
        : !0,
    i =
      typeof t.includeHtml == 'boolean'
        ? t.includeHtml
        : !0;
  return Rr(e, r, i);
}
function Rr(e, n, t) {
  if (uo(e)) {
    if ('value' in e)
      return e.type === 'html' && !t ? '' : e.value;
    if (n && 'alt' in e && e.alt) return e.alt;
    if ('children' in e) return Mt(e.children, n, t);
  }
  return Array.isArray(e) ? Mt(e, n, t) : '';
}
function Mt(e, n, t) {
  const r = [];
  let i = -1;
  for (; ++i < e.length; ) r[i] = Rr(e[i], n, t);
  return r.join('');
}
function uo(e) {
  return !!(e && typeof e == 'object');
}
const Dt = document.createElement('i');
function tt(e) {
  const n = '&' + e + ';';
  Dt.innerHTML = n;
  const t = Dt.textContent;
  return (t.charCodeAt(t.length - 1) === 59 &&
    e !== 'semi') ||
    t === n
    ? !1
    : t;
}
function ye(e, n, t, r) {
  const i = e.length;
  let l = 0,
    o;
  if (
    (n < 0 ? (n = -n > i ? 0 : i + n) : (n = n > i ? i : n),
    (t = t > 0 ? t : 0),
    r.length < 1e4)
  )
    ((o = Array.from(r)), o.unshift(n, t), e.splice(...o));
  else
    for (t && e.splice(n, t); l < r.length; )
      ((o = r.slice(l, l + 1e4)),
        o.unshift(n, 0),
        e.splice(...o),
        (l += 1e4),
        (n += 1e4));
}
function fe(e, n) {
  return e.length > 0 ? (ye(e, e.length, 0, n), e) : n;
}
const Ot = {}.hasOwnProperty;
function co(e) {
  const n = {};
  let t = -1;
  for (; ++t < e.length; ) po(n, e[t]);
  return n;
}
function po(e, n) {
  let t;
  for (t in n) {
    const i =
        (Ot.call(e, t) ? e[t] : void 0) || (e[t] = {}),
      l = n[t];
    let o;
    if (l)
      for (o in l) {
        Ot.call(i, o) || (i[o] = []);
        const a = l[o];
        fo(i[o], Array.isArray(a) ? a : a ? [a] : []);
      }
  }
}
function fo(e, n) {
  let t = -1;
  const r = [];
  for (; ++t < n.length; )
    (n[t].add === 'after' ? e : r).push(n[t]);
  ye(e, 0, 0, r);
}
function Mr(e, n) {
  const t = Number.parseInt(e, n);
  return t < 9 ||
    t === 11 ||
    (t > 13 && t < 32) ||
    (t > 126 && t < 160) ||
    (t > 55295 && t < 57344) ||
    (t > 64975 && t < 65008) ||
    (t & 65535) === 65535 ||
    (t & 65535) === 65534 ||
    t > 1114111
    ? '�'
    : String.fromCodePoint(t);
}
function Fe(e) {
  return e
    .replace(/[\t\n\r ]+/g, ' ')
    .replace(/^ | $/g, '')
    .toLowerCase()
    .toUpperCase();
}
const ge = ve(/[A-Za-z]/),
  pe = ve(/[\dA-Za-z]/),
  ho = ve(/[#-'*+\--9=?A-Z^-~]/);
function jn(e) {
  return e !== null && (e < 32 || e === 127);
}
const $n = ve(/\d/),
  mo = ve(/[\dA-Fa-f]/),
  go = ve(/[!-/:-@[-`{-~]/);
function M(e) {
  return e !== null && e < -2;
}
function ie(e) {
  return e !== null && (e < 0 || e === 32);
}
function V(e) {
  return e === -2 || e === -1 || e === 32;
}
const yo = ve(new RegExp('\\p{P}|\\p{S}', 'u')),
  xo = ve(/\s/);
function ve(e) {
  return n;
  function n(t) {
    return (
      t !== null && t > -1 && e.test(String.fromCharCode(t))
    );
  }
}
function Be(e) {
  const n = [];
  let t = -1,
    r = 0,
    i = 0;
  for (; ++t < e.length; ) {
    const l = e.charCodeAt(t);
    let o = '';
    if (
      l === 37 &&
      pe(e.charCodeAt(t + 1)) &&
      pe(e.charCodeAt(t + 2))
    )
      i = 2;
    else if (l < 128)
      /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(l)) ||
        (o = String.fromCharCode(l));
    else if (l > 55295 && l < 57344) {
      const a = e.charCodeAt(t + 1);
      l < 56320 && a > 56319 && a < 57344
        ? ((o = String.fromCharCode(l, a)), (i = 1))
        : (o = '�');
    } else o = String.fromCharCode(l);
    (o &&
      (n.push(e.slice(r, t), encodeURIComponent(o)),
      (r = t + i + 1),
      (o = '')),
      i && ((t += i), (i = 0)));
  }
  return n.join('') + e.slice(r);
}
function G(e, n, t, r) {
  const i = r ? r - 1 : Number.POSITIVE_INFINITY;
  let l = 0;
  return o;
  function o(c) {
    return V(c) ? (e.enter(t), a(c)) : n(c);
  }
  function a(c) {
    return V(c) && l++ < i
      ? (e.consume(c), a)
      : (e.exit(t), n(c));
  }
}
const bo = { tokenize: ko };
function ko(e) {
  const n = e.attempt(
    this.parser.constructs.contentInitial,
    r,
    i,
  );
  let t;
  return n;
  function r(a) {
    if (a === null) {
      e.consume(a);
      return;
    }
    return (
      e.enter('lineEnding'),
      e.consume(a),
      e.exit('lineEnding'),
      G(e, n, 'linePrefix')
    );
  }
  function i(a) {
    return (e.enter('paragraph'), l(a));
  }
  function l(a) {
    const c = e.enter('chunkText', {
      contentType: 'text',
      previous: t,
    });
    return (t && (t.next = c), (t = c), o(a));
  }
  function o(a) {
    if (a === null) {
      (e.exit('chunkText'),
        e.exit('paragraph'),
        e.consume(a));
      return;
    }
    return M(a)
      ? (e.consume(a), e.exit('chunkText'), l)
      : (e.consume(a), o);
  }
}
const wo = { tokenize: So },
  Ft = { tokenize: Co };
function So(e) {
  const n = this,
    t = [];
  let r = 0,
    i,
    l,
    o;
  return a;
  function a(C) {
    if (r < t.length) {
      const N = t[r];
      return (
        (n.containerState = N[1]),
        e.attempt(N[0].continuation, c, s)(C)
      );
    }
    return s(C);
  }
  function c(C) {
    if ((r++, n.containerState._closeFlow)) {
      ((n.containerState._closeFlow = void 0), i && P());
      const N = n.events.length;
      let _ = N,
        x;
      for (; _--; )
        if (
          n.events[_][0] === 'exit' &&
          n.events[_][1].type === 'chunkFlow'
        ) {
          x = n.events[_][1].end;
          break;
        }
      b(r);
      let R = N;
      for (; R < n.events.length; )
        ((n.events[R][1].end = { ...x }), R++);
      return (
        ye(n.events, _ + 1, 0, n.events.slice(N)),
        (n.events.length = R),
        s(C)
      );
    }
    return a(C);
  }
  function s(C) {
    if (r === t.length) {
      if (!i) return d(C);
      if (i.currentConstruct && i.currentConstruct.concrete)
        return k(C);
      n.interrupt = !!(
        i.currentConstruct &&
        !i._gfmTableDynamicInterruptHack
      );
    }
    return ((n.containerState = {}), e.check(Ft, u, p)(C));
  }
  function u(C) {
    return (i && P(), b(r), d(C));
  }
  function p(C) {
    return (
      (n.parser.lazy[n.now().line] = r !== t.length),
      (o = n.now().offset),
      k(C)
    );
  }
  function d(C) {
    return (
      (n.containerState = {}),
      e.attempt(Ft, f, k)(C)
    );
  }
  function f(C) {
    return (
      r++,
      t.push([n.currentConstruct, n.containerState]),
      d(C)
    );
  }
  function k(C) {
    if (C === null) {
      (i && P(), b(0), e.consume(C));
      return;
    }
    return (
      (i = i || n.parser.flow(n.now())),
      e.enter('chunkFlow', {
        _tokenizer: i,
        contentType: 'flow',
        previous: l,
      }),
      y(C)
    );
  }
  function y(C) {
    if (C === null) {
      (I(e.exit('chunkFlow'), !0), b(0), e.consume(C));
      return;
    }
    return M(C)
      ? (e.consume(C),
        I(e.exit('chunkFlow')),
        (r = 0),
        (n.interrupt = void 0),
        a)
      : (e.consume(C), y);
  }
  function I(C, N) {
    const _ = n.sliceStream(C);
    if (
      (N && _.push(null),
      (C.previous = l),
      l && (l.next = C),
      (l = C),
      i.defineSkip(C.start),
      i.write(_),
      n.parser.lazy[C.start.line])
    ) {
      let x = i.events.length;
      for (; x--; )
        if (
          i.events[x][1].start.offset < o &&
          (!i.events[x][1].end ||
            i.events[x][1].end.offset > o)
        )
          return;
      const R = n.events.length;
      let q = R,
        B,
        $;
      for (; q--; )
        if (
          n.events[q][0] === 'exit' &&
          n.events[q][1].type === 'chunkFlow'
        ) {
          if (B) {
            $ = n.events[q][1].end;
            break;
          }
          B = !0;
        }
      for (b(r), x = R; x < n.events.length; )
        ((n.events[x][1].end = { ...$ }), x++);
      (ye(n.events, q + 1, 0, n.events.slice(R)),
        (n.events.length = x));
    }
  }
  function b(C) {
    let N = t.length;
    for (; N-- > C; ) {
      const _ = t[N];
      ((n.containerState = _[1]), _[0].exit.call(n, e));
    }
    t.length = C;
  }
  function P() {
    (i.write([null]),
      (l = void 0),
      (i = void 0),
      (n.containerState._closeFlow = void 0));
  }
}
function Co(e, n, t) {
  return G(
    e,
    e.attempt(this.parser.constructs.document, n, t),
    'linePrefix',
    this.parser.constructs.disable.null.includes(
      'codeIndented',
    )
      ? void 0
      : 4,
  );
}
function Nt(e) {
  if (e === null || ie(e) || xo(e)) return 1;
  if (yo(e)) return 2;
}
function rt(e, n, t) {
  const r = [];
  let i = -1;
  for (; ++i < e.length; ) {
    const l = e[i].resolveAll;
    l && !r.includes(l) && ((n = l(n, t)), r.push(l));
  }
  return n;
}
const Vn = {
  name: 'attention',
  resolveAll: vo,
  tokenize: Io,
};
function vo(e, n) {
  let t = -1,
    r,
    i,
    l,
    o,
    a,
    c,
    s,
    u;
  for (; ++t < e.length; )
    if (
      e[t][0] === 'enter' &&
      e[t][1].type === 'attentionSequence' &&
      e[t][1]._close
    ) {
      for (r = t; r--; )
        if (
          e[r][0] === 'exit' &&
          e[r][1].type === 'attentionSequence' &&
          e[r][1]._open &&
          n.sliceSerialize(e[r][1]).charCodeAt(0) ===
            n.sliceSerialize(e[t][1]).charCodeAt(0)
        ) {
          if (
            (e[r][1]._close || e[t][1]._open) &&
            (e[t][1].end.offset - e[t][1].start.offset) %
              3 &&
            !(
              (e[r][1].end.offset -
                e[r][1].start.offset +
                e[t][1].end.offset -
                e[t][1].start.offset) %
              3
            )
          )
            continue;
          c =
            e[r][1].end.offset - e[r][1].start.offset > 1 &&
            e[t][1].end.offset - e[t][1].start.offset > 1
              ? 2
              : 1;
          const p = { ...e[r][1].end },
            d = { ...e[t][1].start };
          (Bt(p, -c),
            Bt(d, c),
            (o = {
              type:
                c > 1
                  ? 'strongSequence'
                  : 'emphasisSequence',
              start: p,
              end: { ...e[r][1].end },
            }),
            (a = {
              type:
                c > 1
                  ? 'strongSequence'
                  : 'emphasisSequence',
              start: { ...e[t][1].start },
              end: d,
            }),
            (l = {
              type: c > 1 ? 'strongText' : 'emphasisText',
              start: { ...e[r][1].end },
              end: { ...e[t][1].start },
            }),
            (i = {
              type: c > 1 ? 'strong' : 'emphasis',
              start: { ...o.start },
              end: { ...a.end },
            }),
            (e[r][1].end = { ...o.start }),
            (e[t][1].start = { ...a.end }),
            (s = []),
            e[r][1].end.offset - e[r][1].start.offset &&
              (s = fe(s, [
                ['enter', e[r][1], n],
                ['exit', e[r][1], n],
              ])),
            (s = fe(s, [
              ['enter', i, n],
              ['enter', o, n],
              ['exit', o, n],
              ['enter', l, n],
            ])),
            (s = fe(
              s,
              rt(
                n.parser.constructs.insideSpan.null,
                e.slice(r + 1, t),
                n,
              ),
            )),
            (s = fe(s, [
              ['exit', l, n],
              ['enter', a, n],
              ['exit', a, n],
              ['exit', i, n],
            ])),
            e[t][1].end.offset - e[t][1].start.offset
              ? ((u = 2),
                (s = fe(s, [
                  ['enter', e[t][1], n],
                  ['exit', e[t][1], n],
                ])))
              : (u = 0),
            ye(e, r - 1, t - r + 3, s),
            (t = r + s.length - u - 2));
          break;
        }
    }
  for (t = -1; ++t < e.length; )
    e[t][1].type === 'attentionSequence' &&
      (e[t][1].type = 'data');
  return e;
}
function Io(e, n) {
  const t = this.parser.constructs.attentionMarkers.null,
    r = this.previous,
    i = Nt(r);
  let l;
  return o;
  function o(c) {
    return ((l = c), e.enter('attentionSequence'), a(c));
  }
  function a(c) {
    if (c === l) return (e.consume(c), a);
    const s = e.exit('attentionSequence'),
      u = Nt(c),
      p = !u || (u === 2 && i) || t.includes(c),
      d = !i || (i === 2 && u) || t.includes(r);
    return (
      (s._open = !!(l === 42 ? p : p && (i || !d))),
      (s._close = !!(l === 42 ? d : d && (u || !p))),
      n(c)
    );
  }
}
function Bt(e, n) {
  ((e.column += n), (e.offset += n), (e._bufferIndex += n));
}
const Eo = { name: 'autolink', tokenize: Po };
function Po(e, n, t) {
  let r = 0;
  return i;
  function i(f) {
    return (
      e.enter('autolink'),
      e.enter('autolinkMarker'),
      e.consume(f),
      e.exit('autolinkMarker'),
      e.enter('autolinkProtocol'),
      l
    );
  }
  function l(f) {
    return ge(f)
      ? (e.consume(f), o)
      : f === 64
        ? t(f)
        : s(f);
  }
  function o(f) {
    return f === 43 || f === 45 || f === 46 || pe(f)
      ? ((r = 1), a(f))
      : s(f);
  }
  function a(f) {
    return f === 58
      ? (e.consume(f), (r = 0), c)
      : (f === 43 || f === 45 || f === 46 || pe(f)) &&
          r++ < 32
        ? (e.consume(f), a)
        : ((r = 0), s(f));
  }
  function c(f) {
    return f === 62
      ? (e.exit('autolinkProtocol'),
        e.enter('autolinkMarker'),
        e.consume(f),
        e.exit('autolinkMarker'),
        e.exit('autolink'),
        n)
      : f === null || f === 32 || f === 60 || jn(f)
        ? t(f)
        : (e.consume(f), c);
  }
  function s(f) {
    return f === 64
      ? (e.consume(f), u)
      : ho(f)
        ? (e.consume(f), s)
        : t(f);
  }
  function u(f) {
    return pe(f) ? p(f) : t(f);
  }
  function p(f) {
    return f === 46
      ? (e.consume(f), (r = 0), u)
      : f === 62
        ? ((e.exit('autolinkProtocol').type =
            'autolinkEmail'),
          e.enter('autolinkMarker'),
          e.consume(f),
          e.exit('autolinkMarker'),
          e.exit('autolink'),
          n)
        : d(f);
  }
  function d(f) {
    if ((f === 45 || pe(f)) && r++ < 63) {
      const k = f === 45 ? d : p;
      return (e.consume(f), k);
    }
    return t(f);
  }
}
const fn = { partial: !0, tokenize: To };
function To(e, n, t) {
  return r;
  function r(l) {
    return V(l) ? G(e, i, 'linePrefix')(l) : i(l);
  }
  function i(l) {
    return l === null || M(l) ? n(l) : t(l);
  }
}
const Dr = {
  continuation: { tokenize: Lo },
  exit: Ao,
  name: 'blockQuote',
  tokenize: zo,
};
function zo(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    if (o === 62) {
      const a = r.containerState;
      return (
        a.open ||
          (e.enter('blockQuote', { _container: !0 }),
          (a.open = !0)),
        e.enter('blockQuotePrefix'),
        e.enter('blockQuoteMarker'),
        e.consume(o),
        e.exit('blockQuoteMarker'),
        l
      );
    }
    return t(o);
  }
  function l(o) {
    return V(o)
      ? (e.enter('blockQuotePrefixWhitespace'),
        e.consume(o),
        e.exit('blockQuotePrefixWhitespace'),
        e.exit('blockQuotePrefix'),
        n)
      : (e.exit('blockQuotePrefix'), n(o));
  }
}
function Lo(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    return V(o)
      ? G(
          e,
          l,
          'linePrefix',
          r.parser.constructs.disable.null.includes(
            'codeIndented',
          )
            ? void 0
            : 4,
        )(o)
      : l(o);
  }
  function l(o) {
    return e.attempt(Dr, n, t)(o);
  }
}
function Ao(e) {
  e.exit('blockQuote');
}
const Or = { name: 'characterEscape', tokenize: Ro };
function Ro(e, n, t) {
  return r;
  function r(l) {
    return (
      e.enter('characterEscape'),
      e.enter('escapeMarker'),
      e.consume(l),
      e.exit('escapeMarker'),
      i
    );
  }
  function i(l) {
    return go(l)
      ? (e.enter('characterEscapeValue'),
        e.consume(l),
        e.exit('characterEscapeValue'),
        e.exit('characterEscape'),
        n)
      : t(l);
  }
}
const Fr = { name: 'characterReference', tokenize: Mo };
function Mo(e, n, t) {
  const r = this;
  let i = 0,
    l,
    o;
  return a;
  function a(p) {
    return (
      e.enter('characterReference'),
      e.enter('characterReferenceMarker'),
      e.consume(p),
      e.exit('characterReferenceMarker'),
      c
    );
  }
  function c(p) {
    return p === 35
      ? (e.enter('characterReferenceMarkerNumeric'),
        e.consume(p),
        e.exit('characterReferenceMarkerNumeric'),
        s)
      : (e.enter('characterReferenceValue'),
        (l = 31),
        (o = pe),
        u(p));
  }
  function s(p) {
    return p === 88 || p === 120
      ? (e.enter('characterReferenceMarkerHexadecimal'),
        e.consume(p),
        e.exit('characterReferenceMarkerHexadecimal'),
        e.enter('characterReferenceValue'),
        (l = 6),
        (o = mo),
        u)
      : (e.enter('characterReferenceValue'),
        (l = 7),
        (o = $n),
        u(p));
  }
  function u(p) {
    if (p === 59 && i) {
      const d = e.exit('characterReferenceValue');
      return o === pe && !tt(r.sliceSerialize(d))
        ? t(p)
        : (e.enter('characterReferenceMarker'),
          e.consume(p),
          e.exit('characterReferenceMarker'),
          e.exit('characterReference'),
          n);
    }
    return o(p) && i++ < l ? (e.consume(p), u) : t(p);
  }
}
const _t = { partial: !0, tokenize: Oo },
  jt = { concrete: !0, name: 'codeFenced', tokenize: Do };
function Do(e, n, t) {
  const r = this,
    i = { partial: !0, tokenize: _ };
  let l = 0,
    o = 0,
    a;
  return c;
  function c(x) {
    return s(x);
  }
  function s(x) {
    const R = r.events[r.events.length - 1];
    return (
      (l =
        R && R[1].type === 'linePrefix'
          ? R[2].sliceSerialize(R[1], !0).length
          : 0),
      (a = x),
      e.enter('codeFenced'),
      e.enter('codeFencedFence'),
      e.enter('codeFencedFenceSequence'),
      u(x)
    );
  }
  function u(x) {
    return x === a
      ? (o++, e.consume(x), u)
      : o < 3
        ? t(x)
        : (e.exit('codeFencedFenceSequence'),
          V(x) ? G(e, p, 'whitespace')(x) : p(x));
  }
  function p(x) {
    return x === null || M(x)
      ? (e.exit('codeFencedFence'),
        r.interrupt ? n(x) : e.check(_t, y, N)(x))
      : (e.enter('codeFencedFenceInfo'),
        e.enter('chunkString', { contentType: 'string' }),
        d(x));
  }
  function d(x) {
    return x === null || M(x)
      ? (e.exit('chunkString'),
        e.exit('codeFencedFenceInfo'),
        p(x))
      : V(x)
        ? (e.exit('chunkString'),
          e.exit('codeFencedFenceInfo'),
          G(e, f, 'whitespace')(x))
        : x === 96 && x === a
          ? t(x)
          : (e.consume(x), d);
  }
  function f(x) {
    return x === null || M(x)
      ? p(x)
      : (e.enter('codeFencedFenceMeta'),
        e.enter('chunkString', { contentType: 'string' }),
        k(x));
  }
  function k(x) {
    return x === null || M(x)
      ? (e.exit('chunkString'),
        e.exit('codeFencedFenceMeta'),
        p(x))
      : x === 96 && x === a
        ? t(x)
        : (e.consume(x), k);
  }
  function y(x) {
    return e.attempt(i, N, I)(x);
  }
  function I(x) {
    return (
      e.enter('lineEnding'),
      e.consume(x),
      e.exit('lineEnding'),
      b
    );
  }
  function b(x) {
    return l > 0 && V(x)
      ? G(e, P, 'linePrefix', l + 1)(x)
      : P(x);
  }
  function P(x) {
    return x === null || M(x)
      ? e.check(_t, y, N)(x)
      : (e.enter('codeFlowValue'), C(x));
  }
  function C(x) {
    return x === null || M(x)
      ? (e.exit('codeFlowValue'), P(x))
      : (e.consume(x), C);
  }
  function N(x) {
    return (e.exit('codeFenced'), n(x));
  }
  function _(x, R, q) {
    let B = 0;
    return $;
    function $(A) {
      return (
        x.enter('lineEnding'),
        x.consume(A),
        x.exit('lineEnding'),
        L
      );
    }
    function L(A) {
      return (
        x.enter('codeFencedFence'),
        V(A)
          ? G(
              x,
              v,
              'linePrefix',
              r.parser.constructs.disable.null.includes(
                'codeIndented',
              )
                ? void 0
                : 4,
            )(A)
          : v(A)
      );
    }
    function v(A) {
      return A === a
        ? (x.enter('codeFencedFenceSequence'), z(A))
        : q(A);
    }
    function z(A) {
      return A === a
        ? (B++, x.consume(A), z)
        : B >= o
          ? (x.exit('codeFencedFenceSequence'),
            V(A) ? G(x, E, 'whitespace')(A) : E(A))
          : q(A);
    }
    function E(A) {
      return A === null || M(A)
        ? (x.exit('codeFencedFence'), R(A))
        : q(A);
    }
  }
}
function Oo(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    return o === null
      ? t(o)
      : (e.enter('lineEnding'),
        e.consume(o),
        e.exit('lineEnding'),
        l);
  }
  function l(o) {
    return r.parser.lazy[r.now().line] ? t(o) : n(o);
  }
}
const wn = { name: 'codeIndented', tokenize: No },
  Fo = { partial: !0, tokenize: Bo };
function No(e, n, t) {
  const r = this;
  return i;
  function i(s) {
    return (
      e.enter('codeIndented'),
      G(e, l, 'linePrefix', 5)(s)
    );
  }
  function l(s) {
    const u = r.events[r.events.length - 1];
    return u &&
      u[1].type === 'linePrefix' &&
      u[2].sliceSerialize(u[1], !0).length >= 4
      ? o(s)
      : t(s);
  }
  function o(s) {
    return s === null
      ? c(s)
      : M(s)
        ? e.attempt(Fo, o, c)(s)
        : (e.enter('codeFlowValue'), a(s));
  }
  function a(s) {
    return s === null || M(s)
      ? (e.exit('codeFlowValue'), o(s))
      : (e.consume(s), a);
  }
  function c(s) {
    return (e.exit('codeIndented'), n(s));
  }
}
function Bo(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    return r.parser.lazy[r.now().line]
      ? t(o)
      : M(o)
        ? (e.enter('lineEnding'),
          e.consume(o),
          e.exit('lineEnding'),
          i)
        : G(e, l, 'linePrefix', 5)(o);
  }
  function l(o) {
    const a = r.events[r.events.length - 1];
    return a &&
      a[1].type === 'linePrefix' &&
      a[2].sliceSerialize(a[1], !0).length >= 4
      ? n(o)
      : M(o)
        ? i(o)
        : t(o);
  }
}
const _o = {
  name: 'codeText',
  previous: $o,
  resolve: jo,
  tokenize: Vo,
};
function jo(e) {
  let n = e.length - 4,
    t = 3,
    r,
    i;
  if (
    (e[t][1].type === 'lineEnding' ||
      e[t][1].type === 'space') &&
    (e[n][1].type === 'lineEnding' ||
      e[n][1].type === 'space')
  ) {
    for (r = t; ++r < n; )
      if (e[r][1].type === 'codeTextData') {
        ((e[t][1].type = 'codeTextPadding'),
          (e[n][1].type = 'codeTextPadding'),
          (t += 2),
          (n -= 2));
        break;
      }
  }
  for (r = t - 1, n++; ++r <= n; )
    i === void 0
      ? r !== n && e[r][1].type !== 'lineEnding' && (i = r)
      : (r === n || e[r][1].type === 'lineEnding') &&
        ((e[i][1].type = 'codeTextData'),
        r !== i + 2 &&
          ((e[i][1].end = e[r - 1][1].end),
          e.splice(i + 2, r - i - 2),
          (n -= r - i - 2),
          (r = i + 2)),
        (i = void 0));
  return e;
}
function $o(e) {
  return (
    e !== 96 ||
    this.events[this.events.length - 1][1].type ===
      'characterEscape'
  );
}
function Vo(e, n, t) {
  let r = 0,
    i,
    l;
  return o;
  function o(p) {
    return (
      e.enter('codeText'),
      e.enter('codeTextSequence'),
      a(p)
    );
  }
  function a(p) {
    return p === 96
      ? (e.consume(p), r++, a)
      : (e.exit('codeTextSequence'), c(p));
  }
  function c(p) {
    return p === null
      ? t(p)
      : p === 32
        ? (e.enter('space'),
          e.consume(p),
          e.exit('space'),
          c)
        : p === 96
          ? ((l = e.enter('codeTextSequence')),
            (i = 0),
            u(p))
          : M(p)
            ? (e.enter('lineEnding'),
              e.consume(p),
              e.exit('lineEnding'),
              c)
            : (e.enter('codeTextData'), s(p));
  }
  function s(p) {
    return p === null || p === 32 || p === 96 || M(p)
      ? (e.exit('codeTextData'), c(p))
      : (e.consume(p), s);
  }
  function u(p) {
    return p === 96
      ? (e.consume(p), i++, u)
      : i === r
        ? (e.exit('codeTextSequence'),
          e.exit('codeText'),
          n(p))
        : ((l.type = 'codeTextData'), s(p));
  }
}
class Ho {
  constructor(n) {
    ((this.left = n ? [...n] : []), (this.right = []));
  }
  get(n) {
    if (n < 0 || n >= this.left.length + this.right.length)
      throw new RangeError(
        'Cannot access index `' +
          n +
          '` in a splice buffer of size `' +
          (this.left.length + this.right.length) +
          '`',
      );
    return n < this.left.length
      ? this.left[n]
      : this.right[
          this.right.length - n + this.left.length - 1
        ];
  }
  get length() {
    return this.left.length + this.right.length;
  }
  shift() {
    return (this.setCursor(0), this.right.pop());
  }
  slice(n, t) {
    const r = t ?? Number.POSITIVE_INFINITY;
    return r < this.left.length
      ? this.left.slice(n, r)
      : n > this.left.length
        ? this.right
            .slice(
              this.right.length - r + this.left.length,
              this.right.length - n + this.left.length,
            )
            .reverse()
        : this.left
            .slice(n)
            .concat(
              this.right
                .slice(
                  this.right.length - r + this.left.length,
                )
                .reverse(),
            );
  }
  splice(n, t, r) {
    const i = t || 0;
    this.setCursor(Math.trunc(n));
    const l = this.right.splice(
      this.right.length - i,
      Number.POSITIVE_INFINITY,
    );
    return (r && Ue(this.left, r), l.reverse());
  }
  pop() {
    return (
      this.setCursor(Number.POSITIVE_INFINITY),
      this.left.pop()
    );
  }
  push(n) {
    (this.setCursor(Number.POSITIVE_INFINITY),
      this.left.push(n));
  }
  pushMany(n) {
    (this.setCursor(Number.POSITIVE_INFINITY),
      Ue(this.left, n));
  }
  unshift(n) {
    (this.setCursor(0), this.right.push(n));
  }
  unshiftMany(n) {
    (this.setCursor(0), Ue(this.right, n.reverse()));
  }
  setCursor(n) {
    if (
      !(
        n === this.left.length ||
        (n > this.left.length && this.right.length === 0) ||
        (n < 0 && this.left.length === 0)
      )
    )
      if (n < this.left.length) {
        const t = this.left.splice(
          n,
          Number.POSITIVE_INFINITY,
        );
        Ue(this.right, t.reverse());
      } else {
        const t = this.right.splice(
          this.left.length + this.right.length - n,
          Number.POSITIVE_INFINITY,
        );
        Ue(this.left, t.reverse());
      }
  }
}
function Ue(e, n) {
  let t = 0;
  if (n.length < 1e4) e.push(...n);
  else
    for (; t < n.length; )
      (e.push(...n.slice(t, t + 1e4)), (t += 1e4));
}
function Nr(e) {
  const n = {};
  let t = -1,
    r,
    i,
    l,
    o,
    a,
    c,
    s;
  const u = new Ho(e);
  for (; ++t < u.length; ) {
    for (; t in n; ) t = n[t];
    if (
      ((r = u.get(t)),
      t &&
        r[1].type === 'chunkFlow' &&
        u.get(t - 1)[1].type === 'listItemPrefix' &&
        ((c = r[1]._tokenizer.events),
        (l = 0),
        l < c.length &&
          c[l][1].type === 'lineEndingBlank' &&
          (l += 2),
        l < c.length && c[l][1].type === 'content'))
    )
      for (; ++l < c.length && c[l][1].type !== 'content'; )
        c[l][1].type === 'chunkText' &&
          ((c[l][1]._isInFirstContentOfListItem = !0), l++);
    if (r[0] === 'enter')
      r[1].contentType &&
        (Object.assign(n, Uo(u, t)), (t = n[t]), (s = !0));
    else if (r[1]._container) {
      for (l = t, i = void 0; l--; )
        if (
          ((o = u.get(l)),
          o[1].type === 'lineEnding' ||
            o[1].type === 'lineEndingBlank')
        )
          o[0] === 'enter' &&
            (i && (u.get(i)[1].type = 'lineEndingBlank'),
            (o[1].type = 'lineEnding'),
            (i = l));
        else if (
          !(
            o[1].type === 'linePrefix' ||
            o[1].type === 'listItemIndent'
          )
        )
          break;
      i &&
        ((r[1].end = { ...u.get(i)[1].start }),
        (a = u.slice(i, t)),
        a.unshift(r),
        u.splice(i, t - i + 1, a));
    }
  }
  return (
    ye(e, 0, Number.POSITIVE_INFINITY, u.slice(0)),
    !s
  );
}
function Uo(e, n) {
  const t = e.get(n)[1],
    r = e.get(n)[2];
  let i = n - 1;
  const l = [];
  let o = t._tokenizer;
  o ||
    ((o = r.parser[t.contentType](t.start)),
    t._contentTypeTextTrailing &&
      (o._contentTypeTextTrailing = !0));
  const a = o.events,
    c = [],
    s = {};
  let u,
    p,
    d = -1,
    f = t,
    k = 0,
    y = 0;
  const I = [y];
  for (; f; ) {
    for (; e.get(++i)[1] !== f; );
    (l.push(i),
      f._tokenizer ||
        ((u = r.sliceStream(f)),
        f.next || u.push(null),
        p && o.defineSkip(f.start),
        f._isInFirstContentOfListItem &&
          (o._gfmTasklistFirstContentOfListItem = !0),
        o.write(u),
        f._isInFirstContentOfListItem &&
          (o._gfmTasklistFirstContentOfListItem = void 0)),
      (p = f),
      (f = f.next));
  }
  for (f = t; ++d < a.length; )
    a[d][0] === 'exit' &&
      a[d - 1][0] === 'enter' &&
      a[d][1].type === a[d - 1][1].type &&
      a[d][1].start.line !== a[d][1].end.line &&
      ((y = d + 1),
      I.push(y),
      (f._tokenizer = void 0),
      (f.previous = void 0),
      (f = f.next));
  for (
    o.events = [],
      f
        ? ((f._tokenizer = void 0), (f.previous = void 0))
        : I.pop(),
      d = I.length;
    d--;
  ) {
    const b = a.slice(I[d], I[d + 1]),
      P = l.pop();
    (c.push([P, P + b.length - 1]), e.splice(P, 2, b));
  }
  for (c.reverse(), d = -1; ++d < c.length; )
    ((s[k + c[d][0]] = k + c[d][1]),
      (k += c[d][1] - c[d][0] - 1));
  return s;
}
const qo = { resolve: Xo, tokenize: Yo },
  Wo = { partial: !0, tokenize: Qo };
function Xo(e) {
  return (Nr(e), e);
}
function Yo(e, n) {
  let t;
  return r;
  function r(a) {
    return (
      e.enter('content'),
      (t = e.enter('chunkContent', {
        contentType: 'content',
      })),
      i(a)
    );
  }
  function i(a) {
    return a === null
      ? l(a)
      : M(a)
        ? e.check(Wo, o, l)(a)
        : (e.consume(a), i);
  }
  function l(a) {
    return (
      e.exit('chunkContent'),
      e.exit('content'),
      n(a)
    );
  }
  function o(a) {
    return (
      e.consume(a),
      e.exit('chunkContent'),
      (t.next = e.enter('chunkContent', {
        contentType: 'content',
        previous: t,
      })),
      (t = t.next),
      i
    );
  }
}
function Qo(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    return (
      e.exit('chunkContent'),
      e.enter('lineEnding'),
      e.consume(o),
      e.exit('lineEnding'),
      G(e, l, 'linePrefix')
    );
  }
  function l(o) {
    if (o === null || M(o)) return t(o);
    const a = r.events[r.events.length - 1];
    return !r.parser.constructs.disable.null.includes(
      'codeIndented',
    ) &&
      a &&
      a[1].type === 'linePrefix' &&
      a[2].sliceSerialize(a[1], !0).length >= 4
      ? n(o)
      : e.interrupt(r.parser.constructs.flow, t, n)(o);
  }
}
function Br(e, n, t, r, i, l, o, a, c) {
  const s = c || Number.POSITIVE_INFINITY;
  let u = 0;
  return p;
  function p(b) {
    return b === 60
      ? (e.enter(r),
        e.enter(i),
        e.enter(l),
        e.consume(b),
        e.exit(l),
        d)
      : b === null || b === 32 || b === 41 || jn(b)
        ? t(b)
        : (e.enter(r),
          e.enter(o),
          e.enter(a),
          e.enter('chunkString', { contentType: 'string' }),
          y(b));
  }
  function d(b) {
    return b === 62
      ? (e.enter(l),
        e.consume(b),
        e.exit(l),
        e.exit(i),
        e.exit(r),
        n)
      : (e.enter(a),
        e.enter('chunkString', { contentType: 'string' }),
        f(b));
  }
  function f(b) {
    return b === 62
      ? (e.exit('chunkString'), e.exit(a), d(b))
      : b === null || b === 60 || M(b)
        ? t(b)
        : (e.consume(b), b === 92 ? k : f);
  }
  function k(b) {
    return b === 60 || b === 62 || b === 92
      ? (e.consume(b), f)
      : f(b);
  }
  function y(b) {
    return !u && (b === null || b === 41 || ie(b))
      ? (e.exit('chunkString'),
        e.exit(a),
        e.exit(o),
        e.exit(r),
        n(b))
      : u < s && b === 40
        ? (e.consume(b), u++, y)
        : b === 41
          ? (e.consume(b), u--, y)
          : b === null || b === 32 || b === 40 || jn(b)
            ? t(b)
            : (e.consume(b), b === 92 ? I : y);
  }
  function I(b) {
    return b === 40 || b === 41 || b === 92
      ? (e.consume(b), y)
      : y(b);
  }
}
function _r(e, n, t, r, i, l) {
  const o = this;
  let a = 0,
    c;
  return s;
  function s(f) {
    return (
      e.enter(r),
      e.enter(i),
      e.consume(f),
      e.exit(i),
      e.enter(l),
      u
    );
  }
  function u(f) {
    return a > 999 ||
      f === null ||
      f === 91 ||
      (f === 93 && !c) ||
      (f === 94 &&
        !a &&
        '_hiddenFootnoteSupport' in o.parser.constructs)
      ? t(f)
      : f === 93
        ? (e.exit(l),
          e.enter(i),
          e.consume(f),
          e.exit(i),
          e.exit(r),
          n)
        : M(f)
          ? (e.enter('lineEnding'),
            e.consume(f),
            e.exit('lineEnding'),
            u)
          : (e.enter('chunkString', {
              contentType: 'string',
            }),
            p(f));
  }
  function p(f) {
    return f === null ||
      f === 91 ||
      f === 93 ||
      M(f) ||
      a++ > 999
      ? (e.exit('chunkString'), u(f))
      : (e.consume(f), c || (c = !V(f)), f === 92 ? d : p);
  }
  function d(f) {
    return f === 91 || f === 92 || f === 93
      ? (e.consume(f), a++, p)
      : p(f);
  }
}
function jr(e, n, t, r, i, l) {
  let o;
  return a;
  function a(d) {
    return d === 34 || d === 39 || d === 40
      ? (e.enter(r),
        e.enter(i),
        e.consume(d),
        e.exit(i),
        (o = d === 40 ? 41 : d),
        c)
      : t(d);
  }
  function c(d) {
    return d === o
      ? (e.enter(i), e.consume(d), e.exit(i), e.exit(r), n)
      : (e.enter(l), s(d));
  }
  function s(d) {
    return d === o
      ? (e.exit(l), c(o))
      : d === null
        ? t(d)
        : M(d)
          ? (e.enter('lineEnding'),
            e.consume(d),
            e.exit('lineEnding'),
            G(e, s, 'linePrefix'))
          : (e.enter('chunkString', {
              contentType: 'string',
            }),
            u(d));
  }
  function u(d) {
    return d === o || d === null || M(d)
      ? (e.exit('chunkString'), s(d))
      : (e.consume(d), d === 92 ? p : u);
  }
  function p(d) {
    return d === o || d === 92 ? (e.consume(d), u) : u(d);
  }
}
function Xe(e, n) {
  let t;
  return r;
  function r(i) {
    return M(i)
      ? (e.enter('lineEnding'),
        e.consume(i),
        e.exit('lineEnding'),
        (t = !0),
        r)
      : V(i)
        ? G(e, r, t ? 'linePrefix' : 'lineSuffix')(i)
        : n(i);
  }
}
const Go = { name: 'definition', tokenize: Jo },
  Ko = { partial: !0, tokenize: Zo };
function Jo(e, n, t) {
  const r = this;
  let i;
  return l;
  function l(f) {
    return (e.enter('definition'), o(f));
  }
  function o(f) {
    return _r.call(
      r,
      e,
      a,
      t,
      'definitionLabel',
      'definitionLabelMarker',
      'definitionLabelString',
    )(f);
  }
  function a(f) {
    return (
      (i = Fe(
        r
          .sliceSerialize(r.events[r.events.length - 1][1])
          .slice(1, -1),
      )),
      f === 58
        ? (e.enter('definitionMarker'),
          e.consume(f),
          e.exit('definitionMarker'),
          c)
        : t(f)
    );
  }
  function c(f) {
    return ie(f) ? Xe(e, s)(f) : s(f);
  }
  function s(f) {
    return Br(
      e,
      u,
      t,
      'definitionDestination',
      'definitionDestinationLiteral',
      'definitionDestinationLiteralMarker',
      'definitionDestinationRaw',
      'definitionDestinationString',
    )(f);
  }
  function u(f) {
    return e.attempt(Ko, p, p)(f);
  }
  function p(f) {
    return V(f) ? G(e, d, 'whitespace')(f) : d(f);
  }
  function d(f) {
    return f === null || M(f)
      ? (e.exit('definition'),
        r.parser.defined.push(i),
        n(f))
      : t(f);
  }
}
function Zo(e, n, t) {
  return r;
  function r(a) {
    return ie(a) ? Xe(e, i)(a) : t(a);
  }
  function i(a) {
    return jr(
      e,
      l,
      t,
      'definitionTitle',
      'definitionTitleMarker',
      'definitionTitleString',
    )(a);
  }
  function l(a) {
    return V(a) ? G(e, o, 'whitespace')(a) : o(a);
  }
  function o(a) {
    return a === null || M(a) ? n(a) : t(a);
  }
}
const ea = { name: 'hardBreakEscape', tokenize: na };
function na(e, n, t) {
  return r;
  function r(l) {
    return (e.enter('hardBreakEscape'), e.consume(l), i);
  }
  function i(l) {
    return M(l) ? (e.exit('hardBreakEscape'), n(l)) : t(l);
  }
}
const ta = {
  name: 'headingAtx',
  resolve: ra,
  tokenize: ia,
};
function ra(e, n) {
  let t = e.length - 2,
    r = 3,
    i,
    l;
  return (
    e[r][1].type === 'whitespace' && (r += 2),
    t - 2 > r && e[t][1].type === 'whitespace' && (t -= 2),
    e[t][1].type === 'atxHeadingSequence' &&
      (r === t - 1 ||
        (t - 4 > r && e[t - 2][1].type === 'whitespace')) &&
      (t -= r + 1 === t ? 2 : 4),
    t > r &&
      ((i = {
        type: 'atxHeadingText',
        start: e[r][1].start,
        end: e[t][1].end,
      }),
      (l = {
        type: 'chunkText',
        start: e[r][1].start,
        end: e[t][1].end,
        contentType: 'text',
      }),
      ye(e, r, t - r + 1, [
        ['enter', i, n],
        ['enter', l, n],
        ['exit', l, n],
        ['exit', i, n],
      ])),
    e
  );
}
function ia(e, n, t) {
  let r = 0;
  return i;
  function i(u) {
    return (e.enter('atxHeading'), l(u));
  }
  function l(u) {
    return (e.enter('atxHeadingSequence'), o(u));
  }
  function o(u) {
    return u === 35 && r++ < 6
      ? (e.consume(u), o)
      : u === null || ie(u)
        ? (e.exit('atxHeadingSequence'), a(u))
        : t(u);
  }
  function a(u) {
    return u === 35
      ? (e.enter('atxHeadingSequence'), c(u))
      : u === null || M(u)
        ? (e.exit('atxHeading'), n(u))
        : V(u)
          ? G(e, a, 'whitespace')(u)
          : (e.enter('atxHeadingText'), s(u));
  }
  function c(u) {
    return u === 35
      ? (e.consume(u), c)
      : (e.exit('atxHeadingSequence'), a(u));
  }
  function s(u) {
    return u === null || u === 35 || ie(u)
      ? (e.exit('atxHeadingText'), a(u))
      : (e.consume(u), s);
  }
}
const la = [
    'address',
    'article',
    'aside',
    'base',
    'basefont',
    'blockquote',
    'body',
    'caption',
    'center',
    'col',
    'colgroup',
    'dd',
    'details',
    'dialog',
    'dir',
    'div',
    'dl',
    'dt',
    'fieldset',
    'figcaption',
    'figure',
    'footer',
    'form',
    'frame',
    'frameset',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'head',
    'header',
    'hr',
    'html',
    'iframe',
    'legend',
    'li',
    'link',
    'main',
    'menu',
    'menuitem',
    'nav',
    'noframes',
    'ol',
    'optgroup',
    'option',
    'p',
    'param',
    'search',
    'section',
    'summary',
    'table',
    'tbody',
    'td',
    'tfoot',
    'th',
    'thead',
    'title',
    'tr',
    'track',
    'ul',
  ],
  $t = ['pre', 'script', 'style', 'textarea'],
  oa = {
    concrete: !0,
    name: 'htmlFlow',
    resolveTo: ua,
    tokenize: ca,
  },
  aa = { partial: !0, tokenize: fa },
  sa = { partial: !0, tokenize: pa };
function ua(e) {
  let n = e.length;
  for (
    ;
    n-- &&
    !(e[n][0] === 'enter' && e[n][1].type === 'htmlFlow');
  );
  return (
    n > 1 &&
      e[n - 2][1].type === 'linePrefix' &&
      ((e[n][1].start = e[n - 2][1].start),
      (e[n + 1][1].start = e[n - 2][1].start),
      e.splice(n - 2, 2)),
    e
  );
}
function ca(e, n, t) {
  const r = this;
  let i, l, o, a, c;
  return s;
  function s(m) {
    return u(m);
  }
  function u(m) {
    return (
      e.enter('htmlFlow'),
      e.enter('htmlFlowData'),
      e.consume(m),
      p
    );
  }
  function p(m) {
    return m === 33
      ? (e.consume(m), d)
      : m === 47
        ? (e.consume(m), (l = !0), y)
        : m === 63
          ? (e.consume(m), (i = 3), r.interrupt ? n : h)
          : ge(m)
            ? (e.consume(m),
              (o = String.fromCharCode(m)),
              I)
            : t(m);
  }
  function d(m) {
    return m === 45
      ? (e.consume(m), (i = 2), f)
      : m === 91
        ? (e.consume(m), (i = 5), (a = 0), k)
        : ge(m)
          ? (e.consume(m), (i = 4), r.interrupt ? n : h)
          : t(m);
  }
  function f(m) {
    return m === 45
      ? (e.consume(m), r.interrupt ? n : h)
      : t(m);
  }
  function k(m) {
    const se = 'CDATA[';
    return m === se.charCodeAt(a++)
      ? (e.consume(m),
        a === se.length ? (r.interrupt ? n : v) : k)
      : t(m);
  }
  function y(m) {
    return ge(m)
      ? (e.consume(m), (o = String.fromCharCode(m)), I)
      : t(m);
  }
  function I(m) {
    if (m === null || m === 47 || m === 62 || ie(m)) {
      const se = m === 47,
        H = o.toLowerCase();
      return !se && !l && $t.includes(H)
        ? ((i = 1), r.interrupt ? n(m) : v(m))
        : la.includes(o.toLowerCase())
          ? ((i = 6),
            se
              ? (e.consume(m), b)
              : r.interrupt
                ? n(m)
                : v(m))
          : ((i = 7),
            r.interrupt && !r.parser.lazy[r.now().line]
              ? t(m)
              : l
                ? P(m)
                : C(m));
    }
    return m === 45 || pe(m)
      ? (e.consume(m), (o += String.fromCharCode(m)), I)
      : t(m);
  }
  function b(m) {
    return m === 62
      ? (e.consume(m), r.interrupt ? n : v)
      : t(m);
  }
  function P(m) {
    return V(m) ? (e.consume(m), P) : $(m);
  }
  function C(m) {
    return m === 47
      ? (e.consume(m), $)
      : m === 58 || m === 95 || ge(m)
        ? (e.consume(m), N)
        : V(m)
          ? (e.consume(m), C)
          : $(m);
  }
  function N(m) {
    return m === 45 ||
      m === 46 ||
      m === 58 ||
      m === 95 ||
      pe(m)
      ? (e.consume(m), N)
      : _(m);
  }
  function _(m) {
    return m === 61
      ? (e.consume(m), x)
      : V(m)
        ? (e.consume(m), _)
        : C(m);
  }
  function x(m) {
    return m === null ||
      m === 60 ||
      m === 61 ||
      m === 62 ||
      m === 96
      ? t(m)
      : m === 34 || m === 39
        ? (e.consume(m), (c = m), R)
        : V(m)
          ? (e.consume(m), x)
          : q(m);
  }
  function R(m) {
    return m === c
      ? (e.consume(m), (c = null), B)
      : m === null || M(m)
        ? t(m)
        : (e.consume(m), R);
  }
  function q(m) {
    return m === null ||
      m === 34 ||
      m === 39 ||
      m === 47 ||
      m === 60 ||
      m === 61 ||
      m === 62 ||
      m === 96 ||
      ie(m)
      ? _(m)
      : (e.consume(m), q);
  }
  function B(m) {
    return m === 47 || m === 62 || V(m) ? C(m) : t(m);
  }
  function $(m) {
    return m === 62 ? (e.consume(m), L) : t(m);
  }
  function L(m) {
    return m === null || M(m)
      ? v(m)
      : V(m)
        ? (e.consume(m), L)
        : t(m);
  }
  function v(m) {
    return m === 45 && i === 2
      ? (e.consume(m), X)
      : m === 60 && i === 1
        ? (e.consume(m), K)
        : m === 62 && i === 4
          ? (e.consume(m), ae)
          : m === 63 && i === 3
            ? (e.consume(m), h)
            : m === 93 && i === 5
              ? (e.consume(m), Y)
              : M(m) && (i === 6 || i === 7)
                ? (e.exit('htmlFlowData'),
                  e.check(aa, he, z)(m))
                : m === null || M(m)
                  ? (e.exit('htmlFlowData'), z(m))
                  : (e.consume(m), v);
  }
  function z(m) {
    return e.check(sa, E, he)(m);
  }
  function E(m) {
    return (
      e.enter('lineEnding'),
      e.consume(m),
      e.exit('lineEnding'),
      A
    );
  }
  function A(m) {
    return m === null || M(m)
      ? z(m)
      : (e.enter('htmlFlowData'), v(m));
  }
  function X(m) {
    return m === 45 ? (e.consume(m), h) : v(m);
  }
  function K(m) {
    return m === 47 ? (e.consume(m), (o = ''), D) : v(m);
  }
  function D(m) {
    if (m === 62) {
      const se = o.toLowerCase();
      return $t.includes(se) ? (e.consume(m), ae) : v(m);
    }
    return ge(m) && o.length < 8
      ? (e.consume(m), (o += String.fromCharCode(m)), D)
      : v(m);
  }
  function Y(m) {
    return m === 93 ? (e.consume(m), h) : v(m);
  }
  function h(m) {
    return m === 62
      ? (e.consume(m), ae)
      : m === 45 && i === 2
        ? (e.consume(m), h)
        : v(m);
  }
  function ae(m) {
    return m === null || M(m)
      ? (e.exit('htmlFlowData'), he(m))
      : (e.consume(m), ae);
  }
  function he(m) {
    return (e.exit('htmlFlow'), n(m));
  }
}
function pa(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    return M(o)
      ? (e.enter('lineEnding'),
        e.consume(o),
        e.exit('lineEnding'),
        l)
      : t(o);
  }
  function l(o) {
    return r.parser.lazy[r.now().line] ? t(o) : n(o);
  }
}
function fa(e, n, t) {
  return r;
  function r(i) {
    return (
      e.enter('lineEnding'),
      e.consume(i),
      e.exit('lineEnding'),
      e.attempt(fn, n, t)
    );
  }
}
const ha = { name: 'htmlText', tokenize: da };
function da(e, n, t) {
  const r = this;
  let i, l, o;
  return a;
  function a(h) {
    return (
      e.enter('htmlText'),
      e.enter('htmlTextData'),
      e.consume(h),
      c
    );
  }
  function c(h) {
    return h === 33
      ? (e.consume(h), s)
      : h === 47
        ? (e.consume(h), _)
        : h === 63
          ? (e.consume(h), C)
          : ge(h)
            ? (e.consume(h), q)
            : t(h);
  }
  function s(h) {
    return h === 45
      ? (e.consume(h), u)
      : h === 91
        ? (e.consume(h), (l = 0), k)
        : ge(h)
          ? (e.consume(h), P)
          : t(h);
  }
  function u(h) {
    return h === 45 ? (e.consume(h), f) : t(h);
  }
  function p(h) {
    return h === null
      ? t(h)
      : h === 45
        ? (e.consume(h), d)
        : M(h)
          ? ((o = p), K(h))
          : (e.consume(h), p);
  }
  function d(h) {
    return h === 45 ? (e.consume(h), f) : p(h);
  }
  function f(h) {
    return h === 62 ? X(h) : h === 45 ? d(h) : p(h);
  }
  function k(h) {
    const ae = 'CDATA[';
    return h === ae.charCodeAt(l++)
      ? (e.consume(h), l === ae.length ? y : k)
      : t(h);
  }
  function y(h) {
    return h === null
      ? t(h)
      : h === 93
        ? (e.consume(h), I)
        : M(h)
          ? ((o = y), K(h))
          : (e.consume(h), y);
  }
  function I(h) {
    return h === 93 ? (e.consume(h), b) : y(h);
  }
  function b(h) {
    return h === 62
      ? X(h)
      : h === 93
        ? (e.consume(h), b)
        : y(h);
  }
  function P(h) {
    return h === null || h === 62
      ? X(h)
      : M(h)
        ? ((o = P), K(h))
        : (e.consume(h), P);
  }
  function C(h) {
    return h === null
      ? t(h)
      : h === 63
        ? (e.consume(h), N)
        : M(h)
          ? ((o = C), K(h))
          : (e.consume(h), C);
  }
  function N(h) {
    return h === 62 ? X(h) : C(h);
  }
  function _(h) {
    return ge(h) ? (e.consume(h), x) : t(h);
  }
  function x(h) {
    return h === 45 || pe(h) ? (e.consume(h), x) : R(h);
  }
  function R(h) {
    return M(h)
      ? ((o = R), K(h))
      : V(h)
        ? (e.consume(h), R)
        : X(h);
  }
  function q(h) {
    return h === 45 || pe(h)
      ? (e.consume(h), q)
      : h === 47 || h === 62 || ie(h)
        ? B(h)
        : t(h);
  }
  function B(h) {
    return h === 47
      ? (e.consume(h), X)
      : h === 58 || h === 95 || ge(h)
        ? (e.consume(h), $)
        : M(h)
          ? ((o = B), K(h))
          : V(h)
            ? (e.consume(h), B)
            : X(h);
  }
  function $(h) {
    return h === 45 ||
      h === 46 ||
      h === 58 ||
      h === 95 ||
      pe(h)
      ? (e.consume(h), $)
      : L(h);
  }
  function L(h) {
    return h === 61
      ? (e.consume(h), v)
      : M(h)
        ? ((o = L), K(h))
        : V(h)
          ? (e.consume(h), L)
          : B(h);
  }
  function v(h) {
    return h === null ||
      h === 60 ||
      h === 61 ||
      h === 62 ||
      h === 96
      ? t(h)
      : h === 34 || h === 39
        ? (e.consume(h), (i = h), z)
        : M(h)
          ? ((o = v), K(h))
          : V(h)
            ? (e.consume(h), v)
            : (e.consume(h), E);
  }
  function z(h) {
    return h === i
      ? (e.consume(h), (i = void 0), A)
      : h === null
        ? t(h)
        : M(h)
          ? ((o = z), K(h))
          : (e.consume(h), z);
  }
  function E(h) {
    return h === null ||
      h === 34 ||
      h === 39 ||
      h === 60 ||
      h === 61 ||
      h === 96
      ? t(h)
      : h === 47 || h === 62 || ie(h)
        ? B(h)
        : (e.consume(h), E);
  }
  function A(h) {
    return h === 47 || h === 62 || ie(h) ? B(h) : t(h);
  }
  function X(h) {
    return h === 62
      ? (e.consume(h),
        e.exit('htmlTextData'),
        e.exit('htmlText'),
        n)
      : t(h);
  }
  function K(h) {
    return (
      e.exit('htmlTextData'),
      e.enter('lineEnding'),
      e.consume(h),
      e.exit('lineEnding'),
      D
    );
  }
  function D(h) {
    return V(h)
      ? G(
          e,
          Y,
          'linePrefix',
          r.parser.constructs.disable.null.includes(
            'codeIndented',
          )
            ? void 0
            : 4,
        )(h)
      : Y(h);
  }
  function Y(h) {
    return (e.enter('htmlTextData'), o(h));
  }
}
const it = {
    name: 'labelEnd',
    resolveAll: xa,
    resolveTo: ba,
    tokenize: ka,
  },
  ma = { tokenize: wa },
  ga = { tokenize: Sa },
  ya = { tokenize: Ca };
function xa(e) {
  let n = -1;
  const t = [];
  for (; ++n < e.length; ) {
    const r = e[n][1];
    if (
      (t.push(e[n]),
      r.type === 'labelImage' ||
        r.type === 'labelLink' ||
        r.type === 'labelEnd')
    ) {
      const i = r.type === 'labelImage' ? 4 : 2;
      ((r.type = 'data'), (n += i));
    }
  }
  return (
    e.length !== t.length && ye(e, 0, e.length, t),
    e
  );
}
function ba(e, n) {
  let t = e.length,
    r = 0,
    i,
    l,
    o,
    a;
  for (; t--; )
    if (((i = e[t][1]), l)) {
      if (
        i.type === 'link' ||
        (i.type === 'labelLink' && i._inactive)
      )
        break;
      e[t][0] === 'enter' &&
        i.type === 'labelLink' &&
        (i._inactive = !0);
    } else if (o) {
      if (
        e[t][0] === 'enter' &&
        (i.type === 'labelImage' ||
          i.type === 'labelLink') &&
        !i._balanced &&
        ((l = t), i.type !== 'labelLink')
      ) {
        r = 2;
        break;
      }
    } else i.type === 'labelEnd' && (o = t);
  const c = {
      type: e[l][1].type === 'labelLink' ? 'link' : 'image',
      start: { ...e[l][1].start },
      end: { ...e[e.length - 1][1].end },
    },
    s = {
      type: 'label',
      start: { ...e[l][1].start },
      end: { ...e[o][1].end },
    },
    u = {
      type: 'labelText',
      start: { ...e[l + r + 2][1].end },
      end: { ...e[o - 2][1].start },
    };
  return (
    (a = [
      ['enter', c, n],
      ['enter', s, n],
    ]),
    (a = fe(a, e.slice(l + 1, l + r + 3))),
    (a = fe(a, [['enter', u, n]])),
    (a = fe(
      a,
      rt(
        n.parser.constructs.insideSpan.null,
        e.slice(l + r + 4, o - 3),
        n,
      ),
    )),
    (a = fe(a, [
      ['exit', u, n],
      e[o - 2],
      e[o - 1],
      ['exit', s, n],
    ])),
    (a = fe(a, e.slice(o + 1))),
    (a = fe(a, [['exit', c, n]])),
    ye(e, l, e.length, a),
    e
  );
}
function ka(e, n, t) {
  const r = this;
  let i = r.events.length,
    l,
    o;
  for (; i--; )
    if (
      (r.events[i][1].type === 'labelImage' ||
        r.events[i][1].type === 'labelLink') &&
      !r.events[i][1]._balanced
    ) {
      l = r.events[i][1];
      break;
    }
  return a;
  function a(d) {
    return l
      ? l._inactive
        ? p(d)
        : ((o = r.parser.defined.includes(
            Fe(
              r.sliceSerialize({
                start: l.end,
                end: r.now(),
              }),
            ),
          )),
          e.enter('labelEnd'),
          e.enter('labelMarker'),
          e.consume(d),
          e.exit('labelMarker'),
          e.exit('labelEnd'),
          c)
      : t(d);
  }
  function c(d) {
    return d === 40
      ? e.attempt(ma, u, o ? u : p)(d)
      : d === 91
        ? e.attempt(ga, u, o ? s : p)(d)
        : o
          ? u(d)
          : p(d);
  }
  function s(d) {
    return e.attempt(ya, u, p)(d);
  }
  function u(d) {
    return n(d);
  }
  function p(d) {
    return ((l._balanced = !0), t(d));
  }
}
function wa(e, n, t) {
  return r;
  function r(p) {
    return (
      e.enter('resource'),
      e.enter('resourceMarker'),
      e.consume(p),
      e.exit('resourceMarker'),
      i
    );
  }
  function i(p) {
    return ie(p) ? Xe(e, l)(p) : l(p);
  }
  function l(p) {
    return p === 41
      ? u(p)
      : Br(
          e,
          o,
          a,
          'resourceDestination',
          'resourceDestinationLiteral',
          'resourceDestinationLiteralMarker',
          'resourceDestinationRaw',
          'resourceDestinationString',
          32,
        )(p);
  }
  function o(p) {
    return ie(p) ? Xe(e, c)(p) : u(p);
  }
  function a(p) {
    return t(p);
  }
  function c(p) {
    return p === 34 || p === 39 || p === 40
      ? jr(
          e,
          s,
          t,
          'resourceTitle',
          'resourceTitleMarker',
          'resourceTitleString',
        )(p)
      : u(p);
  }
  function s(p) {
    return ie(p) ? Xe(e, u)(p) : u(p);
  }
  function u(p) {
    return p === 41
      ? (e.enter('resourceMarker'),
        e.consume(p),
        e.exit('resourceMarker'),
        e.exit('resource'),
        n)
      : t(p);
  }
}
function Sa(e, n, t) {
  const r = this;
  return i;
  function i(a) {
    return _r.call(
      r,
      e,
      l,
      o,
      'reference',
      'referenceMarker',
      'referenceString',
    )(a);
  }
  function l(a) {
    return r.parser.defined.includes(
      Fe(
        r
          .sliceSerialize(r.events[r.events.length - 1][1])
          .slice(1, -1),
      ),
    )
      ? n(a)
      : t(a);
  }
  function o(a) {
    return t(a);
  }
}
function Ca(e, n, t) {
  return r;
  function r(l) {
    return (
      e.enter('reference'),
      e.enter('referenceMarker'),
      e.consume(l),
      e.exit('referenceMarker'),
      i
    );
  }
  function i(l) {
    return l === 93
      ? (e.enter('referenceMarker'),
        e.consume(l),
        e.exit('referenceMarker'),
        e.exit('reference'),
        n)
      : t(l);
  }
}
const va = {
  name: 'labelStartImage',
  resolveAll: it.resolveAll,
  tokenize: Ia,
};
function Ia(e, n, t) {
  const r = this;
  return i;
  function i(a) {
    return (
      e.enter('labelImage'),
      e.enter('labelImageMarker'),
      e.consume(a),
      e.exit('labelImageMarker'),
      l
    );
  }
  function l(a) {
    return a === 91
      ? (e.enter('labelMarker'),
        e.consume(a),
        e.exit('labelMarker'),
        e.exit('labelImage'),
        o)
      : t(a);
  }
  function o(a) {
    return a === 94 &&
      '_hiddenFootnoteSupport' in r.parser.constructs
      ? t(a)
      : n(a);
  }
}
const Ea = {
  name: 'labelStartLink',
  resolveAll: it.resolveAll,
  tokenize: Pa,
};
function Pa(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    return (
      e.enter('labelLink'),
      e.enter('labelMarker'),
      e.consume(o),
      e.exit('labelMarker'),
      e.exit('labelLink'),
      l
    );
  }
  function l(o) {
    return o === 94 &&
      '_hiddenFootnoteSupport' in r.parser.constructs
      ? t(o)
      : n(o);
  }
}
const Sn = { name: 'lineEnding', tokenize: Ta };
function Ta(e, n) {
  return t;
  function t(r) {
    return (
      e.enter('lineEnding'),
      e.consume(r),
      e.exit('lineEnding'),
      G(e, n, 'linePrefix')
    );
  }
}
const sn = { name: 'thematicBreak', tokenize: za };
function za(e, n, t) {
  let r = 0,
    i;
  return l;
  function l(s) {
    return (e.enter('thematicBreak'), o(s));
  }
  function o(s) {
    return ((i = s), a(s));
  }
  function a(s) {
    return s === i
      ? (e.enter('thematicBreakSequence'), c(s))
      : r >= 3 && (s === null || M(s))
        ? (e.exit('thematicBreak'), n(s))
        : t(s);
  }
  function c(s) {
    return s === i
      ? (e.consume(s), r++, c)
      : (e.exit('thematicBreakSequence'),
        V(s) ? G(e, a, 'whitespace')(s) : a(s));
  }
}
const te = {
    continuation: { tokenize: Ma },
    exit: Oa,
    name: 'list',
    tokenize: Ra,
  },
  La = { partial: !0, tokenize: Fa },
  Aa = { partial: !0, tokenize: Da };
function Ra(e, n, t) {
  const r = this,
    i = r.events[r.events.length - 1];
  let l =
      i && i[1].type === 'linePrefix'
        ? i[2].sliceSerialize(i[1], !0).length
        : 0,
    o = 0;
  return a;
  function a(f) {
    const k =
      r.containerState.type ||
      (f === 42 || f === 43 || f === 45
        ? 'listUnordered'
        : 'listOrdered');
    if (
      k === 'listUnordered'
        ? !r.containerState.marker ||
          f === r.containerState.marker
        : $n(f)
    ) {
      if (
        (r.containerState.type ||
          ((r.containerState.type = k),
          e.enter(k, { _container: !0 })),
        k === 'listUnordered')
      )
        return (
          e.enter('listItemPrefix'),
          f === 42 || f === 45 ? e.check(sn, t, s)(f) : s(f)
        );
      if (!r.interrupt || f === 49)
        return (
          e.enter('listItemPrefix'),
          e.enter('listItemValue'),
          c(f)
        );
    }
    return t(f);
  }
  function c(f) {
    return $n(f) && ++o < 10
      ? (e.consume(f), c)
      : (!r.interrupt || o < 2) &&
          (r.containerState.marker
            ? f === r.containerState.marker
            : f === 41 || f === 46)
        ? (e.exit('listItemValue'), s(f))
        : t(f);
  }
  function s(f) {
    return (
      e.enter('listItemMarker'),
      e.consume(f),
      e.exit('listItemMarker'),
      (r.containerState.marker =
        r.containerState.marker || f),
      e.check(fn, r.interrupt ? t : u, e.attempt(La, d, p))
    );
  }
  function u(f) {
    return (
      (r.containerState.initialBlankLine = !0),
      l++,
      d(f)
    );
  }
  function p(f) {
    return V(f)
      ? (e.enter('listItemPrefixWhitespace'),
        e.consume(f),
        e.exit('listItemPrefixWhitespace'),
        d)
      : t(f);
  }
  function d(f) {
    return (
      (r.containerState.size =
        l +
        r.sliceSerialize(e.exit('listItemPrefix'), !0)
          .length),
      n(f)
    );
  }
}
function Ma(e, n, t) {
  const r = this;
  return (
    (r.containerState._closeFlow = void 0),
    e.check(fn, i, l)
  );
  function i(a) {
    return (
      (r.containerState.furtherBlankLines =
        r.containerState.furtherBlankLines ||
        r.containerState.initialBlankLine),
      G(
        e,
        n,
        'listItemIndent',
        r.containerState.size + 1,
      )(a)
    );
  }
  function l(a) {
    return r.containerState.furtherBlankLines || !V(a)
      ? ((r.containerState.furtherBlankLines = void 0),
        (r.containerState.initialBlankLine = void 0),
        o(a))
      : ((r.containerState.furtherBlankLines = void 0),
        (r.containerState.initialBlankLine = void 0),
        e.attempt(Aa, n, o)(a));
  }
  function o(a) {
    return (
      (r.containerState._closeFlow = !0),
      (r.interrupt = void 0),
      G(
        e,
        e.attempt(te, n, t),
        'linePrefix',
        r.parser.constructs.disable.null.includes(
          'codeIndented',
        )
          ? void 0
          : 4,
      )(a)
    );
  }
}
function Da(e, n, t) {
  const r = this;
  return G(
    e,
    i,
    'listItemIndent',
    r.containerState.size + 1,
  );
  function i(l) {
    const o = r.events[r.events.length - 1];
    return o &&
      o[1].type === 'listItemIndent' &&
      o[2].sliceSerialize(o[1], !0).length ===
        r.containerState.size
      ? n(l)
      : t(l);
  }
}
function Oa(e) {
  e.exit(this.containerState.type);
}
function Fa(e, n, t) {
  const r = this;
  return G(
    e,
    i,
    'listItemPrefixWhitespace',
    r.parser.constructs.disable.null.includes(
      'codeIndented',
    )
      ? void 0
      : 5,
  );
  function i(l) {
    const o = r.events[r.events.length - 1];
    return !V(l) &&
      o &&
      o[1].type === 'listItemPrefixWhitespace'
      ? n(l)
      : t(l);
  }
}
const Vt = {
  name: 'setextUnderline',
  resolveTo: Na,
  tokenize: Ba,
};
function Na(e, n) {
  let t = e.length,
    r,
    i,
    l;
  for (; t--; )
    if (e[t][0] === 'enter') {
      if (e[t][1].type === 'content') {
        r = t;
        break;
      }
      e[t][1].type === 'paragraph' && (i = t);
    } else
      (e[t][1].type === 'content' && e.splice(t, 1),
        !l && e[t][1].type === 'definition' && (l = t));
  const o = {
    type: 'setextHeading',
    start: { ...e[r][1].start },
    end: { ...e[e.length - 1][1].end },
  };
  return (
    (e[i][1].type = 'setextHeadingText'),
    l
      ? (e.splice(i, 0, ['enter', o, n]),
        e.splice(l + 1, 0, ['exit', e[r][1], n]),
        (e[r][1].end = { ...e[l][1].end }))
      : (e[r][1] = o),
    e.push(['exit', o, n]),
    e
  );
}
function Ba(e, n, t) {
  const r = this;
  let i;
  return l;
  function l(s) {
    let u = r.events.length,
      p;
    for (; u--; )
      if (
        r.events[u][1].type !== 'lineEnding' &&
        r.events[u][1].type !== 'linePrefix' &&
        r.events[u][1].type !== 'content'
      ) {
        p = r.events[u][1].type === 'paragraph';
        break;
      }
    return !r.parser.lazy[r.now().line] &&
      (r.interrupt || p)
      ? (e.enter('setextHeadingLine'), (i = s), o(s))
      : t(s);
  }
  function o(s) {
    return (e.enter('setextHeadingLineSequence'), a(s));
  }
  function a(s) {
    return s === i
      ? (e.consume(s), a)
      : (e.exit('setextHeadingLineSequence'),
        V(s) ? G(e, c, 'lineSuffix')(s) : c(s));
  }
  function c(s) {
    return s === null || M(s)
      ? (e.exit('setextHeadingLine'), n(s))
      : t(s);
  }
}
const _a = { tokenize: ja };
function ja(e) {
  const n = this,
    t = e.attempt(
      fn,
      r,
      e.attempt(
        this.parser.constructs.flowInitial,
        i,
        G(
          e,
          e.attempt(
            this.parser.constructs.flow,
            i,
            e.attempt(qo, i),
          ),
          'linePrefix',
        ),
      ),
    );
  return t;
  function r(l) {
    if (l === null) {
      e.consume(l);
      return;
    }
    return (
      e.enter('lineEndingBlank'),
      e.consume(l),
      e.exit('lineEndingBlank'),
      (n.currentConstruct = void 0),
      t
    );
  }
  function i(l) {
    if (l === null) {
      e.consume(l);
      return;
    }
    return (
      e.enter('lineEnding'),
      e.consume(l),
      e.exit('lineEnding'),
      (n.currentConstruct = void 0),
      t
    );
  }
}
const $a = { resolveAll: Vr() },
  Va = $r('string'),
  Ha = $r('text');
function $r(e) {
  return {
    resolveAll: Vr(e === 'text' ? Ua : void 0),
    tokenize: n,
  };
  function n(t) {
    const r = this,
      i = this.parser.constructs[e],
      l = t.attempt(i, o, a);
    return o;
    function o(u) {
      return s(u) ? l(u) : a(u);
    }
    function a(u) {
      if (u === null) {
        t.consume(u);
        return;
      }
      return (t.enter('data'), t.consume(u), c);
    }
    function c(u) {
      return s(u)
        ? (t.exit('data'), l(u))
        : (t.consume(u), c);
    }
    function s(u) {
      if (u === null) return !0;
      const p = i[u];
      let d = -1;
      if (p)
        for (; ++d < p.length; ) {
          const f = p[d];
          if (!f.previous || f.previous.call(r, r.previous))
            return !0;
        }
      return !1;
    }
  }
}
function Vr(e) {
  return n;
  function n(t, r) {
    let i = -1,
      l;
    for (; ++i <= t.length; )
      l === void 0
        ? t[i] && t[i][1].type === 'data' && ((l = i), i++)
        : (!t[i] || t[i][1].type !== 'data') &&
          (i !== l + 2 &&
            ((t[l][1].end = t[i - 1][1].end),
            t.splice(l + 2, i - l - 2),
            (i = l + 2)),
          (l = void 0));
    return e ? e(t, r) : t;
  }
}
function Ua(e, n) {
  let t = 0;
  for (; ++t <= e.length; )
    if (
      (t === e.length || e[t][1].type === 'lineEnding') &&
      e[t - 1][1].type === 'data'
    ) {
      const r = e[t - 1][1],
        i = n.sliceStream(r);
      let l = i.length,
        o = -1,
        a = 0,
        c;
      for (; l--; ) {
        const s = i[l];
        if (typeof s == 'string') {
          for (o = s.length; s.charCodeAt(o - 1) === 32; )
            (a++, o--);
          if (o) break;
          o = -1;
        } else if (s === -2) ((c = !0), a++);
        else if (s !== -1) {
          l++;
          break;
        }
      }
      if (
        (n._contentTypeTextTrailing &&
          t === e.length &&
          (a = 0),
        a)
      ) {
        const s = {
          type:
            t === e.length || c || a < 2
              ? 'lineSuffix'
              : 'hardBreakTrailing',
          start: {
            _bufferIndex: l ? o : r.start._bufferIndex + o,
            _index: r.start._index + l,
            line: r.end.line,
            column: r.end.column - a,
            offset: r.end.offset - a,
          },
          end: { ...r.end },
        };
        ((r.end = { ...s.start }),
          r.start.offset === r.end.offset
            ? Object.assign(r, s)
            : (e.splice(
                t,
                0,
                ['enter', s, n],
                ['exit', s, n],
              ),
              (t += 2)));
      }
      t++;
    }
  return e;
}
const qa = {
    42: te,
    43: te,
    45: te,
    48: te,
    49: te,
    50: te,
    51: te,
    52: te,
    53: te,
    54: te,
    55: te,
    56: te,
    57: te,
    62: Dr,
  },
  Wa = { 91: Go },
  Xa = { [-2]: wn, [-1]: wn, 32: wn },
  Ya = {
    35: ta,
    42: sn,
    45: [Vt, sn],
    60: oa,
    61: Vt,
    95: sn,
    96: jt,
    126: jt,
  },
  Qa = { 38: Fr, 92: Or },
  Ga = {
    [-5]: Sn,
    [-4]: Sn,
    [-3]: Sn,
    33: va,
    38: Fr,
    42: Vn,
    60: [Eo, ha],
    91: Ea,
    92: [ea, Or],
    93: it,
    95: Vn,
    96: _o,
  },
  Ka = { null: [Vn, $a] },
  Ja = { null: [42, 95] },
  Za = { null: [] },
  es = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        attentionMarkers: Ja,
        contentInitial: Wa,
        disable: Za,
        document: qa,
        flow: Ya,
        flowInitial: Xa,
        insideSpan: Ka,
        string: Qa,
        text: Ga,
      },
      Symbol.toStringTag,
      { value: 'Module' },
    ),
  );
function ns(e, n, t) {
  let r = {
    _bufferIndex: -1,
    _index: 0,
    line: (t && t.line) || 1,
    column: (t && t.column) || 1,
    offset: (t && t.offset) || 0,
  };
  const i = {},
    l = [];
  let o = [],
    a = [];
  const c = {
      attempt: R(_),
      check: R(x),
      consume: P,
      enter: C,
      exit: N,
      interrupt: R(x, { interrupt: !0 }),
    },
    s = {
      code: null,
      containerState: {},
      defineSkip: y,
      events: [],
      now: k,
      parser: e,
      previous: null,
      sliceSerialize: d,
      sliceStream: f,
      write: p,
    };
  let u = n.tokenize.call(s, c);
  return (n.resolveAll && l.push(n), s);
  function p(L) {
    return (
      (o = fe(o, L)),
      I(),
      o[o.length - 1] !== null
        ? []
        : (q(n, 0),
          (s.events = rt(l, s.events, s)),
          s.events)
    );
  }
  function d(L, v) {
    return rs(f(L), v);
  }
  function f(L) {
    return ts(o, L);
  }
  function k() {
    const {
      _bufferIndex: L,
      _index: v,
      line: z,
      column: E,
      offset: A,
    } = r;
    return {
      _bufferIndex: L,
      _index: v,
      line: z,
      column: E,
      offset: A,
    };
  }
  function y(L) {
    ((i[L.line] = L.column), $());
  }
  function I() {
    let L;
    for (; r._index < o.length; ) {
      const v = o[r._index];
      if (typeof v == 'string')
        for (
          L = r._index,
            r._bufferIndex < 0 && (r._bufferIndex = 0);
          r._index === L && r._bufferIndex < v.length;
        )
          b(v.charCodeAt(r._bufferIndex));
      else b(v);
    }
  }
  function b(L) {
    u = u(L);
  }
  function P(L) {
    (M(L)
      ? (r.line++,
        (r.column = 1),
        (r.offset += L === -3 ? 2 : 1),
        $())
      : L !== -1 && (r.column++, r.offset++),
      r._bufferIndex < 0
        ? r._index++
        : (r._bufferIndex++,
          r._bufferIndex === o[r._index].length &&
            ((r._bufferIndex = -1), r._index++)),
      (s.previous = L));
  }
  function C(L, v) {
    const z = v || {};
    return (
      (z.type = L),
      (z.start = k()),
      s.events.push(['enter', z, s]),
      a.push(z),
      z
    );
  }
  function N(L) {
    const v = a.pop();
    return (
      (v.end = k()),
      s.events.push(['exit', v, s]),
      v
    );
  }
  function _(L, v) {
    q(L, v.from);
  }
  function x(L, v) {
    v.restore();
  }
  function R(L, v) {
    return z;
    function z(E, A, X) {
      let K, D, Y, h;
      return Array.isArray(E)
        ? he(E)
        : 'tokenize' in E
          ? he([E])
          : ae(E);
      function ae(U) {
        return ne;
        function ne(we) {
          const Le = we !== null && U[we],
            Ae = we !== null && U.null,
            tn = [
              ...(Array.isArray(Le) ? Le : Le ? [Le] : []),
              ...(Array.isArray(Ae) ? Ae : Ae ? [Ae] : []),
            ];
          return he(tn)(we);
        }
      }
      function he(U) {
        return (
          (K = U),
          (D = 0),
          U.length === 0 ? X : m(U[D])
        );
      }
      function m(U) {
        return ne;
        function ne(we) {
          return (
            (h = B()),
            (Y = U),
            U.partial || (s.currentConstruct = U),
            U.name &&
            s.parser.constructs.disable.null.includes(
              U.name,
            )
              ? H()
              : U.tokenize.call(
                  v
                    ? Object.assign(Object.create(s), v)
                    : s,
                  c,
                  se,
                  H,
                )(we)
          );
        }
      }
      function se(U) {
        return (L(Y, h), A);
      }
      function H(U) {
        return (h.restore(), ++D < K.length ? m(K[D]) : X);
      }
    }
  }
  function q(L, v) {
    (L.resolveAll && !l.includes(L) && l.push(L),
      L.resolve &&
        ye(
          s.events,
          v,
          s.events.length - v,
          L.resolve(s.events.slice(v), s),
        ),
      L.resolveTo && (s.events = L.resolveTo(s.events, s)));
  }
  function B() {
    const L = k(),
      v = s.previous,
      z = s.currentConstruct,
      E = s.events.length,
      A = Array.from(a);
    return { from: E, restore: X };
    function X() {
      ((r = L),
        (s.previous = v),
        (s.currentConstruct = z),
        (s.events.length = E),
        (a = A),
        $());
    }
  }
  function $() {
    r.line in i &&
      r.column < 2 &&
      ((r.column = i[r.line]), (r.offset += i[r.line] - 1));
  }
}
function ts(e, n) {
  const t = n.start._index,
    r = n.start._bufferIndex,
    i = n.end._index,
    l = n.end._bufferIndex;
  let o;
  if (t === i) o = [e[t].slice(r, l)];
  else {
    if (((o = e.slice(t, i)), r > -1)) {
      const a = o[0];
      typeof a == 'string'
        ? (o[0] = a.slice(r))
        : o.shift();
    }
    l > 0 && o.push(e[i].slice(0, l));
  }
  return o;
}
function rs(e, n) {
  let t = -1;
  const r = [];
  let i;
  for (; ++t < e.length; ) {
    const l = e[t];
    let o;
    if (typeof l == 'string') o = l;
    else
      switch (l) {
        case -5: {
          o = '\r';
          break;
        }
        case -4: {
          o = `
`;
          break;
        }
        case -3: {
          o = `\r
`;
          break;
        }
        case -2: {
          o = n ? ' ' : '	';
          break;
        }
        case -1: {
          if (!n && i) continue;
          o = ' ';
          break;
        }
        default:
          o = String.fromCharCode(l);
      }
    ((i = l === -2), r.push(o));
  }
  return r.join('');
}
function is(e) {
  const r = {
    constructs: co([es, ...((e || {}).extensions || [])]),
    content: i(bo),
    defined: [],
    document: i(wo),
    flow: i(_a),
    lazy: {},
    string: i(Va),
    text: i(Ha),
  };
  return r;
  function i(l) {
    return o;
    function o(a) {
      return ns(r, l, a);
    }
  }
}
function ls(e) {
  for (; !Nr(e); );
  return e;
}
const Ht = /[\0\t\n\r]/g;
function os() {
  let e = 1,
    n = '',
    t = !0,
    r;
  return i;
  function i(l, o, a) {
    const c = [];
    let s, u, p, d, f;
    for (
      l =
        n +
        (typeof l == 'string'
          ? l.toString()
          : new TextDecoder(o || void 0).decode(l)),
        p = 0,
        n = '',
        t &&
          (l.charCodeAt(0) === 65279 && p++, (t = void 0));
      p < l.length;
    ) {
      if (
        ((Ht.lastIndex = p),
        (s = Ht.exec(l)),
        (d = s && s.index !== void 0 ? s.index : l.length),
        (f = l.charCodeAt(d)),
        !s)
      ) {
        n = l.slice(p);
        break;
      }
      if (f === 10 && p === d && r)
        (c.push(-3), (r = void 0));
      else
        switch (
          (r && (c.push(-5), (r = void 0)),
          p < d && (c.push(l.slice(p, d)), (e += d - p)),
          f)
        ) {
          case 0: {
            (c.push(65533), e++);
            break;
          }
          case 9: {
            for (
              u = Math.ceil(e / 4) * 4, c.push(-2);
              e++ < u;
            )
              c.push(-1);
            break;
          }
          case 10: {
            (c.push(-4), (e = 1));
            break;
          }
          default:
            ((r = !0), (e = 1));
        }
      p = d + 1;
    }
    return (
      a && (r && c.push(-5), n && c.push(n), c.push(null)),
      c
    );
  }
}
const as =
  /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function ss(e) {
  return e.replace(as, us);
}
function us(e, n, t) {
  if (n) return n;
  if (t.charCodeAt(0) === 35) {
    const i = t.charCodeAt(1),
      l = i === 120 || i === 88;
    return Mr(t.slice(l ? 2 : 1), l ? 16 : 10);
  }
  return tt(t) || e;
}
const Hr = {}.hasOwnProperty;
function cs(e, n, t) {
  return (
    typeof n != 'string' && ((t = n), (n = void 0)),
    ps(t)(
      ls(
        is(t)
          .document()
          .write(os()(e, n, !0)),
      ),
    )
  );
}
function ps(e) {
  const n = {
    transforms: [],
    canContainEols: [
      'emphasis',
      'fragment',
      'heading',
      'paragraph',
      'strong',
    ],
    enter: {
      autolink: l(ht),
      autolinkProtocol: B,
      autolinkEmail: B,
      atxHeading: l(ct),
      blockQuote: l(Ae),
      characterEscape: B,
      characterReference: B,
      codeFenced: l(tn),
      codeFencedFenceInfo: o,
      codeFencedFenceMeta: o,
      codeIndented: l(tn, o),
      codeText: l(ei, o),
      codeTextData: B,
      data: B,
      codeFlowValue: B,
      definition: l(ni),
      definitionDestinationString: o,
      definitionLabelString: o,
      definitionTitleString: o,
      emphasis: l(ti),
      hardBreakEscape: l(pt),
      hardBreakTrailing: l(pt),
      htmlFlow: l(ft, o),
      htmlFlowData: B,
      htmlText: l(ft, o),
      htmlTextData: B,
      image: l(ri),
      label: o,
      link: l(ht),
      listItem: l(ii),
      listItemValue: d,
      listOrdered: l(dt, p),
      listUnordered: l(dt),
      paragraph: l(li),
      reference: m,
      referenceString: o,
      resourceDestinationString: o,
      resourceTitleString: o,
      setextHeading: l(ct),
      strong: l(oi),
      thematicBreak: l(si),
    },
    exit: {
      atxHeading: c(),
      atxHeadingSequence: _,
      autolink: c(),
      autolinkEmail: Le,
      autolinkProtocol: we,
      blockQuote: c(),
      characterEscapeValue: $,
      characterReferenceMarkerHexadecimal: H,
      characterReferenceMarkerNumeric: H,
      characterReferenceValue: U,
      characterReference: ne,
      codeFenced: c(I),
      codeFencedFence: y,
      codeFencedFenceInfo: f,
      codeFencedFenceMeta: k,
      codeFlowValue: $,
      codeIndented: c(b),
      codeText: c(A),
      codeTextData: $,
      data: $,
      definition: c(),
      definitionDestinationString: N,
      definitionLabelString: P,
      definitionTitleString: C,
      emphasis: c(),
      hardBreakEscape: c(v),
      hardBreakTrailing: c(v),
      htmlFlow: c(z),
      htmlFlowData: $,
      htmlText: c(E),
      htmlTextData: $,
      image: c(K),
      label: Y,
      labelText: D,
      lineEnding: L,
      link: c(X),
      listItem: c(),
      listOrdered: c(),
      listUnordered: c(),
      paragraph: c(),
      referenceString: se,
      resourceDestinationString: h,
      resourceTitleString: ae,
      resource: he,
      setextHeading: c(q),
      setextHeadingLineSequence: R,
      setextHeadingText: x,
      strong: c(),
      thematicBreak: c(),
    },
  };
  Ur(n, (e || {}).mdastExtensions || []);
  const t = {};
  return r;
  function r(g) {
    let S = { type: 'root', children: [] };
    const O = {
        stack: [S],
        tokenStack: [],
        config: n,
        enter: a,
        exit: s,
        buffer: o,
        resume: u,
        data: t,
      },
      j = [];
    let W = -1;
    for (; ++W < g.length; )
      if (
        g[W][1].type === 'listOrdered' ||
        g[W][1].type === 'listUnordered'
      )
        if (g[W][0] === 'enter') j.push(W);
        else {
          const de = j.pop();
          W = i(g, de, W);
        }
    for (W = -1; ++W < g.length; ) {
      const de = n[g[W][0]];
      Hr.call(de, g[W][1].type) &&
        de[g[W][1].type].call(
          Object.assign(
            { sliceSerialize: g[W][2].sliceSerialize },
            O,
          ),
          g[W][1],
        );
    }
    if (O.tokenStack.length > 0) {
      const de = O.tokenStack[O.tokenStack.length - 1];
      (de[1] || Ut).call(O, void 0, de[0]);
    }
    for (
      S.position = {
        start: Se(
          g.length > 0
            ? g[0][1].start
            : { line: 1, column: 1, offset: 0 },
        ),
        end: Se(
          g.length > 0
            ? g[g.length - 2][1].end
            : { line: 1, column: 1, offset: 0 },
        ),
      },
        W = -1;
      ++W < n.transforms.length;
    )
      S = n.transforms[W](S) || S;
    return S;
  }
  function i(g, S, O) {
    let j = S - 1,
      W = -1,
      de = !1,
      Ie,
      be,
      _e,
      je;
    for (; ++j <= O; ) {
      const ue = g[j];
      switch (ue[1].type) {
        case 'listUnordered':
        case 'listOrdered':
        case 'blockQuote': {
          (ue[0] === 'enter' ? W++ : W--, (je = void 0));
          break;
        }
        case 'lineEndingBlank': {
          ue[0] === 'enter' &&
            (Ie && !je && !W && !_e && (_e = j),
            (je = void 0));
          break;
        }
        case 'linePrefix':
        case 'listItemValue':
        case 'listItemMarker':
        case 'listItemPrefix':
        case 'listItemPrefixWhitespace':
          break;
        default:
          je = void 0;
      }
      if (
        (!W &&
          ue[0] === 'enter' &&
          ue[1].type === 'listItemPrefix') ||
        (W === -1 &&
          ue[0] === 'exit' &&
          (ue[1].type === 'listUnordered' ||
            ue[1].type === 'listOrdered'))
      ) {
        if (Ie) {
          let Re = j;
          for (be = void 0; Re--; ) {
            const ke = g[Re];
            if (
              ke[1].type === 'lineEnding' ||
              ke[1].type === 'lineEndingBlank'
            ) {
              if (ke[0] === 'exit') continue;
              (be &&
                ((g[be][1].type = 'lineEndingBlank'),
                (de = !0)),
                (ke[1].type = 'lineEnding'),
                (be = Re));
            } else if (
              !(
                ke[1].type === 'linePrefix' ||
                ke[1].type === 'blockQuotePrefix' ||
                ke[1].type ===
                  'blockQuotePrefixWhitespace' ||
                ke[1].type === 'blockQuoteMarker' ||
                ke[1].type === 'listItemIndent'
              )
            )
              break;
          }
          (_e && (!be || _e < be) && (Ie._spread = !0),
            (Ie.end = Object.assign(
              {},
              be ? g[be][1].start : ue[1].end,
            )),
            g.splice(be || j, 0, ['exit', Ie, ue[2]]),
            j++,
            O++);
        }
        if (ue[1].type === 'listItemPrefix') {
          const Re = {
            type: 'listItem',
            _spread: !1,
            start: Object.assign({}, ue[1].start),
            end: void 0,
          };
          ((Ie = Re),
            g.splice(j, 0, ['enter', Re, ue[2]]),
            j++,
            O++,
            (_e = void 0),
            (je = !0));
        }
      }
    }
    return ((g[S][1]._spread = de), O);
  }
  function l(g, S) {
    return O;
    function O(j) {
      (a.call(this, g(j), j), S && S.call(this, j));
    }
  }
  function o() {
    this.stack.push({ type: 'fragment', children: [] });
  }
  function a(g, S, O) {
    (this.stack[this.stack.length - 1].children.push(g),
      this.stack.push(g),
      this.tokenStack.push([S, O || void 0]),
      (g.position = { start: Se(S.start), end: void 0 }));
  }
  function c(g) {
    return S;
    function S(O) {
      (g && g.call(this, O), s.call(this, O));
    }
  }
  function s(g, S) {
    const O = this.stack.pop(),
      j = this.tokenStack.pop();
    if (j)
      j[0].type !== g.type &&
        (S
          ? S.call(this, g, j[0])
          : (j[1] || Ut).call(this, g, j[0]));
    else
      throw new Error(
        'Cannot close `' +
          g.type +
          '` (' +
          We({ start: g.start, end: g.end }) +
          '): it’s not open',
      );
    O.position.end = Se(g.end);
  }
  function u() {
    return so(this.stack.pop());
  }
  function p() {
    this.data.expectingFirstListItemValue = !0;
  }
  function d(g) {
    if (this.data.expectingFirstListItemValue) {
      const S = this.stack[this.stack.length - 2];
      ((S.start = Number.parseInt(
        this.sliceSerialize(g),
        10,
      )),
        (this.data.expectingFirstListItemValue = void 0));
    }
  }
  function f() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.lang = g;
  }
  function k() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.meta = g;
  }
  function y() {
    this.data.flowCodeInside ||
      (this.buffer(), (this.data.flowCodeInside = !0));
  }
  function I() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    ((S.value = g.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, '')),
      (this.data.flowCodeInside = void 0));
  }
  function b() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.value = g.replace(/(\r?\n|\r)$/g, '');
  }
  function P(g) {
    const S = this.resume(),
      O = this.stack[this.stack.length - 1];
    ((O.label = S),
      (O.identifier = Fe(
        this.sliceSerialize(g),
      ).toLowerCase()));
  }
  function C() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.title = g;
  }
  function N() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.url = g;
  }
  function _(g) {
    const S = this.stack[this.stack.length - 1];
    if (!S.depth) {
      const O = this.sliceSerialize(g).length;
      S.depth = O;
    }
  }
  function x() {
    this.data.setextHeadingSlurpLineEnding = !0;
  }
  function R(g) {
    const S = this.stack[this.stack.length - 1];
    S.depth =
      this.sliceSerialize(g).codePointAt(0) === 61 ? 1 : 2;
  }
  function q() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function B(g) {
    const O = this.stack[this.stack.length - 1].children;
    let j = O[O.length - 1];
    ((!j || j.type !== 'text') &&
      ((j = ai()),
      (j.position = { start: Se(g.start), end: void 0 }),
      O.push(j)),
      this.stack.push(j));
  }
  function $(g) {
    const S = this.stack.pop();
    ((S.value += this.sliceSerialize(g)),
      (S.position.end = Se(g.end)));
  }
  function L(g) {
    const S = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const O = S.children[S.children.length - 1];
      ((O.position.end = Se(g.end)),
        (this.data.atHardBreak = void 0));
      return;
    }
    !this.data.setextHeadingSlurpLineEnding &&
      n.canContainEols.includes(S.type) &&
      (B.call(this, g), $.call(this, g));
  }
  function v() {
    this.data.atHardBreak = !0;
  }
  function z() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.value = g;
  }
  function E() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.value = g;
  }
  function A() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.value = g;
  }
  function X() {
    const g = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const S = this.data.referenceType || 'shortcut';
      ((g.type += 'Reference'),
        (g.referenceType = S),
        delete g.url,
        delete g.title);
    } else (delete g.identifier, delete g.label);
    this.data.referenceType = void 0;
  }
  function K() {
    const g = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const S = this.data.referenceType || 'shortcut';
      ((g.type += 'Reference'),
        (g.referenceType = S),
        delete g.url,
        delete g.title);
    } else (delete g.identifier, delete g.label);
    this.data.referenceType = void 0;
  }
  function D(g) {
    const S = this.sliceSerialize(g),
      O = this.stack[this.stack.length - 2];
    ((O.label = ss(S)),
      (O.identifier = Fe(S).toLowerCase()));
  }
  function Y() {
    const g = this.stack[this.stack.length - 1],
      S = this.resume(),
      O = this.stack[this.stack.length - 1];
    if (((this.data.inReference = !0), O.type === 'link')) {
      const j = g.children;
      O.children = j;
    } else O.alt = S;
  }
  function h() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.url = g;
  }
  function ae() {
    const g = this.resume(),
      S = this.stack[this.stack.length - 1];
    S.title = g;
  }
  function he() {
    this.data.inReference = void 0;
  }
  function m() {
    this.data.referenceType = 'collapsed';
  }
  function se(g) {
    const S = this.resume(),
      O = this.stack[this.stack.length - 1];
    ((O.label = S),
      (O.identifier = Fe(
        this.sliceSerialize(g),
      ).toLowerCase()),
      (this.data.referenceType = 'full'));
  }
  function H(g) {
    this.data.characterReferenceType = g.type;
  }
  function U(g) {
    const S = this.sliceSerialize(g),
      O = this.data.characterReferenceType;
    let j;
    O
      ? ((j = Mr(
          S,
          O === 'characterReferenceMarkerNumeric' ? 10 : 16,
        )),
        (this.data.characterReferenceType = void 0))
      : (j = tt(S));
    const W = this.stack[this.stack.length - 1];
    W.value += j;
  }
  function ne(g) {
    const S = this.stack.pop();
    S.position.end = Se(g.end);
  }
  function we(g) {
    $.call(this, g);
    const S = this.stack[this.stack.length - 1];
    S.url = this.sliceSerialize(g);
  }
  function Le(g) {
    $.call(this, g);
    const S = this.stack[this.stack.length - 1];
    S.url = 'mailto:' + this.sliceSerialize(g);
  }
  function Ae() {
    return { type: 'blockquote', children: [] };
  }
  function tn() {
    return {
      type: 'code',
      lang: null,
      meta: null,
      value: '',
    };
  }
  function ei() {
    return { type: 'inlineCode', value: '' };
  }
  function ni() {
    return {
      type: 'definition',
      identifier: '',
      label: null,
      title: null,
      url: '',
    };
  }
  function ti() {
    return { type: 'emphasis', children: [] };
  }
  function ct() {
    return { type: 'heading', depth: 0, children: [] };
  }
  function pt() {
    return { type: 'break' };
  }
  function ft() {
    return { type: 'html', value: '' };
  }
  function ri() {
    return {
      type: 'image',
      title: null,
      url: '',
      alt: null,
    };
  }
  function ht() {
    return {
      type: 'link',
      title: null,
      url: '',
      children: [],
    };
  }
  function dt(g) {
    return {
      type: 'list',
      ordered: g.type === 'listOrdered',
      start: null,
      spread: g._spread,
      children: [],
    };
  }
  function ii(g) {
    return {
      type: 'listItem',
      spread: g._spread,
      checked: null,
      children: [],
    };
  }
  function li() {
    return { type: 'paragraph', children: [] };
  }
  function oi() {
    return { type: 'strong', children: [] };
  }
  function ai() {
    return { type: 'text', value: '' };
  }
  function si() {
    return { type: 'thematicBreak' };
  }
}
function Se(e) {
  return {
    line: e.line,
    column: e.column,
    offset: e.offset,
  };
}
function Ur(e, n) {
  let t = -1;
  for (; ++t < n.length; ) {
    const r = n[t];
    Array.isArray(r) ? Ur(e, r) : fs(e, r);
  }
}
function fs(e, n) {
  let t;
  for (t in n)
    if (Hr.call(n, t))
      switch (t) {
        case 'canContainEols': {
          const r = n[t];
          r && e[t].push(...r);
          break;
        }
        case 'transforms': {
          const r = n[t];
          r && e[t].push(...r);
          break;
        }
        case 'enter':
        case 'exit': {
          const r = n[t];
          r && Object.assign(e[t], r);
          break;
        }
      }
}
function Ut(e, n) {
  throw e
    ? new Error(
        'Cannot close `' +
          e.type +
          '` (' +
          We({ start: e.start, end: e.end }) +
          '): a different token (`' +
          n.type +
          '`, ' +
          We({ start: n.start, end: n.end }) +
          ') is open',
      )
    : new Error(
        'Cannot close document, a token (`' +
          n.type +
          '`, ' +
          We({ start: n.start, end: n.end }) +
          ') is still open',
      );
}
function hs(e) {
  const n = this;
  n.parser = t;
  function t(r) {
    return cs(r, {
      ...n.data('settings'),
      ...e,
      extensions: n.data('micromarkExtensions') || [],
      mdastExtensions:
        n.data('fromMarkdownExtensions') || [],
    });
  }
}
function ds(e, n) {
  const t = {
    type: 'element',
    tagName: 'blockquote',
    properties: {},
    children: e.wrap(e.all(n), !0),
  };
  return (e.patch(n, t), e.applyData(n, t));
}
function ms(e, n) {
  const t = {
    type: 'element',
    tagName: 'br',
    properties: {},
    children: [],
  };
  return (
    e.patch(n, t),
    [
      e.applyData(n, t),
      {
        type: 'text',
        value: `
`,
      },
    ]
  );
}
function gs(e, n) {
  const t = n.value
      ? n.value +
        `
`
      : '',
    r = {},
    i = n.lang ? n.lang.split(/\s+/) : [];
  i.length > 0 && (r.className = ['language-' + i[0]]);
  let l = {
    type: 'element',
    tagName: 'code',
    properties: r,
    children: [{ type: 'text', value: t }],
  };
  return (
    n.meta && (l.data = { meta: n.meta }),
    e.patch(n, l),
    (l = e.applyData(n, l)),
    (l = {
      type: 'element',
      tagName: 'pre',
      properties: {},
      children: [l],
    }),
    e.patch(n, l),
    l
  );
}
function ys(e, n) {
  const t = {
    type: 'element',
    tagName: 'del',
    properties: {},
    children: e.all(n),
  };
  return (e.patch(n, t), e.applyData(n, t));
}
function xs(e, n) {
  const t = {
    type: 'element',
    tagName: 'em',
    properties: {},
    children: e.all(n),
  };
  return (e.patch(n, t), e.applyData(n, t));
}
function bs(e, n) {
  const t =
      typeof e.options.clobberPrefix == 'string'
        ? e.options.clobberPrefix
        : 'user-content-',
    r = String(n.identifier).toUpperCase(),
    i = Be(r.toLowerCase()),
    l = e.footnoteOrder.indexOf(r);
  let o,
    a = e.footnoteCounts.get(r);
  (a === void 0
    ? ((a = 0),
      e.footnoteOrder.push(r),
      (o = e.footnoteOrder.length))
    : (o = l + 1),
    (a += 1),
    e.footnoteCounts.set(r, a));
  const c = {
    type: 'element',
    tagName: 'a',
    properties: {
      href: '#' + t + 'fn-' + i,
      id: t + 'fnref-' + i + (a > 1 ? '-' + a : ''),
      dataFootnoteRef: !0,
      ariaDescribedBy: ['footnote-label'],
    },
    children: [{ type: 'text', value: String(o) }],
  };
  e.patch(n, c);
  const s = {
    type: 'element',
    tagName: 'sup',
    properties: {},
    children: [c],
  };
  return (e.patch(n, s), e.applyData(n, s));
}
function ks(e, n) {
  const t = {
    type: 'element',
    tagName: 'h' + n.depth,
    properties: {},
    children: e.all(n),
  };
  return (e.patch(n, t), e.applyData(n, t));
}
function ws(e, n) {
  if (e.options.allowDangerousHtml) {
    const t = { type: 'raw', value: n.value };
    return (e.patch(n, t), e.applyData(n, t));
  }
}
function qr(e, n) {
  const t = n.referenceType;
  let r = ']';
  if (
    (t === 'collapsed'
      ? (r += '[]')
      : t === 'full' &&
        (r += '[' + (n.label || n.identifier) + ']'),
    n.type === 'imageReference')
  )
    return [{ type: 'text', value: '![' + n.alt + r }];
  const i = e.all(n),
    l = i[0];
  l && l.type === 'text'
    ? (l.value = '[' + l.value)
    : i.unshift({ type: 'text', value: '[' });
  const o = i[i.length - 1];
  return (
    o && o.type === 'text'
      ? (o.value += r)
      : i.push({ type: 'text', value: r }),
    i
  );
}
function Ss(e, n) {
  const t = String(n.identifier).toUpperCase(),
    r = e.definitionById.get(t);
  if (!r) return qr(e, n);
  const i = { src: Be(r.url || ''), alt: n.alt };
  r.title !== null &&
    r.title !== void 0 &&
    (i.title = r.title);
  const l = {
    type: 'element',
    tagName: 'img',
    properties: i,
    children: [],
  };
  return (e.patch(n, l), e.applyData(n, l));
}
function Cs(e, n) {
  const t = { src: Be(n.url) };
  (n.alt !== null && n.alt !== void 0 && (t.alt = n.alt),
    n.title !== null &&
      n.title !== void 0 &&
      (t.title = n.title));
  const r = {
    type: 'element',
    tagName: 'img',
    properties: t,
    children: [],
  };
  return (e.patch(n, r), e.applyData(n, r));
}
function vs(e, n) {
  const t = {
    type: 'text',
    value: n.value.replace(/\r?\n|\r/g, ' '),
  };
  e.patch(n, t);
  const r = {
    type: 'element',
    tagName: 'code',
    properties: {},
    children: [t],
  };
  return (e.patch(n, r), e.applyData(n, r));
}
function Is(e, n) {
  const t = String(n.identifier).toUpperCase(),
    r = e.definitionById.get(t);
  if (!r) return qr(e, n);
  const i = { href: Be(r.url || '') };
  r.title !== null &&
    r.title !== void 0 &&
    (i.title = r.title);
  const l = {
    type: 'element',
    tagName: 'a',
    properties: i,
    children: e.all(n),
  };
  return (e.patch(n, l), e.applyData(n, l));
}
function Es(e, n) {
  const t = { href: Be(n.url) };
  n.title !== null &&
    n.title !== void 0 &&
    (t.title = n.title);
  const r = {
    type: 'element',
    tagName: 'a',
    properties: t,
    children: e.all(n),
  };
  return (e.patch(n, r), e.applyData(n, r));
}
function Ps(e, n, t) {
  const r = e.all(n),
    i = t ? Ts(t) : Wr(n),
    l = {},
    o = [];
  if (typeof n.checked == 'boolean') {
    const u = r[0];
    let p;
    (u && u.type === 'element' && u.tagName === 'p'
      ? (p = u)
      : ((p = {
          type: 'element',
          tagName: 'p',
          properties: {},
          children: [],
        }),
        r.unshift(p)),
      p.children.length > 0 &&
        p.children.unshift({ type: 'text', value: ' ' }),
      p.children.unshift({
        type: 'element',
        tagName: 'input',
        properties: {
          type: 'checkbox',
          checked: n.checked,
          disabled: !0,
        },
        children: [],
      }),
      (l.className = ['task-list-item']));
  }
  let a = -1;
  for (; ++a < r.length; ) {
    const u = r[a];
    ((i ||
      a !== 0 ||
      u.type !== 'element' ||
      u.tagName !== 'p') &&
      o.push({
        type: 'text',
        value: `
`,
      }),
      u.type === 'element' && u.tagName === 'p' && !i
        ? o.push(...u.children)
        : o.push(u));
  }
  const c = r[r.length - 1];
  c &&
    (i || c.type !== 'element' || c.tagName !== 'p') &&
    o.push({
      type: 'text',
      value: `
`,
    });
  const s = {
    type: 'element',
    tagName: 'li',
    properties: l,
    children: o,
  };
  return (e.patch(n, s), e.applyData(n, s));
}
function Ts(e) {
  let n = !1;
  if (e.type === 'list') {
    n = e.spread || !1;
    const t = e.children;
    let r = -1;
    for (; !n && ++r < t.length; ) n = Wr(t[r]);
  }
  return n;
}
function Wr(e) {
  const n = e.spread;
  return n ?? e.children.length > 1;
}
function zs(e, n) {
  const t = {},
    r = e.all(n);
  let i = -1;
  for (
    typeof n.start == 'number' &&
    n.start !== 1 &&
    (t.start = n.start);
    ++i < r.length;
  ) {
    const o = r[i];
    if (
      o.type === 'element' &&
      o.tagName === 'li' &&
      o.properties &&
      Array.isArray(o.properties.className) &&
      o.properties.className.includes('task-list-item')
    ) {
      t.className = ['contains-task-list'];
      break;
    }
  }
  const l = {
    type: 'element',
    tagName: n.ordered ? 'ol' : 'ul',
    properties: t,
    children: e.wrap(r, !0),
  };
  return (e.patch(n, l), e.applyData(n, l));
}
function Ls(e, n) {
  const t = {
    type: 'element',
    tagName: 'p',
    properties: {},
    children: e.all(n),
  };
  return (e.patch(n, t), e.applyData(n, t));
}
function As(e, n) {
  const t = { type: 'root', children: e.wrap(e.all(n)) };
  return (e.patch(n, t), e.applyData(n, t));
}
function Rs(e, n) {
  const t = {
    type: 'element',
    tagName: 'strong',
    properties: {},
    children: e.all(n),
  };
  return (e.patch(n, t), e.applyData(n, t));
}
function Ms(e, n) {
  const t = e.all(n),
    r = t.shift(),
    i = [];
  if (r) {
    const o = {
      type: 'element',
      tagName: 'thead',
      properties: {},
      children: e.wrap([r], !0),
    };
    (e.patch(n.children[0], o), i.push(o));
  }
  if (t.length > 0) {
    const o = {
        type: 'element',
        tagName: 'tbody',
        properties: {},
        children: e.wrap(t, !0),
      },
      a = Jn(n.children[1]),
      c = Er(n.children[n.children.length - 1]);
    (a && c && (o.position = { start: a, end: c }),
      i.push(o));
  }
  const l = {
    type: 'element',
    tagName: 'table',
    properties: {},
    children: e.wrap(i, !0),
  };
  return (e.patch(n, l), e.applyData(n, l));
}
function Ds(e, n, t) {
  const r = t ? t.children : void 0,
    l = (r ? r.indexOf(n) : 1) === 0 ? 'th' : 'td',
    o = t && t.type === 'table' ? t.align : void 0,
    a = o ? o.length : n.children.length;
  let c = -1;
  const s = [];
  for (; ++c < a; ) {
    const p = n.children[c],
      d = {},
      f = o ? o[c] : void 0;
    f && (d.align = f);
    let k = {
      type: 'element',
      tagName: l,
      properties: d,
      children: [],
    };
    (p &&
      ((k.children = e.all(p)),
      e.patch(p, k),
      (k = e.applyData(p, k))),
      s.push(k));
  }
  const u = {
    type: 'element',
    tagName: 'tr',
    properties: {},
    children: e.wrap(s, !0),
  };
  return (e.patch(n, u), e.applyData(n, u));
}
function Os(e, n) {
  const t = {
    type: 'element',
    tagName: 'td',
    properties: {},
    children: e.all(n),
  };
  return (e.patch(n, t), e.applyData(n, t));
}
const qt = 9,
  Wt = 32;
function Fs(e) {
  const n = String(e),
    t = /\r?\n|\r/g;
  let r = t.exec(n),
    i = 0;
  const l = [];
  for (; r; )
    (l.push(Xt(n.slice(i, r.index), i > 0, !0), r[0]),
      (i = r.index + r[0].length),
      (r = t.exec(n)));
  return (l.push(Xt(n.slice(i), i > 0, !1)), l.join(''));
}
function Xt(e, n, t) {
  let r = 0,
    i = e.length;
  if (n) {
    let l = e.codePointAt(r);
    for (; l === qt || l === Wt; )
      (r++, (l = e.codePointAt(r)));
  }
  if (t) {
    let l = e.codePointAt(i - 1);
    for (; l === qt || l === Wt; )
      (i--, (l = e.codePointAt(i - 1)));
  }
  return i > r ? e.slice(r, i) : '';
}
function Ns(e, n) {
  const t = { type: 'text', value: Fs(String(n.value)) };
  return (e.patch(n, t), e.applyData(n, t));
}
function Bs(e, n) {
  const t = {
    type: 'element',
    tagName: 'hr',
    properties: {},
    children: [],
  };
  return (e.patch(n, t), e.applyData(n, t));
}
const _s = {
  blockquote: ds,
  break: ms,
  code: gs,
  delete: ys,
  emphasis: xs,
  footnoteReference: bs,
  heading: ks,
  html: ws,
  imageReference: Ss,
  image: Cs,
  inlineCode: vs,
  linkReference: Is,
  link: Es,
  listItem: Ps,
  list: zs,
  paragraph: Ls,
  root: As,
  strong: Rs,
  table: Ms,
  tableCell: Os,
  tableRow: Ds,
  text: Ns,
  thematicBreak: Bs,
  toml: ln,
  yaml: ln,
  definition: ln,
  footnoteDefinition: ln,
};
function ln() {}
const Xr = -1,
  hn = 0,
  Ye = 1,
  un = 2,
  lt = 3,
  ot = 4,
  at = 5,
  st = 6,
  Yr = 7,
  Qr = 8,
  Yt = typeof self == 'object' ? self : globalThis,
  js = (e, n) => {
    const t = (i, l) => (e.set(l, i), i),
      r = (i) => {
        if (e.has(i)) return e.get(i);
        const [l, o] = n[i];
        switch (l) {
          case hn:
          case Xr:
            return t(o, i);
          case Ye: {
            const a = t([], i);
            for (const c of o) a.push(r(c));
            return a;
          }
          case un: {
            const a = t({}, i);
            for (const [c, s] of o) a[r(c)] = r(s);
            return a;
          }
          case lt:
            return t(new Date(o), i);
          case ot: {
            const { source: a, flags: c } = o;
            return t(new RegExp(a, c), i);
          }
          case at: {
            const a = t(new Map(), i);
            for (const [c, s] of o) a.set(r(c), r(s));
            return a;
          }
          case st: {
            const a = t(new Set(), i);
            for (const c of o) a.add(r(c));
            return a;
          }
          case Yr: {
            const { name: a, message: c } = o;
            return t(new Yt[a](c), i);
          }
          case Qr:
            return t(BigInt(o), i);
          case 'BigInt':
            return t(Object(BigInt(o)), i);
          case 'ArrayBuffer':
            return t(new Uint8Array(o).buffer, o);
          case 'DataView': {
            const { buffer: a } = new Uint8Array(o);
            return t(new DataView(a), o);
          }
        }
        return t(new Yt[l](o), i);
      };
    return r;
  },
  Qt = (e) => js(new Map(), e)(0),
  De = '',
  { toString: $s } = {},
  { keys: Vs } = Object,
  qe = (e) => {
    const n = typeof e;
    if (n !== 'object' || !e) return [hn, n];
    const t = $s.call(e).slice(8, -1);
    switch (t) {
      case 'Array':
        return [Ye, De];
      case 'Object':
        return [un, De];
      case 'Date':
        return [lt, De];
      case 'RegExp':
        return [ot, De];
      case 'Map':
        return [at, De];
      case 'Set':
        return [st, De];
      case 'DataView':
        return [Ye, t];
    }
    return t.includes('Array')
      ? [Ye, t]
      : t.includes('Error')
        ? [Yr, t]
        : [un, t];
  },
  on = ([e, n]) =>
    e === hn && (n === 'function' || n === 'symbol'),
  Hs = (e, n, t, r) => {
    const i = (o, a) => {
        const c = r.push(o) - 1;
        return (t.set(a, c), c);
      },
      l = (o) => {
        if (t.has(o)) return t.get(o);
        let [a, c] = qe(o);
        switch (a) {
          case hn: {
            let u = o;
            switch (c) {
              case 'bigint':
                ((a = Qr), (u = o.toString()));
                break;
              case 'function':
              case 'symbol':
                if (e)
                  throw new TypeError(
                    'unable to serialize ' + c,
                  );
                u = null;
                break;
              case 'undefined':
                return i([Xr], o);
            }
            return i([a, u], o);
          }
          case Ye: {
            if (c) {
              let d = o;
              return (
                c === 'DataView'
                  ? (d = new Uint8Array(o.buffer))
                  : c === 'ArrayBuffer' &&
                    (d = new Uint8Array(o)),
                i([c, [...d]], o)
              );
            }
            const u = [],
              p = i([a, u], o);
            for (const d of o) u.push(l(d));
            return p;
          }
          case un: {
            if (c)
              switch (c) {
                case 'BigInt':
                  return i([c, o.toString()], o);
                case 'Boolean':
                case 'Number':
                case 'String':
                  return i([c, o.valueOf()], o);
              }
            if (n && 'toJSON' in o) return l(o.toJSON());
            const u = [],
              p = i([a, u], o);
            for (const d of Vs(o))
              (e || !on(qe(o[d]))) &&
                u.push([l(d), l(o[d])]);
            return p;
          }
          case lt:
            return i([a, o.toISOString()], o);
          case ot: {
            const { source: u, flags: p } = o;
            return i([a, { source: u, flags: p }], o);
          }
          case at: {
            const u = [],
              p = i([a, u], o);
            for (const [d, f] of o)
              (e || !(on(qe(d)) || on(qe(f)))) &&
                u.push([l(d), l(f)]);
            return p;
          }
          case st: {
            const u = [],
              p = i([a, u], o);
            for (const d of o)
              (e || !on(qe(d))) && u.push(l(d));
            return p;
          }
        }
        const { message: s } = o;
        return i([a, { name: c, message: s }], o);
      };
    return l;
  },
  Gt = (e, { json: n, lossy: t } = {}) => {
    const r = [];
    return (Hs(!(n || t), !!n, new Map(), r)(e), r);
  },
  cn =
    typeof structuredClone == 'function'
      ? (e, n) =>
          n && ('json' in n || 'lossy' in n)
            ? Qt(Gt(e, n))
            : structuredClone(e)
      : (e, n) => Qt(Gt(e, n));
function Us(e, n) {
  const t = [{ type: 'text', value: '↩' }];
  return (
    n > 1 &&
      t.push({
        type: 'element',
        tagName: 'sup',
        properties: {},
        children: [{ type: 'text', value: String(n) }],
      }),
    t
  );
}
function qs(e, n) {
  return (
    'Back to reference ' + (e + 1) + (n > 1 ? '-' + n : '')
  );
}
function Ws(e) {
  const n =
      typeof e.options.clobberPrefix == 'string'
        ? e.options.clobberPrefix
        : 'user-content-',
    t = e.options.footnoteBackContent || Us,
    r = e.options.footnoteBackLabel || qs,
    i = e.options.footnoteLabel || 'Footnotes',
    l = e.options.footnoteLabelTagName || 'h2',
    o = e.options.footnoteLabelProperties || {
      className: ['sr-only'],
    },
    a = [];
  let c = -1;
  for (; ++c < e.footnoteOrder.length; ) {
    const s = e.footnoteById.get(e.footnoteOrder[c]);
    if (!s) continue;
    const u = e.all(s),
      p = String(s.identifier).toUpperCase(),
      d = Be(p.toLowerCase());
    let f = 0;
    const k = [],
      y = e.footnoteCounts.get(p);
    for (; y !== void 0 && ++f <= y; ) {
      k.length > 0 && k.push({ type: 'text', value: ' ' });
      let P = typeof t == 'string' ? t : t(c, f);
      (typeof P == 'string' &&
        (P = { type: 'text', value: P }),
        k.push({
          type: 'element',
          tagName: 'a',
          properties: {
            href:
              '#' +
              n +
              'fnref-' +
              d +
              (f > 1 ? '-' + f : ''),
            dataFootnoteBackref: '',
            ariaLabel: typeof r == 'string' ? r : r(c, f),
            className: ['data-footnote-backref'],
          },
          children: Array.isArray(P) ? P : [P],
        }));
    }
    const I = u[u.length - 1];
    if (I && I.type === 'element' && I.tagName === 'p') {
      const P = I.children[I.children.length - 1];
      (P && P.type === 'text'
        ? (P.value += ' ')
        : I.children.push({ type: 'text', value: ' ' }),
        I.children.push(...k));
    } else u.push(...k);
    const b = {
      type: 'element',
      tagName: 'li',
      properties: { id: n + 'fn-' + d },
      children: e.wrap(u, !0),
    };
    (e.patch(s, b), a.push(b));
  }
  if (a.length !== 0)
    return {
      type: 'element',
      tagName: 'section',
      properties: {
        dataFootnotes: !0,
        className: ['footnotes'],
      },
      children: [
        {
          type: 'element',
          tagName: l,
          properties: { ...cn(o), id: 'footnote-label' },
          children: [{ type: 'text', value: i }],
        },
        {
          type: 'text',
          value: `
`,
        },
        {
          type: 'element',
          tagName: 'ol',
          properties: {},
          children: e.wrap(a, !0),
        },
        {
          type: 'text',
          value: `
`,
        },
      ],
    };
}
const Gr = function (e) {
  if (e == null) return Gs;
  if (typeof e == 'function') return dn(e);
  if (typeof e == 'object')
    return Array.isArray(e) ? Xs(e) : Ys(e);
  if (typeof e == 'string') return Qs(e);
  throw new Error(
    'Expected function, string, or object as test',
  );
};
function Xs(e) {
  const n = [];
  let t = -1;
  for (; ++t < e.length; ) n[t] = Gr(e[t]);
  return dn(r);
  function r(...i) {
    let l = -1;
    for (; ++l < n.length; )
      if (n[l].apply(this, i)) return !0;
    return !1;
  }
}
function Ys(e) {
  const n = e;
  return dn(t);
  function t(r) {
    const i = r;
    let l;
    for (l in e) if (i[l] !== n[l]) return !1;
    return !0;
  }
}
function Qs(e) {
  return dn(n);
  function n(t) {
    return t && t.type === e;
  }
}
function dn(e) {
  return n;
  function n(t, r, i) {
    return !!(
      Ks(t) &&
      e.call(
        this,
        t,
        typeof r == 'number' ? r : void 0,
        i || void 0,
      )
    );
  }
}
function Gs() {
  return !0;
}
function Ks(e) {
  return e !== null && typeof e == 'object' && 'type' in e;
}
const Kr = [],
  Js = !0,
  Kt = !1,
  Zs = 'skip';
function eu(e, n, t, r) {
  let i;
  typeof n == 'function' && typeof t != 'function'
    ? ((r = t), (t = n))
    : (i = n);
  const l = Gr(i),
    o = r ? -1 : 1;
  a(e, void 0, [])();
  function a(c, s, u) {
    const p = c && typeof c == 'object' ? c : {};
    if (typeof p.type == 'string') {
      const f =
        typeof p.tagName == 'string'
          ? p.tagName
          : typeof p.name == 'string'
            ? p.name
            : void 0;
      Object.defineProperty(d, 'name', {
        value:
          'node (' +
          (c.type + (f ? '<' + f + '>' : '')) +
          ')',
      });
    }
    return d;
    function d() {
      let f = Kr,
        k,
        y,
        I;
      if (
        (!n || l(c, s, u[u.length - 1] || void 0)) &&
        ((f = nu(t(c, u))), f[0] === Kt)
      )
        return f;
      if ('children' in c && c.children) {
        const b = c;
        if (b.children && f[0] !== Zs)
          for (
            y = (r ? b.children.length : -1) + o,
              I = u.concat(b);
            y > -1 && y < b.children.length;
          ) {
            const P = b.children[y];
            if (((k = a(P, y, I)()), k[0] === Kt)) return k;
            y = typeof k[1] == 'number' ? k[1] : y + o;
          }
      }
      return f;
    }
  }
}
function nu(e) {
  return Array.isArray(e)
    ? e
    : typeof e == 'number'
      ? [Js, e]
      : e == null
        ? Kr
        : [e];
}
function Jr(e, n, t, r) {
  let i, l, o;
  (typeof n == 'function' && typeof t != 'function'
    ? ((l = void 0), (o = n), (i = t))
    : ((l = n), (o = t), (i = r)),
    eu(e, l, a, i));
  function a(c, s) {
    const u = s[s.length - 1],
      p = u ? u.children.indexOf(c) : void 0;
    return o(c, p, u);
  }
}
const Hn = {}.hasOwnProperty,
  tu = {};
function ru(e, n) {
  const t = n || tu,
    r = new Map(),
    i = new Map(),
    l = new Map(),
    o = { ..._s, ...t.handlers },
    a = {
      all: s,
      applyData: lu,
      definitionById: r,
      footnoteById: i,
      footnoteCounts: l,
      footnoteOrder: [],
      handlers: o,
      one: c,
      options: t,
      patch: iu,
      wrap: au,
    };
  return (
    Jr(e, function (u) {
      if (
        u.type === 'definition' ||
        u.type === 'footnoteDefinition'
      ) {
        const p = u.type === 'definition' ? r : i,
          d = String(u.identifier).toUpperCase();
        p.has(d) || p.set(d, u);
      }
    }),
    a
  );
  function c(u, p) {
    const d = u.type,
      f = a.handlers[d];
    if (Hn.call(a.handlers, d) && f) return f(a, u, p);
    if (
      a.options.passThrough &&
      a.options.passThrough.includes(d)
    ) {
      if ('children' in u) {
        const { children: y, ...I } = u,
          b = cn(I);
        return ((b.children = a.all(u)), b);
      }
      return cn(u);
    }
    return (a.options.unknownHandler || ou)(a, u, p);
  }
  function s(u) {
    const p = [];
    if ('children' in u) {
      const d = u.children;
      let f = -1;
      for (; ++f < d.length; ) {
        const k = a.one(d[f], u);
        if (k) {
          if (
            f &&
            d[f - 1].type === 'break' &&
            (!Array.isArray(k) &&
              k.type === 'text' &&
              (k.value = Jt(k.value)),
            !Array.isArray(k) && k.type === 'element')
          ) {
            const y = k.children[0];
            y &&
              y.type === 'text' &&
              (y.value = Jt(y.value));
          }
          Array.isArray(k) ? p.push(...k) : p.push(k);
        }
      }
    }
    return p;
  }
}
function iu(e, n) {
  e.position && (n.position = jl(e));
}
function lu(e, n) {
  let t = n;
  if (e && e.data) {
    const r = e.data.hName,
      i = e.data.hChildren,
      l = e.data.hProperties;
    if (typeof r == 'string')
      if (t.type === 'element') t.tagName = r;
      else {
        const o = 'children' in t ? t.children : [t];
        t = {
          type: 'element',
          tagName: r,
          properties: {},
          children: o,
        };
      }
    (t.type === 'element' &&
      l &&
      Object.assign(t.properties, cn(l)),
      'children' in t &&
        t.children &&
        i !== null &&
        i !== void 0 &&
        (t.children = i));
  }
  return t;
}
function ou(e, n) {
  const t = n.data || {},
    r =
      'value' in n &&
      !(
        Hn.call(t, 'hProperties') || Hn.call(t, 'hChildren')
      )
        ? { type: 'text', value: n.value }
        : {
            type: 'element',
            tagName: 'div',
            properties: {},
            children: e.all(n),
          };
  return (e.patch(n, r), e.applyData(n, r));
}
function au(e, n) {
  const t = [];
  let r = -1;
  for (
    n &&
    t.push({
      type: 'text',
      value: `
`,
    });
    ++r < e.length;
  )
    (r &&
      t.push({
        type: 'text',
        value: `
`,
      }),
      t.push(e[r]));
  return (
    n &&
      e.length > 0 &&
      t.push({
        type: 'text',
        value: `
`,
      }),
    t
  );
}
function Jt(e) {
  let n = 0,
    t = e.charCodeAt(n);
  for (; t === 9 || t === 32; )
    (n++, (t = e.charCodeAt(n)));
  return e.slice(n);
}
function Zt(e, n) {
  const t = ru(e, n),
    r = t.one(e, void 0),
    i = Ws(t),
    l = Array.isArray(r)
      ? { type: 'root', children: r }
      : r || { type: 'root', children: [] };
  return (
    i &&
      l.children.push(
        {
          type: 'text',
          value: `
`,
        },
        i,
      ),
    l
  );
}
function su(e, n) {
  return e && 'run' in e
    ? async function (t, r) {
        const i = Zt(t, { file: r, ...n });
        await e.run(i, r);
      }
    : function (t, r) {
        return Zt(t, { file: r, ...(e || n) });
      };
}
function er(e) {
  if (e) throw e;
}
var Cn, nr;
function uu() {
  if (nr) return Cn;
  nr = 1;
  var e = Object.prototype.hasOwnProperty,
    n = Object.prototype.toString,
    t = Object.defineProperty,
    r = Object.getOwnPropertyDescriptor,
    i = function (s) {
      return typeof Array.isArray == 'function'
        ? Array.isArray(s)
        : n.call(s) === '[object Array]';
    },
    l = function (s) {
      if (!s || n.call(s) !== '[object Object]') return !1;
      var u = e.call(s, 'constructor'),
        p =
          s.constructor &&
          s.constructor.prototype &&
          e.call(s.constructor.prototype, 'isPrototypeOf');
      if (s.constructor && !u && !p) return !1;
      var d;
      for (d in s);
      return typeof d > 'u' || e.call(s, d);
    },
    o = function (s, u) {
      t && u.name === '__proto__'
        ? t(s, u.name, {
            enumerable: !0,
            configurable: !0,
            value: u.newValue,
            writable: !0,
          })
        : (s[u.name] = u.newValue);
    },
    a = function (s, u) {
      if (u === '__proto__')
        if (e.call(s, u)) {
          if (r) return r(s, u).value;
        } else return;
      return s[u];
    };
  return (
    (Cn = function c() {
      var s,
        u,
        p,
        d,
        f,
        k,
        y = arguments[0],
        I = 1,
        b = arguments.length,
        P = !1;
      for (
        typeof y == 'boolean' &&
          ((P = y), (y = arguments[1] || {}), (I = 2)),
          (y == null ||
            (typeof y != 'object' &&
              typeof y != 'function')) &&
            (y = {});
        I < b;
        ++I
      )
        if (((s = arguments[I]), s != null))
          for (u in s)
            ((p = a(y, u)),
              (d = a(s, u)),
              y !== d &&
                (P && d && (l(d) || (f = i(d)))
                  ? (f
                      ? ((f = !1), (k = p && i(p) ? p : []))
                      : (k = p && l(p) ? p : {}),
                    o(y, { name: u, newValue: c(P, k, d) }))
                  : typeof d < 'u' &&
                    o(y, { name: u, newValue: d })));
      return y;
    }),
    Cn
  );
}
var cu = uu();
const vn = sr(cu);
function Un(e) {
  if (typeof e != 'object' || e === null) return !1;
  const n = Object.getPrototypeOf(e);
  return (
    (n === null ||
      n === Object.prototype ||
      Object.getPrototypeOf(n) === null) &&
    !(Symbol.toStringTag in e) &&
    !(Symbol.iterator in e)
  );
}
function pu() {
  const e = [],
    n = { run: t, use: r };
  return n;
  function t(...i) {
    let l = -1;
    const o = i.pop();
    if (typeof o != 'function')
      throw new TypeError(
        'Expected function as last argument, not ' + o,
      );
    a(null, ...i);
    function a(c, ...s) {
      const u = e[++l];
      let p = -1;
      if (c) {
        o(c);
        return;
      }
      for (; ++p < i.length; )
        (s[p] === null || s[p] === void 0) && (s[p] = i[p]);
      ((i = s), u ? fu(u, a)(...s) : o(null, ...s));
    }
  }
  function r(i) {
    if (typeof i != 'function')
      throw new TypeError(
        'Expected `middelware` to be a function, not ' + i,
      );
    return (e.push(i), n);
  }
}
function fu(e, n) {
  let t;
  return r;
  function r(...o) {
    const a = e.length > o.length;
    let c;
    a && o.push(i);
    try {
      c = e.apply(this, o);
    } catch (s) {
      const u = s;
      if (a && t) throw u;
      return i(u);
    }
    a ||
      (c && c.then && typeof c.then == 'function'
        ? c.then(l, i)
        : c instanceof Error
          ? i(c)
          : l(c));
  }
  function i(o, ...a) {
    t || ((t = !0), n(o, ...a));
  }
  function l(o) {
    i(null, o);
  }
}
const me = {
  basename: hu,
  dirname: du,
  extname: mu,
  join: gu,
  sep: '/',
};
function hu(e, n) {
  if (n !== void 0 && typeof n != 'string')
    throw new TypeError('"ext" argument must be a string');
  nn(e);
  let t = 0,
    r = -1,
    i = e.length,
    l;
  if (
    n === void 0 ||
    n.length === 0 ||
    n.length > e.length
  ) {
    for (; i--; )
      if (e.codePointAt(i) === 47) {
        if (l) {
          t = i + 1;
          break;
        }
      } else r < 0 && ((l = !0), (r = i + 1));
    return r < 0 ? '' : e.slice(t, r);
  }
  if (n === e) return '';
  let o = -1,
    a = n.length - 1;
  for (; i--; )
    if (e.codePointAt(i) === 47) {
      if (l) {
        t = i + 1;
        break;
      }
    } else
      (o < 0 && ((l = !0), (o = i + 1)),
        a > -1 &&
          (e.codePointAt(i) === n.codePointAt(a--)
            ? a < 0 && (r = i)
            : ((a = -1), (r = o))));
  return (
    t === r ? (r = o) : r < 0 && (r = e.length),
    e.slice(t, r)
  );
}
function du(e) {
  if ((nn(e), e.length === 0)) return '.';
  let n = -1,
    t = e.length,
    r;
  for (; --t; )
    if (e.codePointAt(t) === 47) {
      if (r) {
        n = t;
        break;
      }
    } else r || (r = !0);
  return n < 0
    ? e.codePointAt(0) === 47
      ? '/'
      : '.'
    : n === 1 && e.codePointAt(0) === 47
      ? '//'
      : e.slice(0, n);
}
function mu(e) {
  nn(e);
  let n = e.length,
    t = -1,
    r = 0,
    i = -1,
    l = 0,
    o;
  for (; n--; ) {
    const a = e.codePointAt(n);
    if (a === 47) {
      if (o) {
        r = n + 1;
        break;
      }
      continue;
    }
    (t < 0 && ((o = !0), (t = n + 1)),
      a === 46
        ? i < 0
          ? (i = n)
          : l !== 1 && (l = 1)
        : i > -1 && (l = -1));
  }
  return i < 0 ||
    t < 0 ||
    l === 0 ||
    (l === 1 && i === t - 1 && i === r + 1)
    ? ''
    : e.slice(i, t);
}
function gu(...e) {
  let n = -1,
    t;
  for (; ++n < e.length; )
    (nn(e[n]),
      e[n] && (t = t === void 0 ? e[n] : t + '/' + e[n]));
  return t === void 0 ? '.' : yu(t);
}
function yu(e) {
  nn(e);
  const n = e.codePointAt(0) === 47;
  let t = xu(e, !n);
  return (
    t.length === 0 && !n && (t = '.'),
    t.length > 0 &&
      e.codePointAt(e.length - 1) === 47 &&
      (t += '/'),
    n ? '/' + t : t
  );
}
function xu(e, n) {
  let t = '',
    r = 0,
    i = -1,
    l = 0,
    o = -1,
    a,
    c;
  for (; ++o <= e.length; ) {
    if (o < e.length) a = e.codePointAt(o);
    else {
      if (a === 47) break;
      a = 47;
    }
    if (a === 47) {
      if (!(i === o - 1 || l === 1))
        if (i !== o - 1 && l === 2) {
          if (
            t.length < 2 ||
            r !== 2 ||
            t.codePointAt(t.length - 1) !== 46 ||
            t.codePointAt(t.length - 2) !== 46
          ) {
            if (t.length > 2) {
              if (
                ((c = t.lastIndexOf('/')),
                c !== t.length - 1)
              ) {
                (c < 0
                  ? ((t = ''), (r = 0))
                  : ((t = t.slice(0, c)),
                    (r =
                      t.length - 1 - t.lastIndexOf('/'))),
                  (i = o),
                  (l = 0));
                continue;
              }
            } else if (t.length > 0) {
              ((t = ''), (r = 0), (i = o), (l = 0));
              continue;
            }
          }
          n &&
            ((t = t.length > 0 ? t + '/..' : '..'),
            (r = 2));
        } else
          (t.length > 0
            ? (t += '/' + e.slice(i + 1, o))
            : (t = e.slice(i + 1, o)),
            (r = o - i - 1));
      ((i = o), (l = 0));
    } else a === 46 && l > -1 ? l++ : (l = -1);
  }
  return t;
}
function nn(e) {
  if (typeof e != 'string')
    throw new TypeError(
      'Path must be a string. Received ' +
        JSON.stringify(e),
    );
}
const bu = { cwd: ku };
function ku() {
  return '/';
}
function qn(e) {
  return !!(
    e !== null &&
    typeof e == 'object' &&
    'href' in e &&
    e.href &&
    'protocol' in e &&
    e.protocol &&
    e.auth === void 0
  );
}
function wu(e) {
  if (typeof e == 'string') e = new URL(e);
  else if (!qn(e)) {
    const n = new TypeError(
      'The "path" argument must be of type string or an instance of URL. Received `' +
        e +
        '`',
    );
    throw ((n.code = 'ERR_INVALID_ARG_TYPE'), n);
  }
  if (e.protocol !== 'file:') {
    const n = new TypeError(
      'The URL must be of scheme file',
    );
    throw ((n.code = 'ERR_INVALID_URL_SCHEME'), n);
  }
  return Su(e);
}
function Su(e) {
  if (e.hostname !== '') {
    const r = new TypeError(
      'File URL host must be "localhost" or empty on darwin',
    );
    throw ((r.code = 'ERR_INVALID_FILE_URL_HOST'), r);
  }
  const n = e.pathname;
  let t = -1;
  for (; ++t < n.length; )
    if (
      n.codePointAt(t) === 37 &&
      n.codePointAt(t + 1) === 50
    ) {
      const r = n.codePointAt(t + 2);
      if (r === 70 || r === 102) {
        const i = new TypeError(
          'File URL path must not include encoded / characters',
        );
        throw ((i.code = 'ERR_INVALID_FILE_URL_PATH'), i);
      }
    }
  return decodeURIComponent(n);
}
const In = [
  'history',
  'path',
  'basename',
  'stem',
  'extname',
  'dirname',
];
class Zr {
  constructor(n) {
    let t;
    (n
      ? qn(n)
        ? (t = { path: n })
        : typeof n == 'string' || Cu(n)
          ? (t = { value: n })
          : (t = n)
      : (t = {}),
      (this.cwd = 'cwd' in t ? '' : bu.cwd()),
      (this.data = {}),
      (this.history = []),
      (this.messages = []),
      this.value,
      this.map,
      this.result,
      this.stored);
    let r = -1;
    for (; ++r < In.length; ) {
      const l = In[r];
      l in t &&
        t[l] !== void 0 &&
        t[l] !== null &&
        (this[l] = l === 'history' ? [...t[l]] : t[l]);
    }
    let i;
    for (i in t) In.includes(i) || (this[i] = t[i]);
  }
  get basename() {
    return typeof this.path == 'string'
      ? me.basename(this.path)
      : void 0;
  }
  set basename(n) {
    (Pn(n, 'basename'),
      En(n, 'basename'),
      (this.path = me.join(this.dirname || '', n)));
  }
  get dirname() {
    return typeof this.path == 'string'
      ? me.dirname(this.path)
      : void 0;
  }
  set dirname(n) {
    (tr(this.basename, 'dirname'),
      (this.path = me.join(n || '', this.basename)));
  }
  get extname() {
    return typeof this.path == 'string'
      ? me.extname(this.path)
      : void 0;
  }
  set extname(n) {
    if (
      (En(n, 'extname'), tr(this.dirname, 'extname'), n)
    ) {
      if (n.codePointAt(0) !== 46)
        throw new Error('`extname` must start with `.`');
      if (n.includes('.', 1))
        throw new Error(
          '`extname` cannot contain multiple dots',
        );
    }
    this.path = me.join(
      this.dirname,
      this.stem + (n || ''),
    );
  }
  get path() {
    return this.history[this.history.length - 1];
  }
  set path(n) {
    (qn(n) && (n = wu(n)),
      Pn(n, 'path'),
      this.path !== n && this.history.push(n));
  }
  get stem() {
    return typeof this.path == 'string'
      ? me.basename(this.path, this.extname)
      : void 0;
  }
  set stem(n) {
    (Pn(n, 'stem'),
      En(n, 'stem'),
      (this.path = me.join(
        this.dirname || '',
        n + (this.extname || ''),
      )));
  }
  fail(n, t, r) {
    const i = this.message(n, t, r);
    throw ((i.fatal = !0), i);
  }
  info(n, t, r) {
    const i = this.message(n, t, r);
    return ((i.fatal = void 0), i);
  }
  message(n, t, r) {
    const i = new ee(n, t, r);
    return (
      this.path &&
        ((i.name = this.path + ':' + i.name),
        (i.file = this.path)),
      (i.fatal = !1),
      this.messages.push(i),
      i
    );
  }
  toString(n) {
    return this.value === void 0
      ? ''
      : typeof this.value == 'string'
        ? this.value
        : new TextDecoder(n || void 0).decode(this.value);
  }
}
function En(e, n) {
  if (e && e.includes(me.sep))
    throw new Error(
      '`' +
        n +
        '` cannot be a path: did not expect `' +
        me.sep +
        '`',
    );
}
function Pn(e, n) {
  if (!e) throw new Error('`' + n + '` cannot be empty');
}
function tr(e, n) {
  if (!e)
    throw new Error(
      'Setting `' + n + '` requires `path` to be set too',
    );
}
function Cu(e) {
  return !!(
    e &&
    typeof e == 'object' &&
    'byteLength' in e &&
    'byteOffset' in e
  );
}
const vu = function (e) {
    const r = this.constructor.prototype,
      i = r[e],
      l = function () {
        return i.apply(l, arguments);
      };
    return (Object.setPrototypeOf(l, r), l);
  },
  Iu = {}.hasOwnProperty;
class ut extends vu {
  constructor() {
    (super('copy'),
      (this.Compiler = void 0),
      (this.Parser = void 0),
      (this.attachers = []),
      (this.compiler = void 0),
      (this.freezeIndex = -1),
      (this.frozen = void 0),
      (this.namespace = {}),
      (this.parser = void 0),
      (this.transformers = pu()));
  }
  copy() {
    const n = new ut();
    let t = -1;
    for (; ++t < this.attachers.length; ) {
      const r = this.attachers[t];
      n.use(...r);
    }
    return (n.data(vn(!0, {}, this.namespace)), n);
  }
  data(n, t) {
    return typeof n == 'string'
      ? arguments.length === 2
        ? (Ln('data', this.frozen),
          (this.namespace[n] = t),
          this)
        : (Iu.call(this.namespace, n) &&
            this.namespace[n]) ||
          void 0
      : n
        ? (Ln('data', this.frozen),
          (this.namespace = n),
          this)
        : this.namespace;
  }
  freeze() {
    if (this.frozen) return this;
    const n = this;
    for (; ++this.freezeIndex < this.attachers.length; ) {
      const [t, ...r] = this.attachers[this.freezeIndex];
      if (r[0] === !1) continue;
      r[0] === !0 && (r[0] = void 0);
      const i = t.call(n, ...r);
      typeof i == 'function' && this.transformers.use(i);
    }
    return (
      (this.frozen = !0),
      (this.freezeIndex = Number.POSITIVE_INFINITY),
      this
    );
  }
  parse(n) {
    this.freeze();
    const t = an(n),
      r = this.parser || this.Parser;
    return (Tn('parse', r), r(String(t), t));
  }
  process(n, t) {
    const r = this;
    return (
      this.freeze(),
      Tn('process', this.parser || this.Parser),
      zn('process', this.compiler || this.Compiler),
      t ? i(void 0, t) : new Promise(i)
    );
    function i(l, o) {
      const a = an(n),
        c = r.parse(a);
      r.run(c, a, function (u, p, d) {
        if (u || !p || !d) return s(u);
        const f = p,
          k = r.stringify(f, d);
        (Tu(k) ? (d.value = k) : (d.result = k), s(u, d));
      });
      function s(u, p) {
        u || !p ? o(u) : l ? l(p) : t(void 0, p);
      }
    }
  }
  processSync(n) {
    let t = !1,
      r;
    return (
      this.freeze(),
      Tn('processSync', this.parser || this.Parser),
      zn('processSync', this.compiler || this.Compiler),
      this.process(n, i),
      ir('processSync', 'process', t),
      r
    );
    function i(l, o) {
      ((t = !0), er(l), (r = o));
    }
  }
  run(n, t, r) {
    (rr(n), this.freeze());
    const i = this.transformers;
    return (
      !r &&
        typeof t == 'function' &&
        ((r = t), (t = void 0)),
      r ? l(void 0, r) : new Promise(l)
    );
    function l(o, a) {
      const c = an(t);
      i.run(n, c, s);
      function s(u, p, d) {
        const f = p || n;
        u ? a(u) : o ? o(f) : r(void 0, f, d);
      }
    }
  }
  runSync(n, t) {
    let r = !1,
      i;
    return (this.run(n, t, l), ir('runSync', 'run', r), i);
    function l(o, a) {
      (er(o), (i = a), (r = !0));
    }
  }
  stringify(n, t) {
    this.freeze();
    const r = an(t),
      i = this.compiler || this.Compiler;
    return (zn('stringify', i), rr(n), i(n, r));
  }
  use(n, ...t) {
    const r = this.attachers,
      i = this.namespace;
    if ((Ln('use', this.frozen), n != null))
      if (typeof n == 'function') c(n, t);
      else if (typeof n == 'object')
        Array.isArray(n) ? a(n) : o(n);
      else
        throw new TypeError(
          'Expected usable value, not `' + n + '`',
        );
    return this;
    function l(s) {
      if (typeof s == 'function') c(s, []);
      else if (typeof s == 'object')
        if (Array.isArray(s)) {
          const [u, ...p] = s;
          c(u, p);
        } else o(s);
      else
        throw new TypeError(
          'Expected usable value, not `' + s + '`',
        );
    }
    function o(s) {
      if (!('plugins' in s) && !('settings' in s))
        throw new Error(
          'Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither',
        );
      (a(s.plugins),
        s.settings &&
          (i.settings = vn(!0, i.settings, s.settings)));
    }
    function a(s) {
      let u = -1;
      if (s != null)
        if (Array.isArray(s))
          for (; ++u < s.length; ) {
            const p = s[u];
            l(p);
          }
        else
          throw new TypeError(
            'Expected a list of plugins, not `' + s + '`',
          );
    }
    function c(s, u) {
      let p = -1,
        d = -1;
      for (; ++p < r.length; )
        if (r[p][0] === s) {
          d = p;
          break;
        }
      if (d === -1) r.push([s, ...u]);
      else if (u.length > 0) {
        let [f, ...k] = u;
        const y = r[d][1];
        (Un(y) && Un(f) && (f = vn(!0, y, f)),
          (r[d] = [s, f, ...k]));
      }
    }
  }
}
const Eu = new ut().freeze();
function Tn(e, n) {
  if (typeof n != 'function')
    throw new TypeError(
      'Cannot `' + e + '` without `parser`',
    );
}
function zn(e, n) {
  if (typeof n != 'function')
    throw new TypeError(
      'Cannot `' + e + '` without `compiler`',
    );
}
function Ln(e, n) {
  if (n)
    throw new Error(
      'Cannot call `' +
        e +
        '` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.',
    );
}
function rr(e) {
  if (!Un(e) || typeof e.type != 'string')
    throw new TypeError('Expected node, got `' + e + '`');
}
function ir(e, n, t) {
  if (!t)
    throw new Error(
      '`' + e + '` finished async. Use `' + n + '` instead',
    );
}
function an(e) {
  return Pu(e) ? e : new Zr(e);
}
function Pu(e) {
  return !!(
    e &&
    typeof e == 'object' &&
    'message' in e &&
    'messages' in e
  );
}
function Tu(e) {
  return typeof e == 'string' || zu(e);
}
function zu(e) {
  return !!(
    e &&
    typeof e == 'object' &&
    'byteLength' in e &&
    'byteOffset' in e
  );
}
const Lu =
    'https://github.com/remarkjs/react-markdown/blob/main/changelog.md',
  lr = [],
  or = { allowDangerousHtml: !0 },
  Au = /^(https?|ircs?|mailto|xmpp)$/i,
  Ru = [
    {
      from: 'astPlugins',
      id: 'remove-buggy-html-in-markdown-parser',
    },
    {
      from: 'allowDangerousHtml',
      id: 'remove-buggy-html-in-markdown-parser',
    },
    {
      from: 'allowNode',
      id: 'replace-allownode-allowedtypes-and-disallowedtypes',
      to: 'allowElement',
    },
    {
      from: 'allowedTypes',
      id: 'replace-allownode-allowedtypes-and-disallowedtypes',
      to: 'allowedElements',
    },
    { from: 'className', id: 'remove-classname' },
    {
      from: 'disallowedTypes',
      id: 'replace-allownode-allowedtypes-and-disallowedtypes',
      to: 'disallowedElements',
    },
    {
      from: 'escapeHtml',
      id: 'remove-buggy-html-in-markdown-parser',
    },
    {
      from: 'includeElementIndex',
      id: '#remove-includeelementindex',
    },
    {
      from: 'includeNodeIndex',
      id: 'change-includenodeindex-to-includeelementindex',
    },
    { from: 'linkTarget', id: 'remove-linktarget' },
    {
      from: 'plugins',
      id: 'change-plugins-to-remarkplugins',
      to: 'remarkPlugins',
    },
    { from: 'rawSourcePos', id: '#remove-rawsourcepos' },
    {
      from: 'renderers',
      id: 'change-renderers-to-components',
      to: 'components',
    },
    {
      from: 'source',
      id: 'change-source-to-children',
      to: 'children',
    },
    { from: 'sourcePos', id: '#remove-sourcepos' },
    {
      from: 'transformImageUri',
      id: '#add-urltransform',
      to: 'urlTransform',
    },
    {
      from: 'transformLinkUri',
      id: '#add-urltransform',
      to: 'urlTransform',
    },
  ];
function Yu(e) {
  const n = Mu(e),
    t = Du(e);
  return Ou(n.runSync(n.parse(t), t), e);
}
function Mu(e) {
  const n = e.rehypePlugins || lr,
    t = e.remarkPlugins || lr,
    r = e.remarkRehypeOptions
      ? { ...e.remarkRehypeOptions, ...or }
      : or;
  return Eu().use(hs).use(t).use(su, r).use(n);
}
function Du(e) {
  const n = e.children || '',
    t = new Zr();
  return (typeof n == 'string' && (t.value = n), t);
}
function Ou(e, n) {
  const t = n.allowedElements,
    r = n.allowElement,
    i = n.components,
    l = n.disallowedElements,
    o = n.skipHtml,
    a = n.unwrapDisallowed,
    c = n.urlTransform || Fu;
  for (const u of Ru)
    Object.hasOwn(n, u.from) &&
      ('' +
        u.from +
        (u.to
          ? 'use `' + u.to + '` instead'
          : 'remove it') +
        Lu +
        u.id,
      void 0);
  return (
    Jr(e, s),
    ql(e, {
      Fragment: T.Fragment,
      components: i,
      ignoreInvalidStyle: !0,
      jsx: T.jsx,
      jsxs: T.jsxs,
      passKeys: !0,
      passNode: !0,
    })
  );
  function s(u, p, d) {
    if (u.type === 'raw' && d && typeof p == 'number')
      return (
        o
          ? d.children.splice(p, 1)
          : (d.children[p] = {
              type: 'text',
              value: u.value,
            }),
        p
      );
    if (u.type === 'element') {
      let f;
      for (f in kn)
        if (
          Object.hasOwn(kn, f) &&
          Object.hasOwn(u.properties, f)
        ) {
          const k = u.properties[f],
            y = kn[f];
          (y === null || y.includes(u.tagName)) &&
            (u.properties[f] = c(String(k || ''), f, u));
        }
    }
    if (u.type === 'element') {
      let f = t
        ? !t.includes(u.tagName)
        : l
          ? l.includes(u.tagName)
          : !1;
      if (
        (!f &&
          r &&
          typeof p == 'number' &&
          (f = !r(u, p, d)),
        f && d && typeof p == 'number')
      )
        return (
          a && u.children
            ? d.children.splice(p, 1, ...u.children)
            : d.children.splice(p, 1),
          p
        );
    }
  }
}
function Fu(e) {
  const n = e.indexOf(':'),
    t = e.indexOf('?'),
    r = e.indexOf('#'),
    i = e.indexOf('/');
  return n === -1 ||
    (i !== -1 && n > i) ||
    (t !== -1 && n > t) ||
    (r !== -1 && n > r) ||
    Au.test(e.slice(0, n))
    ? e
    : '';
}
export {
  qu as A,
  $u as C,
  kt as D,
  hl as I,
  dl as L,
  Vu as M,
  xr as Q,
  wt as S,
  Wu as U,
  Fi as a,
  Xu as b,
  al as c,
  Yu as d,
  gr as e,
  Uu as f,
  Hu as u,
};
