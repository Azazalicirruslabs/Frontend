'use client';

import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';

export const Root = styled(Box)({
  display: 'flex',
  minHeight: '100vh',
  maxWidth: '100vw',
  overflow: 'hidden',
});

export const Main = styled(Box)({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  padding: '30px',
  marginLeft: '16rem',
  maxWidth: 'calc(100vw - 16rem)',
  overflowX: 'hidden',
});
