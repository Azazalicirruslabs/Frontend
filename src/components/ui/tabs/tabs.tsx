'use client';

import { Box, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

export type TabItem = {
  label: string;
  value: string;
  icon?: string;
};

type AppTabsProps = {
  tabs: TabItem[];
  activeTab: string;
  onChange: (value: string) => void;
};

export default function AppTabs({
  tabs,
  activeTab,
  onChange,
}: AppTabsProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;

        return (
          <Box
            key={tab.value}
            onClick={() => onChange(tab.value)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 1,
              py: 1,
              borderRadius: '999px',
              cursor: 'pointer',
              background: isActive
                ? '#8D52FC'
                : 'transparent',
              transition: 'all 0.2s ease',

              '&:hover': {
                background: isActive
                  ? '#8D52FC'
                  : '#f1f5f9',
              },
            }}
          >
            {tab.icon && (
              <Icon
                icon={tab.icon}
                width="18"
                height="18"
                color={isActive ? '#fff' : '#0f172a'}
              />
            )}

            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 500,
                color: isActive ? '#fff' : '#0f172a',
              }}
            >
              {tab.label}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}
