'use client';

import {
  TextField,
  Typography,
  Box,
  TextFieldProps,
} from '@mui/material';
import { useField } from 'formik';

type FormikInputProps = TextFieldProps & {
  name: string;
  label?: string;
};

export default function FormikInput({
  name,
  label,
  ...props
}: FormikInputProps) {
  const [field, meta] = useField(name);

  const hasError = Boolean(meta.touched && meta.error);

  return (
    <Box sx={{ width: '100%' }}>
      {label && (
        <Typography
          component="label"
          sx={{
            display: 'block',
            fontSize: '12px',
            fontWeight: 500,
            color: '#0f172a',
            mb: '6px',
          }}
        >
          {label}
        </Typography>
      )}

      <TextField
        {...field}
        {...props}
        value={field.value ?? ''}
        error={hasError}
        helperText={
          hasError ? meta.error : props.helperText
        }
        size="small"
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            background: '#fff',
            borderRadius: '4px',
            fontSize: '14px',

            '& input': {
              padding: '8px 15px',
            },
          },
        }}
      />
    </Box>
  );
}
