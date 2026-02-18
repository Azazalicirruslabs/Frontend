'use client';

import { Box, Slider, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

type ThresholdSliderProps = {
  label: string;
  value: number;
  onChange: (val: number) => void;
  color: string;
  icon: string;
  suffix: string;
};

export function ThresholdSlider({
  label,
  value,
  onChange,
  color,
  icon,
  suffix,
}: ThresholdSliderProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 1,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Icon icon={icon} color={color} />
          <Typography fontWeight={500}>{label}</Typography>
        </Box>

        <Typography fontWeight={600} color={color}>
          {suffix} {value}%
        </Typography>
      </Box>

      <Slider
        value={value}
        onChange={(_, v) => onChange(v as number)}
        sx={{
          color,
          height: 6,
          '& .MuiSlider-thumb': {
            width: 18,
            height: 18,
          },
        }}
      />
    </Box>
  );
}
