/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { ModelLabel } from '@/components/ai-card/ai-card';
import AppModal from '@/components/custom-model/custom-model';
import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import PageHeading from '@/components/ui/heading/heading';
import { TabItem } from '@/components/ui/tabs/tabs';
import { useSnackBar } from '@/hooks/useSnackBar';
import { analyzersData } from '@/mockdata/ai-cards-data';
import { RAIA_READINESS } from '@/routes/path';
import { useGetDiscoverAssetsMutation } from '@/store/dashboard/discover-api-slice';
import {
  useGetLastEvolutionMutation,
  useLazyGetEvaluationFilesQuery,
  useUploadEvaluationFilesMutation,
} from '@/store/dashboard/evaluation-api-slice';
import { useEvaluateReadinessMutation } from '@/store/dashboard/readiness-api-slice';
import { FairnessAnalyzeRequest } from '@/types/api-types';
import { mapFilesToMetricsPayload } from '@/utils/helpers';
import styled from '@emotion/styled';
import { Icon } from '@iconify/react';
import {
  Box,
  CircularProgress,
  Typography,
} from '@mui/material';
import { useParams, useRouter } from 'next/navigation';
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useSelector } from 'react-redux';
import { ActionButton } from '../readiness/result/view';
import { AgenticConfig } from './assets/agentic-config';
import { ModelCard } from './assets/model-card';
import UploadFilesForm from './assets/upload-file-form';

const tabs: TabItem[] = [
  {
    label: 'Model Access',
    value: 'model_access',
    icon: 'solar:database-bold',
  },
  {
    label: 'Dataset Access',
    value: 'detaset_access',
    icon: 'material-symbols:cloud',
  },
];

