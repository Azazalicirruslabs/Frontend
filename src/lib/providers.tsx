'use client';

import { CacheProvider } from '@emotion/react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Provider as ReduxProvider } from 'react-redux';

import { muiCache } from './emotion-cache';
import theme from '@/styles/theme/theme';
import { store } from '@/store';
import { SnackbarProvider } from '@/components/ui/snackbar/snackbar-provider';

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReduxProvider store={store}>
      <CacheProvider value={muiCache}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <SnackbarProvider> {children}</SnackbarProvider>
        </ThemeProvider>
      </CacheProvider>
    </ReduxProvider>
  );
}
