'use client';

import { Box, styled, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { AppCard } from '@/components/ui/card/app-card';

type AlertConfig = {
  icon: string;
  title: string;
  description: string;
  backgroundColor: string;
  iconBg: string;
  iconColor: string;
  textColor: string;
  badge: string;
  badgeBg: string;
  badgeBorder: string;
};

type AlertSectionProps = {
  status: string;
  alertConfig?: AlertConfig;
  description?: string;
  color?: string;
};

export default function AlertSection({
  status,
  alertConfig,
  description,
}: AlertSectionProps) {
  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {/* <AlertIcon alertConfig={alertConfig}> */}
          <Icon icon="" width="28" height="28" />
          {/* </AlertIcon> */}
          <Box>
            <Typography
              sx={{
                fontSize: '18px',
                fontWeight: 600,
                color: '',
                mb: '4px',
              }}
            >
              {status}
            </Typography>
            <Typography
              sx={{
                fontSize: '14px',
                color: '',
              }}
            >
              {description}
            </Typography>
          </Box>
        </Box>
        <Box>{status}</Box>{' '}
      </Box>
    </Box>
  );
}

const AlertCard = styled(AppCard)<{
  status: string;
  alertConfig: AlertConfig;
}>(({ alertConfig }) => ({
  padding: '20px 24px',
  marginBottom: '24px',
  backgroundColor: alertConfig.backgroundColor,
  border: `1px solid ${alertConfig.badgeBorder}`,
}));

const AlertIcon = styled(Box)<{ alertConfig: AlertConfig }>(
  ({ alertConfig }) => ({
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    backgroundColor: alertConfig.iconBg,
    color: alertConfig.iconColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  }),
);

const AttentionBadge = styled(Box)<{
  alertConfig: AlertConfig;
}>(({ alertConfig }) => ({
  padding: '6px 16px',
  backgroundColor: alertConfig.badgeBg,
  border: `1px solid ${alertConfig.badgeBorder}`,
  color: alertConfig.textColor,
  fontSize: '12px',
  fontWeight: 600,
  borderRadius: '4px',
  letterSpacing: '0.5px',
}));
