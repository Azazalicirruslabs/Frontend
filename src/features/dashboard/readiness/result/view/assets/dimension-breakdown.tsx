/* eslint-disable prettier/prettier */
import { AppCard } from '@/components/ui/card/app-card';
import { Icon } from '@iconify/react';
import { Box, styled, Typography } from '@mui/material';
import { useMemo } from 'react';

type Metrics = {
  fairness?: number;
  explainability?: number;
  drift: number;
  performance?: number;
};

type DimensionBreakdownProps = {
  metrics: Metrics;
  getMetricColor: (value: number) => string;
  modelType: string;
};
const LEGEND_ITEMS = [
  { label: 'Acceptable (≥ 80%)', color: '#22c55e' },
  { label: 'Warning (65–79%)', color: '#f59e0b' },
  { label: 'Breach (< 65%)', color: '#ef4444' },
];
const BASE_DIMENSIONS = [
  {
    key: 'explainability' as keyof Metrics,
    name: 'Explainability Studio',
    icon: 'mdi:eye-outline',
    target: 80,
  },
  {
    key: 'performance' as keyof Metrics,
    name: 'Performance Oversight',
    icon: 'mdi:chart-bar',
    target: 80,
  },
];

const FAIRNESS_DIMENSION = {
  key: 'fairness' as keyof Metrics,
  name: 'BiasLens Analyzer',
  icon: 'mdi:shield-outline',
  target: 80,
};

export default function DimensionBreakdown({
  metrics,
  getMetricColor,
  modelType,
}: DimensionBreakdownProps) {
  const dimensions = useMemo(() => {
    if (!modelType) return BASE_DIMENSIONS;

    return modelType !== 'Regression'
      ? [FAIRNESS_DIMENSION, ...BASE_DIMENSIONS]
      : BASE_DIMENSIONS;
  }, [modelType]);

  return (
    <ChartCard>
      <CardTitle>Evaluator Score Breakdown</CardTitle>
      <DimensionList>
        {dimensions.map((dimension) => {
          const value = metrics[dimension.key];
          const gap = dimension.target - (value ?? 0);
          const isBiasLensNA = value === 0;
          return (
            <DimensionWrapper key={dimension.key}>
              <DimensionTopRow>
                <DimensionIconBox>
                  <Icon
                    icon={dimension.icon}
                    width="20"
                    height="20"
                  />
                </DimensionIconBox>
                <DimensionName>
                  {dimension.name}
                </DimensionName>
                <DimensionValue
                  color={
                    isBiasLensNA
                      ? '#94a3b8'
                      : getMetricColor(value ?? 0)
                  }
                >
                  {isBiasLensNA ? 'N/A' : `${value}%`}
                </DimensionValue>
              </DimensionTopRow>
              <DimensionBar>
                <DimensionProgress
                  width={value ?? 0}
                  color={getMetricColor(value ?? 0)}
                />
              </DimensionBar>
              <DimensionBottomRow>
                <TargetLabel>
                  Target: {dimension.target}%
                </TargetLabel>
                {(value ?? 0) < dimension.target && (
                  <GapLabel
                    color={getMetricColor(value ?? 0)}
                  >
                    {isBiasLensNA ? 'N/A' : ` ${gap}% gap`}
                  </GapLabel>
                )}
              </DimensionBottomRow>
            </DimensionWrapper>
          );
        })}
      </DimensionList>
      <LegendWrapper>
        {LEGEND_ITEMS.map((item) => (
          <LegendItem key={item.label}>
            <LegendColorBox color={item.color} />
            <LegendLabel>{item.label}</LegendLabel>
          </LegendItem>
        ))}
      </LegendWrapper>
    </ChartCard>
  );
}

const ChartCard = styled(AppCard)({
  padding: '24px',
  position: 'relative',
});

const CardTitle = styled(Typography)({
  fontSize: '16px',
  fontWeight: 600,
  color: '#0f172a',
  marginBottom: '20px',
});

const DimensionList = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
});

const DimensionWrapper = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

const DimensionTopRow = styled(Box)({
  display: 'grid',
  gridTemplateColumns: '40px 1fr auto',
  alignItems: 'center',
  gap: '12px',
});

const DimensionIconBox = styled(Box)({
  width: '40px',
  height: '40px',
  borderRadius: '8px',
  backgroundColor: '#f1f5f9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#64748b',
  flexShrink: 0,
});

const DimensionName = styled(Typography)({
  fontSize: '15px',
  fontWeight: 600,
  color: '#0f172a',
});

const DimensionBar = styled(Box)({
  height: '8px',
  backgroundColor: '#f1f5f9',
  borderRadius: '4px',
  overflow: 'hidden',
  position: 'relative',
  width: '100%',
});

const DimensionProgress = styled(Box)<{
  width: number;
  color: string;
}>(({ width, color }) => ({
  height: '100%',
  width: `${width}%`,
  backgroundColor: color,
  borderRadius: '4px',
  transition: 'width 0.3s ease',
}));

const DimensionBottomRow = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

const TargetLabel = styled(Typography)({
  fontSize: '12px',
  color: '#94a3b8',
});

const GapLabel = styled(Typography)<{ color: string }>(
  ({ color }) => ({
    fontSize: '12px',
    color: color,
    fontWeight: 500,
  }),
);

const DimensionValue = styled(Typography)<{
  color: string;
}>(({ color }) => ({
  fontSize: '16px',
  fontWeight: 700,
  color: color,
}));

const LegendWrapper = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '16px',
  marginBottom: '20px',
  justifyContent: 'center',
  marginTop: '40px',
  position: 'absolute',
  bottom: '12px',
  left: 0,
  right: 0,
});

const LegendItem = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
});

const LegendColorBox = styled(Box)<{ color: string }>(
  ({ color }) => ({
    width: '14px',
    height: '14px',
    borderRadius: '3px',
    backgroundColor: color,
  }),
);

const LegendLabel = styled(Typography)({
  fontSize: '12px',
  color: '#475569',
});
