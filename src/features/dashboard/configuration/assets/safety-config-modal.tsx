/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box, Typography, Slider } from '@mui/material';
import { AppButton } from '@/components/ui/button/app-button';
import AppModal from '@/components/custom-model/custom-model';
import { MetricSelectCard } from './metric-card';
import { useState } from 'react';

interface SafetyConfigModalProps {
    open: boolean;
    onClose: () => void;
    availableMetrics: Array<{ key: string; title: string; unit: string }>;
    totalEntries: number;
    currentConfig: {
        selectedMetrics: string[];
        samplingRate: number;
    };
    onSave: (config: { selectedMetrics: string[]; samplingRate: number }) => void;
}

export function SafetyConfigModal({
    open,
    onClose,
    availableMetrics,
    totalEntries,
    currentConfig,
    onSave,
}: SafetyConfigModalProps) {
    const [tempSelectedMetrics, setTempSelectedMetrics] = useState<string[]>(
        currentConfig.selectedMetrics.length > 0
            ? currentConfig.selectedMetrics
            : availableMetrics.map((m) => m.key) // Select all by default
    );
    const [tempSamplingRate, setTempSamplingRate] = useState(currentConfig.samplingRate || 10);

    const handleSave = () => {
        if (tempSelectedMetrics.length === 0) {
            return;
        }
        onSave({
            selectedMetrics: tempSelectedMetrics,
            samplingRate: tempSamplingRate,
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

    const sampledEntries = Math.max(1, Math.round((totalEntries || 0) * tempSamplingRate / 100));

    return (
        <AppModal open={open} onClose={onClose} title="Configure Safety Evaluation">
            {/* Metrics Selection */}
            <Box mb={3}>
                <Typography variant="subtitle1" fontWeight={600} mb={2}>
                    Select Safety Metrics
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

            {/* Sampling Rate Slider */}
            <Box mb={3}>
                <Typography variant="subtitle1" fontWeight={600} mb={2}>
                    Sampling Rate: {sampledEntries} of {totalEntries || 0} entries ({tempSamplingRate}%)
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                    Higher sampling evaluates more entries but costs more LLM calls.
                </Typography>
                <Slider
                    value={tempSamplingRate}
                    onChange={(_, value) => setTempSamplingRate(value as number)}
                    min={1}
                    max={100}
                    step={1}
                    marks={[
                        { value: 1, label: '1%' },
                        { value: 25, label: '25%' },
                        { value: 50, label: '50%' },
                        { value: 75, label: '75%' },
                        { value: 100, label: '100%' },
                    ]}
                    valueLabelDisplay="auto"
                    sx={{
                        color: '#7A3FF2',
                        '& .MuiSlider-thumb': {
                            backgroundColor: '#7A3FF2',
                        },
                        '& .MuiSlider-track': {
                            backgroundColor: '#7A3FF2',
                        },
                        '& .MuiSlider-rail': {
                            backgroundColor: '#cbd5e1',
                        },
                    }}
                />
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
