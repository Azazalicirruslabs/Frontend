/* eslint-disable prettier/prettier */
import { Box, styled, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { AppCard } from '@/components/ui/card/app-card';
import { getStatusReadiness } from '@/utils/helpers';

type StatusConfig = {
  icon: string;
  backgroundColor: string;
  textColor: string;
};

type AssetInfoSectionProps = {
  icon: string;
  title: string;
  version: string;
  team: string;
  deployedDate: string;
  status?: string;
  statusConfig?: StatusConfig;
  lifecycle_state: string | undefined;
};

export default function AssetInfoSection({
  icon,
  title,
  version,
  team,
  deployedDate,
  status,
  lifecycle_state,
}: AssetInfoSectionProps) {
  return (
    <AssetInfoCard>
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
          <AiIcon>
            <Icon icon={icon} width="28" height="28" />
          </AiIcon>
          <Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                mb: '6px',
              }}
            >
              <Typography
                sx={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: '#0f172a',
                }}
              >
                {title}
              </Typography>
              <VersionBadge>{version}</VersionBadge>
              <StagingBadge>{lifecycle_state}</StagingBadge>
            </Box>
            <MetaLine>
              <span>Owner: {team}</span>
              <span>•</span>
              <span>Registered: {deployedDate}</span>
            </MetaLine>
          </Box>
        </Box>
        {/* <StatusBadge config={statusConfig}> */}
        {/* <Icon
            icon={statusConfig.icon}
            width="16"
            height="16"
          /> */}
        {/* <span>{status}</span> */}
        {/* </StatusBadge> */}

        <Box
          sx={{
            background: getStatusReadiness(status),
            padding: '4px',
            borderRadius: '4px',
            color: '#fff',
            fontSize: '14px',
          }}
        >
          {status}
        </Box>
      </Box>
    </AssetInfoCard>
  );
}

const AssetInfoCard = styled(AppCard)({
  padding: '24px',
  marginBottom: '16px',
});

const AiIcon = styled(Box)({
  background: '#f1f5f9',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#475569',
  width: '64px',
  height: '64px',
  flexShrink: 0,
});

const VersionBadge = styled(Box)({
  padding: '4px 10px',
  backgroundColor: '#f1f5f9',
  color: '#475569',
  fontSize: '13px',
  fontWeight: 500,
  borderRadius: '4px',
});

const StagingBadge = styled(Box)({
  padding: '4px 10px',
  backgroundColor: '#f1f5f9',
  color: '#475569',
  fontSize: '13px',
  fontWeight: 500,
  borderRadius: '4px',
});

const MetaLine = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '14px',
  color: '#64748b',
  '& span': {
    whiteSpace: 'nowrap',
  },
});

const StatusBadge = styled(Box)<{ config: StatusConfig }>(
  ({ config }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '6px',
    backgroundColor: config.backgroundColor,
    border: `1px solid ${config.textColor}`,
    color: config.textColor,
    fontSize: '13px',
    fontWeight: 500,
    '& span': {
      lineHeight: 1,
    },
  }),
);
