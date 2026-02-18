'use client';

import { Box, Typography } from '@mui/material';
import { AppCard } from '@/components/ui/card/app-card';
import { Icon } from '@iconify/react';

type InsightSection = {
  title: string;
  description: string;
};

type InsightPanelProps = {
  sections: InsightSection[];
};

export default function InsightPanel({
  sections,
}: InsightPanelProps) {
  return (
    <AppCard
      sx={{
        background: '#fffbeb',
        border: '1px solid #fde68a',
        padding: '20px',
      }}
    >
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Icon
          icon="mdi:information-outline"
          width={22}
          color="#92400e"
        />

        <Box>
          {sections.map((section) => (
            <Box key={section.title} sx={{ mb: 1.5 }}>
              <Typography
                sx={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#0f172a',
                  mb: '4px',
                }}
              >
                {section.title}
              </Typography>

              <Typography
                sx={{
                  fontSize: '13px',
                  color: '#475569',
                  lineHeight: 1.6,
                }}
              >
                {section.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </AppCard>
  );
}
