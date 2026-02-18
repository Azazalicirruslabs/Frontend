import {
  u as k,
  a as A,
  b as I,
  r as o,
  R as p,
  s as h,
  j as e,
  L as S,
  l as L,
} from './index-C1Nx7B1r.js';
import {
  s as b,
  B as P,
  T as x,
  b as m,
  a as E,
  C as T,
} from './TextField-Dj_9_nie.js';
import {
  C as B,
  a as R,
  A as W,
  I as g,
  V as O,
  b as z,
} from './VisibilityOff-BVNl9cXN.js';
import { I as f } from './IconButton-Dj-hkS73.js';
import { A as V } from './ArrowBack-D8V9SvB_.js';
import { E as F, L as N } from './Lock-Doak7tYo.js';
import { L as U } from './Link-CKw4pNIB.js';
const H = b(P)(({ theme: n }) => ({
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    background:
      'linear-gradient(135deg, rgb(175,198,244) 0%, #f6f9ff 40%, #eef2ff 100%)',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: `
            repeating-linear-gradient(
                45deg,
                rgba(90,115,200,0.02) 0px,
                rgba(90,115,200,0.02) 2px,
                transparent 2px,
                transparent 60px
            ),
            repeating-linear-gradient(
                -45deg,
                rgba(90,115,200,0.025) 0px,
                rgba(90,115,200,0.025) 2px,
                transparent 2px,
                transparent 60px
            )
        `,
      zIndex: 0,
    },
  })),
  D = b(B)(({ theme: n }) => ({
    width: 420,
    maxWidth: '90%',
    borderRadius: n.spacing(3),
    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
    backdropFilter: 'blur(4px)',
    background: 'rgba(255,255,255,0.85)',
    position: 'relative',
    zIndex: 2,
  }));
function X() {
  const n = k(),
    i = A(),
    { loading: l, error: d, user: u } = I((a) => a.auth),
    [c, j] = o.useState(!1),
    [t, v] = o.useState(''),
    [s, w] = o.useState(''),
    r = (a) => /\s/.test(a),
    y = t && s && !r(t) && !r(s),
    C = async () => {
      try {
        await n(L({ username: t, password: s })).unwrap();
      } catch (a) {
        h(
          (a == null ? void 0 : a.message) ||
            'Login failed',
        );
      }
    };
  return (
    o.useEffect(() => {
      (u && i(p.HOME, { replace: !0 }), d && h(d));
    }, [u, d, i]),
    e.jsx(H, {
      children: e.jsx(D, {
        children: e.jsxs(R, {
          sx: { textAlign: 'center', position: 'relative' },
          children: [
            e.jsx(f, {
              onClick: () => i(p.ROOT),
              sx: { position: 'absolute', left: 8, top: 8 },
              children: e.jsx(V, {}),
            }),
            e.jsx(W, {
              src: '/logo-nav.png',
              variant: 'rounded',
              sx: {
                width: '35%',
                height: 'auto',
                mx: 'auto',
                mb: 3,
              },
            }),
            e.jsx(x, {
              variant: 'h5',
              children: 'Welcome Back',
            }),
            e.jsx(x, {
              variant: 'body2',
              color: 'text.secondary',
              mb: 3,
              children: 'Please login to your account',
            }),
            e.jsx(m, {
              fullWidth: !0,
              label: 'Email *',
              margin: 'normal',
              value: t,
              error: r(t),
              helperText: r(t) && 'Spaces are not allowed',
              onChange: (a) => v(a.target.value),
              InputProps: {
                startAdornment: e.jsx(g, {
                  position: 'start',
                  children: e.jsx(F, {}),
                }),
              },
            }),
            e.jsx(m, {
              fullWidth: !0,
              label: 'Password *',
              margin: 'normal',
              type: c ? 'text' : 'password',
              value: s,
              error: r(s),
              helperText: r(s) && 'Spaces are not allowed',
              onChange: (a) => w(a.target.value),
              InputProps: {
                startAdornment: e.jsx(g, {
                  position: 'start',
                  children: e.jsx(N, {}),
                }),
                endAdornment: e.jsx(g, {
                  position: 'end',
                  children: e.jsx(f, {
                    onClick: () => j(!c),
                    children: c
                      ? e.jsx(O, {})
                      : e.jsx(z, {}),
                  }),
                }),
              },
            }),
            e.jsx(E, {
              fullWidth: !0,
              size: 'large',
              variant: 'contained',
              sx: { mt: 2, mb: 2 },
              onClick: C,
              disabled: !y || l,
              startIcon: l && e.jsx(T, { size: 18 }),
              children: l ? 'Logging in...' : 'Login',
            }),
            e.jsxs(x, {
              variant: 'body2',
              children: [
                'New to RAIA?',
                ' ',
                e.jsx(U, {
                  component: S,
                  to: p.SIGNUP,
                  underline: 'hover',
                  children: 'Sign up',
                }),
              ],
            }),
          ],
        }),
      }),
    })
  );
}
export { X as default };
