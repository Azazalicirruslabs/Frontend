/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AppCard } from '@/components/ui/card/app-card';
import { Icon } from '@iconify/react';
import { Box, styled, Typography } from '@mui/material';

type AgenticGap = {
  title: string;
  description: string;
  statement: string;
  recommendation: string;
  icon: string;
  priority: string;
  color: string;
};

type AgenticGapsSectionProps = {
  gaps: AgenticGap[];
};

export default function AgenticGapsSection({
  gaps,
}: AgenticGapsSectionProps) {
  if (gaps.length === 0) return null;

  return (
    <GapsContainer>
      <SectionTitle>
        Gaps & Recommended Actions
      </SectionTitle>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {gaps.map((gap, index) => (
          <GapCard key={index}>
            <GapHeader>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <GapIcon color={gap.color}>
                  <Icon
                    icon={gap.icon}
                    width="20"
                    height="20"
                  />
                </GapIcon>
                <Typography
                  sx={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#0f172a',
                  }}
                >
                  {gap.title}
                </Typography>
              </Box>
              <PriorityBadge priority={gap.priority}>
                {gap.priority}
              </PriorityBadge>
            </GapHeader>

            {/* Description/Statement */}
            {gap.statement && (
              <Typography
                sx={{
                  fontSize: '14px',
                  color: '#212121',
                  mb: '12px',
                  lineHeight: 1.6,
                }}
              >
                {gap.statement}
              </Typography>
            )}

            {/* Gaps/Positives */}
            {gap.description && (
              <RecommendationBox>
                <Icon
                  icon="mdi:arrow-right"
                  width="16"
                  height="16"
                />
                <Typography
                  sx={{
                    fontSize: '14px',
                    mb: '12px',
                    lineHeight: 1.6,
                  }}
                >
                  <span
                    style={{
                      color: '#10b981',
                      fontWeight: 600,
                    }}
                  >
                    Gaps/Positives:
                  </span>{' '}
                  {gap.description}
                </Typography>
              </RecommendationBox>
            )}

            {/* Actions/Recommendations */}
            {gap.recommendation && (
              <RecommendationBox>
                <Icon
                  icon="mdi:arrow-right"
                  width="16"
                  height="16"
                />
                <Typography
                  sx={{
                    fontSize: '14px',
                    fontWeight: 500,
                  }}
                >
                  <span
                    style={{
                      color: '#10b981',
                      fontWeight: 600,
                    }}
                  >
                    Actions:
                  </span>{' '}
                  {gap.recommendation}
                </Typography>
              </RecommendationBox>
            )}
          </GapCard>
        ))}
      </Box>
    </GapsContainer>
  );
}

const GapsContainer = styled(AppCard)({
  padding: '24px',
  marginBottom: '24px',
});

const SectionTitle = styled(Typography)({
  fontSize: '18px',
  fontWeight: 600,
  color: '#0f172a',
  marginBottom: '16px',
});

const GapCard = styled(Box)({
  padding: '20px',
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '12px',
});

const GapHeader = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '12px',
});

const GapIcon = styled(Box)<{ color: string }>(
  ({ color }) => ({
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    backgroundColor: `${color}15`,
    color: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }),
);

const PriorityBadge = styled(Box)<{ priority?: string }>(({
  priority,
}) => {
  const key =
    priority?.trim().toUpperCase() || 'UNAVAILABLE';

  const STATUS_STYLE_MAP: Record<
    string,
    { bg: string; color: string }
  > = {
    ACCEPTABLE: { bg: '#dcfce7', color: '#166534' },
    WARNING: { bg: '#fef3c7', color: '#92400e' },
    BREACH: { bg: '#fee2e2', color: '#991b1b' },
    UNAVAILABLE: { bg: '#e5e7eb', color: '#374151' },
  };

  const style =
    STATUS_STYLE_MAP[key] ?? STATUS_STYLE_MAP.UNAVAILABLE;

  return {
    backgroundColor: style.bg,
    color: style.color,
    borderRadius: '6px',
    padding: '4px 10px',
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase',
  };
});

const RecommendationBox = styled(Box)({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '8px',
  '& svg': {
    color: '#10b981',
    marginTop: '2px',
    flexShrink: 0,
  },
});
