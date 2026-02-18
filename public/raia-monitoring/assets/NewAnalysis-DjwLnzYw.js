import {
  j as e,
  r as u,
  a as ne,
  u as le,
  b as z,
  d as oe,
  K as E,
  s as ie,
  M as O,
  bg as de,
  N as ce,
} from './index-C1Nx7B1r.js';
import {
  M as s,
  C as ue,
  b as xe,
  d as he,
  u as G,
  U as me,
  A as pe,
  f as be,
  D as _,
  c as je,
} from './index-Cob4F8dt.js';
import {
  c as fe,
  B as m,
  T as c,
  a0 as y,
  a1 as S,
  $ as C,
  a2 as U,
  u as ge,
  P as D,
  a as b,
  b as n,
} from './TextField-Dj_9_nie.js';
import {
  C as ve,
  T as ye,
  a as R,
  G as h,
  S as v,
  b as Se,
} from './Storage-DjoiZ9s0.js';
import { a as Ce } from './ListItemText-Dfm1dZMd.js';
import './DashboardNavbar-Dpz6lhFC.js';
import { I as we } from './IconButton-Dj-hkS73.js';
import { A as We } from './ArrowBack-D8V9SvB_.js';
const De = fe(
    e.jsx('path', {
      d: 'M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96M14 13v4h-4v-4H7l5-5 5 5z',
    }),
  ),
  H = ['Age', 'Gender', 'Income', 'Subscription'];