export default function ConfigurationView() {
  const params = useParams();
  const assesId = params?.id as string;
  const router = useRouter();
  const [activeTab, setActiveTab] =
    useState('model_access');
  const [uploadModel, setUploadModel] = useState(false);
  const { showSnackbar } = useSnackBar();
  const [selectedEvaluators, setSelectedEvaluators] =
    useState<any[]>([]);
  const [evaluationStatus, setEvaluationStatus] = useState<
    Record<string, boolean>
  >({
    'performance-ai': false,
    'bais-lens': false,
    'explainability-ai': false,
  });
  const [getDiscoverAssets, { data: discoverDataList }] =
    useGetDiscoverAssetsMutation();
  const [uploadFiles, { isLoading: isUploading }] =
    useUploadEvaluationFilesMutation();
  const [
    fetchFiles,
    { data: filesData, isLoading: isFileLoading },
  ] = useLazyGetEvaluationFilesQuery();
  const [evaluateReadiness] =
    useEvaluateReadinessMutation();
  const [getLastEvolution] = useGetLastEvolutionMutation();

  // Get auth data at the top level
  const auth = useSelector((state: any) => state.auth);
  const userId = auth?.user?.user_id;
  const tenantId = auth?.user?.tenant_id;

  const fetchDiscoverAssets = useCallback(() => {
    getDiscoverAssets({
      registration_id: assesId,
    });
  }, [assesId, getDiscoverAssets]);
  const {
    asset_name,
    version,
    framework,
    registration_id,
    asset_type,
    analysis_type,
    BiasLens,
    Explainability,
    Performance,
  } = discoverDataList?.data?.[0] ?? {};
  const [metricsPayload, setMetricsPayload] =
    useState<FairnessAnalyzeRequest>({
      ref_dataset: '',
      cur_dataset: '',
      model: '',
      reference_url: '',
      current_url: '',
      model_url: '',
      target_column: '',
      sensitive_feature: '',
      feature_importance: true,
      feature_importance_method: 'shap',
      metric_selection: {
        equal_opportunity: true,
        disparate_impact: true,
        statistical_parity: true,
        equalized_odds: true,
      },
      thresholds: {
        acceptable_threshold: 80,
        warning_threshold: 60,
        breach_threshold: 40,
      },

      train_dataset_url: '',
      test_dataset_url: '',
      project_id: '',

      model_type: analysis_type || '',
      averaging_strategy: 'macro',
      regression_thresholds: {
        mae: {
          acceptable: 0.15, // Warning ~15%
          good: 0.1, // Strong model
        },
        mse: {
          acceptable: 0.1,
          good: 0.05,
        },
        r_squared: {
          acceptable: 0.65, // Below this = weak
          good: 0.85, // Production grade
        },
        rmse: {
          acceptable: 0.3,
          good: 0.2,
        },
      },
      classification_thresholds: {
        accuracy: {
          acceptable: 0.75, // Early stage
          good: 0.9, // Production
        },
        precision: {
          acceptable: 0.7,
          good: 0.85,
        },
        recall: {
          acceptable: 0.7,
          good: 0.9,
        },
        f1_score: {
          acceptable: 0.65,
          good: 0.85,
        },
        roc_auc: {
          acceptable: 0.75,
          good: 0.9,
        },
      },
      regression_metric_selection: {
        mae: true,
        mse: true,
        r_squared: true,
        rmse: true,
      },
      classification_metric_selection: {
        accuracy: true,
        f1_score: true,
        precision: true,
        recall: true,
        roc_auc: true,
      },
    });

  useEffect(() => {
    fetchDiscoverAssets();
  }, [fetchDiscoverAssets]);

  // Check if evaluations exist for each analyzer
  useEffect(() => {
    if (!registration_id) return;

    const checkEvaluationStatus = async () => {
      const analyzers = [
        { id: 'performance-ai', type: 'Performance' },
        { id: 'bais-lens', type: 'BiasLens' },
        { id: 'explainability-ai', type: 'Explainability' },
      ];

      const statusUpdates: Record<string, boolean> = {};

      for (const analyzer of analyzers) {
        try {
          await getLastEvolution({
            project_id: Number(registration_id),
            evaluation_type: analyzer.type,
          }).unwrap();
          statusUpdates[analyzer.id] = true;
        } catch {
          statusUpdates[analyzer.id] = false;
        }
      }

      setEvaluationStatus(statusUpdates);
    };

    checkEvaluationStatus();
  }, [registration_id, getLastEvolution]);

  const handleSelect = (checked: boolean, item: any) => {
    setSelectedEvaluators((prev) =>
      checked
        ? [...prev, item]
        : prev.filter((i) => i.id !== item.id),
    );
  };
  const CloseUploadModel = () => {
    setActiveTab('model_access');
    setUploadModel(false);
  };
  useEffect(() => {
    if (!asset_name || !analysis_type) return;

    const loadEvaluationFiles = async () => {
      try {
        const response = await fetchFiles({
          project_name: asset_name,
          analysis_type: analysis_type,
        }).unwrap();

        if (response?.files?.length) {
          mapFilesToMetricsPayload(
            response.files as any,
            setMetricsPayload,
          );
        }
      } catch (error) {
        console.error(
          'Failed to fetch evaluation files',
          error,
        );
      }
    };
    setMetricsPayload((prev) => ({
      ...prev,
      model_type: analysis_type,
      ...(registration_id && {
        project_id: registration_id,
      }),
    }));
    loadEvaluationFiles();
  }, [
    asset_name,
    analysis_type,
    registration_id,
    fetchFiles,
    isUploading,
  ]);
  const handleEvaluateReadiness = async () => {
    if (!registration_id) return;
    try {
      await evaluateReadiness({
        project_id: Number(registration_id),
        evaluation_type: 'Readiness',
      }).unwrap();
      router.push(
        `${RAIA_READINESS}/result/${registration_id}`,
      );
    } catch (err: any) {
      showSnackbar(err?.data?.detail, 'error');
    }
  };
  const analyzerButtonVisibilityMap = useMemo(
    () => ({
      'performance-ai': Boolean(Performance),
      'bais-lens': Boolean(BiasLens),
      'explainability-ai': Boolean(Explainability),
    }),
    [Performance, BiasLens, Explainability],
  );

  return (
    <Box sx={{ maxWidth: '100%', overflow: 'hidden' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: '24px',
          flexWrap: 'wrap',
          gap: 2,
          '& .heading-box': {
            mb: 0,
          },
        }}
      >
        <PageHeading
          title="Configure Evaluations"
          subtitle="Select and configure evaluators for this asset"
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
      <AppCard
        sx={{
          ...customStyles,
          border:
            '1px solid rgb(226 232 240 / var(--tw-border-opacity, 1)) ',
          mb: '20px',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <AiIcon>
            <Icon
              icon={
                asset_type === 'ML_Model'
                  ? 'iconoir:brain'
                  : asset_type === 'LLM_API'
                    ? 'proicons:comment'
                    : asset_type === 'Agentic AI'
                      ? 'mdi:robot-outline'
                      : 'iconoir:brain'
              }
              width="24"
              height="24"
            />
          </AiIcon>
          <Box>
            <Typography component="h5">
              {asset_name}
            </Typography>
            <Typography component="p">
              {version} • {framework}
            </Typography>
          </Box>
        </Box>

        <ModelLabel
          modelType={asset_type as string}
          sx={{ color: '#000 !important' }}
        >
          {asset_type}
        </ModelLabel>
      </AppCard>
      {/* Conditional Rendering based on Asset Type */}
      {asset_type === 'Agentic AI' ? (
        // Render Agentic Configuration
        <AgenticConfig
          registrationId={assesId}
          assetName={asset_name || ''}
          userId={userId}
          tenantId={tenantId}
        />
      ) : (
        // Render ML Model Configuration
        <>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2,
            }}
          >
            <Typography fontSize={20} fontWeight={600}>
              Evaluators
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                mb: 2,
              }}
            >
              {filesData?.files?.length && (
                <AppButton
                  title="Go to Readiness"
                  onClick={handleEvaluateReadiness}
                  icon="material-symbols-light:check-rounded"
                  customStyles={{
                    background: 'transparent',
                    border: '1px solid #7A3FF2',
                    padding: '6px 18px',
                    color: '#7A3FF2',
                    '&:hover': {
                      color: '#7A3FF2',
                      border: '1px solid #7A3FF2',
                    },
                  }}
                />
              )}

              <AppButton
                title="Upload Files"
                onClick={() => setUploadModel(true)}
                icon="material-symbols-light:upload"
                customStyles={{
                  color: '#fff',
                }}
              />
            </Box>
          </Box>

          <Typography fontSize={16} mb={1} fontWeight={600}>
            Uploaded Files
          </Typography>
          <Box
            sx={{
              borderBottom: '1px solid #f3f3f3ff',
              mb: '20px',
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr',
                md: 'repeat(3, 1fr)',
              },
              gap: '18px',
              maxWidth: '100%',
            }}
          >
            {isFileLoading ? (
              <CircularProgress size={20} />
            ) : filesData &&
              filesData?.files?.length > 0 ? (
              filesData.files.map((item, index) => (
                <AppCard
                  key={index}
                  sx={{
                    mb: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    minWidth: 0,
                  }}
                >
                  <Icon
                    icon="proicons:document"
                    width="30"
                    height="30"
                    style={{ flexShrink: 0 }}
                  />
                  <Typography
                    fontSize={14}
                    sx={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.file_name}
                  </Typography>
                </AppCard>
              ))
            ) : (
              <Typography mb={2} fontSize={14}>
                No files found
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr',
                md: 'repeat(2, 1fr)',
              },
              gap: '18px',
              maxWidth: '100%',
            }}
          >
            {analyzersData.map((analyzer) => {
              const isSelected = selectedEvaluators.some(
                (e: any) => e.id === analyzer.id,
              );
              return (
                <ModelCard
                  key={analyzer.id}
                  data={analyzer}
                  metricsPayload={metricsPayload}
                  setMetricsPayload={setMetricsPayload}
                  checked={isSelected}
                  onSelect={handleSelect}
                  asset_name={asset_name}
                  filesDataLength={filesData?.files?.length}
                  analysis_type={analysis_type}
                  showActions={
                    evaluationStatus[analyzer.id]
                  }
                  registration_id={registration_id}
                />
              );
            })}
          </Box>
          <AppModal
            open={uploadModel}
            onClose={CloseUploadModel}
            title="Upload Files"
          >
            <UploadFilesForm
              analyzer={analysis_type || ''}
              assetName={asset_name || ''}
              tabs={tabs}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onClose={CloseUploadModel}
              uploadFiles={uploadFiles}
              showSnackbar={showSnackbar}
              loading={isUploading}
              setMetricsPayload={setMetricsPayload}
            />
          </AppModal>
        </>
      )}
    </Box>
  );
}
const customStyles = {
  position: 'relative',
  cursor: 'pointer',
  '& h5': {
    color: '#0f172a',
    fontSize: '16px',
    fontWeight: 600,
    marginBottom: '4px',
  },
  '& p': {
    color: '#64748b',
    fontSize: '12px',
    fontWeight: 400,
    marginBottom: '0px',
  },
};
const AiIcon = styled(Box)({
  background: '#f1f5f9',
  borderRadius: '.75rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#64748b',
  width: '3rem',
  height: '3rem',
});
