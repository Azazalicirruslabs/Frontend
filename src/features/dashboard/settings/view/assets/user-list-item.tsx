import { Box, styled, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import AppBadge from '@/components/ui/badge/app-badge';
import type { User } from '@/mockdata/ai-cards-data';
import { useMemo, memo } from 'react';

type UserListItemProps = {
  user: User;
  roleColor: string;
  roleBgColor: string;
};

function UserListItem({
  user,
  roleColor,
  roleBgColor,
}: UserListItemProps) {
  const avatarColor = useMemo(() => {
    const colors = [
      '#0891b2',
      '#10b981',
      '#f59e0b',
      '#7c3aed',
      '#64748b',
    ];
    return colors[parseInt(user.id) % colors.length];
  }, [user.id]);

  return (
    <UserItemContainer>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flex: 1,
        }}
      >
        <Avatar bgColor={avatarColor}>{user.avatar}</Avatar>
        <Box sx={{ flex: 1 }}>
          <UserNameRow>
            <UserName>{user.name}</UserName>
            <AppBadge
              color={roleColor}
              bgColor={roleBgColor}
              size="sm"
            >
              {user.role}
            </AppBadge>
            <AppBadge
              color="#065f46"
              bgColor="#d1fae5"
              size="sm"
            >
              {user.status}
            </AppBadge>
          </UserNameRow>
          <UserMetaRow>
            <Icon
              icon="mdi:email-outline"
              width="14"
              height="14"
            />
            <MetaText>{user.email}</MetaText>
            <MetaSeparator>•</MetaSeparator>
            <MetaText>
              Registered {user.registeredDate}
            </MetaText>
            <MetaSeparator>•</MetaSeparator>
            <MetaText>Active {user.lastActive}</MetaText>
          </UserMetaRow>
        </Box>
      </Box>
    </UserItemContainer>
  );
}

const UserItemContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  padding: '16px 0',
  borderBottom: '1px solid #f1f5f9',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.2s',
  '&:hover': {
    backgroundColor: '#f8fafc',
  },
  '&:last-child': {
    borderBottom: 'none',
  },
});

const Avatar = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'bgColor',
})<{ bgColor: string }>(({ bgColor }) => ({
  width: '48px',
  height: '48px',
  borderRadius: '50%',
  backgroundColor: bgColor,
  color: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '16px',
  fontWeight: 600,
  flexShrink: 0,
}));

const UserNameRow = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  marginBottom: '6px',
});

const UserName = styled(Typography)({
  fontSize: '15px',
  fontWeight: 600,
  color: '#0f172a',
});

const UserMetaRow = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  color: '#94a3b8',
});

const MetaText = styled(Typography)({
  fontSize: '13px',
  color: '#94a3b8',
});

const MetaSeparator = styled(Typography)({
  fontSize: '13px',
  color: '#cbd5e1',
});

export default memo(UserListItem);
