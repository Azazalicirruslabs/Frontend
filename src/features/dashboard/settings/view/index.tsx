'use client';

import { useMemo, useCallback, useState } from 'react';
import AppBreadcrumb from '@/components/ui/breadcrumb/breadcrumb';
import PageHeading from '@/components/ui/heading/heading';
import { Box, styled, Typography } from '@mui/material';
import { Icon } from '@iconify/react';
import {
  roleDefinitions,
  registeredUsers,
} from '@/mockdata/ai-cards-data';
import { getRoleColorsByName } from '@/styles/theme/role-colors';
import RoleDefinitionCard from './assets/role-definition-card';
import UserListItem from './assets/user-list-item';
import InviteUserModal from './assets/invite-user-modal';

export default function SettingsView() {
  const [isInviteModalOpen, setIsInviteModalOpen] =
    useState(false);

  // Memoize breadcrumb
  const breadcrumb = useMemo(
    () => [
      { label: '', href: '/dashboard' },
      { label: 'Settings', href: '/dashboard/settings' },
      { label: 'User Management' },
    ],
    [],
  );

  // Memoize invite user handler
  const handleInviteUser = useCallback(() => {
    setIsInviteModalOpen(true);
  }, []);

  const handleCloseInviteModal = useCallback(() => {
    setIsInviteModalOpen(false);
  }, []);

  // Memoize users with role colors to prevent recalculation
  const usersWithColors = useMemo(() => {
    return registeredUsers.map((user) => ({
      user,
      ...getRoleColorsByName(user.role),
    }));
  }, []);

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 3,
        }}
      >
        <AppBreadcrumb items={breadcrumb} />
        <InviteButton onClick={handleInviteUser}>
          <Icon
            icon="mdi:account-plus-outline"
            width="20"
            height="20"
          />
          <span>Invite User</span>
        </InviteButton>
      </Box>

      <PageHeading
        title="User Management"
        subtitle="Manage user access and role assignments for the governance platform"
      />

      {/* Role Definitions Section */}
      <SectionContainer>
        <SectionTitle>Role Definitions</SectionTitle>
        <RolesGrid>
          {roleDefinitions.map((role) => (
            <RoleDefinitionCard key={role.id} role={role} />
          ))}
        </RolesGrid>
      </SectionContainer>

      {/* Registered Users Section */}
      <UsersSection>
        <UsersCard>
          <Box
            sx={{
              mb: 3,
              pb: 3,
              borderBottom: '1px solid #e2e8f0',
            }}
          >
            <SectionTitle>Registered Users</SectionTitle>
            <UserCount>
              {registeredUsers.length} users with platform
              access
            </UserCount>
          </Box>
          <UsersList>
            {usersWithColors.map(
              ({ user, color, bgColor }) => (
                <UserListItem
                  key={user.id}
                  user={user}
                  roleColor={color}
                  roleBgColor={bgColor}
                />
              ),
            )}
          </UsersList>
        </UsersCard>
      </UsersSection>

      {/* Invite User Modal */}
      <InviteUserModal
        open={isInviteModalOpen}
        onClose={handleCloseInviteModal}
      />
    </>
  );
}

const InviteButton = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 20px',
  backgroundColor: '#1e3a5f',
  color: '#ffffff',
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'all 0.2s',
  '&:hover': {
    backgroundColor: '#152a47',
    transform: 'translateY(-1px)',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.2)',
  },
});

const SectionContainer = styled(Box)({
  marginBottom: '32px',
});

const SectionTitle = styled(Typography)({
  fontSize: '18px',
  fontWeight: 600,
  color: '#0f172a',
  marginBottom: '16px',
});

const RolesGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 1fr)',
  gap: '16px',
});

const UsersSection = styled(Box)({
  marginBottom: '32px',
});

const UsersCard = styled(Box)({
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '12px',
  padding: '24px',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.06)',
});

const UserCount = styled(Typography)({
  fontSize: '14px',
  color: '#64748b',
  marginTop: '4px',
});

const UsersList = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
});
