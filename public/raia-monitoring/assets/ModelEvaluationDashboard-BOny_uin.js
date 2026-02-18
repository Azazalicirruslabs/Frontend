import { r as i, j as e } from './index-C1Nx7B1r.js';
import { C as f } from './Close-DGea2Xmn.js';
import './DashboardNavbar-Dpz6lhFC.js';
import {
  B as t,
  T as h,
  L as p,
  b as m,
  a as u,
} from './TextField-Dj_9_nie.js';
import { I as j } from './IconButton-Dj-hkS73.js';
import { L as b, a as y } from './ListItemText-Dfm1dZMd.js';
function k() {
  const [x, a] = i.useState([
      {
        from: 'bot',
        text: 'Hi! How can I help you explain this dashboard?',
      },
    ]),
    [o, n] = i.useState(''),
    [r, c] = i.useState(!1),
    l = () => {
      o.trim() &&
        (a((s) => [...s, { from: 'user', text: o }]),
        n(''),
        setTimeout(() => {
          a((s) => [
            ...s,
            {
              from: 'bot',
              text: 'This is a demo response about the model.',
            },
          ]);
        }, 1e3));
    };
  return e.jsxs(t, {
    sx: {
      display: 'flex',
      height: '100vh',
      overflow: 'hidden',
    },
    children: [
      e.jsx(t, {
        sx: {
          flex: r ? '0 0 70%' : '1 1 100%',
          transition: 'flex 0.3s ease',
          borderRight: r ? '1px solid #ccc' : 'none',
        },
        children: e.jsx('iframe', {
          src: 'https://titanicexplainer.herokuapp.com/classifier',
          width: '100%',
          height: '100%',
          style: { border: 0 },
        }),
      }),
      r &&
        e.jsxs(t, {
          sx: {
            flex: '0 0 30%',
            display: 'flex',
            flexDirection: 'column',
            bgcolor: '#f9f9f9',
            height: '93%',
            transition: 'all 0.3s ease',
          },
          children: [
            e.jsxs(t, {
              sx: {
                p: 2,
                bgcolor: '#1976d2',
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              },
              children: [
                e.jsx(h, {
                  variant: 'h6',
                  children: 'XAI Companion',
                }),
                e.jsx(j, {
                  onClick: () => c(!1),
                  sx: { color: 'white' },
                  children: e.jsx(f, {}),
                }),
              ],
            }),
            e.jsx(t, {
              sx: { flex: 1, p: 2, overflowY: 'auto' },
              children: e.jsx(p, {
                children: x.map((s, d) =>
                  e.jsx(
                    b,
                    {
                      sx: {
                        justifyContent:
                          s.from === 'user'
                            ? 'flex-end'
                            : 'flex-start',
                      },
                      children: e.jsx(y, {
                        primary: s.text,
                        sx: {
                          bgcolor:
                            s.from === 'user'
                              ? '#e0f7fa'
                              : '#e8eaf6',
                          borderRadius: 2,
                          p: 1.5,
                          maxWidth: '80%',
                        },
                      }),
                    },
                    d,
                  ),
                ),
              }),
            }),
            e.jsxs(t, {
              sx: {
                display: 'flex',
                p: 2,
                borderTop: '1px solid #ccc',
              },
              children: [
                e.jsx(m, {
                  value: o,
                  onChange: (s) => n(s.target.value),
                  onKeyDown: (s) => {
                    s.key === 'Enter' && l();
                  },
                  placeholder: 'Ask me anything...',
                  fullWidth: !0,
                  size: 'small',
                }),
                e.jsx(u, {
                  onClick: l,
                  variant: 'contained',
                  sx: { ml: 1 },
                  children: 'Send',
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
export { k as default };
