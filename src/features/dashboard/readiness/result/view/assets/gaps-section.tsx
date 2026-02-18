/* eslint-disable prettier/prettier */
/* eslint-disable no-constant-binary-expression */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, styled, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { AppCard } from '@/components/ui/card/app-card';

type GapsSectionProps = {
  gaps: any;
};
export const mapStatusToPriority = (
  status?: string,
): 'HIGH' | 'MEDIUM' | 'LOW' => {
  switch (status) {
    case 'BREACH':
      return 'HIGH';
    case 'UNAVAILABLE':
      return 'MEDIUM';
    case 'ACCEPTABLE':
      return 'LOW';
    default:
      return 'LOW';
  }
};
export default function GapsSection({
  gaps,
}: GapsSectionProps) {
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
        {gaps.map((gap: any, index: any) => (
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
            {gap.statement && (
              <Typography
                sx={{
                  fontSize: '14px',
                  color: '#212121',
                  mb: '12px',
                  lineHeight: 1.6,
                }}
              >
                {` ${gap.statement}` || 'N/A'}
              </Typography>
            )}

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
                <span style={{ color: '#10b981' }}>
                  Gaps/Positives:
                </span>{' '}
                {` ${gap.description}` || 'N/A'}
              </Typography>
            </RecommendationBox>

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
                <span style={{ color: '#10b981' }}>
                  Actions:
                </span>{' '}
                {`${gap.recommendation}` || 'N/A'}
              </Typography>
            </RecommendationBox>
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
    WARNING: { bg: '#fee2e2', color: '#991b1b' },
    BREACH: { bg: '#ffedd5', color: '#9a3412' },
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
