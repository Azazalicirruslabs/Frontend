'use client';

import {
  Box,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface UserProps {
  userData: {
    name: string;
  };
}
export default function ProfileDropdown({
  userData,
}: UserProps) {
  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null);
  const router = useRouter();

  const open = Boolean(anchorEl);

  const handleOpen = (
    event: React.MouseEvent<HTMLElement>,
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    document.cookie = 'token=; path=/; max-age=0';
    router.push('/auth/sign-in');
  };

  return (
    <>
      {/* Profile Trigger */}
      <Box
        onClick={handleOpen}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          cursor: 'pointer',
        }}
      >
        <Box
          sx={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: '#0d9488',
            color: '#fff',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
          }}
        >
          {userData?.name?.trim()?.charAt(0) || 'U'}
        </Box>
        <Typography fontSize={14} fontWeight={500}>
          {userData?.name}
        </Typography>
        <Icon icon="mdi:chevron-down" />
      </Box>

      {/* Dropdown */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        PaperProps={{
          sx: {
            mt: 1,
            borderRadius: 2,
            minWidth: 160,
          },
        }}
      >
        <MenuItem onClick={handleClose}>
          <Icon icon="mdi:account-outline" />
          <Typography ml={1}>Profile</Typography>
        </MenuItem>

        <MenuItem
          onClick={handleLogout}
          sx={{ color: '#dc2626' }}
        >
          <Icon icon="mdi:logout" />
          <Typography ml={1}>Logout</Typography>
        </MenuItem>
      </Menu>
    </>
  );
}
