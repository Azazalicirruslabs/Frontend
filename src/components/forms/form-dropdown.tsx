'use client';

import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
  FormHelperText,
  SelectProps,
} from '@mui/material';
import { useField } from 'formik';
import { Icon } from '@iconify/react';

export type SelectOption = {
  label: string;
  value: string;
};

type FormikSelectProps = SelectProps & {
  name: string;
  label?: string;
  options: SelectOption[];
  placeholder?: string;
};

export default function FormikSelect({
  name,
  label,
  options,
  placeholder = 'Select',
  ...props
}: FormikSelectProps) {
  const [field, meta, helpers] = useField(name);
  const hasError = Boolean(meta.touched && meta.error);

  return (
    <Box sx={{ width: '100%' }}>
      {/* ✅ Label ABOVE */}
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
          {...props}
          value={field.value || ''}
          displayEmpty
          onChange={(e) => helpers.setValue(e.target.value)}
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
            const isSelected = option.value === field.value;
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
          <FormHelperText>{meta.error}</FormHelperText>
        )}
      </FormControl>
    </Box>
  );
}
