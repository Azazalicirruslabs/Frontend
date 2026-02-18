import { Box, styled, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { AppCard } from '@/components/ui/card/app-card';

type ReviewSupport = {
  title: string;
  description: string;
  icon: string;
};

const reviewSupportsData: ReviewSupport[] = [
  {
    title: 'Internal Reviews',
    description:
      'Comprehensive documentation for governance committees and stakeholders.',
    icon: 'mdi:file-document-outline',
  },
  {
    title: 'Go / No-Go Decisions',
    description:
      'Evidence-based criteria for deployment advancement decisions.',
    icon: 'mdi:check-circle-outline',
  },
  {
    title: 'Audit Preparation',
    description:
      'Structured evidence trails for compliance and audit requirements.',
    icon: 'mdi:share-variant-outline',
  },
];

export default function ReviewSupportsSection() {
  return (
    <ReviewSupportsContainer>
      <SectionTitle>This Review Supports</SectionTitle>
      <SupportGrid>
        {reviewSupportsData.map((item) => (
          <SupportCard key={item.title}>
            <SupportIcon>
              <Icon
                icon={item.icon}
                width="24"
                height="24"
              />
            </SupportIcon>
            <Typography
              sx={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#0f172a',
                mb: '8px',
                mt: '12px',
              }}
            >
              {item.title}
            </Typography>
            <Typography
              sx={{
                fontSize: '13px',
                color: '#64748b',
                lineHeight: 1.6,
              }}
            >
              {item.description}
            </Typography>
          </SupportCard>
        ))}
      </SupportGrid>
    </ReviewSupportsContainer>
  );
}

const ReviewSupportsContainer = styled(AppCard)({
  padding: '24px',
  marginBottom: '24px',
});

const SectionTitle = styled(Typography)({
  fontSize: '18px',
  fontWeight: 600,
  color: '#0f172a',
  marginBottom: '16px',
});

const SupportGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '16px',
});

const SupportCard = styled(Box)({
  padding: '20px',
  backgroundColor: '#f8fafc',
  borderRadius: '8px',
  textAlign: 'left',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
});

const SupportIcon = styled(Box)({
  width: '48px',
  height: '48px',
  borderRadius: '8px',
  backgroundColor: '#e2e8f0',
  color: '#64748b',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});
