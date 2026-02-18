'use client';

import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const PageWrapper = styled(Box)({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background:
    'radial-gradient(ellipse at top, #f8fafc 0%, #ffffff 60%)',
});

export const Card = styled(Box)({
  width: 420,
  background: '#fff',
  borderRadius: '16px',
  padding: '32px',
  boxShadow: '0 25px 60px rgba(0,0,0,0.12)',
});

export const LogoCircle = styled(Box)({
  width: '145px',
  height: 56,

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 12px',
  '& img': {
    width: '150px',
    height: '60px',
    objectFit: 'contain',
  },
});

export const Title = styled(Typography)({
  fontSize: '22px',
  fontWeight: 600,
  textAlign: 'center',
});

export const Subtitle = styled(Typography)({
  fontSize: '14px',
  color: '#64748b',
  textAlign: 'center',
});

export const FooterLinks = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '16px',
  fontSize: '13px',
  color: '#64748b',

  '& span': {
    cursor: 'pointer',
  },

  '& span:hover': {
    color: '#0f172a',
  },
});
