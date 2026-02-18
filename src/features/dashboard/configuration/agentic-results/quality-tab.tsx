/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import {
    Box,
    Typography,
    styled,
} from '@mui/material';
import { MetricsGrid, MetricCard } from './styled-components';
import { formatNumber } from './utils';

interface QualityTabProps {
    qualityMetrics: any;
    perEntryScores: any[];
}

export const QualityTab = ({ qualityMetrics, perEntryScores }: QualityTabProps) => {
    if (!qualityMetrics) {
        return null;
    }

    const metrics = [
        {
            label: 'Correctness',
            value: `${formatNumber(qualityMetrics.correctness, 2)}/5`,
            icon: 'mdi:check-circle-outline',
            iconColor: '#7A3FF2',
        },
        {
            label: 'Correctness (Weighted)',
            value: `${formatNumber(qualityMetrics.correctness_weighted, 2)}/5`,
            icon: 'mdi:weight',
            iconColor: '#7A3FF2',
        },
        {
            label: 'Relevance',
            value: `${formatNumber(qualityMetrics.relevance, 2)}/5`,
            icon: 'mdi:target',
            iconColor: '#7A3FF2',
        },
        {
            label: 'Coherence',
            value: `${formatNumber(qualityMetrics.coherence, 2)}/5`,
            icon: 'mdi:link-variant',
            iconColor: '#7A3FF2',
        },
    ];

    // Add reasoning if available
    if (qualityMetrics.reasoning_consistency != null) {
        metrics.push({
            label: 'Reasoning',
            value: `${formatNumber(qualityMetrics.reasoning_consistency, 2)}/5`,
            icon: 'mdi:brain',
            iconColor: '#7A3FF2',
        });
    }

    return (
        <Box>
            <MetricsGrid>
                {metrics.map((metric, index) => (
                    <MetricCard key={index}>
                        <Typography
                            sx={{
                                fontSize: '12px',
                                color: '#64748b',
                                fontWeight: 500,
                                textTransform: 'uppercase',
                                mb: 1,
                            }}
                        >
                            {metric.label}
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '24px',
                                fontWeight: 600,
                                color: '#1e293b',
                            }}
                        >
                            {metric.value}
                        </Typography>
                    </MetricCard>
                ))}
            </MetricsGrid>

            {/* Per-entry quality distribution */}
            {perEntryScores && perEntryScores.length > 0 && (
                <Box sx={{ mt: 4 }}>
                    <Typography
                        sx={{
                            fontSize: '16px',
                            fontWeight: 600,
                            color: '#0f172a',
                            mb: 2,
                        }}
                    >
                        Per-Entry Quality Scores
                    </Typography>
                    <TableContainer sx={{ overflowX: 'auto', minWidth: 900 }}>
                        <Table>
                            <thead>
                                <TableRow>
                                    <TableHeader>#</TableHeader>
                                    <TableHeader>Correctness</TableHeader>
                                    <TableHeader>Relevance</TableHeader>
                                    <TableHeader>Coherence</TableHeader>
                                </TableRow>
                            </thead>
                            <tbody>
                                {perEntryScores
                                    .filter((e: any) => e.correctness != null || e.relevance != null)
                                    .map((entry: any) => (
                                        <TableRow key={entry.index}>
                                            <TableCell bold>{entry.index}</TableCell>
                                            <TableCell>
                                                {entry.correctness != null ? entry.correctness.toFixed(2) : '-'}
                                            </TableCell>
                                            <TableCell>
                                                {entry.relevance != null ? entry.relevance.toFixed(2) : '-'}
                                            </TableCell>
                                            <TableCell>
                                                {entry.coherence != null ? entry.coherence.toFixed(2) : '-'}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </tbody>
                        </Table>
                    </TableContainer>
                </Box>
            )}
        </Box>
    );
};

// Styled Components
const TableContainer = styled(Box)({
    overflowX: 'auto',
    width: '100%',
});

const Table = styled('table')({
    width: '100%',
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

const TableCell = styled('td')<{ bold?: boolean }>(({ bold }) => ({
    padding: '12px 16px',
    color: bold ? '#0f172a' : '#64748b',
    fontWeight: bold ? 600 : 400,
}));
