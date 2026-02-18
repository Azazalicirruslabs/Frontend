/* eslint-disable prettier/prettier */
import { AppCard } from '@/components/ui/card/app-card';
import { getStatusReadiness } from '@/utils/helpers';
import { Box, styled, Typography } from '@mui/material';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

type RadarDataItem = {
  metric: string;
  value: number;
  fullMark: number;
};

type ResponsibleAIScorecardProps = {
  radarData: RadarDataItem[];
  overAllScore: number;
  status: string;
};

export default function ResponsibleAIScorecard({
  radarData,
  overAllScore,
  status,
}: ResponsibleAIScorecardProps) {
  return (
    <ChartCard>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={1}
      >
        {' '}
        <CardTitle sx={{ mb: 0 }}>
          Responsible AI Scorecard
        </CardTitle>
      </Box>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={radarData}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fill: '#64748b', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#94a3b8', fontSize: 11 }}
          />
          <Tooltip
            cursor={{
              stroke: '#94a3b8',
              strokeDasharray: '3 3',
            }}
            contentStyle={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              fontSize: '12px',
            }}
            labelFormatter={(label) => `Metric: ${label}`}
            formatter={(value?: number, name?: string) => {
              if (value === undefined) return ['-', ''];

              if (name === 'Current Score') {
                return [`${value}%`, 'Current Score'];
              }

              return [`${value}%`, 'Target Threshold'];
            }}
          />
          <Radar
            name="Current Score"
            dataKey="value"
            stroke="#14b8a6"
            fill="#5eead4"
            fillOpacity={0.4}
            activeDot={{
              r: 6,
              fill: '#14b8a6',
              stroke: '#0f766e',
              strokeWidth: 2,
            }}
          />
          <Radar
            name="Target Threshold"
            dataKey="fullMark"
            stroke="#0f172a"
            strokeWidth={2}
            strokeDasharray="5 5"
            fill="transparent"
            fillOpacity={0}
          />
        </RadarChart>
      </ResponsiveContainer>
      <LegendBox>
        <LegendItem>
          <LegendDot color="#14b8a6" />
          <LegendText>Current Score</LegendText>
        </LegendItem>
        <LegendItem>
          <LegendDotDashed color="#0f172a" />
          <LegendText>Target Threshold</LegendText>
        </LegendItem>
      </LegendBox>
      <LegendBox>
        {' '}
        <Typography
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '30px',

            fontWeight: '600',
            fontSize: '14px',
            padding: '5px',
          }}
        >
          RAIA Readiness Trust Score: {''}
          <Typography
            fontSize={14}
            fontWeight={600}
            color={getStatusReadiness(status)}
            sx={{ ml: 1 }}
          >
            {overAllScore}%
          </Typography>
        </Typography>
      </LegendBox>
      <Typography
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '30px',
          gap: '8px',
          fontWeight: '600',
          fontSize: '14px',
          padding: '5px',
        }}
      >
        Readiness status:{' '}
        <LegendDot color={getStatusReadiness(status)} />
        <LegendText> {status}</LegendText> {'  '}
      </Typography>
    </ChartCard>
  );
}

const ChartCard = styled(AppCard)({
  padding: '24px',
});

const CardTitle = styled(Typography)({
  fontSize: '16px',
  fontWeight: 600,
  color: '#0f172a',
  marginBottom: '20px',
});

const LegendBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '24px',
  marginTop: '16px',
});

const LegendItem = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
});

const LegendDot = styled(Box)<{ color: string }>(
  ({ color }) => ({
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: color,
  }),
);

const LegendDotDashed = styled(Box)<{ color: string }>(
  ({ color }) => ({
    width: '16px',
    height: '2px',
    backgroundColor: color,
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '2px',
      backgroundImage: `linear-gradient(to right, ${color} 50%, transparent 50%)`,
      backgroundSize: '6px 2px',
      backgroundRepeat: 'repeat-x',
    },
  }),
);

const LegendText = styled(Typography)({
  fontSize: '13px',
  color: '#64748b',
});
