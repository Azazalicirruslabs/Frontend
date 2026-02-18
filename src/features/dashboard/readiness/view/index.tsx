/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { ReadinessCard } from '@/components/ai-card/readiness-card';
import AppBreadcrumb from '@/components/ui/breadcrumb/breadcrumb';
import PageHeading from '@/components/ui/heading/heading';
import { useGetDiscoverAssetsMutation } from '@/store/dashboard/discover-api-slice';
import {
  useGetAgenticReadinessProjectsMutation,
  useGetReadinessProjectsMutation,
} from '@/store/dashboard/readiness-api-slice';
import { Icon } from '@iconify/react';
import {
  Box,
  CircularProgress,
  MenuItem,
  Select,
  styled,
  Typography,
} from '@mui/material';
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

const breadcrumb = [
  { label: '', href: '/dashboard' },
  { label: 'Readiness' },
];

const statusOptions = [
  { value: 'all', label: 'All Statuses' },
  { value: 'ready', label: 'Ready' },
  { value: 'needs-attention', label: 'Needs Attention' },
  { value: 'not-ready', label: 'Not Ready' },
];

export default function ReadinessPageView() {
  const [selectedStatus, setSelectedStatus] =
    useState('all');

  const [
    getDiscoverAssets,
    { data: discoverDataList, isLoading: isSearching },
  ] = useGetDiscoverAssetsMutation();
  const [
    getReadinessProjects,
    {
      data: ReadinessProjectList,
      isLoading: ReadinessIsSuccess,
    },
  ] = useGetReadinessProjectsMutation();
  const [
    getAgenticReadiness,
    {
      data: AgenticReadinessProjectList,
      isLoading: AgenticReadinessIsLoading,
    },
  ] = useGetAgenticReadinessProjectsMutation();
  const fetchDiscoverAssets = useCallback(() => {
    getDiscoverAssets({
      limit: 15,
    });
  }, [getDiscoverAssets]);

  useEffect(() => {
    fetchDiscoverAssets();
  }, [fetchDiscoverAssets]);
  const discoverList = discoverDataList?.data ?? [];
  const mlReadinessProjects =
    ReadinessProjectList?.projects ?? [];
  const agenticReadinessProjectsRaw =
    AgenticReadinessProjectList?.projects ?? [];

  // Transform agentic readiness data to match ReadinessCard expected format
  const agenticReadinessProjects =
    agenticReadinessProjectsRaw.map((item: any) => ({
      ...item,
      overall_performance_score:
        item.performance_score || 0,
      overall_quality_score: item.quality_score || 0,
      overall_safety_score: item.safety_score || 0,
      model_type: 'Agentic',
    }));

  const readinessProjects = [
    ...mlReadinessProjects,
    ...agenticReadinessProjects,
  ];
  const registerIds = useMemo(
    () =>
      discoverList
        .map((item: any) => item.registration_id)
        .filter(Boolean),
    [discoverList],
  );
  useEffect(() => {
    if (!registerIds.length) return;

    // Fetch ML readiness projects
    getReadinessProjects({
      register_id: registerIds,
      evaluation_type: 'Readiness',
    });

    // Fetch agentic readiness projects
    getAgenticReadiness({
      register_id: registerIds,
      evaluation_type: 'Agentic Readiness',
    });
  }, [
    registerIds,
    getReadinessProjects,
    getAgenticReadiness,
  ]);

  const statusMap: Record<string, string> = {
    ready: 'READY',
    'needs-attention': 'NEEDS_ATTENTION',
    'not-ready': 'NOT_READY',
  };
  const filteredReadinessProjects = useMemo(() => {
    if (selectedStatus === 'all') {
      return readinessProjects;
    }

    const backendStatus = statusMap[selectedStatus];

    return readinessProjects.filter(
      (item: any) =>
        item.overall_readiness_status === backendStatus,
    );
  }, [readinessProjects, selectedStatus]);
  return (
    <>
      <AppBreadcrumb items={breadcrumb} />
      <PageHeading
        title="Deployment Readiness Overview"
        subtitle="Review deployment readiness status for assessed AI assets"
      />

      <HeaderBox>
        <Typography
          component="h5"
          sx={{
            fontSize: '16px',
            fontWeight: 600,
            color: '#0f172a',
            margin: 0,
          }}
        >
          Readiness Assessment Results
        </Typography>
        <StyledSelect
          value={selectedStatus}
          onChange={(e) =>
            setSelectedStatus(e.target.value as string)
          }
          IconComponent={(props) => (
            <Icon icon="mdi:chevron-down" {...props} />
          )}
        >
          {statusOptions.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
            >
              {option.label}
            </MenuItem>
          ))}
        </StyledSelect>
      </HeaderBox>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {isSearching ||
        ReadinessIsSuccess ||
        AgenticReadinessIsLoading ? (
          <CircularProgress />
        ) : filteredReadinessProjects.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
            textAlign="center"
            sx={{ py: 4 }}
          >
            No Readiness found
          </Typography>
        ) : (
          filteredReadinessProjects.map((item: any) => {
            const url =
              item.asset_type === 'Agentic AI'
                ? `/dashboard/readiness/agentic-ai-result/${item.project_id}`
                : `/dashboard/readiness/result/${item.project_id}`;
            return (
              <ReadinessCard
                key={item.assessment_id}
                data={item}
                url={url}
              />
            );
          })
        )}
      </Box>
    </>
  );
}

const HeaderBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '24px',
  paddingTop: '8px',
});

const StyledSelect = styled(Select)({
  minWidth: '180px',
  height: '40px',
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  fontSize: '14px',
  color: '#475569',
  '& .MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
  '&:hover': {
    borderColor: '#cbd5e1',
  },
  '&.Mui-focused': {
    borderColor: '#8D52FC',
    boxShadow: '0 0 0 3px rgba(141, 82, 252, 0.1)',
  },
  '& .MuiSelect-select': {
    padding: '8px 12px',
  },
});
