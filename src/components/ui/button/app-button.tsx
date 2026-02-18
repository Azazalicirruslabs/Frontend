'use client';

import { Icon } from '@iconify/react';
import {
  Button,
  ButtonProps,
  CircularProgress,
} from '@mui/material';

type AppButtonProps = ButtonProps & {
  title: string;
  icon?: string;
  loading?: boolean;
  customStyles?: any;
};

export const AppButton = ({
  title,
  icon,
  loading = false,
  onClick,
  customStyles,
  sx,
  disabled,
  ...rest
}: AppButtonProps) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || loading}
      startIcon={
        loading ? (
          <CircularProgress
            size={18}
            sx={{ color: '#fff' }}
          />
        ) : icon ? (
          <Icon icon={icon} />
        ) : undefined
      }
      {...rest}
      sx={{
        textTransform: 'none',
        borderRadius: '8px',
        background: '#8D52FC',
        color: '#fff',
        transition: 'all 0.2s ease',

        '&:hover': {
          background: '#7A3FF2',
        },

        '&:disabled': {
          background: '#8D52FC',
          color: '#fff',
          cursor: 'not-allowed',
        },

        ...sx,
        ...customStyles,
      }}
    >
      {loading ? 'Please wait…' : title}
    </Button>
  );
};
