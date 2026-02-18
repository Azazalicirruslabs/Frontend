'use client';

import { createContext, useContext, useState } from 'react';
import { Snackbar, Alert } from '@mui/material';

type SnackbarType =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

type SnackbarContextType = {
  showSnackbar: (
    message: string,
    type?: SnackbarType,
    duration?: number,
  ) => void;
};

const SnackbarContext =
  createContext<SnackbarContextType | null>(null);

export function SnackbarProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [severity, setSeverity] =
    useState<SnackbarType>('success');
  const [duration, setDuration] = useState(3000);

  const showSnackbar = (
    msg: string,
    type: SnackbarType = 'success',
    time = 3000,
  ) => {
    setMessage(msg);
    setSeverity(type);
    setDuration(time);
    setOpen(true);
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}

      <Snackbar
        open={open}
        autoHideDuration={duration}
        onClose={() => setOpen(false)}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      >
        <Alert
          severity={severity}
          onClose={() => setOpen(false)}
          sx={{
            minWidth: 320,
            borderRadius: '10px',
            fontWeight: 500,
          }}
        >
          {message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  );
}

export const useSnackbarContext = () => {
  const ctx = useContext(SnackbarContext);
  if (!ctx) {
    throw new Error(
      'useSnackbar must be used inside SnackbarProvider',
    );
  }
  return ctx;
};
