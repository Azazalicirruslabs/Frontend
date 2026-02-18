'use client';

import { AppBreadcrumbProps } from '@/styles/theme/breadcrumb';
import { Icon } from '@iconify/react';
import { Box, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function AppBreadcrumb({
  items,
}: AppBreadcrumbProps) {
  const router = useRouter();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        mb: 3,
      }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const isHome = index === 0;

        return (
          <Box
            key={`${item.label}-${index}`}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              cursor:
                item.href && !isLast
                  ? 'pointer'
                  : 'default',
            }}
            onClick={() => {
              if (item.href && !isLast) {
                router.push(item.href);
              }
            }}
          >
            {/* Home icon ONLY */}
            {isHome && (
              <Icon
                icon="mynaui:home"
                width="20"
                height="20"
                style={{ color: '#9b9b9b' }}
              />
            )}

            {/* Label */}
            <Typography
              component="span"
              sx={{
                fontSize: 14,
                fontWeight: isLast ? 500 : 400,
                color: isLast ? '#1e293b' : '#64748b',
              }}
            >
              {item.label}
            </Typography>

            {/* Separator (not after last) */}
            {!isLast && (
              <Icon
                icon="weui:arrow-outlined"
                width="14"
                height="14"
                style={{ color: '#9b9b9b' }}
              />
            )}
          </Box>
        );
      })}
    </Box>
  );
}
