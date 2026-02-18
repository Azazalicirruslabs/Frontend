'use client';

import { Icon } from '@iconify/react';
import { Box, Button, Typography } from '@mui/material';
import { useRef } from 'react';

type AppFileUploadProps = {
  value?: File | null;
  onChange: (file: File | null) => void;
  accept?: string;
  placeholder?: string;
  supportedFile?: string;
};

export default function AppFileUpload({
  value,
  onChange,
  accept,
  placeholder,
  supportedFile,
}: AppFileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file?: File) => {
    if (file) onChange(file);
  };

  return (
    <Box
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files[0]);
      }}
      sx={{
        border: '2px dashed #cbd5e1',
        borderRadius: '12px',
        padding: '32px',
        background: '#fff',
        textAlign: 'center',
        cursor: 'pointer',
        transition: '0.2s',
        '&:hover': {
          borderColor: '#0d9488',
          background: '#f0fdfa',
        },
      }}
      onClick={() => inputRef.current?.click()}
    >
      {!value ? (
        <>
          <Icon
            icon="mdi:file-upload-outline"
            width={40}
            color="#64748b"
          />

          <Typography
            fontSize={14}
            color="#475569"
            mt={1}
            mb={supportedFile ? 0 : 2}
          >
            {placeholder}
          </Typography>
          {supportedFile && (
            <Typography
              color="#8f8f8fff"
              component="span"
              fontSize={12}
              display="block"
              mb={2}
            >
              {supportedFile}
            </Typography>
          )}
          <Button
            variant="outlined"
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
          >
            Upload File
          </Button>
        </>
      ) : (
        <>
          <Icon icon="mdi:file-check-outline" width={32} />
          <Typography fontSize={14} mt={1}>
            {value.name}
          </Typography>

          <Button
            size="small"
            sx={{ mt: 1 }}
            onClick={(e) => {
              e.stopPropagation();
              onChange(null);
              if (inputRef.current) {
                inputRef.current.value = ''; // ✅ reset input
              }
            }}
          >
            Remove
          </Button>
        </>
      )}

      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </Box>
  );
}
