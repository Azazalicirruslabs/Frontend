import {
  j as e,
  a as N,
  u as W,
  b as V,
  r as d,
  c as U,
  d as $,
  s as S,
  e as A,
  L as z,
  f as D,
} from './index-C1Nx7B1r.js';
import {
  c as R,
  B as G,
  T as x,
  b as h,
  a as H,
} from './TextField-Dj_9_nie.js';
import {
  C as J,
  a as M,
  A as O,
  I as u,
  b as X,
  V as Z,
} from './VisibilityOff-BVNl9cXN.js';
import { I as C } from './IconButton-Dj-hkS73.js';
import { A as _ } from './ArrowBack-D8V9SvB_.js';
import { E as q, L as K } from './Lock-Doak7tYo.js';
import { L as Q } from './Link-CKw4pNIB.js';
const E = R(
    e.jsx('path', {
      d: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4',
    }),
  ),
  P = (t) =>
    !(
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ||
      t.includes('..') ||
      (t.match(/\./g) || []).length > 2 ||
      !t.toLowerCase().endsWith('@cirruslabs.io')
    ),
  oe = () => {
    const t = N(),
      l = W(),
      { signupSuccess: g, error: o } = V((s) => s.auth),
      [r, j] = d.useState({
        fullName: '',
        username: '',
        email: '',
        password: '',
      }),
      [w, I] = d.useState(!1),
      [b, c] = d.useState(''),
      [v, p] = d.useState(''),
      [y, k] = d.useState(!1),
      f = (s) =>
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/-]).{8,}$/.test(
          s,
        ),
      B =
        r.fullName.trim() &&
        r.username.trim() &&
        r.email.trim() &&
        P(r.email) &&
        r.password &&
        f(r.password);
    d.useEffect(() => {
      g && !o
        ? (l(U()),
          $('Signup successful! Please log in.'),
          t('/login'))
        : o && (S(o), l(A()));
    }, [g, o, l, t]);
    const m = (s) => {
        const { name: a, value: n } = s.target;
        if (/\s/.test(n)) {
          if (a === 'username') {
            (j((i) => ({
              ...i,
              [a]: n.replace(/\s/g, ''),
            })),
              k('Spaces are not allowed'));
            return;
          }
          if (a === 'email') {
            p('Spaces are not allowed in email.');
            return;
          }
          if (a === 'password') {
            c('Spaces are not allowed in password.');
            return;
          }
        } else
          (a === 'email' && p(''),
            a === 'password' && c(''));
        (a === 'email' &&
          (P(n)
            ? p('')
            : p('Please enter a valid email address.')),
          a === 'password' &&
            (f(n)
              ? c('')
              : c(
                  'Password must be at least 8 characters, include an uppercase letter, a lowercase letter, a number, and a special character.',
                )),
          j((i) => ({ ...i, [a]: n })),
          o && l(A()));
      },
      F = () => {
        const {
          fullName: s,
          email: a,
          username: n,
          password: i,
        } = r;
        if (/\s/.test(a) || /\s/.test(n) || /\s/.test(i)) {
          S('Spaces are not allowed in any field.');
          return;
        }
        if (!f(i)) {
          c(
            'Password must be at least 8 characters, include an uppercase and lowercase letter, a number, and a special character.',
          );
          return;
        }
        l(
          D({
            name: s,
            email: a,
            username: n,
            password: i,
          }),
        );
      },
      L = () => I((s) => !s),
      T = () => t('/login');
    return e.jsx(G, {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      sx: {
        position: 'relative',
        overflow: 'hidden',
        background:
          'linear-gradient(135deg,rgb(175, 198, 244) 0%, #f6f9ff 40%, #eef2ff 100%)',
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
          opacity: 1.5,
          zIndex: 0,
        },
      },
      children: e.jsx(J, {
        sx: {
          width: 400,
          borderRadius: 3,
          boxShadow: 6,
          maxWidth: '90%',
        },
        children: e.jsxs(M, {
          sx: { textAlign: 'center', position: 'relative' },
          children: [
            e.jsx(C, {
              onClick: T,
              sx: { position: 'absolute', left: 8, top: 8 },
              'aria-label': 'Go back',
              children: e.jsx(_, {}),
            }),
            e.jsx(O, {
              src: '/logo-nav.png',
              alt: 'XAI',
              sx: {
                width: '40%',
                height: '100%',
                mx: 'auto',
                mb: 3,
              },
              variant: 'rounded',
            }),
            e.jsx(x, {
              variant: 'h5',
              gutterBottom: !0,
              children: 'Create Account',
            }),
            e.jsx(x, {
              variant: 'body2',
              color: 'text.secondary',
              mb: 3,
              children: 'Join us to explore RAIA',
            }),
            e.jsx(h, {
              label: e.jsxs(e.Fragment, {
                children: [
                  'Full Name',
                  e.jsx('span', {
                    style: { color: 'red' },
                    children: ' *',
                  }),
                ],
              }),
              name: 'fullName',
              fullWidth: !0,
              margin: 'normal',
              variant: 'outlined',
              value: r.fullName,
              onChange: m,
              InputProps: {
                startAdornment: e.jsx(u, {
                  position: 'start',
                  children: e.jsx(E, {}),
                }),
              },
            }),
            e.jsx(h, {
              label: e.jsxs(e.Fragment, {
                children: [
                  'Username',
                  e.jsx('span', {
                    style: { color: 'red' },
                    children: ' *',
                  }),
                ],
              }),
              name: 'username',
              fullWidth: !0,
              margin: 'normal',
              variant: 'outlined',
              value: r.username,
              onChange: m,
              error: y,
              helperText: y ? 'Spaces are not allowed' : '',
              InputProps: {
                startAdornment: e.jsx(u, {
                  position: 'start',
                  children: e.jsx(E, {}),
                }),
              },
            }),
            e.jsx(h, {
              label: e.jsxs(e.Fragment, {
                children: [
                  'Email',
                  e.jsx('span', {
                    style: { color: 'red' },
                    children: ' *',
                  }),
                ],
              }),
              name: 'email',
              type: 'email',
              fullWidth: !0,
              margin: 'normal',
              variant: 'outlined',
              value: r.email,
              onChange: m,
              error: !!v,
              helperText: v,
              InputProps: {
                startAdornment: e.jsx(u, {
                  position: 'start',
                  children: e.jsx(q, {}),
                }),
              },
            }),
            e.jsx(h, {
              label: e.jsxs(e.Fragment, {
                children: [
                  'Password',
                  e.jsx('span', {
                    style: { color: 'red' },
                    children: ' *',
                  }),
                ],
              }),
              name: 'password',
              type: w ? 'text' : 'password',
              fullWidth: !0,
              margin: 'normal',
              variant: 'outlined',
              sx: {
                '& input::-ms-reveal': { display: 'none' },
                '& input::-ms-clear': { display: 'none' },
              },
              value: r.password,
              onChange: m,
              error: !!b,
              helperText: b,
              InputProps: {
                startAdornment: e.jsx(u, {
                  position: 'start',
                  children: e.jsx(K, {}),
                }),
                endAdornment: e.jsx(u, {
                  position: 'end',
                  children: e.jsx(C, {
                    onClick: L,
                    edge: 'end',
                    children: w
                      ? e.jsx(X, {})
                      : e.jsx(Z, {}),
                  }),
                }),
              },
            }),
            o &&
              e.jsx(x, {
                color: 'error',
                variant: 'body2',
                sx: { mt: 1 },
                children: o,
              }),
            e.jsx(H, {
              variant: 'contained',
              color: 'primary',
              fullWidth: !0,
              size: 'large',
              sx: { mt: 2, mb: 2 },
              onClick: F,
              disabled: !B,
              children: 'Sign Up',
            }),
            e.jsxs(x, {
              variant: 'body2',
              children: [
                'Already have an account?',
                ' ',
                e.jsx(Q, {
                  component: z,
                  to: '/login',
                  underline: 'hover',
                  color: 'primary',
                  children: 'Login',
                }),
              ],
            }),
          ],
        }),
      }),
    });
  };
export { oe as default };
