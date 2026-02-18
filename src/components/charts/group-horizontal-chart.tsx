/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prettier/prettier */
'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from 'recharts';
import { Box, Typography } from '@mui/material';
import { AppCard } from '@/components/ui/card/app-card';

type MetricItem = {
  label: string;
  value: number;
  status: 'Positive Impact' | 'Negative Impact';
};

type HorizontalMetricBarChartProps = {
  title?: string;
  data: MetricItem[];
  getBarColor?: (item: any) => string;
};

const STATUS_COLORS = {
  'Positive Impact': '#4CAF50', // green
  'Negative Impact': '#F44336', // red
};
export default function HorizontalMetricBarChart({
  title,
  data,
  getBarColor,
}: HorizontalMetricBarChartProps) {
  // Take the top (highest) value and add 10 to it for X-axis maximum
  const maxValue = Math.max(
    ...data.map((item) => item.value),
  );
  const domainMax = maxValue;

  return (
    <AppCard sx={{ padding: '24px' }}>
      {title && (
        <Typography
          sx={{
            fontSize: '14px',
            fontWeight: 600,
            color: '#0f172a',
            mb: 2,
          }}
        >
          {title}
        </Typography>
      )}

      <Box sx={{ width: '100%', height: 280 }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ left: 80 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke="#e2e8f0"
            />

            <XAxis
              type="number"
              domain={[0, domainMax]}
              tick={{ fontSize: 12, fill: '#475569' }}
            />

            <YAxis
              type="category"
              dataKey="label"
              tick={{ fontSize: 12, fill: '#475569' }}
              width={140}
            />

            <Tooltip
              formatter={(value?: number) =>
                `${value ?? 0}`
              }
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                fontSize: '12px',
              }}
            />

            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    getBarColor
                      ? getBarColor(entry)
                      : STATUS_COLORS[entry.status]
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>

      {/* Legend */}
      <Box
        sx={{
          display: 'flex',
          gap: 3,
          justifyContent: 'center',
          mt: 2,
        }}
      >
        {Object.entries(STATUS_COLORS).map(
          ([key, color]) => (
            <Box
              key={key}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: color,
                }}
              />
              <Typography fontSize="12px" color="#475569">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Typography>
            </Box>
          ),
        )}
      </Box>
    </AppCard>
  );
}
