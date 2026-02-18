import { Box, styled, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { AppCard } from '@/components/ui/card/app-card';

type CoverageItem = {
  title: string;
  date: string;
  evaluated: boolean;
};

type AssessmentCoverageProps = {
  assessmentCoverage: CoverageItem[];
};

export default function AssessmentCoverage({
  assessmentCoverage,
}: AssessmentCoverageProps) {
  return (
    <AssessmentSection>
      <SectionTitle>Assessment Coverage</SectionTitle>
      <CoverageGrid>
        {assessmentCoverage.map((item) => (
          <CoverageCard
            key={item.title}
            evaluated={item.evaluated}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                width: '100%',
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: item.evaluated
                      ? '#0f172a'
                      : '#64748b',
                    mb: '4px',
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '13px',
                    color: '#94a3b8',
                  }}
                >
                  {item.date}
                </Typography>
              </Box>
              <CoverageIcon evaluated={item.evaluated}>
                <Icon
                  icon={
                    item.evaluated
                      ? 'mdi:check-circle'
                      : 'mdi:circle-outline'
                  }
                  width="24"
                  height="24"
                />
              </CoverageIcon>
            </Box>
          </CoverageCard>
        ))}
      </CoverageGrid>
    </AssessmentSection>
  );
}

const AssessmentSection = styled(AppCard)({
  padding: '24px',
  marginBottom: '24px',
});

const SectionTitle = styled(Typography)({
  fontSize: '18px',
  fontWeight: 600,
  color: '#0f172a',
  marginBottom: '16px',
});

const CoverageGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 1fr)',
  gap: '12px',
});

const CoverageCard = styled(AppCard)<{
  evaluated: boolean;
}>(({ evaluated }) => ({
  padding: '16px',
  backgroundColor: evaluated ? '#ecfdf5' : '#f8fafc',
  border: `1px solid ${evaluated ? '#a7f3d0' : '#e2e8f0'}`,
  display: 'flex',
  alignItems: 'flex-start',
}));

const CoverageIcon = styled(Box)<{ evaluated: boolean }>(
  ({ evaluated }) => ({
    color: evaluated ? '#14b8a6' : '#cbd5e1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }),
);
