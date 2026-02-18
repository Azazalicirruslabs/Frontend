/* eslint-disable prettier/prettier */
import { AppCard } from '@/components/ui/card/app-card';
import { Icon } from '@iconify/react';
import { Box, styled, Typography } from '@mui/material';

type ScorecardItem = {
  dimension: string;
  score: number;
  target: number;
  gap: number;
};

type AgenticDimensionBreakdownProps = {
  scorecard: ScorecardItem[];
  getMetricColor: (value: number) => string;
};

const getDimensionIcon = (dimension: string): string => {
  switch (dimension?.toLowerCase()) {
    case 'performance':
      return 'mdi:speedometer';
    case 'quality':
      return 'mdi:star-outline';
    case 'safety':
      return 'mdi:shield-outline';
    default:
      return 'mdi:chart-bar';
  }
};

export default function AgenticDimensionBreakdown({
  scorecard,
  getMetricColor,
}: AgenticDimensionBreakdownProps) {
  return (
    <ChartCard>
      <CardTitle>Evaluator Score Breakdown</CardTitle>
      <DimensionList>
        {scorecard.map((item) => {
          const isNA =
            item.score === undefined || item.score === null;
          return (
            <DimensionWrapper key={item.dimension}>
              <DimensionTopRow>
                <DimensionIconBox>
                  <Icon
                    icon={getDimensionIcon(item.dimension)}
                    width="20"
                    height="20"
                  />
                </DimensionIconBox>
                <DimensionName>
                  {item.dimension}
                </DimensionName>
                <DimensionValue
                  color={
                    isNA
                      ? '#94a3b8'
                      : getMetricColor(item.score)
                  }
                >
                  {isNA
                    ? 'N/A'
                    : `${item.score.toFixed(1)}%`}
                </DimensionValue>
              </DimensionTopRow>
              <DimensionBar>
                <DimensionProgress
                  width={item.score ?? 0}
                  color={getMetricColor(item.score ?? 0)}
                />
              </DimensionBar>
              <DimensionBottomRow>
                <TargetLabel>
                  Target: {item.target}%
                </TargetLabel>
                {item.gap > 0 && (
                  <GapLabel
                    color={getMetricColor(item.score ?? 0)}
                  >
                    {item.gap.toFixed(1)}% gap
                  </GapLabel>
                )}
              </DimensionBottomRow>
            </DimensionWrapper>
          );
        })}
      </DimensionList>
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
