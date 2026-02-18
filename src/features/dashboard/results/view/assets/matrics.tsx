/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prettier/prettier */
'use client';
import HorizontalMetricBarChart from '@/components/charts/group-horizontal-chart';

import { Box, Typography } from '@mui/material';
import { AppCard } from '@/components/ui/card/app-card';
import { formatMetricValue } from '@/utils/helpers';

type MetricItem = {
  title: string;
  value: string | number;
  unit?: string;
  color?: string;
  status?: string;
};

type KeyMetricsProps = {
  analyzersData?: any;
  evaluation_type?: string;
};

// Helper function to get color based on status
const getStatusColor = (status: string): string => {
  switch (status?.toUpperCase()) {
    case 'BREACH':
      return '#ef4444'; // Red
    case 'WARNING':
      return '#f59e0b'; // Orange
    case 'ACCEPTABLE':
      return '#16a34a'; // Green
    default:
      return '#64748b'; // Default gray
  }
};

const KeyMetrics = ({
  analyzersData,
  evaluation_type,
}: KeyMetricsProps) => {
  const isExplainability =
    evaluation_type === 'Explainability';
  const fairnessMetrics: MetricItem[] = [];

  // For BiasLens/Fairness Analyzer
  if (!isExplainability && analyzersData?.metrics) {
    const metrics = analyzersData.metrics;
    if (metrics.disparate_impact) {
      fairnessMetrics.push({
        title: 'Disparate Impact',
        value:
          metrics.disparate_impact.ratio?.toFixed(4) ?? '-',
        unit: 'ratio',
        color: getStatusColor(
          metrics.disparate_impact.status,
        ),
        status: metrics.disparate_impact.status,
      });
    }
    if (metrics.statistical_parity) {
      fairnessMetrics.push({
        title: 'Statistical Parity',
        value: `${metrics.statistical_parity.percentage?.toFixed(2) ?? metrics.statistical_parity.parity_score?.toFixed(2) ?? '0'}%`,
        unit: '',
        color: getStatusColor(
          metrics.statistical_parity.status,
        ),
        status: metrics.statistical_parity.status,
      });
    }
    if (metrics.equal_opportunity) {
      fairnessMetrics.push({
        title: 'Equal Opportunity',
        value: `${metrics.equal_opportunity.percentage?.toFixed(2) ?? '0'}%`,
        unit: '',
        color: getStatusColor(
          metrics.equal_opportunity.status,
        ),
        status: metrics.equal_opportunity.status,
      });
    }
    if (metrics.equalized_odds) {
      fairnessMetrics.push({
        title: 'Equalized Odds',
        value: `${metrics.equalized_odds.percentage?.toFixed(2) ?? '0'}%`,
        unit: '',
        color: getStatusColor(
          metrics.equalized_odds.status,
        ),
        status: metrics.equalized_odds.status,
      });
    }
  }

  // Only display BiasLens metrics if metrics data is available
  if (
    !isExplainability &&
    (!analyzersData?.metrics || !fairnessMetrics.length)
  ) {
    return null;
  }

  // For Explainability Studio
  if (isExplainability) {
    const totalFeatures =
      analyzersData?.total_features ?? 0;
    const positiveImpact =
      analyzersData?.positive_impact_count ?? 0;
    const negativeImpact =
      analyzersData?.negative_impact_count ?? 0;
    return (
      <Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: '16px',
          }}
        >
          <AppCard
            sx={{ padding: '16px 18px', minWidth: '180px' }}
          >
            <Typography
              sx={{
                fontSize: '12px',
                color: '#64748b',
                fontWeight: 500,
                mb: 1,
              }}
            >
              TOTAL FEATURES
            </Typography>
            <Typography
              sx={{
                fontSize: '28px',
                fontWeight: 600,
                color: '#2563eb',
              }}
            >
              {totalFeatures}
            </Typography>
          </AppCard>
          <AppCard
            sx={{ padding: '16px 18px', minWidth: '180px' }}
          >
            <Typography
              sx={{
                fontSize: '12px',
                color: '#64748b',
                fontWeight: 500,
                mb: 1,
              }}
            >
              POSITIVE IMPACT
            </Typography>
            <Typography
              sx={{
                fontSize: '28px',
                fontWeight: 600,
                color: '#2563eb',
              }}
            >
              {positiveImpact}
            </Typography>
            <Typography
              sx={{ fontSize: '12px', color: '#64748b' }}
            >
              features
            </Typography>
          </AppCard>
          <AppCard
            sx={{ padding: '16px 18px', minWidth: '180px' }}
          >
            <Typography
              sx={{
                fontSize: '12px',
                color: '#64748b',
                fontWeight: 500,
                mb: 1,
              }}
            >
              NEGATIVE IMPACT
            </Typography>
            <Typography
              sx={{
                fontSize: '28px',
                fontWeight: 600,
                color: '#2563eb',
              }}
            >
              {negativeImpact}
            </Typography>
            <Typography
              sx={{ fontSize: '12px', color: '#64748b' }}
            >
              features
            </Typography>
          </AppCard>
        </Box>

        {/* Feature Importance Rankings chart for Explainability Studio only */}
        {analyzersData?.features && (
          <AppCard sx={{ mt: 3, p: 2 }}>
            <Typography
              sx={{
                fontSize: '14px',
                fontWeight: 600,
                mb: 2,
              }}
            >
              Feature Importance Rankings
            </Typography>
            <HorizontalMetricBarChart
              data={analyzersData.features.map(
                (f: {
                  name: any;
                  normalized_importance: number;
                  impact_direction: any;
                  color: string;
                }) => ({
                  label: f.name,
                  value: formatMetricValue(
                    f.normalized_importance,
                  ), // convert to percentage
                  status: f.impact_direction,
                  color: f.color, // 'positive' or 'negative'
                }),
              )}
              getBarColor={(item) => item.color}
            />
          </AppCard>
        )}
      </Box>
    );
  }

  // For BiasLens/Fairness Analyzer: Render metrics only once, no debug/fallback UI
  if (!isExplainability && fairnessMetrics.length > 0) {
    return (
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: '16px',
        }}
      >
        {fairnessMetrics.map((metric) => (
          <AppCard
            key={metric.title}
            sx={{ padding: '16px 18px', minWidth: '160px' }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: '12px',
                  color: '#64748b',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                }}
              >
                {metric.title}
              </Typography>
              {metric.status && (
                <Box
                  sx={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    backgroundColor:
                      metric.status?.toUpperCase() ===
                      'BREACH'
                        ? '#fee2e2'
                        : metric.status?.toUpperCase() ===
                            'WARNING'
                          ? '#fef3c7'
                          : '#d1fae5',
                    color: metric.color,
                  }}
                >
                  {metric.status}
                </Box>
              )}
            </Box>
            <Typography
              sx={{
                fontSize: '24px',
                fontWeight: 600,
                color: metric.color,
              }}
            >
              {metric.value}
              {metric.unit ? ` ${metric.unit}` : ''}
            </Typography>
          </AppCard>
        ))}
      </Box>
    );
  }

  return null;
};

export default KeyMetrics;

/* 🔹 Default metrics (can be overridden via props) */
const defaultMetrics: MetricItem[] = [
  {
    title: 'Disparate Impact',
    value: '0.82',
    unit: 'ratio',
    color: '#f59e0b',
  },
  {
    title: 'Statistical Parity',
    value: '12',
    unit: '%',
    color: '#f59e0b',
  },
  {
    title: 'Equalized Odds',
    value: '88',
    unit: '%',
    color: '#16a34a',
  },
  {
    title: 'Predictive Parity',
    value: '91',
    unit: '%',
    color: '#16a34a',
  },
];
