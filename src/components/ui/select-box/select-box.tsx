'use client';

import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { Icon } from '@iconify/react';

export type SelectOption = {
  label: string;
  value: string;
};

type AppSelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
};

export default function AppSelect({
  value,
  onChange,
  options,
  label,
  placeholder = 'Select',
  error,
  disabled = false,
}: AppSelectProps) {
  const hasError = Boolean(error);

  return (
    <Box sx={{ width: '100%' }}>
      {/* Label */}
      {label && (
        <Typography
          sx={{
            fontSize: '12px',
            fontWeight: 500,
            color: '#0f172a',
            mb: '6px',
          }}
        >
          {label}
        </Typography>
      )}

      <FormControl fullWidth error={hasError} size="small">
        <Select
          value={value || ''}
          displayEmpty
          disabled={disabled}
          onChange={(e) =>
            onChange(e.target.value as string)
          }
          sx={{
            background: '#fff',
            borderRadius: '4px',
            '& .MuiSelect-select': {
              padding: '6.5px 12px',
            },
          }}
          renderValue={(selected) => {
            if (!selected) {
              return (
                <Typography
                  sx={{
                    color: '#94a3b8',
                    fontSize: '14px',
                  }}
                >
                  {placeholder}
                </Typography>
              );
            }
            return options.find((o) => o.value === selected)
              ?.label;
          }}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <MenuItem
                key={option.value}
                value={option.value}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '14px',
                }}
              >
                {option.label}
                {isSelected && (
                  <Icon icon="mdi:check" width="18" />
                )}
              </MenuItem>
            );
          })}
        </Select>

        {hasError && (
          <FormHelperText>{error}</FormHelperText>
        )}
      </FormControl>
    </Box>
  );
}
