'use client';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function DashboardView() {
  return (
    <Box p={3}>
      <Typography variant="h4">Dashboard</Typography>

      <Typography variant="body1" mt={2}>
        Welcome to your dashboard
      </Typography>
    </Box>
  );
}
