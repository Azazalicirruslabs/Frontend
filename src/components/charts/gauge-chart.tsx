/* eslint-disable prettier/prettier */
'use client';

import { Box, Typography } from '@mui/material';
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from 'recharts';

interface GaugeChartProps {
  value: number; // 0 - 100
  label?: string;
  size?: number;
  thickness?: number;
  color?: string;
  bgColor?: string;
}

export default function GaugeChart({
  value,
  label = 'Score',
  size = 220,
  thickness = 18,
  color = '#00C48C',
  bgColor = '#F2F4F7',
}: GaugeChartProps) {
  const computedColor =
    color ??
    (value < 40
      ? '#FF4D4F'
      : value < 70
        ? '#FAAD14'
        : '#00C48C');
  const data = [
    {
      name: label,
      value,
      fill: computedColor,
    },
  ];

  return (
    <Box
      position="relative"
      width={size}
      height={size / 2 + 20}
      display="flex"
      justifyContent="center"
      alignItems="flex-end"
    >
      <RadialBarChart
        width={size}
        height={size}
        cx="50%"
        cy="100%"
        innerRadius={size / 2 - thickness * 2}
        outerRadius={size / 2}
        startAngle={180}
        endAngle={0}
        data={data}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          tick={false}
        />

        {/* Background Arc */}
        <RadialBar
          dataKey="value"
          cornerRadius={thickness}
          background={{ fill: bgColor }}
        />
      </RadialBarChart>

      {/* Center Text */}
      <Box
        position="absolute"
        bottom={0}
        textAlign="center"
      >
        <Typography fontSize={32} fontWeight={700}>
          {value}
        </Typography>
        <Typography fontSize={12} color="text.secondary">
          {label.toUpperCase()}
        </Typography>
      </Box>
    </Box>
  );
}
