/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box, Typography } from '@mui/material';
import { AppButton } from '@/components/ui/button/app-button';
import AppModal from '@/components/custom-model/custom-model';
import { MetricSelectCard } from './metric-card';
import { useState } from 'react';

interface PerformanceConfigModalProps {
    open: boolean;
    onClose: () => void;
    availableMetrics: Array<{ key: string; title: string; unit: string }>;
    currentConfig: {
        selectedMetrics: string[];
    };
    onSave: (config: { selectedMetrics: string[] }) => void;
}

export function PerformanceConfigModal({
    open,
    onClose,
    availableMetrics,
    currentConfig,
    onSave,
}: PerformanceConfigModalProps) {
    const [tempSelectedMetrics, setTempSelectedMetrics] = useState<string[]>(
        currentConfig.selectedMetrics.length > 0
            ? currentConfig.selectedMetrics
            : availableMetrics.map((m) => m.key) // Select all by default
    );

    const handleSave = () => {
        if (tempSelectedMetrics.length === 0) {
            return;
        }
        onSave({
            selectedMetrics: tempSelectedMetrics,
        });
        onClose();
    };

    const handleMetricToggle = (metricKey: string) => {
        setTempSelectedMetrics((prev) =>
            prev.includes(metricKey)
                ? prev.filter((key) => key !== metricKey)
                : [...prev, metricKey]
        );
    };

    return (
        <AppModal open={open} onClose={onClose} title="Configure Performance Evaluation">
            {/* Metrics Selection */}
            <Box mb={3}>
                <Typography variant="subtitle1" fontWeight={600} mb={2}>
                    Select Performance Metrics
                </Typography>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                        gap: 2,
                    }}
                >
                    {availableMetrics.map((metric) => (
                        <MetricSelectCard
                            key={metric.key}
                            title={metric.title}
                            unit={metric.unit}
                            selected={tempSelectedMetrics.includes(metric.key)}
                            onClick={() => handleMetricToggle(metric.key)}
                        />
                    ))}
                </Box>
                {tempSelectedMetrics.length === 0 && (
                    <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1 }}>
                        Please select at least one metric
                    </Typography>
                )}
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4 }}>
                <AppButton
                    title="Cancel"
                    variant="outlined"
                    onClick={onClose}
                    customStyles={{
                        background: 'transparent',
                        color: '#212121',
                        '&:hover': {
                            color: '#7A3FF2',
                            border: '1px solid #7A3FF2',
                        },
                    }}
                />
                <AppButton
                    title="Save Configuration"
                    onClick={handleSave}
                    disabled={tempSelectedMetrics.length === 0}
                    customStyles={{
                        color: '#fff',
                    }}
                />
            </Box>
        </AppModal>
    );
}
