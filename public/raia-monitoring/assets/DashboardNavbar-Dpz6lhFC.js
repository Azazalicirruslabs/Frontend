import { w as n } from './index-C1Nx7B1r.js';
import { s as a, _ as t } from './TextField-Dj_9_nie.js';
a('div')(({ theme: i }) => ({
  position: 'relative',
  borderRadius: i.shape.borderRadius,
  backgroundColor: n('#ebedf3', 0.75),
  '&:hover': { backgroundColor: n('#ebedf3', 1) },
  marginRight: i.spacing(2),
  marginLeft: i.spacing(2),
  width: '100%',
  maxWidth: 300,
}));
a('div')(({ theme: i }) => ({
  padding: i.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));
a(t)(({ theme: i }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: i.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${i.spacing(4)})`,
    transition: i.transitions.create('width'),
    width: '100%',
  },
}));
