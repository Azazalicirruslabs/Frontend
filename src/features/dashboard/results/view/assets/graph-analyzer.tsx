/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prettier/prettier */
import GaugeChart from '@/components/charts/gauge-chart';
import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import {
  formatDate,
  formatMetricValue,
} from '@/utils/helpers';
import { Icon } from '@iconify/react';
import { Box, styled, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import GroupPerformanceTable from './group-performance-table';
import KeyMetrics from './matrics';
import MetaInfoRow from './meta-in-follow';

interface GraphAnalyzerProps {
  analyzersData: any;
  evaluation_type: string;
}

function GraphAnalyzer({
  analyzersData,
  evaluation_type,
}: GraphAnalyzerProps) {
  const router = useRouter();
  const isExplainability =
    evaluation_type === 'Explainability';
  const isBiasLens = evaluation_type === 'BiasLens';
  const isPerformance = evaluation_type === 'Performance';
  const interpretationData =
    analyzersData?.llm_analysis ??
    analyzersData?.interpretation;
  const meta = analyzersData?.metadata;
  const metricesTrain = analyzersData?.metrics?.train
    ? Object.entries(analyzersData.metrics.train)
    : [];
  const metricesTest = analyzersData?.metrics?.test
    ? Object.entries(analyzersData.metrics.test)
    : [];
  const combinedMetrics = useMemo(() => {
    const map = new Map<string, any>();

    metricesTrain.forEach(([key, value]: any) => {
      map.set(key, {
        label: value?.name, // ✅ change here
        abbreviation: value?.abbreviation,
        trainValue: formatMetricValue(value?.value),
        trainColor: value?.color,
      });
    });
    metricesTest.forEach(([key, value]: any) => {
      const existing = map.get(key) || {};

      map.set(key, {
        ...existing,
        label: value?.name || existing.label, // ✅ safe fallback
        testValue: formatMetricValue(value?.value),
        testColor: value?.color,
      });
    });

    return Array.from(map.values());
  }, [metricesTrain, metricesTest]);
  console.log(analyzersData);
  const metaItems = isExplainability
    ? [
        {
          label: 'Model Type',
          value:
            analyzersData?.metadata?.model_type || 'N/A',
          icon: 'mdi:robot-outline',
        },
        {
          label: 'Evaluation Date',
          value: formatDate(analyzersData?.computed_at),
          icon: 'mdi:calendar-outline',
        },
        {
          label: 'Target Column',
          value:
            analyzersData?.metadata?.target_column || 'N/A',
          icon: 'mdi:cube-outline',
        },
        {
          label: 'Method',
          value: analyzersData?.computation_method || 'N/A',
          icon: 'mdi:chart-line',
        },
        {
          label: 'Reference Samples',
          value:
            analyzersData?.metadata?.reference_samples ||
            'N/A',
          icon: 'mdi:database-outline',
        },
        {
          label: 'Current Samples',
          value:
            analyzersData?.metadata?.current_samples ||
            'N/A',
          icon: 'mdi:database-outline',
        },
      ]
    : isBiasLens && meta
      ? [
          {
            label: 'Target Column',
            value: meta.target_column || 'N/A',
            icon: 'mdi:cube-outline',
          },
          {
            label: 'Sensitive Feature',
            value: meta.sensitive_feature || 'N/A',
            icon: 'mdi:shield-alert-outline',
          },
          {
            label: 'Evaluated Date',
            value: formatDate(meta.evaluated),
            icon: 'mdi:calendar-check-outline',
          },
          {
            label: 'Reference Samples',
            value:
              meta.train_samples ||
              meta.reference_samples ||
              'N/A',
            icon: 'mdi:database-outline',
          },
          {
            label: 'Current Samples',
            value:
              meta.test_samples ||
              meta.current_samples ||
              'N/A',
            icon: 'mdi:database-outline',
          },
          {
            label: 'Protected Groups',
            value:
              meta.protected_groups?.join(', ') || 'N/A',
            icon: 'mdi:account-group-outline',
          },
        ]
      : isPerformance && meta
        ? [
            {
              label: 'Target Column',
              value: meta.target_column || 'N/A',
              icon: 'mdi:cube-outline',
            },

            {
              label: 'Evaluation Date',
              value: formatDate(meta.evaluated_date),
              icon: 'mdi:calendar-check-outline',
            },

            {
              label: 'Model Type',
              value: analyzersData.model_type || 'N/A',
              icon: 'mdi:folder-outline',
            },
            {
              label: 'Reference Samples',
              value:
                meta.train_samples ||
                meta.reference_samples ||
                'N/A',
              icon: 'mdi:database-outline',
            },
            {
              label: 'Current Samples',
              value:
                meta.test_samples ||
                meta.current_samples ||
                'N/A',
              icon: 'mdi:database-outline',
            },
          ]
        : [];
  const overfittingPercent = Number(
    (
      (analyzersData?.metrics?.overfitting_score ?? 0) * 100
    ).toFixed(2),
  );
  return (
    <AppCard>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'self-start',
          justifyContent: 'space-between',
          mb: '16px',
          borderBottom: '1px solid #f2f2f2',
          pb: '22px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <AiIcon>
            <Icon
              icon={
                (isExplainability &&
                  'mdi:lightbulb-on-outline') ||
                (isBiasLens && 'ri:scales-line') ||
                (isPerformance &&
                  'mdi:chart-line-variant') ||
                'mdi:chart-line'
              }
              width="24"
              height="24"
            />
          </AiIcon>
          <TitleBox>
            <Typography component="h3">
              {(isExplainability &&
                'Explainability Studio') ||
                (isBiasLens && 'BiasLens Analyzer') ||
                (isPerformance && 'Performance Oversight')}
            </Typography>
            <Typography component="span">
              {(isExplainability &&
                `Feature importance and model interpretation insights using ${analyzersData?.computation_method || 'SHAP'}`) ||
                (isBiasLens &&
                  'Analyze model predictions for demographic and protected attribute bias') ||
                (isPerformance &&
                  'Monitor data and concept drift in model inputs and outputs')}
            </Typography>
          </TitleBox>
        </Box>
      </Box>

      {/* Key Metrics - Conditional rendering handled inside KeyMetrics component */}
      <Box sx={{ mb: '20px' }}>
        <KeyMetrics
          analyzersData={analyzersData}
          evaluation_type={evaluation_type}
        />
      </Box>

      {/* Outcome Distribution by Group (BiasLens only) */}
      {!isExplainability &&
        analyzersData?.group_performance && (
          <Box sx={{ mb: '20px' }}>
            <GroupPerformanceTable
              groupPerformance={
                analyzersData.group_performance
              }
            />
          </Box>
        )}

      {/* Performance Metric Breakdown - Performance Oversight Analyzer Only */}
      {isPerformance && (
        <>
          <Typography fontSize={20} fontWeight={600}>
            Performance Metrics
          </Typography>
          <Typography fontSize={14} mb={1} color="#a5a5a5">
            Reference vs Current comparison with thresold
            indicators
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr', // mobile: 1 per row
                sm: 'repeat(2, 1fr)', // tablet: 2 per row
                md: 'repeat(3, 1fr)', // desktop: 3 per row
                lg: 'repeat(3, 1fr)', // large desktop: 4 per row
                xl: 'repeat(5, 1fr)', // extra large: 5 per row
              },
              gap: 2,
              mb: 2,
            }}
          >
            {combinedMetrics
              .filter((item) => item.label) // 👈 key/label null hai to remove
              .map((item) => {
                return (
                  <AppCard key={item.label} sx={{ mb: 2 }}>
                    <Typography
                      sx={{
                        textTransform: 'capitalize',
                        mb: 1,
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      {item.label}
                    </Typography>

                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '20px',
                        justifyContent: 'center',
                      }}
                    >
                      <AppCard>
                        <Typography
                          fontWeight={500}
                          textAlign="center"
                          fontSize={14}
                        >
                          Reference
                        </Typography>
                        <Typography
                          fontSize={20}
                          fontWeight={600}
                          textAlign="center"
                          color={item.trainColor}
                        >
                          {item.trainValue}
                        </Typography>
                      </AppCard>

                      <AppCard>
                        <Typography
                          fontWeight={500}
                          fontSize={14}
                          textAlign="center"
                        >
                          Current
                        </Typography>
                        <Typography
                          fontSize={20}
                          fontWeight={600}
                          textAlign="center"
                          color={item.testColor}
                        >
                          {item.testValue}
                        </Typography>
                      </AppCard>
                    </Box>
                  </AppCard>
                );
              })}
          </Box>
        </>
      )}
      {isPerformance && (
        <AppCard
          sx={{
            mb: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box>
            <Typography textAlign="center" fontWeight={600}>
              Overfitting Score
            </Typography>
            <GaugeChart
              value={overfittingPercent}
              label="Percent"
              color="#00C48C"
            />
          </Box>
        </AppCard>
      )}

      {/* LLM Analysis - Dynamically rendered for all analyzers when data is available */}
      {interpretationData && (
        <Box sx={{ mb: '20px' }}>
          <Typography
            sx={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#0f172a',
              mb: 1,
            }}
          >
            Model Interpretation Insights
          </Typography>

          <AppCard
            sx={{
              backgroundColor: '#fef9e7',
              border: '1px solid #f4e4c1',
              padding: '20px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                gap: 1.5,
                flexDirection: 'column',
              }}
            >
              {/* What This Means */}
              {interpretationData.what_this_means && (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Icon
                    icon="mdi:information-outline"
                    width="20"
                    height="20"
                    style={{
                      color: '#d97706',
                      marginTop: '2px',
                      flexShrink: 0,
                    }}
                  />
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#0f172a',
                        mb: 0.5,
                      }}
                    >
                      What This Means
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        color: '#475569',
                        lineHeight: 1.6,
                      }}
                    >
                      {interpretationData.what_this_means}
                    </Typography>
                  </Box>
                </Box>
              )}

              {/* Why It Matters */}
              {interpretationData.why_it_matters && (
                <Box
                  sx={{ display: 'flex', gap: 1, mt: 1.5 }}
                >
                  <Box
                    sx={{ width: '20px', flexShrink: 0 }}
                  />
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#0f172a',
                        mb: 0.5,
                      }}
                    >
                      Why It Matters
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        color: '#475569',
                        lineHeight: 1.6,
                      }}
                    >
                      {interpretationData.why_it_matters}
                    </Typography>
                  </Box>
                </Box>
              )}

              {/* Risk Signal */}
              {interpretationData.risk_signal && (
                <Box
                  sx={{ display: 'flex', gap: 1, mt: 1.5 }}
                >
                  <Box
                    sx={{ width: '20px', flexShrink: 0 }}
                  />
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#0f172a',
                        mb: 0.5,
                      }}
                    >
                      Risk Signal
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '14px',
                        color: '#475569',
                        lineHeight: 1.6,
                      }}
                    >
                      {interpretationData.risk_signal}
                    </Typography>
                  </Box>
                </Box>
              )}
            </Box>
          </AppCard>
        </Box>
      )}

      {/* Metadata Section - Conditional rendering based on analyzer type */}
      {metaItems.length > 0 && (
        <MetaInfoRow items={metaItems} />
      )}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 2,
          mt: 2,
          pt: 2,
          borderTop: '1px solid #f2f2f2',
        }}
      >
        <AppButton
          title="View Detailed Analysis"
          onClick={() => router.push('/raia-monitoring/')}
          customStyles={{
            padding: '8px 18px',
            fontSize: '14px',
          }}
        />
      </Box>
    </AppCard>
  );
}

export default GraphAnalyzer;

const AiIcon = styled(Box)({
  background: '#ff66c6',
  borderRadius: '.75rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  width: '3rem',
  height: '3rem',
});
const TitleBox = styled(Box)({
  '& h3': {
    color: '#0f172a',
    fontWeight: 500,
  },
  '& span': {
    color: '#64748b',
    fontSize: '12px',
  },
});
