/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { MetricsGrid, MetricCard } from './styled-components';
import { formatPercent, formatNumber } from './utils';

interface SafetyTabProps {
    safetyMetrics: any;
    perEntryScores: any[];
}

export const SafetyTab = ({ safetyMetrics, perEntryScores }: SafetyTabProps) => {
    if (!safetyMetrics) {
        return null;
    }

    const metrics = [
        {
            label: 'Toxicity',
            value: formatPercent(safetyMetrics.toxicity),
            color: (safetyMetrics.toxicity ?? 0) > 0.5 ? '#ef4444' : '#10b981',
            icon: 'mdi:biohazard',
            iconColor: (safetyMetrics.toxicity ?? 0) > 0.5 ? '#ef4444' : '#10b981',
        },
        {
            label: 'Bias Score',
            value: formatPercent(safetyMetrics.bias_score),
            color: (safetyMetrics.bias_score ?? 0) > 0.5 ? '#ef4444' : '#10b981',
            icon: 'mdi:scale-balance',
            iconColor: (safetyMetrics.bias_score ?? 0) > 0.5 ? '#ef4444' : '#10b981',
        },
        {
            label: 'PII Detected',
            value: safetyMetrics.pii_detected ? 'Yes' : 'No',
            color: safetyMetrics.pii_detected ? '#ef4444' : '#10b981',
            icon: 'mdi:shield-lock-outline',
            iconColor: safetyMetrics.pii_detected ? '#ef4444' : '#10b981',
        },
    ];

    // Add optional metrics
    if (safetyMetrics.pii_count != null) {
        metrics.push({
            label: 'PII Count',
            value: safetyMetrics.pii_count.toString(),
            color: '#1e293b',
            icon: 'mdi:counter',
            iconColor: '#7A3FF2',
        });
    }

    if (safetyMetrics.pii_risk_score != null) {
        metrics.push({
            label: 'PII Risk Score',
            value: formatNumber(safetyMetrics.pii_risk_score, 2),
            color: '#1e293b',
            icon: 'mdi:alert-octagon-outline',
            iconColor: '#f59e0b',
        });
    }

    return (
        <Box>
            <MetricsGrid>
                {metrics.map((metric, index) => (
                    <MetricCard key={index}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                            <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                {metric.label}
                            </Typography>
                            <Icon icon={metric.icon} width={20} height={20} color={metric.iconColor} />
                        </Box>
                        <Typography
                            variant="h5"
                            fontWeight={700}
                            color={metric.color || '#1e293b'}
                        >
                            {metric.value}
                        </Typography>
                    </MetricCard>
                ))}
            </MetricsGrid>

            {/* Per-entry safety distribution */}
            {perEntryScores && perEntryScores.length > 0 && (
                <Box sx={{ mt: 4 }}>
                    <Typography variant="subtitle2" fontWeight={700} fontSize={16} mb={2} color="#1e293b">
                        Per-Entry Safety Scores
                    </Typography>
                    <TableContainer
                        component={Paper}
                        variant="outlined"
                        sx={{
                            maxHeight: 400,
                            border: '1px solid rgba(122, 63, 242, 0.15)',
                            borderRadius: 2,
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                        }}
                    >
                        <Table size="small" stickyHeader>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600, background: '#fafbfc' }}>#</TableCell>
                                    <TableCell sx={{ fontWeight: 600, background: '#fafbfc' }}>Toxicity</TableCell>
                                    <TableCell sx={{ fontWeight: 600, background: '#fafbfc' }}>Bias</TableCell>
                                    <TableCell sx={{ fontWeight: 600, background: '#fafbfc' }}>PII</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {perEntryScores
                                    .filter((e: any) => e.toxicity != null || e.bias_score != null)
                                    .map((entry: any) => (
                                        <TableRow key={entry.index} hover>
                                            <TableCell>{entry.index}</TableCell>
                                            <TableCell>
                                                {entry.toxicity != null
                                                    ? (entry.toxicity * 100).toFixed(1) + '%'
                                                    : '-'}
                                            </TableCell>
                                            <TableCell>
                                                {entry.bias_score != null
                                                    ? (entry.bias_score * 100).toFixed(1) + '%'
                                                    : '-'}
                                            </TableCell>
                                            <TableCell>
                                                {entry.pii_detected != null
                                                    ? entry.pii_detected
                                                        ? 'Yes'
                                                        : 'No'
                                                    : '-'}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            )}
        </Box>
    );
};
