/* eslint-disable prettier/prettier */
import {
  Box,
  LinearProgress,
  Typography,
} from '@mui/material';

type AccuracyProgressProps = {
  title: string;
  value: number;
  color: string;
};

export default function AccuracyProgress({
  title,
  value,
  color,
}: AccuracyProgressProps) {
  return (
    <Box sx={{ width: '100%' }}>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          mb: 0.5,
        }}
      >
        <Typography
          sx={{
            fontSize: '13px',
            fontWeight: 600,
            color: '#0f172a',
            textTransform: 'capitalize',
          }}
        >
          {title.replace('_', ' ')}
        </Typography>

        <Typography
          sx={{
            fontSize: '13px',
            fontWeight: 500,
            color: '#000',
          }}
        >
          {value}
        </Typography>
      </Box>

      <LinearProgress
        variant="determinate"
        value={value * 100}
        sx={{
          height: 8,
          borderRadius: 4,
          backgroundColor: '#f1f5f9',
          '& .MuiLinearProgress-bar': {
            backgroundColor: color,
          },
        }}
      />
    </Box>
  );
}
