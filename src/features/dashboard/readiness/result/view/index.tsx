/* eslint-disable prettier/prettier */
'use client';

import { useMemo, useCallback, useEffect } from 'react';
import PageHeading from '@/components/ui/heading/heading';
import {
  Box,
  CircularProgress,
  styled,
  Typography,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { useParams, useRouter } from 'next/navigation';
import AssetInfoSection from './assets/asset-info-section';
import ResponsibleAIScorecard from './assets/responsible-ai-scorecard';
import DimensionBreakdown from './assets/dimension-breakdown';
import GapsSection from './assets/gaps-section';
import { useGetDiscoverAssetsMutation } from '@/store/dashboard/discover-api-slice';
import {
  formatDate,
  formatStatusLabel,
  formatToPercentage,
  getMetricColorByStatus,
  splitIntoSentences,
} from '@/utils/helpers';
import { useEvaluateReadinessMutation } from '@/store/dashboard/readiness-api-slice';

const getMetricColor = (value: number): string => {
  if (value >= 80) return '#10b981'; // green
  if (value >= 50) return '#f59e0b'; // orange
  return '#ef4444'; // red
};

export default function ReadinessResultView() {
  const params = useParams();
  const router = useRouter();
  const assesId = params?.id as string;
  const [getDiscoverAssets, { data: discoverDataList }] =
    useGetDiscoverAssetsMutation();
  const [
    evaluateReadiness,
    {
      data: ReadinessData,
      isLoading: isReadinessLoading,
      isSuccess: isReadinessSuccess,
    },
  ] = useEvaluateReadinessMutation();
  const fetchDiscoverAssets = useCallback(() => {
    getDiscoverAssets({
      registration_id: assesId,
    });
  }, [assesId, getDiscoverAssets]);
  const {
    asset_name,
    owner_team,
    created_at,
    version,
    asset_type,
    analysis_type,
    registration_id,
    lifecycle_state,
  } = discoverDataList?.data?.[0] ?? {};

  useEffect(() => {
    fetchDiscoverAssets();
  }, [fetchDiscoverAssets]);
  useEffect(() => {
    if (!registration_id) return;

    evaluateReadiness({
      project_id: Number(registration_id),
      evaluation_type: 'Readiness',
    });
  }, [registration_id]);

  const SliderData = useMemo(
    () => ({
      fairness: ReadinessData?.overall_fairness_score,

      explainability:
        ReadinessData?.overall_explainability_score,

      performance: ReadinessData?.overall_performance_score,

      drift: 0, // not coming from readiness API yet
    }),
    [
      ReadinessData?.overall_fairness_score,
      ReadinessData?.overall_explainability_score,
      ReadinessData?.overall_performance_score,
    ],
  );
  const radarData = useMemo(
    () => [
      {
        metric: 'BiasLens',
        value: formatToPercentage(
          ReadinessData?.overall_fairness_score,
        ),
        fullMark: 80,
      },
      {
        metric: 'Explainability',
        value: formatToPercentage(
          ReadinessData?.overall_explainability_score,
        ),
        fullMark: 60,
      },
      {
        metric: 'Performance',
        value: formatToPercentage(
          ReadinessData?.overall_performance_score,
        ),
        fullMark: 80,
      },
    ],
    [
      ReadinessData?.overall_fairness_score,
      ReadinessData?.overall_explainability_score,
      ReadinessData?.overall_performance_score,
    ],
  );

  const gaps = useMemo(() => {
    if (!ReadinessData) return [];

    const items = [];

    //
    if (analysis_type !== 'Regression') {
      items.push({
        title: 'BiasLens Analyzer',
        description: ReadinessData?.fairness_gaps || '',
        statement: ReadinessData?.fairness_analysis,
        recommendation:
          ReadinessData?.fairness_actions || '',
        icon: 'mdi:alert',
        priority: ReadinessData?.fairness_status,
        color: getMetricColorByStatus(
          ReadinessData?.fairness_status,
        ),
      });
    }

    items.push(
      {
        title: 'Explainability Studio',
        description:
          ReadinessData?.explainability_gaps || '',
        recommendation:
          ReadinessData?.explainability_actions || '',
        icon: 'mdi:alert',
        priority: ReadinessData?.explainability_status,
        color: getMetricColorByStatus(
          ReadinessData?.explainability_status,
        ),
      },
      {
        title: 'Performance Oversight',
        description: ReadinessData?.performance_gaps || '',
        recommendation:
          ReadinessData?.performance_actions || '',
        icon: 'mdi:alert',
        priority: ReadinessData?.performance_status,
        color: getMetricColorByStatus(
          ReadinessData?.performance_status,
        ),
      },
    );

    return items;
  }, [ReadinessData]);

  if (isReadinessLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '60vh',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }
  if (isReadinessSuccess && !ReadinessData) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          color: '#64748b',
        }}
      >
        <Typography fontSize={16} fontWeight={600}>
          No readiness found
        </Typography>
        <Typography fontSize={14} sx={{ mt: 1 }}>
          Run a readiness evaluation to view assessment
          results.
        </Typography>
      </Box>
    );
  }
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          mb: '24px',
          '& .heading-box': {
            mb: 0,
          },
        }}
      >
        {/* <AppBreadcrumb items={breadcrumb} /> */}
        {/* <ActionButtons> */}
        <PageHeading
          title="Readiness Review"
          subtitle="Consolidated view of assessment findings and recommendations"
        />
        <ActionButton onClick={() => router.back()}>
          <Icon
            icon="mdi:arrow-left"
            width="18"
            height="18"
          />
          <span>Back</span>
        </ActionButton>
      </Box>
      <AssetInfoSection
        icon={
          asset_type === 'ML_Model'
            ? 'iconoir:brain'
            : asset_type === 'LLM_API'
              ? 'proicons:comment'
              : asset_type === 'Agentic AI'
                ? 'mdi:robot-outline'
                : 'iconoir:brain'
        }
        title={asset_name || 'N/A'}
        version={version || 'N/A'}
        team={owner_team || 'N/A'}
        deployedDate={formatDate(created_at)}
        status={formatStatusLabel(analysis_type)}
        lifecycle_state={lifecycle_state}
      />

      <ContentGrid>
        <ResponsibleAIScorecard
          radarData={radarData}
          overAllScore={
            ReadinessData?.overall_readiness_score ?? 0
          }
          status={formatStatusLabel(
            ReadinessData?.overall_readiness_status,
          )}
        />
        <DimensionBreakdown
          metrics={SliderData}
          getMetricColor={getMetricColor}
          modelType={analysis_type || ''}
        />
      </ContentGrid>

      <GapsSection gaps={gaps} />
    </>
  );
}

export const ActionButton = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '8px 16px',
  border: '1px solid #e2e8f0',
  borderRadius: '6px',
  backgroundColor: '#ffffff',
  color: '#475569',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'all 0.2s',
  '&:hover': {
    backgroundColor: '#f8fafc',
    borderColor: '#cbd5e1',
  },
});

const ContentGrid = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '24px',
  marginBottom: '32px',
});