function Te() {
  return e.jsxs(m, {
    children: [
      e.jsx(c, {
        variant: 'h6',
        gutterBottom: !0,
        children: 'Select Features & Target',
      }),
      e.jsxs(y, {
        fullWidth: !0,
        margin: 'normal',
        children: [
          e.jsx(S, {
            id: 'target-label',
            children: 'Target Column',
          }),
          e.jsx(C, {
            labelId: 'target-label',
            defaultValue: 'Subscription',
            input: e.jsx(U, { label: 'Target Column' }),
            children: H.map((l) =>
              e.jsx(s, { value: l, children: l }, l),
            ),
          }),
        ],
      }),
      e.jsxs(y, {
        fullWidth: !0,
        margin: 'normal',
        children: [
          e.jsx(S, {
            id: 'features-label',
            children: 'Input Features',
          }),
          e.jsx(C, {
            labelId: 'features-label',
            multiple: !0,
            defaultValue: ['Age', 'Income'],
            input: e.jsx(U, { label: 'Input Features' }),
            renderValue: (l) => l.join(', '),
            children: H.map((l) =>
              e.jsxs(
                s,
                {
                  value: l,
                  children: [
                    e.jsx(ue, {
                      checked: ['Age', 'Income'].includes(
                        l,
                      ),
                    }),
                    e.jsx(Ce, { primary: l }),
                  ],
                },
                l,
              ),
            ),
          }),
        ],
      }),
      e.jsxs(y, {
        fullWidth: !0,
        margin: 'normal',
        children: [
          e.jsx(S, {
            id: 'model-label',
            children: 'Select Model',
          }),
          e.jsxs(C, {
            labelId: 'model-label',
            defaultValue: 'Random Forest',
            children: [
              e.jsx(s, {
                value: 'Random Forest',
                children: 'Random Forest',
              }),
              e.jsx(s, {
                value: 'Logistic Regression',
                children: 'Logistic Regression',
              }),
              e.jsx(s, {
                value: 'Gradient Boosting',
                children: 'Gradient Boosting',
              }),
              e.jsx(s, {
                value: 'Neural Network',
                children: 'Neural Network',
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const Pe = ({ summary: l }) => {
  const [p, T] = u.useState(null);
  return (
    u.useEffect(() => {
      if (l) {
        const w = l
          .replace('##', '###')
          .replace('#', '###');
        T(w);
      }
    }, [l]),
    l ? e.jsx(he, { children: p }) : e.jsx(xe, {})
  );
};
function Ge() {
  const l = ne(),
    p = le(),
    {
      success: T,
      error: w,
      loading: Ie,
    } = z((t) => t.upload),
    { user: j } = z((t) => t.auth),
    [d, M] = u.useState(0),
    [P, ze] = u.useState(1),
    { fullDriftAnalysis: A } = z((t) => t.llm),
    { project_id: Q } = z((t) => t.upload),
    [f, V] = u.useState(''),
    [x, J] = u.useState(''),
    [W, B] = u.useState(!1),
    [a, N] = u.useState({
      host: '',
      port: '',
      database: '',
      username: '',
      password: '',
      region: '',
      connectionString: '',
      serverName: '',
    }),
    r = ge(),
    F = G(r.breakpoints.down('sm'));
  G(r.breakpoints.down('md'));
  const [o, L] = u.useState({
      train: null,
      test: null,
      combined: null,
    }),
    [Ne, Re] = u.useState(50);
  u.useRef();
  const X = (t, g) => {
      const I = t.target.files[0];
      I && L((re) => ({ ...re, [g]: I }));
    },
    $ = () => {
      if (d === 0) {
        const t = [];
        if (
          (o.combined
            ? t.push(o.combined)
            : (o.train && t.push(o.train),
              o.test && t.push(o.test)),
          t.length === 0)
        ) {
          O('Please select at least one file.');
          return;
        }
        ae();
      }
      (d === 1 &&
        !A &&
        p(
          de({
            analysis_type: 'Data Drift',
            project_name: Q,
            split_pct: 70,
          }),
        ),
        (d !== 0 || o.combined || o.train || o.test) &&
          M((t) => t + 1));
    },
    K = () => {
      M((t) => t - 1);
    },
    k = (t) => {
      (V(t.target.value),
        N({
          ...a,
          connectionString: '',
          host: '',
          port: '',
          database: '',
          username: '',
          password: '',
          serverName: '',
          region: '',
        }));
    },
    Y = (t) => {
      (J(t.target.value),
        N({
          ...a,
          connectionString: '',
          host: '',
          port: '',
          database: '',
          username: '',
          password: '',
          serverName: '',
          region: '',
        }));
    },
    i = (t) => {
      N({ ...a, [t.target.name]: t.target.value });
    },
    q = () => {
      if (!f && !x)
        return e.jsx(c, {
          variant: 'body2',
          color: 'text.secondary',
          sx: { mt: 2 },
          children:
            'Please select a database type and cloud provider to proceed.',
        });
      const t = e.jsxs(e.Fragment, {
        children: [
          e.jsxs(m, {
            sx: {
              display: 'flex',
              gap: 2,
              mb: 2,
              width: '100%',
            },
            children: [
              e.jsx(n, {
                label: 'Database Name',
                name: 'database',
                value: a.database,
                onChange: i,
                fullWidth: !0,
                size: 'medium',
                sx: { mb: 2 },
              }),
              e.jsx(n, {
                label: 'Host',
                name: 'host',
                value: a.host,
                onChange: i,
                fullWidth: !0,
                size: 'medium',
              }),
              e.jsx(n, {
                label: 'Port',
                name: 'port',
                value: a.port,
                onChange: i,
                fullWidth: !0,
                size: 'medium',
              }),
            ],
          }),
          e.jsxs(m, {
            sx: { display: 'flex', gap: 2, width: '100%' },
            children: [
              e.jsx(n, {
                label: 'Username',
                name: 'username',
                value: a.username,
                onChange: i,
                fullWidth: !0,
                size: 'medium',
              }),
              e.jsx(n, {
                label: 'Password',
                name: 'password',
                value: a.password,
                onChange: i,
                type: 'password',
                fullWidth: !0,
                size: 'medium',
              }),
            ],
          }),
        ],
      });
      return x === 'AWS'
        ? e.jsxs(e.Fragment, {
            children: [
              t,
              e.jsx(n, {
                label: 'AWS Region',
                name: 'region',
                value: a.region,
                onChange: i,
                fullWidth: !0,
                size: 'medium',
                sx: { mt: 2 },
              }),
            ],
          })
        : x === 'Azure'
          ? f === 'SQL_SERVER'
            ? e.jsxs(e.Fragment, {
                children: [
                  e.jsxs(m, {
                    sx: {
                      display: 'flex',
                      gap: 2,
                      mb: 2,
                      width: '100%',
                    },
                    children: [
                      e.jsx(n, {
                        label: 'Server Name',
                        name: 'serverName',
                        value: a.serverName,
                        onChange: i,
                        fullWidth: !0,
                        size: 'medium',
                        sx: { mb: 2 },
                      }),
                      e.jsx(n, {
                        label: 'Database Name',
                        name: 'database',
                        value: a.database,
                        onChange: i,
                        fullWidth: !0,
                        size: 'medium',
                        sx: { mb: 2 },
                      }),
                    ],
                  }),
                  e.jsxs(m, {
                    sx: {
                      display: 'flex',
                      gap: 2,
                      mb: 2,
                      width: '100%',
                    },
                    children: [
                      e.jsx(n, {
                        label: 'Username',
                        name: 'username',
                        value: a.username,
                        onChange: i,
                        fullWidth: !0,
                        size: 'medium',
                        sx: { mb: 2 },
                      }),
                      e.jsx(n, {
                        label: 'Password',
                        name: 'password',
                        value: a.password,
                        onChange: i,
                        type: 'password',
                        fullWidth: !0,
                        size: 'medium',
                      }),
                    ],
                  }),
                ],
              })
            : t
          : x === 'GCP'
            ? e.jsxs(e.Fragment, {
                children: [
                  t,
                  e.jsx(n, {
                    label: 'GCP Project ID (Optional)',
                    name: 'projectId',
                    value: a.projectId,
                    onChange: i,
                    fullWidth: !0,
                    size: 'medium',
                    sx: { mt: 2 },
                  }),
                ],
              })
            : x === 'MONGO_ATLAS'
              ? e.jsx(n, {
                  label: 'MongoDB Atlas Connection String',
                  name: 'connectionString',
                  value: a.connectionString,
                  onChange: i,
                  fullWidth: !0,
                  multiline: !0,
                  rows: 3,
                  size: 'medium',
                  placeholder:
                    'mongodb+srv://<username>:<password>@cluster.mongodb.net/...',
                })
              : (x === 'OTHER' || x === 'ON_PREMISE') &&
                  f === 'MONGODB'
                ? e.jsxs(e.Fragment, {
                    children: [
                      e.jsx(n, {
                        label: 'Host',
                        name: 'host',
                        value: a.host,
                        onChange: i,
                        fullWidth: !0,
                        size: 'medium',
                        sx: { mb: 2 },
                      }),
                      e.jsx(n, {
                        label: 'Port',
                        name: 'port',
                        value: a.port,
                        onChange: i,
                        fullWidth: !0,
                        size: 'medium',
                        sx: { mb: 2 },
                      }),
                      e.jsx(n, {
                        label: 'Database Name',
                        name: 'database',
                        value: a.database,
                        onChange: i,
                        fullWidth: !0,
                        size: 'medium',
                        sx: { mb: 2 },
                      }),
                      e.jsx(n, {
                        label: 'Username (Optional)',
                        name: 'username',
                        value: a.username,
                        onChange: i,
                        fullWidth: !0,
                        size: 'medium',
                        sx: { mb: 2 },
                      }),
                      e.jsx(n, {
                        label: 'Password (Optional)',
                        name: 'password',
                        value: a.password,
                        onChange: i,
                        type: 'password',
                        fullWidth: !0,
                        size: 'medium',
                      }),
                    ],
                  })
                : t;
    },
    Z = () => {
      l(-1);
    },
    ee = () =>
      e.jsxs(h, {
        container: !0,
        spacing: 2,
        sx: { my: 2 },
        children: [
          e.jsx(h, {
            item: !0,
            xs: 12,
            width: '100%',
            children: e.jsxs(h, {
              container: !0,
              spacing: 2,
              children: [
                e.jsx(h, {
                  item: !0,
                  xs: 12,
                  lg: 6,
                  flex: 1,
                  children: e.jsx(D, {
                    elevation: 0,
                    sx: {
                      borderRadius: 1,
                      p: 4,
                      boxShadow: 0,
                      border: '2px dotted grey',
                    },
                    children: e.jsxs(v, {
                      spacing: 2,
                      alignItems: 'center',
                      children: [
                        e.jsxs(c, {
                          variant: 'h5',
                          fontWeight: 600,
                          color: 'text.primary',
                          children: [
                            e.jsx(me, {
                              sx: {
                                fontSize: 24,
                                color:
                                  r.palette.secondary.light,
                              },
                            }),
                            'Upload Dataset',
                          ],
                        }),
                        e.jsxs(c, {
                          variant: 'body2',
                          color: 'text.secondary',
                          children: [
                            'Drag and drop your dataset file here.',
                            e.jsx('br', {}),
                            'Supported formats: CSV, TXT, JSON.',
                          ],
                        }),
                        e.jsx(b, {
                          variant: 'outlined',
                          sx: {
                            fontWeight: 'bold',
                            textTransform: 'none',
                            mt: 2,
                          },
                          color: 'secondary',
                          onClick: () => se('train'),
                          children: 'Browse files',
                        }),
                        o.train &&
                          e.jsx(c, {
                            variant: 'caption',
                            children: o.train.name,
                          }),
                      ],
                    }),
                  }),
                }),
                e.jsx(h, {
                  item: !0,
                  xs: 12,
                  lg: 6,
                  flex: 1,
                  children: e.jsx(D, {
                    elevation: 0,
                    sx: {
                      borderRadius: 1,
                      p: 4,
                      boxShadow: 0,
                      border: '2px dotted grey',
                    },
                    children: e.jsxs(v, {
                      spacing: 2,
                      alignItems: 'center',
                      children: [
                        e.jsxs(c, {
                          variant: 'h5',
                          fontWeight: 600,
                          color: 'text.primary',
                          children: [
                            e.jsx(De, {
                              sx: {
                                fontSize: 24,
                                color:
                                  r.palette.secondary.light,
                              },
                            }),
                            ' ',
                            'Upload Model',
                          ],
                        }),
                        e.jsxs(c, {
                          variant: 'body2',
                          color: 'text.secondary',
                          children: [
                            'Drag and drop your trained model file here.',
                            e.jsx('br', {}),
                            'Supported formats: Pickle, ONNX, PMML.',
                          ],
                        }),
                        e.jsx(b, {
                          variant: 'outlined',
                          color: 'secondary',
                          sx: {
                            fontWeight: 'bold',
                            textTransform: 'none',
                            mt: 2,
                          },
                          children: 'Browse Model File',
                        }),
                      ],
                    }),
                  }),
                }),
              ],
            }),
          }),
          e.jsx(h, {
            item: !0,
            xs: 12,
            width: '100%',
            children: e.jsxs(D, {
              elevation: 0,
              sx: {
                borderRadius: 1,
                px: 4,
                py: 2,
                boxShadow: 0,
                border: '2px dotted grey',
              },
              children: [
                e.jsxs(v, {
                  direction: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  sx: {
                    width: '100%',
                    mb: W ? 4 : 0,
                    cursor: W ? 'auto' : 'pointer',
                  },
                  onClick: () => {
                    W || B(!0);
                  },
                  children: [
                    e.jsxs(m, {
                      display: 'flex',
                      alignItems: 'center',
                      children: [
                        e.jsx(Se, {
                          sx: {
                            fontSize: 24,
                            color:
                              r.palette.secondary.light,
                          },
                        }),
                        e.jsx(c, {
                          variant: 'h5',
                          fontWeight: 600,
                          color: 'text.primary',
                          sx: { ml: 2 },
                          children: 'Connect to a Database',
                        }),
                      ],
                    }),
                    e.jsx(b, {
                      onClick: () => B((t) => !t),
                      sx: { minWidth: 0 },
                      children: W
                        ? e.jsx(pe, {
                            sx: {
                              fontSize: 24,
                              color:
                                r.palette.secondary.main,
                            },
                          })
                        : e.jsx(be, {
                            sx: {
                              fontSize: 24,
                              color:
                                r.palette.secondary.main,
                            },
                          }),
                    }),
                  ],
                }),
                W &&
                  e.jsxs(v, {
                    spacing: 3,
                    alignItems: 'center',
                    sx: { width: '100%', mx: 'auto' },
                    children: [
                      e.jsxs(h, {
                        item: !0,
                        xs: 12,
                        width: '100%',
                        sx: {
                          display: 'flex',
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          mt: 1,
                        },
                        children: [
                          e.jsxs(y, {
                            size: 'medium',
                            sx: { mb: 2, flex: 0.49 },
                            children: [
                              e.jsx(S, {
                                id: 'db-type-select-label',
                                children: 'Database Type',
                              }),
                              e.jsxs(C, {
                                labelId:
                                  'db-type-select-label',
                                value: f,
                                label: 'Database Type',
                                onChange: k,
                                children: [
                                  e.jsx(s, {
                                    value: '',
                                    children: e.jsx('em', {
                                      children: 'None',
                                    }),
                                  }),
                                  e.jsx(s, {
                                    value: 'POSTGRESQL',
                                    children: 'PostgreSQL',
                                  }),
                                  e.jsx(s, {
                                    value: 'MYSQL',
                                    children: 'MySQL',
                                  }),
                                  e.jsx(s, {
                                    value: 'SQL_SERVER',
                                    children: 'SQL Server',
                                  }),
                                  e.jsx(s, {
                                    value: 'MONGODB',
                                    children: 'MongoDB',
                                  }),
                                  e.jsx(s, {
                                    value: 'ORACLE',
                                    children: 'Oracle',
                                  }),
                                  e.jsx(s, {
                                    value: 'GENERIC_JDBC',
                                    children:
                                      'Generic JDBC',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs(y, {
                            size: 'medium',
                            sx: { mb: 2, flex: 0.49 },
                            children: [
                              e.jsx(S, {
                                id: 'cloud-provider-select-label',
                                children:
                                  'Cloud Provider / Location',
                              }),
                              e.jsxs(C, {
                                labelId:
                                  'cloud-provider-select-label',
                                value: x,
                                label:
                                  'Cloud Provider / Location',
                                onChange: Y,
                                children: [
                                  e.jsx(s, {
                                    value: '',
                                    children: e.jsx('em', {
                                      children: 'None',
                                    }),
                                  }),
                                  e.jsx(s, {
                                    value: 'AWS',
                                    children: 'AWS',
                                  }),
                                  e.jsx(s, {
                                    value: 'Azure',
                                    children: 'Azure',
                                  }),
                                  e.jsx(s, {
                                    value: 'GCP',
                                    children:
                                      'Google Cloud Platform',
                                  }),
                                  e.jsx(s, {
                                    value: 'MONGO_ATLAS',
                                    children:
                                      'MongoDB Atlas',
                                  }),
                                  e.jsx(s, {
                                    value: 'ON_PREMISE',
                                    children: 'On-Premise',
                                  }),
                                  e.jsx(s, {
                                    value: 'OTHER',
                                    children:
                                      'Other / Custom',
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx(_, {
                        sx: { my: 2, width: '100%' },
                      }),
                      q(),
                      e.jsx(v, {
                        sx: {
                          width: '100%',
                          flexDirection: 'row',
                          justifyContent: 'flex-end',
                        },
                        children: e.jsx(b, {
                          variant: 'outlined',
                          color: 'secondary',
                          size: 'large',
                          sx: {
                            fontWeight: 'bold',
                            textTransform: 'none',
                            mt: 3,
                          },
                          disabled: !f && !x,
                          children: 'Test Connection',
                        }),
                      }),
                    ],
                  }),
              ],
            }),
          }),
          e.jsx(h, {
            item: !0,
            xs: 12,
            width: '100%',
            children: e.jsx(D, {
              elevation: 0,
              sx: { boxShadow: 0 },
              children: e.jsxs(v, {
                sx: {
                  gap: 2,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                },
                children: [
                  e.jsx(n, {
                    placeholder: 'Enter your prompt',
                    size: 'medium',
                    fullWidth: !0,
                    label: 'Enter your prompt',
                  }),
                  e.jsxs(y, {
                    size: 'medium',
                    fullWidth: !0,
                    children: [
                      e.jsx(S, {
                        id: 'db-type-select-label',
                        children: 'Select Problem Type',
                      }),
                      e.jsxs(C, {
                        labelId: 'db-type-select-label',
                        value: f,
                        label: 'Database Type',
                        onChange: k,
                        children: [
                          e.jsx(s, {
                            value: '',
                            children: e.jsx('em', {
                              children: 'None',
                            }),
                          }),
                          e.jsx(s, {
                            value: 'CLASSIFICATION',
                            children:
                              'Classification Problem',
                          }),
                          e.jsx(s, {
                            value: 'REGRESSION',
                            children: 'Regression Problem',
                          }),
                          e.jsx(s, {
                            value: 'CLUSTERING',
                            children: 'Clustering Problem',
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
          P > 0 &&
            P < 100 &&
            e.jsx(h, {
              item: !0,
              xs: 12,
              width: '100%',
              children: e.jsxs(m, {
                sx: { pt: 3, pb: 2 },
                children: [
                  e.jsx(c, {
                    variant: 'body1',
                    sx: {
                      mb: 1.5,
                      color: r.palette.text.primary,
                      fontWeight: 500,
                    },
                    children: 'Processing Data & Model...',
                  }),
                  e.jsx(je, {
                    variant: 'determinate',
                    value: P,
                    sx: {
                      height: 12,
                      borderRadius: 6,
                      bgcolor: r.palette.grey[300],
                      '& .MuiLinearProgress-bar': {
                        bgcolor: r.palette.secondary.main,
                        borderRadius: 6,
                        transition: 'transform 0.5s linear',
                      },
                    },
                  }),
                  e.jsxs(c, {
                    variant: 'caption',
                    sx: {
                      mt: 1,
                      display: 'block',
                      color: r.palette.text.primary,
                      textAlign: 'right',
                    },
                    children: [P, '% Complete'],
                  }),
                  e.jsx(_, { sx: { my: 2 } }),
                  e.jsxs(c, {
                    variant: 'caption',
                    color: 'text.secondary',
                    sx: {
                      display: 'block',
                      lineHeight: 1.5,
                    },
                    children: [
                      'By proceeding, you agree to our',
                      ' ',
                      e.jsx('a', {
                        href: '#',
                        style: {
                          color: r.palette.primary.main,
                          textDecoration: 'none',
                        },
                        children: 'Terms of Service',
                      }),
                      ' ',
                      'and',
                      ' ',
                      e.jsx('a', {
                        href: '#',
                        style: {
                          color: r.palette.primary.main,
                          textDecoration: 'none',
                        },
                        children: 'Privacy Policy',
                      }),
                      '.',
                    ],
                  }),
                ],
              }),
            }),
        ],
      }),
    te = () => {
      switch (d) {
        case 0:
          return e.jsx(ee, {});
        case 1:
          return e.jsx(Te, {});
        case 2:
          return e.jsx(Pe, { summary: A });
        default:
          return null;
      }
    },
    se = (t) => {
      const g = document.createElement('input');
      ((g.type = 'file'),
        (g.accept = '.csv'),
        (g.onchange = (I) => X(I, t)),
        g.click());
    },
    ae = () => {
      const t = [];
      if (
        (o.combined
          ? t.push(o.combined)
          : (o.train && t.push(o.train),
            o.test && t.push(o.test)),
        t.length === 0)
      ) {
        O('Please select at least one file.');
        return;
      }
      p(
        ce({
          user_id: j == null ? void 0 : j.user_id,
          tenant_id: j == null ? void 0 : j.tenant_id,
          files: t,
        }),
      );
    };
  return (
    u.useEffect(() => {
      T
        ? (oe('Files uploaded successfully!'),
          p(E()),
          L({ train: null, test: null, combined: null }))
        : w && (ie(`Upload failed: ${w}`), p(E()));
    }, [T, w, p]),
    e.jsx(m, {
      sx: {
        bgcolor: r.palette.background.default,
        minHeight: '100vh',
      },
      children: e.jsxs(ve, {
        maxWidth: 'xl',
        sx: { pt: { xs: 4, md: 6 }, pb: 6 },
        children: [
          e.jsxs(c, {
            variant: 'h6',
            fontWeight: '500',
            sx: { color: 'gray', mb: 4, fontSize: '14px' },
            children: [
              e.jsx(we, {
                onClick: Z,
                'aria-label': 'Go back',
                sx: { color: 'gray', fontSize: '18px' },
                children: e.jsx(We, { fontSize: '20px' }),
              }),
              'Home /',
              ' ',
              d === 3
                ? 'Analysis Summary'
                : 'New Model Analysis',
            ],
          }),
          e.jsx(D, {
            elevation: 2,
            sx: {
              mb: 4,
              borderRadius: 2,
              p: 0,
              overflow: 'hidden',
            },
            children: e.jsxs(ye, {
              value: d,
              textColor: 'secondary',
              indicatorColor: 'secondary',
              variant: F ? 'scrollable' : 'fullWidth',
              scrollButtons: 'auto',
              allowScrollButtonsMobile: !0,
              sx: {
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: r.typography.fontWeightMedium,
                  fontSize: F ? '0.8rem' : '1rem',
                  color: r.palette.text.secondary,
                  py: { xs: 1.5, sm: 2.5 },
                  minWidth: 'auto',
                  flexGrow: 1,
                },
                '& .Mui-selected': {
                  color: r.palette.secondary.main,
                  fontWeight: r.typography.fontWeightBold,
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: r.palette.secondary.main,
                  height: 2,
                  borderRadius: '4px 4px 0 0',
                },
              },
              children: [
                e.jsx(R, { label: '1. Upload' }),
                e.jsx(R, { label: '2. Select Features' }),
                e.jsx(R, { label: '3. Report' }),
              ],
            }),
          }),
          te(),
          e.jsxs(m, {
            sx: {
              display: 'flex',
              justifyContent:
                d === 0 || d === 3
                  ? 'flex-end'
                  : 'space-between',
              mt: 4,
              pb: 2,
            },
            children: [
              d > 0 &&
                d < 3 &&
                e.jsx(b, {
                  variant: 'outlined',
                  color: 'secondary',
                  onClick: K,
                  sx: {
                    textTransform: 'none',
                    minWidth: '100px',
                    fontWeight: 'bold',
                  },
                  children: 'Back',
                }),
              d < 2 &&
                e.jsx(b, {
                  variant: 'contained',
                  color: 'primary',
                  onClick: $,
                  sx: {
                    textTransform: 'none',
                    minWidth: '140px',
                    fontWeight: 'bold',
                  },
                  children:
                    d === 1 ? 'Generate Report' : 'Next',
                }),
              d === 2 &&
                e.jsx(b, {
                  variant: 'contained',
                  color: 'primary',
                  href: '/dashboard',
                  sx: {
                    textTransform: 'none',
                    minWidth: '180px',
                    fontWeight: 'bold',
                  },
                  children: 'Go To Dashboard',
                }),
            ],
          }),
        ],
      }),
    })
  );
}
export { Ge as default };
