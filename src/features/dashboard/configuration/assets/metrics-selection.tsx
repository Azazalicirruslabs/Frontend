/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { MetricSelectCard } from './metric-card';
import { FairnessAnalyzeRequest } from '@/types/api-types';
import { useLazyGetDriftColumnsQuery } from '@/store/dashboard/evaluation-api-slice';
import {
  EXPLAINABLITY_METRICS,
  METRICS,
  PERFORMANCEMETRICS,
  PERFORMANCEMETRICSREGRESSION,
} from '@/mockdata/ai-cards-data';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface MetricsAndThresholdsProps {
  metricsPayload: FairnessAnalyzeRequest;
  anaLysisData: any;
  setMetricsPayload: React.Dispatch<
    React.SetStateAction<FairnessAnalyzeRequest>
  >;
  mainId: string;
  selectedMetric: string;
  setSelectedMetric: any;
}
export type ClassificationMetricKey =
  keyof FairnessAnalyzeRequest['classification_metric_selection'];

export type RegressionMetricKey =
  keyof FairnessAnalyzeRequest['regression_metric_selection'];
export default function MetricsAndThresholds({
  metricsPayload,
  setMetricsPayload,
  anaLysisData,
  mainId,
  selectedMetric,
  setSelectedMetric,
}: MetricsAndThresholdsProps) {
  const [triggerGetColumns] = useLazyGetDriftColumnsQuery();

  useEffect(() => {
    if (
      anaLysisData.analysis_type &&
      anaLysisData.project_id
    ) {
      triggerGetColumns({
        analysis_type: anaLysisData.analysis_type,
        project_id: anaLysisData.project_id,
      });
    }
  }, [anaLysisData.analysis_type, anaLysisData.project_id]);
  const toggleMetric = (
    key: keyof FairnessAnalyzeRequest['metric_selection'],
  ) => {
    setMetricsPayload((prev) => ({
      ...prev,
      metric_selection: {
        ...prev.metric_selection,
        [key]: !prev.metric_selection[key],
      },
    }));
  };

  const togglePerformanceMetric = <
    T extends 'Regression' | 'Classification',
  >(
    key: T extends 'Regression'
      ? RegressionMetricKey
      : ClassificationMetricKey,
    type: T,
  ) => {
    setMetricsPayload((prev) => {
      if (type === 'Regression') {
        return {
          ...prev,
          regression_metric_selection: {
            ...prev.regression_metric_selection,
            [key]:
              !prev.regression_metric_selection[
                key as RegressionMetricKey
              ],
          },
        };
      }

      return {
        ...prev,
        classification_metric_selection: {
          ...prev.classification_metric_selection,
          [key]:
            !prev.classification_metric_selection[
              key as ClassificationMetricKey
            ],
        },
      };
    });
  };

  console.log(metricsPayload);
  return (
    <>
      {mainId === 'explainability-ai' && (
        <Box>
          <Typography fontWeight={600} mb={1}>
            Select a method for Feature Importance
            calculation
          </Typography>

          <Box
            display="grid"
            gridTemplateColumns="repeat(auto-fit, minmax(220px, 1fr))"
            gap={2}
            mb={3}
          >
            {EXPLAINABLITY_METRICS.map((item) => {
              const isSelected =
                selectedMetric === item.key;

              return (
                <Box
                  key={item.key}
                  onClick={() =>
                    setSelectedMetric(item.key)
                  }
                  sx={{
                    cursor: 'pointer',
                    borderRadius: 2,
                    p: 2,
                    border: '2px solid',
                    borderColor: isSelected
                      ? '#0d9488'
                      : 'grey.300',
                    backgroundColor: isSelected
                      ? '#ecfdf5'
                      : '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <Box>
                    <Typography fontWeight={600}>
                      {item.title}
                    </Typography>
                    {item.unit && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        Unit: {item.unit}
                      </Typography>
                    )}
                  </Box>

                  {isSelected && (
                    <CheckCircleIcon
                      sx={{ color: '#0d9488' }}
                      fontSize="small"
                    />
                  )}
                </Box>
              );
            })}
          </Box>
          {/* <Typography fontWeight={600} mb={0.5}>
            Configure Thresholds
          </Typography>
          <Typography fontSize={14} color="#64748b" mb={3}>
            These thresholds are contextual indicators for
            review, not pass/fail gates.
          </Typography>

          <ThresholdSlider
            label="Acceptable Threshold"
            value={
              metricsPayload.thresholds.acceptable_threshold
            }
            onChange={(v) =>
              updateThreshold('acceptable_threshold', v)
            }
            color="#16a34a"
            icon="mdi:check-circle"
            suffix="≥"
          />

          <ThresholdSlider
            label="Warning Threshold"
            value={
              metricsPayload?.thresholds.warning_threshold
            }
            onChange={(v) =>
              updateThreshold('warning_threshold', v)
            }
            color="#f59e0b"
            icon="mdi:alert"
            suffix="≥"
          />

          <ThresholdSlider
            label="Breach Threshold"
            value={
              metricsPayload?.thresholds?.breach_threshold
            }
            onChange={(v) =>
              updateThreshold('breach_threshold', v)
            }
            color="#ef4444"
            icon="mdi:close-circle"
            suffix="<"
          /> */}
        </Box>
      )}
      {mainId === 'bais-lens' && (
        <Box>
          {/* Metrics */}
          <Typography
            component="h2"
            textTransform="capitalize"
            fontSize={18}
            fontWeight={700}
            mb={1}
          >
            Metrics and Threshold
          </Typography>
          <Typography fontWeight={600} mb={0.5}>
            Select Metrics to Evaluate
          </Typography>
          <Typography fontSize={14} color="#64748b" mb={2}>
            Choose which metrics to calculate during
            evaluation.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: 2,
              flexWrap: 'wrap',
              mb: 4,
              justifyContent: 'center',
            }}
          >
            {METRICS.map((m) => (
              <MetricSelectCard
                key={m.key}
                title={m.title}
                unit={m.unit}
                selected={Boolean(
                  metricsPayload.metric_selection[m.key],
                )}
                onClick={() => toggleMetric(m.key)}
              />
            ))}
          </Box>

          {/* Thresholds */}
          {/* <Typography fontWeight={600} mb={0.5}>
            Configure Thresholds
          </Typography>
          <Typography fontSize={14} color="#64748b" mb={3}>
            These thresholds are contextual indicators for
            review, not pass/fail gates.
          </Typography> */}

          {/* <ThresholdSlider
            label="Acceptable Threshold"
            value={
              metricsPayload.thresholds.acceptable_threshold
            }
            onChange={(v) =>
              updateThreshold('acceptable_threshold', v)
            }
            color="#16a34a"
            icon="mdi:check-circle"
            suffix="≥"
          />

          <ThresholdSlider
            label="Warning Threshold"
            value={
              metricsPayload?.thresholds.warning_threshold
            }
            onChange={(v) =>
              updateThreshold('warning_threshold', v)
            }
            color="#f59e0b"
            icon="mdi:alert"
            suffix="≥"
          />

          <ThresholdSlider
            label="Breach Threshold"
            value={
              metricsPayload?.thresholds?.breach_threshold
            }
            onChange={(v) =>
              updateThreshold('breach_threshold', v)
            }
            color="#ef4444"
            icon="mdi:close-circle"
            suffix="<"
          /> */}
        </Box>
      )}

      {mainId === 'performance-ai' && (
        <Box display="flex" flexDirection="column" gap={2}>
          <Typography
            component="h2"
            textTransform="capitalize"
            fontSize={18}
            fontWeight={700}
            mb={0}
          >
            Metrics and Thresholds
          </Typography>

          <Typography fontWeight={600} mb={1}>
            Select Metrics to Evaluate
          </Typography>
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              flexWrap: 'wrap',
              mb: 4,
              justifyContent: 'center',
            }}
          >
            {metricsPayload.model_type === 'Regression'
              ? PERFORMANCEMETRICSREGRESSION.map((m) => (
                  <MetricSelectCard
                    key={m.key}
                    title={m.title}
                    selected={
                      metricsPayload
                        .regression_metric_selection[m.key]
                    }
                    onClick={() =>
                      togglePerformanceMetric(
                        m.key,
                        'Regression',
                      )
                    }
                  />
                ))
              : PERFORMANCEMETRICS.map((m) => (
                  <MetricSelectCard
                    key={m.key}
                    title={m.title}
                    selected={
                      metricsPayload
                        .classification_metric_selection?.[
                        m.key
                      ] ?? false
                    }
                    onClick={() =>
                      togglePerformanceMetric(
                        m.key,
                        'Classification',
                      )
                    }
                  />
                ))}
          </Box>
        </Box>
      )}
    </>
  );
}
