/* eslint-disable prettier/prettier */
'use client';

import PageHeading from '@/components/ui/heading/heading';
import { useGetDiscoverAssetsMutation } from '@/store/dashboard/discover-api-slice';
import { useLazyGetAgenticReadinessQuery } from '@/store/dashboard/readiness-api-slice';
import {
  formatDate,
  formatStatusLabel,
} from '@/utils/helpers';
import { Icon } from '@iconify/react';
import {
  Box,
  CircularProgress,
  styled,
  Typography,
} from '@mui/material';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo } from 'react';
import AssetInfoSection from '../../result/view/assets/asset-info-section';
import ResponsibleAIScorecard from '../../result/view/assets/responsible-ai-scorecard';
import AgenticDimensionBreakdown from './assets/agentic-dimension-breakdown';
import AgenticGapsSection from './assets/agentic-gaps-section';

const getMetricColor = (value: number): string => {
  if (value >= 80) return '#10b981'; // green
  if (value >= 50) return '#f59e0b'; // orange
  return '#ef4444'; // red
};

const getSeverityColor = (severity: string): string => {
  switch (severity?.toUpperCase()) {
    case 'BREACH':
      return '#ef4444';
    case 'WARNING':
      return '#f59e0b';
    case 'ACCEPTABLE':
      return '#10b981';
    default:
      return '#64748b';
  }
};

export default function AgenticReadinessResultView() {
  const params = useParams();
  const router = useRouter();
  const assesId = params?.id as string;
  const [getDiscoverAssets, { data: discoverDataList }] =
    useGetDiscoverAssetsMutation();
  const [
    getAgenticReadiness,
    {
      data: ReadinessData,
      isLoading: isReadinessLoading,
      isSuccess: isReadinessSuccess,
    },
  ] = useLazyGetAgenticReadinessQuery();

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
    registration_id,
    lifecycle_state,
  } = discoverDataList?.data?.[0] ?? {};

  useEffect(() => {
    fetchDiscoverAssets();
  }, [fetchDiscoverAssets]);

  useEffect(() => {
    if (!registration_id) return;

    getAgenticReadiness({
      discover_id: Number(registration_id),
      evaluation_type: 'Agentic',
    });
  }, [registration_id, getAgenticReadiness]);

  // Map scorecard data for dimension breakdown
  const scorecardData = useMemo(() => {
    if (!ReadinessData?.scorecard) return [];
    return ReadinessData.scorecard.map((item) => ({
      dimension: item.dimension,
      score: item.score_pct,
      target: item.target_pct,
      gap:
        item.target_pct - item.score_pct > 0
          ? item.target_pct - item.score_pct
          : 0,
    }));
  }, [ReadinessData?.scorecard]);

  // Map scorecard for radar chart
  const radarData = useMemo(() => {
    if (!ReadinessData?.scorecard) return [];
    return ReadinessData.scorecard.map((item) => ({
      metric: item.dimension,
      value: item.score_pct,
      fullMark: item.target_pct,
    }));
  }, [ReadinessData?.scorecard]);

  // Map gaps from API response
  const gaps = useMemo(() => {
    if (!ReadinessData?.gaps) return [];

    return ReadinessData.gaps.map((gap) => ({
      title: gap.title,
      description: gap.gaps_positives || '',
      statement: gap.description,
      recommendation: gap.actions || '',
      icon: gap.title.toLowerCase().includes('performance')
        ? 'mdi:speedometer'
        : gap.title.toLowerCase().includes('quality')
          ? 'mdi:star-outline'
          : 'mdi:shield-outline',
      priority: gap.severity,
      color: getSeverityColor(gap.severity),
    }));
  }, [ReadinessData?.gaps]);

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
          Run an agentic readiness evaluation to view
          assessment results.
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
        <PageHeading
          title="Agentic AI Readiness Review"
          subtitle="Consolidated view of agentic AI assessment findings and recommendations"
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
        icon="mdi:robot-outline"
        title={asset_name || 'N/A'}
        version={version || 'N/A'}
        team={owner_team || 'N/A'}
        deployedDate={formatDate(created_at)}
        status={formatStatusLabel('Agentic')}
        lifecycle_state={lifecycle_state}
      />

      {/* Safety Override Warning */}
      {ReadinessData?.safety_override && (
        <OverrideWarning>
          <Icon icon="mdi:alert" width="20" height="20" />
          <Typography fontSize={14}>
            {ReadinessData.override_reason}
          </Typography>
        </OverrideWarning>
      )}

      <ContentGrid>
        <ResponsibleAIScorecard
          radarData={radarData}
          overAllScore={ReadinessData?.overall_score ?? 0}
          status={ReadinessData?.status_label ?? 'N/A'}
        />
        <AgenticDimensionBreakdown
          scorecard={scorecardData}
          getMetricColor={getMetricColor}
        />
      </ContentGrid>

      <AgenticGapsSection gaps={gaps} />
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

const OverrideWarning = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '12px 16px',
  backgroundColor: '#fef2f2',
  border: '1px solid #fecaca',
  borderRadius: '8px',
  marginBottom: '24px',
  color: '#dc2626',
});
