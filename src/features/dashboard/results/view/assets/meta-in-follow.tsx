'use client';

import { Box, Typography } from '@mui/material';
import { AppCard } from '@/components/ui/card/app-card';
import { Icon } from '@iconify/react';

type MetaItem = {
  label: string;
  value: string;
  icon: string;
};

type MetaInfoRowProps = {
  items: MetaItem[];
};

export default function MetaInfoRow({
  items,
}: MetaInfoRowProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr', // mobile: 1 per row
          sm: 'repeat(2, 1fr)', // tablet: 2 per row
          md: `repeat(${items.length}, 1fr)`, // desktop: equal width cards
        },
        gap: 2,
      }}
    >
      {items.map((item) => (
        <AppCard
          key={item.label}
          sx={{
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <Icon
            icon={item.icon}
            width={18}
            color="#64748b"
          />

          <Box>
            <Typography
              sx={{
                fontSize: '11px',
                color: '#94a3b8',
                textTransform: 'uppercase',
              }}
            >
              {item.label}
            </Typography>

            <Typography
              sx={{
                fontSize: '13px',
                fontWeight: 500,
                color: '#0f172a',
              }}
            >
              {item.value}
            </Typography>
          </Box>
        </AppCard>
      ))}
    </Box>
  );
}
