/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prettier/prettier */
'use client';

import {
  formatDate,
  formatStatusLabel,
  getStatusReadiness,
} from '@/utils/helpers';
import { Icon } from '@iconify/react';
import { Box, styled, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { AppCard } from '../ui/card/app-card';

const getMetricColor = (value: number): string => {
  if (value >= 80) return '#10b981'; // green
  if (value >= 50) return '#f59e0b'; // orange
  return '#ef4444'; // red
};

export const ReadinessCard = ({ data, url }: any) => {
  const router = useRouter();
  return (
    <AppCard
      onClick={() => url && router.push(url)}
      sx={{
        padding: '24px',
        cursor: url ? 'pointer' : 'default',
        '&:hover': {
          boxShadow: url
            ? '0 4px 16px rgba(0,0,0,0.1)'
            : 'none',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          mb: '20px',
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
                data.asset_type === 'ML Model'
                  ? 'iconoir:brain'
                  : data.asset_type === 'LLM API'
                    ? 'proicons:comment'
                    : data.asset_type === 'Agentic AI'
                      ? 'mdi:robot-outline'
                      : 'iconoir:brain'
              }
              width="24"
              height="24"
            />
          </AiIcon>
          <TitleBox>
            <Typography
              component="h3"
              sx={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#0f172a',
                mb: '2px',
              }}
            >
              {data.asset_name}
            </Typography>
            <Typography
              component="span"
              sx={{ fontSize: '13px', color: '#64748b' }}
            >
              {data.version}
            </Typography>
          </TitleBox>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <Box
            sx={{
              background: getStatusReadiness(
                formatStatusLabel(
                  data.overall_readiness_status,
                ),
              ),
              padding: '6px',
              borderRadius: '6px',
              color: '#fff',
              fontSize: '12px',
            }}
          >
            {formatStatusLabel(
              data.overall_readiness_status,
            )}
          </Box>
          <Box
            sx={{
              background: getStatusReadiness(
                formatStatusLabel(data.model_type),
              ),
              padding: '6px',
              borderRadius: '6px',
              color: '#fff',
              fontSize: '12px',
              textAlign: 'center',
            }}
          >
            {formatStatusLabel(data.model_type)}
          </Box>
        </Box>
      </Box>

      <MetaInfo>
        <MetaItem>
          <Icon icon="lucide:user" width="16" height="16" />
          <span>{data.owner_team}</span>
        </MetaItem>
        {/* <MetaItem>
          <Icon
            icon="mdi:clipboard-text-outline"
            width="16"
            height="16"
          />
          <span>evaluations</span>
        </MetaItem> */}
        <MetaItem>
          <Icon
            icon="mdi:calendar-outline"
            width="16"
            height="16"
          />
          <span>
            Last assessed:{' '}
            {formatDate(data.last_assessed)}{' '}
          </span>
        </MetaItem>
      </MetaInfo>

      {data.asset_type === 'Agentic AI' ? (
        // Agentic AI Metrics: Performance, Quality, Safety
        <MetricsGrid columns={3}>
          <MetricItem>
            <MetricLabel>PERFORMANCE</MetricLabel>
            <MetricValue
              color={getMetricColor(
                data.overall_performance_score,
              )}
            >
              {data.overall_performance_score || 0}%
            </MetricValue>
          </MetricItem>
          <MetricItem>
            <MetricLabel>QUALITY</MetricLabel>
            <MetricValue
              color={getMetricColor(
                data.overall_quality_score,
              )}
            >
              {data.overall_quality_score || 0}%
            </MetricValue>
          </MetricItem>
          <MetricItem>
            <MetricLabel>SAFETY</MetricLabel>
            <MetricValue
              color={getMetricColor(
                data.overall_safety_score,
              )}
            >
              {data.overall_safety_score || 0}%
            </MetricValue>
          </MetricItem>
        </MetricsGrid>
      ) : (
        // ML Model Metrics: BiasLens, Explainability, Performance
        <MetricsGrid
          columns={data.model_type !== 'Regression' ? 3 : 2}
        >
          {data.model_type !== 'Regression' && (
            <MetricItem>
              <MetricLabel>BiasLens Analyzer</MetricLabel>
              <MetricValue
                color={getMetricColor(
                  data.overall_fairness_score,
                )}
              >
                {data.overall_fairness_score || 0}%
              </MetricValue>
            </MetricItem>
          )}
          <MetricItem>
            <MetricLabel>EXPLAINABILITY STUDIO</MetricLabel>
            <MetricValue
              color={getMetricColor(
                data.overall_explainability_score,
              )}
            >
              {data.overall_explainability_score || 0}%
            </MetricValue>
          </MetricItem>

          <MetricItem>
            <MetricLabel>PERFORMANCE OVERSIGHT</MetricLabel>
            <MetricValue
              color={getMetricColor(
                data.overall_performance_score,
              )}
            >
              {data.overall_performance_score || 0}%
            </MetricValue>
          </MetricItem>
        </MetricsGrid>
      )}
    </AppCard>
  );
};

const AiIcon = styled(Box)({
  background: '#f1f5f9',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#475569',
  width: '48px',
  height: '48px',
  flexShrink: 0,
});

const TitleBox = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
});

const MetaInfo = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '16px',
  marginBottom: '24px',
  paddingBottom: '20px',
  borderBottom: '1px solid #e2e8f0',
});

const MetaItem = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  color: '#64748b',
  fontSize: '13px',
  '& svg': {
    color: '#94a3b8',
  },
});

const MetricsGrid = styled(Box)<{ columns: number }>(
  ({ columns }) => ({
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: '16px',
    justifyContent: 'center',
  }),
);

const MetricItem = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '8px',
});

const MetricLabel = styled(Typography)({
  fontSize: '11px',
  fontWeight: 600,
  color: '#94a3b8',
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
});

const MetricValue = styled(Typography)<{ color: string }>(
  ({ color }) => ({
    fontSize: '22px',
    fontWeight: 700,
    color: color,
    lineHeight: 1,
  }),
);
