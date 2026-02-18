'use client';

import {
  Box,
  Modal,
  Typography,
  IconButton,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { ReactNode } from 'react';

type AppModalProps = {
  open: boolean;
  onClose?: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: number | string;
};

export default function AppModal({
  open,
  onClose,
  title,
  children,
  maxWidth = 520,
}: AppModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={styles.wrapper}>
        <Box
          sx={{
            ...styles.container,
            width: '100%',
            maxWidth,
          }}
        >
          {/* Header */}
          {(title || onClose) && (
            <Box sx={styles.header}>
              {title && (
                <Typography
                  fontWeight={600}
                  fontSize="16px"
                  textTransform="capitalize"
                >
                  {title}
                </Typography>
              )}

              <IconButton onClick={onClose} size="small">
                <Icon icon="mdi:close" />
              </IconButton>
            </Box>
          )}

          {/* Content */}
          <Box sx={styles.content}>{children}</Box>
        </Box>
      </Box>
    </Modal>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    px: 2,
  },
  container: {
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
    maxHeight: '90vh',
    overflow: 'auto',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    px: 3,
    py: 2,
    borderBottom: '1px solid #e5e7eb',
  },
  content: {
    padding: '24px',
  },
};
