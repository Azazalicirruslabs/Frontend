import { Box, styled, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import { AppCard } from '@/components/ui/card/app-card';
import AppBadge from '@/components/ui/badge/app-badge';
import { getRoleColors } from '@/styles/theme/role-colors';
import type { Role } from '@/mockdata/ai-cards-data';
import { memo, useMemo } from 'react';

type RoleDefinitionCardProps = {
  role: Role;
};

function RoleDefinitionCard({
  role,
}: RoleDefinitionCardProps) {
  const { color, bgColor } = useMemo(
    () => getRoleColors(role.id),
    [role.id],
  );

  return (
    <RoleCard borderColor={color}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px',
        }}
      >
        <RoleIcon>
          <Icon icon={role.icon} width="20" height="20" />
        </RoleIcon>
        <Box sx={{ flex: 1 }}>
          <AppBadge
            color={color}
            bgColor={bgColor}
            size="md"
          >
            {role.name}
          </AppBadge>
          <RoleDescription>
            {role.description}
          </RoleDescription>
        </Box>
      </Box>
    </RoleCard>
  );
}

const RoleCard = styled(AppCard, {
  shouldForwardProp: (prop) => prop !== 'borderColor',
})<{ borderColor: string }>(({ borderColor }) => ({
  padding: '16px',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.06)',
  transition: 'all 0.2s',
  '&:hover': {
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    transform: 'translateY(-2px)',
  },
}));

const RoleIcon = styled(Box)({
  width: '40px',
  height: '40px',
  borderRadius: '8px',
  backgroundColor: '#f8fafc',
  color: '#94a3b8',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  marginBottom: '12px',
});

const RoleDescription = styled(Typography)({
  fontSize: '13px',
  color: '#64748b',
  lineHeight: 1.5,
});

export default memo(RoleDefinitionCard);
