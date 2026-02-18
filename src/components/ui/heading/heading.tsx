'use client';

import { Box, Typography } from '@mui/material';

export type PageHeadingProps = {
  title: string;
  subtitle?: string;
};

export default function PageHeading({
  title,
  subtitle,
}: PageHeadingProps) {
  return (
    <Box
      sx={{
        mb: 3,
      }}
      className="heading-box"
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 600,
          color: '#0f172a',
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography
          variant="body2"
          sx={{
            mt: 0.5,
            color: '#475569',
            maxWidth: 600,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
