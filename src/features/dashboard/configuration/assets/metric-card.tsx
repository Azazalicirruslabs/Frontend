/* eslint-disable prettier/prettier */
'use client';

import { Box, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

type MetricCardProps = {
  title: string;
  unit?: string;
  selected: boolean;
  onClick: () => void;
};

export function MetricSelectCard({
  title,
  unit,
  selected,
  onClick,
}: MetricCardProps) {
  return (
    <Box
      onClick={onClick}
      sx={{
        border: '2px solid',

        borderColor: selected ? '#0d9488' : '#e2e8f0',
        borderRadius: '12px',
        padding: '16px',
        cursor: 'pointer',
        background: selected ? '#ecfdf5' : '#fff',
        minWidth: 220,
        position: 'relative',
      }}
    >
      {selected && (
        <Icon
          icon="mdi:check-circle"
          color="#0d9488"
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
          }}
        />
      )}

      <Typography fontWeight={600}>{title}</Typography>
      {unit && (
        <Typography fontSize={12} color="#64748b">
          Unit: {unit}
        </Typography>
      )}
    </Box>
  );
}
