/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import AppModal from '@/components/custom-model/custom-model';
import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import { useSnackBar } from '@/hooks/useSnackBar';
import {
  useAnalyzeExplainabilityMutation,
  useAnalyzeFairnessMutation,
  useAnalyzePerformanceSummaryMutation,
  useGetLastEvolutionMutation,
} from '@/store/dashboard/evaluation-api-slice';
import { setAnalyzingData } from '@/store/dashboard/slice/dashboard.slice';
import { Icon } from '@iconify/react';
import { Box, styled, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import MetricsAndThresholds from './metrics-selection';
type ModelType =
  | 'ML Model'
  | 'LLM API'
  | 'Agentic AI'
  | 'Development'
  | 'Not Deployed'
  | 'Staging';
type ModelLabelProps = {
  modelType: ModelType;
};
type ModelCardProps = {
  data: {
    id: string; // 👈 yahin fix hai
    title: string;
    description: string;
    icon: string;
    selectable: boolean;
    analyzer?: string;
    actions?: {
      configure?: boolean;
      run?: boolean;
    };
  };
  metricsPayload: any;
  setMetricsPayload: React.Dispatch<
    React.SetStateAction<any>
  >;
  asset_name?: string;
  filesDataLength?: number;
  analysis_type?: string;
  showActions?: boolean;
  checked?: boolean;
  onSelect?: (checked: boolean, item: any) => void;
  registration_id?: string;
};

export const ModelCard = ({
  data,
  metricsPayload,
  setMetricsPayload,
  asset_name,
  filesDataLength,
  analysis_type,
  showActions,
  registration_id,
}: ModelCardProps) => {
  const router = useRouter();

  const { showSnackbar } = useSnackBar();
  const [metricesModel, setMetricesModel] = useState(false);
  const [selectedMetric, setSelectedMetric] =
    useState<string>('shap');
  const [anaLysisData, setAnaLysisData] = useState({
    analysis_type: analysis_type,
    project_id: asset_name,
  });

  const dispatch = useDispatch();
  const [
    analyzeFairness,
    { isLoading: isFairnessLoading },
  ] = useAnalyzeFairnessMutation();
  const [
    analyzeExplainability,
    { isLoading: isExplainabilityLoading },
  ] = useAnalyzeExplainabilityMutation();

  const [
    analyzePerformanceSummary,
    { isLoading: isPerformanceAnalyze },
  ] = useAnalyzePerformanceSummaryMutation();
  const [
    getLastEvaluationData,
    { isLoading: IsLastEvaluationLoading },
  ] = useGetLastEvolutionMutation();
  // Combine loading states
  const isLoading =
    isFairnessLoading ||
    isExplainabilityLoading ||
    isPerformanceAnalyze;
  const handleConfiguration = async () => {
    try {
      if (data?.id === 'bais-lens') {
        const {
          feature_importance,
          feature_importance_method,
          ref_dataset,
          cur_dataset,
          model,
          regression_thresholds,
          classification_thresholds,
          train_dataset_url,
          test_dataset_url,
          averaging_strategy,
          model_type,
          regression_metric_selection,
          classification_metric_selection,
          ...finalPayload
        } = metricsPayload as any;
        const payload = {
          ...finalPayload,
          evaluation_type: 'BiasLens',
        };
        const response =
          await analyzeFairness(payload).unwrap();

        // Store fairness response in Redux with type identifier
        dispatch(
          setAnalyzingData({
            anaLysisData: response,
            evaluation_type: 'BiasLens',
          }),
        );
      }

      if (data?.id === 'explainability-ai') {
        const {
          sensitive_feature,
          metric_selection,
          reference_url,
          current_url,
          model_url,
          feature_importance_method,
          regression_thresholds,
          classification_thresholds,
          train_dataset_url,
          test_dataset_url,
          averaging_strategy,
          model_type,
          regression_metric_selection,
          classification_metric_selection,

          ...finalPayload
        } = metricsPayload as any;
        const payload = {
          ...finalPayload,
          feature_importance_method: selectedMetric,
          evaluation_type: 'Explainability',
        };
        const response =
          await analyzeExplainability(payload).unwrap();

        // Store explainability response in Redux with type identifier
        dispatch(
          setAnalyzingData({
            anaLysisData: response,
            evaluation_type: 'Explainability',
            computation_method:
              selectedMetric.toUpperCase(),
          }),
        );

        // Store explainability response in Redux
      }
      if (data?.id === 'performance-ai') {
        const {
          sensitive_feature,
          metric_selection,
          reference_url,
          current_url,
          cur_dataset,
          ref_dataset,
          model,
          feature_importance,
          feature_importance_method,
          thresholds,

          ...finalPayload
        } = metricsPayload as any;

        const metricSelections = buildMetricSelection(
          metricsPayload.model_type,
          metricsPayload.regression_metric_selection,
          metricsPayload.classification_metric_selection,
        );

        const payload = {
          ...finalPayload,
          ...metricSelections,
          evaluation_type: 'Performance',
        };
        const response =
          await analyzePerformanceSummary(payload).unwrap();

        // Store performance response in Redux with type identifier
        dispatch(
          setAnalyzingData({
            anaLysisData: response,
            evaluation_type: 'Performance',
          }),
        );
      }
      setAnaLysisData({
        analysis_type: '',
        project_id: '',
      });
      setMetricsPayload({
        ref_dataset: '',
        cur_dataset: '',
        model: '',
        reference_url: '',
        current_url: '',
        model_url: '',
        target_column: '',
        sensitive_feature: '',
        feature_importance: true,
        feature_importance_method: '',
        metric_selection: {
          equal_opportunity: true,
          disparate_impact: true,
          statistical_parity: false,
          equalized_odds: true,
        },
        thresholds: {
          acceptable_threshold: 0,
          warning_threshold: 0,
          breach_threshold: 0,
        },
        train_dataset_url: '',
        test_dataset_url: '',

        model_type: '',
        averaging_strategy: '',
        regression_thresholds: {
          mae: {
            acceptable: 0,
            good: 0,
          },
          mse: {
            acceptable: 0,
            good: 0,
          },
          r_squared: {
            acceptable: 0,
            good: 0,
          },
          rmse: {
            acceptable: 0,
            good: 0,
          },
        },
        classification_thresholds: {
          accuracy: {
            acceptable: 0,
            good: 0,
          },
          f1_score: {
            acceptable: 0,
            good: 0,
          },
          precision: {
            acceptable: 0,
            good: 0,
          },
          recall: {
            acceptable: 0,
            good: 0,
          },
          roc_auc: {
            acceptable: 0,
            good: 0,
          },
        },
      });
      router.push(`/dashboard/assess/result/${asset_name}`);
    } catch (err: any) {
      showSnackbar(
        typeof err?.data?.detail === 'string'
          ? err.data.detail
          : err?.data?.detail?.[0]?.msg ||
              'Fairness analysis failed',
        'error',
      );
    }
  };
  const CloseMetricsModel = () => {
    setMetricesModel(false);
    setMetricsPayload((prev: any) => ({
      ...prev,
      thresholds: {
        acceptable_threshold: 0,
        warning_threshold: 0,
        breach_threshold: 0,
      },
    }));
  };
  const buildMetricSelection = (
    modelType: string,
    regressionMetrics: typeof metricsPayload.regression_metric_selection,
    classificationMetrics: typeof metricsPayload.classification_metric_selection,
  ) => {
    const resetToFalse = <
      T extends Record<string, boolean>,
    >(
      obj: T,
    ): T => {
      return Object.fromEntries(
        Object.keys(obj).map((key) => [key, false]),
      ) as T;
    };

    if (modelType === 'Regression') {
      return {
        regression_metric_selection: {
          ...regressionMetrics, // preserve state values
        },
        classification_metric_selection: resetToFalse(
          classificationMetrics,
        ),
      };
    }

    return {
      regression_metric_selection: resetToFalse(
        regressionMetrics,
      ),
      classification_metric_selection: {
        ...classificationMetrics, // preserve state values
      },
    };
  };

  const handleLastEvaluation = async (id: string) => {
    let evaluationTypeForApi = '';
    let evaluationTypeForStore = '';

    if (id === 'bais-lens') {
      evaluationTypeForApi = 'BiasLens';
      evaluationTypeForStore = 'BiasLens';
    } else if (id === 'performance-ai') {
      evaluationTypeForApi = 'Performance';
      evaluationTypeForStore = 'Performance';
    } else if (id === 'explainability-ai') {
      evaluationTypeForApi = 'Explainability';
      evaluationTypeForStore = 'Explainability';
    } else {
      return;
    }

    const response = await getLastEvaluationData({
      project_id: Number(registration_id),
      evaluation_type: evaluationTypeForApi,
    }).unwrap();
    router.push(`/dashboard/assess/result/${asset_name}`);
    dispatch(
      setAnalyzingData({
        anaLysisData:
          evaluationTypeForStore === 'BiasLens'
            ? response?.raw_response?.data
            : response?.raw_response,
        evaluation_type: evaluationTypeForStore,
      }),
    );
  };
  return (
    <AppCard
      sx={{
        position: 'relative',
        cursor: 'pointer',
        '& .card-actions': {
          opacity: 0,
          pointerEvents: 'none',
          transition: 'opacity 0.2s ease',
        },
        '&:hover': {
          boxShadow: '0 3px 12px rgba(0,0,0,0.2)',
        },
        '&:hover .card-actions': {
          opacity: 1,
          pointerEvents: 'auto',
        },
      }}
    >
      {/* <Checkbox
            checked={checked}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onSelect?.(e.target.checked, data)}
            sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 2,
            }}
        /> */}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'self-start',
          justifyContent: 'space-between',
          mb: '16px',
        }}
      >
        <Box sx={{ display: 'flex', gap: '12px' }}>
          <AiIcon>
            <Icon icon={data.icon} width="24" height="24" />
          </AiIcon>
          <TitleBox>
            <Typography
              component="h3"
              textTransform="capitalize"
            >
              {data.title}
            </Typography>
            <Typography component="span">
              {data.description}
            </Typography>
          </TitleBox>
        </Box>
        {showActions && (
          <Icon
            icon="duo-icons:check-circle"
            width="24"
            height="24"
            color="#22C55E"
          />
        )}
      </Box>

      <Footer sx={{ gap: '10px', justifyContent: 'end' }}>
        {showActions && (
          <AppButton
            title="Results"
            icon="f7:doc-text"
            onClick={() => {
              handleLastEvaluation(data.id);
            }}
            customStyles={{
              background: 'transparent',

              color: '#7A3FF2',
              padding: '8px 18px',
              border: '1px solid #7A3FF2',
              '&:hover': {
                color: '#7A3FF2',
                border: '1px solid #7A3FF2',
              },
            }}
          />
        )}

        <AppButton
          title="Run"
          icon="hugeicons:setting-07"
          onClick={() => {
            if (!filesDataLength || filesDataLength === 0) {
              showSnackbar(
                'Looks like no files are uploaded yet. Please upload files to configure.',
                'error',
              );
              return;
            }

            setMetricesModel(true);
          }}
          customStyles={{
            background: 'transparent',

            color: '#7A3FF2',
            padding: '8px 18px',
            border: '1px solid #7A3FF2',
            '&:hover': {
              color: '#7A3FF2',
              border: '1px solid #7A3FF2',
            },
          }}
        />

        <AppModal
          open={metricesModel}
          onClose={CloseMetricsModel}
          title={data.title}
          maxWidth={600}
        >
          <MetricsAndThresholds
            metricsPayload={metricsPayload}
            setMetricsPayload={setMetricsPayload}
            anaLysisData={anaLysisData}
            mainId={data?.id}
            selectedMetric={selectedMetric}
            setSelectedMetric={setSelectedMetric}
          />

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
              borderTop: '1px solid #e5e7eb',
              pt: 3,
            }}
          >
            <AppButton
              title="Cancel"
              variant="outlined"
              onClick={CloseMetricsModel}
              customStyles={{
                background: 'transparent',
                color: '#212121',
                padding: '8px 18px',
                '&:hover': {
                  color: '#7A3FF2',
                  border: '1px solid #7A3FF2',
                },
              }}
            />
            <AppButton
              title="Run"
              onClick={handleConfiguration}
              loading={isLoading}
              customStyles={{
                color: '#fff',
              }}
            />
          </Box>
        </AppModal>
      </Footer>
    </AppCard>
  );
};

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
const FooterBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
});
const FooterDot = styled('span', {
  shouldForwardProp: (prop) => prop !== 'modelType',
})<{ modelType: ModelType }>(({ modelType }) => ({
  width: '8px',
  height: '8px',
  borderRadius: '50%',
  display: 'block',
  background: '#e7e7e7ff',
}));
const ModelLabel = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'modelType',
})<ModelLabelProps>(({ modelType }) => {
  return {
    background: '#e7e7e7ff',
    borderRadius: '6px',
    fontSize: '12px',
    padding: '4px 8px',
    fontWeight: 500,
    width: 'fit-content',
  };
});
const Footer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderTop: '1px solid #f1f5f9',
  paddingTop: '16px',
  marginTop: '16px',
  '& .footerBox': {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    '& span': {
      borderRadius: '50%',
      color: '#6d28d9',
      padding: '5px',
      display: 'block',
      width: '8px',
      background: '#b283fda9',
    },
  },
});
const UrlBox = styled(Box)({
  '& h5': {
    color: '#475569',
    fontSize: '14px',
    fontWeight: 400,
    '& span': {
      fontWeight: 600,
    },
  },
  '& p': {
    fontSize: '12px',
    letterSpacing: '2px',
    color: '#475569',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
});
