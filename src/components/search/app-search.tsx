'use client';

import {
  TextField,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { useEffect, useState } from 'react';

type AppSearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  fullWidth?: boolean;
  minLength: number;
};

export default function AppSearch({
  value,
  onChange,
  placeholder = 'Search',
  fullWidth = true,
  minLength = 3,
}: AppSearchProps) {
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!value) {
      setError('');
      return;
    }

    if (value.length < minLength) {
      setError(`Enter at least ${minLength} characters`);
    } else {
      setError('');
    }
  }, [value, minLength]);
  const handleClear = () => {
    onChange('');
    setError('');
  };
  return (
    <TextField
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      fullWidth={fullWidth}
      error={Boolean(error)}
      helperText={error}
      size="small"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Icon
              icon="iconoir:search"
              width="24"
              height="24"
            />
          </InputAdornment>
        ),
        endAdornment: value ? (
          <InputAdornment position="end">
            <IconButton size="small" onClick={handleClear}>
              <Icon
                icon="mdi:close"
                width="18"
                height="18"
              />
            </IconButton>
          </InputAdornment>
        ) : null,
      }}
      sx={{
        maxWidth: 450,
        fontSize: '12px',
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
          backgroundColor: '#fff',
          fontSize: '14px',
          '&.Mui-focused': {
            boxShadow: 'none',
          },
        },

        /* 🔥 remove border on focus */
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: '#e5e7eb',
        },

        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: '#e5e7eb',
        },

        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: '#e5e7eb',
          borderWidth: '1px',
        },
      }}
    />
  );
}
