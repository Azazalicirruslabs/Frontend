'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { AppCard } from '@/components/ui/card/app-card';
import { Box, Typography } from '@mui/material';

type BarConfig = {
  dataKey: string;
  label: string;
  color: string;
};

type GroupedBarChartProps = {
  title?: string;
  data: any[];
  xAxisKey: string;
  bars: BarConfig[];
  yDomain?: [number, number];
};

export default function GroupedBarChart({
  title,
  data,
  xAxisKey,
  bars,
  yDomain = [0, 100],
}: GroupedBarChartProps) {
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
          <BarChart data={data} barGap={8}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey={xAxisKey}
              tick={{ fontSize: 12, fill: '#475569' }}
            />

            <YAxis
              domain={yDomain}
              tick={{ fontSize: 12, fill: '#475569' }}
            />

            <Tooltip
              cursor={{ fill: 'rgba(0,0,0,0.04)' }}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                fontSize: '12px',
              }}
            />

            <Legend
              wrapperStyle={{
                fontSize: '12px',
                paddingTop: '12px',
              }}
            />

            {bars.map((bar) => (
              <Bar
                key={bar.dataKey}
                dataKey={bar.dataKey}
                name={bar.label}
                fill={bar.color}
                radius={[6, 6, 0, 0]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </AppCard>
  );
}
