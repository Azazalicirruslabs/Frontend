'use client';

import { Box, Typography, styled } from '@mui/material';
import { AppCard } from '@/components/ui/card/app-card';

interface GroupPerformanceTableProps {
  groupPerformance: any;
}

export default function GroupPerformanceTable({
  groupPerformance,
}: GroupPerformanceTableProps) {
  if (!groupPerformance?.groups) {
    return null;
  }

  const {
    groups,
    disparities,
    status,
    worst_metric,
    description,
  } = groupPerformance;

  const groupNames = Object.keys(groups);

  // Format number to percentage or decimal
  const formatValue = (
    value: number,
    isPercentage = false,
  ): string => {
    if (isPercentage) {
      return `${(value * 100).toFixed(1)}%`;
    }
    return value.toFixed(4);
  };

  // Get status color
  const getStatusColor = (status: string): string => {
    switch (status?.toUpperCase()) {
      case 'BREACH':
        return '#ef4444';
      case 'WARNING':
        return '#f59e0b';
      case 'ACCEPTABLE':
        return '#16a34a';
      default:
        return '#64748b';
    }
  };

  return (
    <AppCard>
      <Box sx={{ mb: 2 }}>
        <Typography
          sx={{
            fontSize: '16px',
            fontWeight: 600,
            color: '#0f172a',
            mb: 1,
          }}
        >
          Group Performance Analysis
        </Typography>
        {description && (
          <Typography
            sx={{
              fontSize: '14px',
              color: '#64748b',
              mb: 2,
            }}
          >
            {description}
          </Typography>
        )}
        {status && (
          <StatusBadge
            sx={{
              backgroundColor: getStatusColor(status),
            }}
          >
            <Typography component="span">
              {status}
            </Typography>
          </StatusBadge>
        )}
      </Box>

      {/* Main Performance Table */}
      <TableContainer
        sx={{ overflowX: 'auto', minWidth: 900 }}
      >
        <Table>
          <thead>
            <TableRow>
              <TableHeader>Metric</TableHeader>
              {groupNames.map((groupName) => (
                <TableHeader key={groupName}>
                  {groupName}
                </TableHeader>
              ))}
              {disparities && (
                <TableHeader>Disparity</TableHeader>
              )}
            </TableRow>
          </thead>
          <tbody>
            <TableRow>
              <TableCell bold>Accuracy</TableCell>
              {groupNames.map((groupName) => (
                <TableCell key={groupName}>
                  {formatValue(
                    groups[groupName].accuracy,
                    true,
                  )}
                </TableCell>
              ))}
              {disparities && (
                <TableCell highlight>
                  {formatValue(
                    disparities.accuracy_disparity,
                    true,
                  )}
                </TableCell>
              )}
            </TableRow>

            <TableRow>
              <TableCell bold>Precision</TableCell>
              {groupNames.map((groupName) => (
                <TableCell key={groupName}>
                  {formatValue(
                    groups[groupName].precision,
                    true,
                  )}
                </TableCell>
              ))}
              {disparities && (
                <TableCell highlight>
                  {formatValue(
                    disparities.precision_disparity,
                    true,
                  )}
                </TableCell>
              )}
            </TableRow>

            <TableRow>
              <TableCell bold>Recall</TableCell>
              {groupNames.map((groupName) => (
                <TableCell key={groupName}>
                  {formatValue(
                    groups[groupName].recall,
                    true,
                  )}
                </TableCell>
              ))}
              {disparities && (
                <TableCell highlight>
                  {formatValue(
                    disparities.recall_disparity,
                    true,
                  )}
                </TableCell>
              )}
            </TableRow>

            <TableRow>
              <TableCell bold>F1 Score</TableCell>
              {groupNames.map((groupName) => (
                <TableCell key={groupName}>
                  {formatValue(
                    groups[groupName].f1_score,
                    true,
                  )}
                </TableCell>
              ))}
              {disparities && (
                <TableCell highlight>
                  {formatValue(
                    disparities.f1_score_disparity,
                    true,
                  )}
                </TableCell>
              )}
            </TableRow>

            <TableRow>
              <TableCell bold>Sample Size</TableCell>
              {groupNames.map((groupName) => (
                <TableCell key={groupName}>
                  {groups[groupName].sample_size}
                </TableCell>
              ))}
              {disparities && <TableCell>-</TableCell>}
            </TableRow>
          </tbody>
        </Table>
      </TableContainer>

      {disparities && (
        <Box
          sx={{
            mt: 2,
            p: 2,
            backgroundColor: '#f8fafc',
            borderRadius: '8px',
          }}
        >
          <Typography
            sx={{
              fontSize: '14px',
              fontWeight: 600,
              color: '#0f172a',
              mb: 1,
            }}
          >
            Summary
          </Typography>
          <Typography
            sx={{
              fontSize: '14px',
              color: '#64748b',
            }}
          >
            Maximum Disparity:{' '}
            {formatValue(disparities.max_disparity, true)}
            {worst_metric && ` (in ${worst_metric})`}
          </Typography>
        </Box>
      )}
    </AppCard>
  );
}

// Styled Components
const TableContainer = styled(Box)({
  overflowX: 'auto',
  width: '100%',
});

const Table = styled('table')({
  minWidth: 900,
  borderCollapse: 'collapse',
  fontSize: '14px',
});

const TableRow = styled('tr')({
  borderBottom: '1px solid #e5e7eb',
  '&:last-child': {
    borderBottom: 'none',
  },
});

const TableHeader = styled('th')({
  padding: '12px 16px',
  textAlign: 'left',
  fontWeight: 600,
  color: '#64748b',
  fontSize: '12px',
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  backgroundColor: '#f8fafc',
});

const TableCell = styled('td')<{
  bold?: boolean;
  highlight?: boolean;
}>(({ bold, highlight }) => ({
  padding: '12px 16px',
  color: bold ? '#0f172a' : '#64748b',
  fontWeight: bold ? 600 : 400,
  backgroundColor: highlight ? '#fef3c7' : 'transparent',
}));

const StatusBadge = styled(Box)({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '4px 12px',
  borderRadius: '12px',
  '& span': {
    fontSize: '12px',
    fontWeight: 600,
    color: '#fff',
    textTransform: 'uppercase',
  },
});
