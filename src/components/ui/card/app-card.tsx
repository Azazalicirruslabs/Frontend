'use client';

import { Card, CardProps } from '@mui/material';
import { ReactNode } from 'react';

type AppCardProps = CardProps & {
  children: ReactNode;
};

export const AppCard = ({
  children,
  sx,
  ...rest
}: AppCardProps) => {
  return (
    <Card
      {...rest}
      sx={{
        border:
          '1px solid rgb(226 232 240 / var(--tw-border-opacity, 1))',
        borderRadius: '1rem',
        backgroundColor: '#fff',
        boxShadow: 'none',
        overflow: 'unset',
        padding: '1.25rem',
        ...sx,
      }}
    >
      {children}
    </Card>
  );
};
