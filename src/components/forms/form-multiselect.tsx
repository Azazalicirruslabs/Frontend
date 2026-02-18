'use client';

import {
  Box,
  Typography,
  TextField,
  Chip,
  IconButton,
} from '@mui/material';
import { useField } from 'formik';
import { Icon } from '@iconify/react';
import { useState } from 'react';

type FormikTagsInputProps = {
  name: string;
  label?: string;
  placeholder?: string;
};

export default function FormikTagsInput({
  name,
  label,
  placeholder = 'Add a tag...',
}: FormikTagsInputProps) {
  const [field, meta, helpers] = useField<string[]>(name);
  const [input, setInput] = useState('');

  const hasError = Boolean(meta.touched && meta.error);

  const addTag = () => {
    const value = input.trim();
    if (!value) return;
    if (field.value?.includes(value)) return;

    helpers.setValue([...(field.value || []), value]);
    setInput('');
  };

  const removeTag = (tag: string) => {
    helpers.setValue(field.value.filter((t) => t !== tag));
  };

  return (
    <Box>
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

      {/* Input + Add button */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <TextField
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          size="small"
          fullWidth
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addTag();
            }
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              background: '#fff',
              borderRadius: '4px',
              fontSize: '14px',
            },
          }}
        />

        <IconButton
          onClick={addTag}
          sx={{
            border: '1px solid #e5e7eb',
            borderRadius: '4px',
            height: '40px',
            width: '40px',
          }}
        >
          <Icon icon="mdi:plus" />
        </IconButton>
      </Box>

      {/* Chips */}
      {field.value?.length > 0 && (
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            mt: 1.5,
            flexWrap: 'wrap',
          }}
        >
          {field.value.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              onDelete={() => removeTag(tag)}
              size="small"
              sx={{
                background: '#f1f5f9',
                fontSize: '12px',
              }}
            />
          ))}
        </Box>
      )}

      {/* Error */}
      {hasError && (
        <Typography color="error" fontSize="12px" mt={0.5}>
          {meta.error}
        </Typography>
      )}
    </Box>
  );
}
