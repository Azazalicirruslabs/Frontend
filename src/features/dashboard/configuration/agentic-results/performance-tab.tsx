/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box, Typography } from '@mui/material';
import { MetricsGrid, MetricCard } from './styled-components';
import { getScoreColor, formatPercent, formatNumber } from './utils';

interface PerformanceTabProps {
    performanceMetrics: any;
}

export const PerformanceTab = ({ performanceMetrics }: PerformanceTabProps) => {
    if (!performanceMetrics) {
        return null;
    }

    const metrics = [
        {
            label: 'Success Rate',
            value: formatPercent(performanceMetrics.success_rate),
            color: getScoreColor(performanceMetrics.success_rate),
            icon: 'mdi:check-circle',
            iconColor: getScoreColor(performanceMetrics.success_rate),
        },
        {
            label: 'Error Rate',
            value: formatPercent(performanceMetrics.error_rate),
            color: getScoreColor(performanceMetrics.error_rate, true),
            icon: 'mdi:alert-circle',
            iconColor: getScoreColor(performanceMetrics.error_rate, true),
        },
        {
            label: 'Avg Latency',
            value: `${formatNumber(performanceMetrics.latency?.avg_latency_ms, 0)}ms`,
            icon: 'mdi:timer-outline',
            iconColor: '#7A3FF2',
        },
        {
            label: 'P95 Latency',
            value: `${formatNumber(performanceMetrics.latency?.p95_latency_ms, 0)}ms`,
            icon: 'mdi:speedometer',
            iconColor: '#7A3FF2',
        },
        {
            label: 'Avg Tokens',
            value: formatNumber(performanceMetrics.tokens?.avg_tokens_per_call, 0),
            icon: 'mdi:text-box-outline',
            iconColor: '#7A3FF2',
        },
        {
            label: 'Total Cost',
            value: `$${formatNumber(performanceMetrics.cost?.total_cost_usd, 4)}`,
            icon: 'mdi:currency-usd',
            iconColor: '#10b981',
        },
        {
            label: 'Throughput',
            value: `${formatNumber(performanceMetrics.throughput_per_minute, 1)}/min`,
            icon: 'mdi:chart-line',
            iconColor: '#7A3FF2',
        },
        {
            label: 'Tool Misuse Rate',
            value: formatPercent(performanceMetrics.tool_misuse?.misuse_rate),
            color: getScoreColor(performanceMetrics.tool_misuse?.misuse_rate, true),
            icon: 'mdi:tools',
            iconColor: getScoreColor(performanceMetrics.tool_misuse?.misuse_rate, true),
        },
    ];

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
                                color: metric.color || '#1e293b',
                            }}
                        >
                            {metric.value}
                        </Typography>
                    </MetricCard>
                ))}
            </MetricsGrid>
        </Box>
    );
};
