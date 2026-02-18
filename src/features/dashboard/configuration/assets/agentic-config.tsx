/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import { useSnackBar } from '@/hooks/useSnackBar';
import {
  agenticAnalyzersData,
  getMetricsForSection,
} from '@/mockdata/ai-cards-data';
import { RAIA_READINESS } from '@/routes/path';
import {
  useConfirmFieldMappingsMutation,
  useEvaluateAgentMutation,
  useGetDiscoverAssetsMutation,
  useGetFieldMappingsMutation,
  useLazyGetAgenticResultsQuery,
  useStoreAgenticResultsMutation,
  useUploadAgentLogMutation,
} from '@/store/dashboard/discover-api-slice';
import {
  useLazyGetEvaluationFilesQuery,
  useUploadEvaluationFilesMutation,
} from '@/store/dashboard/evaluation-api-slice';
import {
  FieldMapping,
  FieldMappingResponse,
  LogUploadResponse,
} from '@/types/api-types';
import { Icon } from '@iconify/react';
import {
  Box,
  CircularProgress,
  Typography,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { AgenticEvaluatorCard } from './agentic-evaluator-card';
import { AgenticUploadModal } from './agentic-upload-modal';
import { PerformanceConfigModal } from './performance-config-modal';
import { QualityConfigModal } from './quality-config-modal';
import { SafetyConfigModal } from './safety-config-modal';

interface AgenticConfigProps {
  registrationId: string | number;
  assetName: string;
  userId?: number;
  tenantId?: number;
  isReeval?: boolean;
}

export const AgenticConfig = ({
  registrationId,
  assetName,
  userId,
  tenantId,
  isReeval = false,
}: AgenticConfigProps) => {
  const router = useRouter();
  const { showSnackbar } = useSnackBar();

  // API Hooks
  const [uploadLog, { isLoading: isUploading }] =
    useUploadAgentLogMutation();
  const [getFieldMappings] = useGetFieldMappingsMutation();
  const [confirmMappings] =
    useConfirmFieldMappingsMutation();
  const [evaluateAgent, { isLoading: isEvaluating }] =
    useEvaluateAgentMutation();
  const [storeResults, { isLoading: isStoring }] =
    useStoreAgenticResultsMutation();
  const [getDiscoverAssets, { data: discoverData }] =
    useGetDiscoverAssetsMutation();
  const [
    fetchPreviousResults,
    { isLoading: isLoadingPrevious, data: previousResults },
  ] = useLazyGetAgenticResultsQuery();
  const [uploadFiles, { isLoading: isUploadingToS3 }] =
    useUploadEvaluationFilesMutation();
  const [fetchS3Files] = useLazyGetEvaluationFilesQuery();

  // State
  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);
  const [uploadResponse, setUploadResponse] =
    useState<LogUploadResponse | null>(null);
  const [mappingResponse, setMappingResponse] =
    useState<FieldMappingResponse | null>(null);
  const [confirmedMappings, setConfirmedMappings] =
    useState<FieldMapping[]>([]);
  const [fileUrl, setFileUrl] = useState<string>('');
  const [existingS3File, setExistingS3File] = useState<{
    file_name: string;
    url: string;
  } | null>(null);
  const [isReusingFile, setIsReusingFile] = useState(false);
  const [hasExistingResults, setHasExistingResults] =
    useState(false);
  const [evaluatorConfigs, setEvaluatorConfigs] = useState<{
    performance: {
      enabled: boolean;
      configured: boolean;
      selectedMetrics: string[];
    };
    quality: {
      enabled: boolean;
      configured: boolean;
      selectedMetrics: string[];
      samplingRate: number;
      stakesLevel: 'low' | 'medium' | 'high' | 'critical';
    };
    safety: {
      enabled: boolean;
      configured: boolean;
      selectedMetrics: string[];
      samplingRate: number;
    };
  }>({
    performance: {
      enabled: false,
      configured: false,
      selectedMetrics: [],
    },
    quality: {
      enabled: false,
      configured: false,
      selectedMetrics: [],
      samplingRate: 10,
      stakesLevel: 'medium',
    },
    safety: {
      enabled: false,
      configured: false,
      selectedMetrics: [],
      samplingRate: 10,
    },
  });
  const [configuringEvaluator, setConfiguringEvaluator] =
    useState<string | null>(null);

  // Modal state
  const [uploadModalOpen, setUploadModalOpen] =
    useState(false);
  const [configModalOpen, setConfigModalOpen] =
    useState(false);
  const [evaluatorsWithResults, setEvaluatorsWithResults] =
    useState<{
      performance: boolean;
      quality: boolean;
      safety: boolean;
    }>({
      performance: false,
      quality: false,
      safety: false,
    });

  // Continuous loading state for the whole upload -> mapping flow
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  // Computed values
  const configuredCount = Object.values(
    evaluatorConfigs,
  ).filter((c) => c.enabled && c.configured).length;

  // Fetch asset details
  useEffect(() => {
    if (registrationId) {
      getDiscoverAssets({
        registration_id: Number(registrationId),
      });
    }
  }, [registrationId, getDiscoverAssets]);

  // Fetch previous results and S3 files
  useEffect(() => {
    if (!registrationId || !assetName) return;

    const loadPreviousData = async () => {
      console.log('🔍 Loading previous data for:', {
        registrationId,
        assetName,
      });

      try {
        // Fetch stored evaluation results
        const results = await fetchPreviousResults(
          String(registrationId),
        ).unwrap();
        console.log('📊 Previous results:', results);

        // Check if metrics exist and have actual data
        const hasPerformance =
          !!(results as any)?.performance_metrics &&
          Object.keys(
            (results as any)?.performance_metrics || {},
          ).length > 0;
        const hasQuality =
          !!(results as any)?.quality_metrics &&
          Object.keys(
            (results as any)?.quality_metrics || {},
          ).length > 0;
        const hasSafety =
          !!(results as any)?.safety_metrics &&
          Object.keys(
            (results as any)?.safety_metrics || {},
          ).length > 0;

        // Also check if status indicates success
        const hasValidStatus =
          (results as any)?.status === 'success' ||
          (results as any)?.status === 'completed';

        setEvaluatorsWithResults({
          performance: hasPerformance,
          quality: hasQuality,
          safety: hasSafety,
        });

        if (
          hasPerformance ||
          hasQuality ||
          hasSafety ||
          hasValidStatus
        ) {
          console.log(
            '✅ Has existing results, setting flag to true',
          );
          setHasExistingResults(true);
        } else {
          console.log('❌ No results found in response');
          setHasExistingResults(false);
        }
      } catch (error) {
        console.log('❌ Error fetching results:', error);
        setHasExistingResults(false);
      }

      try {
        // Fetch fresh presigned URLs from S3 for the existing file
        const s3Resp = await fetchS3Files({
          analysis_type: 'Agentic',
          project_name: assetName,
        }).unwrap();
        console.log('📁 S3 files response:', s3Resp);
        const files = s3Resp?.files;
        if (files?.length > 0) {
          const f = files[0];
          console.log('✅ Found S3 file:', f);
          setExistingS3File({
            file_name: f.file_name,
            url: (f as any).url || (f as any).presigned_url,
          });
        } else {
          console.log('❌ No S3 files found');
        }
      } catch (error) {
        console.log('❌ Error fetching S3 files:', error);
      }
    };

    loadPreviousData();
  }, [
    registrationId,
    assetName,
    fetchPreviousResults,
    fetchS3Files,
  ]);

  // Handle file upload
  const handleUpload = useCallback(async () => {
    if (!selectedFile) {
      showSnackbar('Please select a file', 'error');
      return;
    }

    try {
      setIsProcessing(true);
      setUploadStatus('Uploading file...');
      const uploadResult =
        await uploadLog(selectedFile).unwrap();
      setUploadResponse(uploadResult);

      setUploadStatus('Analyzing field mappings...');
      const mappingResult = await getFieldMappings({
        session_id: uploadResult.session_id,
        field_names: uploadResult.fields.map(
          (f: any) => f.name,
        ),
        sample_data: uploadResult.sample_entries,
      }).unwrap();
      setMappingResponse(mappingResult);

      setUploadStatus('Finalizing configuration...');
      await confirmMappings({
        session_id: uploadResult.session_id,
        confirmed_mappings: mappingResult.mappings,
      }).unwrap();

      setConfirmedMappings(mappingResult.mappings);

      // Reset evaluator configurations when new file is uploaded
      setEvaluatorConfigs({
        performance: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
        },
        quality: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
          samplingRate: 10,
          stakesLevel: 'medium',
        },
        safety: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
          samplingRate: 10,
        },
      });

      // Upload to S3 for persistence
      if (userId && tenantId) {
        setUploadStatus('Storing file to S3...');
        const s3Result = await uploadFiles({
          files: [selectedFile],
          analysis_type: 'Agentic',
          project_name: assetName,
          user_id: userId,
          tenant_id: tenantId,
        }).unwrap();

        const uploadedUrl = (s3Result as any)
          ?.uploaded_files?.[0]?.url;
        if (uploadedUrl) {
          setFileUrl(uploadedUrl);
        }
      }

      setUploadModalOpen(false);
      showSnackbar(
        'File uploaded and analyzed successfully',
        'success',
      );
    } catch (error: any) {
      showSnackbar(
        error?.data?.detail ||
          'Upload failed. Please try again.',
        'error',
      );
    } finally {
      setIsProcessing(false);
      setUploadStatus('');
    }
  }, [
    selectedFile,
    uploadLog,
    getFieldMappings,
    confirmMappings,
    uploadFiles,
    userId,
    tenantId,
    assetName,
    showSnackbar,
  ]);

  // Handle reusing existing file from S3
  const handleUseExistingFile = useCallback(async () => {
    if (!existingS3File?.url) {
      showSnackbar(
        'No existing file found in S3. Please upload a new file.',
        'error',
      );
      return;
    }

    setIsReusingFile(true);
    setIsProcessing(true);
    setUploadStatus('Loading existing file from S3...');

    try {
      // Fetch the file from the fresh S3 presigned URL
      const response = await fetch(existingS3File.url);
      if (!response.ok) {
        throw new Error(
          `Failed to download file (HTTP ${response.status})`,
        );
      }

      const blob = await response.blob();
      const fileName =
        existingS3File.file_name ||
        (previousResults as any)?.file_name ||
        'trace-file.json';
      const file = new File([blob], fileName, {
        type: blob.type || 'application/octet-stream',
      });

      setUploadStatus('Processing file...');
      // Upload to agent_evaluation service for parsing
      const uploadResp = await uploadLog(file).unwrap();
      setUploadResponse(uploadResp);
      setSelectedFile(file);
      // Keep existing S3 URL for DB storage
      setFileUrl(existingS3File.url);

      setUploadStatus('Analyzing field mappings...');
      // Get field mappings
      const fieldNames = uploadResp.fields.map(
        (f: any) => f.name,
      );
      const mappings = await getFieldMappings({
        session_id: uploadResp.session_id,
        field_names: fieldNames,
        sample_data: uploadResp.sample_entries.map(
          (e: any) => e.data,
        ),
      }).unwrap();

      setMappingResponse(mappings);

      setUploadStatus('Finalizing configuration...');
      // Confirm mappings
      await confirmMappings({
        session_id: uploadResp.session_id,
        confirmed_mappings: mappings.mappings,
      }).unwrap();

      setConfirmedMappings(mappings.mappings);

      // Reset evaluator configurations when reusing existing file
      setEvaluatorConfigs({
        performance: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
        },
        quality: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
          samplingRate: 10,
          stakesLevel: 'medium',
        },
        safety: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
          samplingRate: 10,
        },
      });

      setUploadModalOpen(false);
      showSnackbar(
        'Existing file loaded successfully',
        'success',
      );
    } catch (err: any) {
      showSnackbar(
        err?.data?.detail ||
          err?.message ||
          'Failed to load existing file',
        'error',
      );
    } finally {
      setIsReusingFile(false);
      setIsProcessing(false);
      setUploadStatus('');
    }
  }, [
    existingS3File,
    previousResults,
    uploadLog,
    getFieldMappings,
    confirmMappings,
    showSnackbar,
  ]);

  // Handle evaluator configuration
  const handleConfigureEvaluator = (section: string) => {
    setConfiguringEvaluator(section);
    setConfigModalOpen(true);
  };

  // Handle save configuration for Performance
  const handleSavePerformanceConfig = (config: {
    selectedMetrics: string[];
  }) => {
    setEvaluatorConfigs((prev) => ({
      ...prev,
      performance: {
        enabled: true,
        configured: true,
        ...config,
      },
    }));
    showSnackbar(
      'Performance configuration saved successfully',
      'success',
    );
  };

  // Handle save configuration for Quality
  const handleSaveQualityConfig = (config: {
    selectedMetrics: string[];
    samplingRate: number;
    stakesLevel: 'low' | 'medium' | 'high' | 'critical';
  }) => {
    setEvaluatorConfigs((prev) => ({
      ...prev,
      quality: {
        enabled: true,
        configured: true,
        ...config,
      },
    }));
    showSnackbar(
      'Quality configuration saved successfully',
      'success',
    );
  };

  // Handle save configuration for Safety
  const handleSaveSafetyConfig = (config: {
    selectedMetrics: string[];
    samplingRate: number;
  }) => {
    setEvaluatorConfigs((prev) => ({
      ...prev,
      safety: {
        enabled: true,
        configured: true,
        ...config,
      },
    }));
    showSnackbar(
      'Safety configuration saved successfully',
      'success',
    );
  };

  // Handle unconfigure evaluator
  const handleUnconfigure = (
    section: 'performance' | 'quality' | 'safety',
  ) => {
    if (section === 'performance') {
      setEvaluatorConfigs((prev) => ({
        ...prev,
        performance: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
        },
      }));
    } else if (section === 'quality') {
      setEvaluatorConfigs((prev) => ({
        ...prev,
        quality: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
          samplingRate: 10,
          stakesLevel: 'medium',
        },
      }));
    } else if (section === 'safety') {
      setEvaluatorConfigs((prev) => ({
        ...prev,
        safety: {
          enabled: false,
          configured: false,
          selectedMetrics: [],
          samplingRate: 10,
        },
      }));
    }
    showSnackbar(
      'Evaluator removed successfully',
      'success',
    );
  };

  // Handle evaluate
  const handleEvaluate = async () => {
    if (!uploadResponse || confirmedMappings.length === 0) {
      showSnackbar('Please upload a file first', 'error');
      return;
    }

    const configuredSections = Object.entries(
      evaluatorConfigs,
    )
      .filter(
        ([_, config]) =>
          (config as any).enabled &&
          (config as any).configured,
      )
      .map(([section]) => section);

    if (configuredSections.length === 0) {
      showSnackbar(
        'Please configure at least one evaluator',
        'error',
      );
      return;
    }

    try {
      // Build evaluation config
      const evalConfig: any = {
        quality_eval_enabled:
          evaluatorConfigs.quality?.configured || false,
        safety_eval_enabled:
          evaluatorConfigs.safety?.configured || false,
        sampling_rate:
          evaluatorConfigs.quality?.samplingRate ||
          evaluatorConfigs.safety?.samplingRate ||
          100,
        stakes_level:
          evaluatorConfigs.quality?.stakesLevel || 'medium',
        trust_score_enabled: true,
        critical_caps_enabled: true,
        minimum_metrics_required: 1,
        sections: configuredSections,
        selected_metrics: Object.fromEntries(
          Object.entries(evaluatorConfigs)
            .filter(([_, config]) => config.configured)
            .map(([section, config]) => [
              section,
              Object.fromEntries(
                config.selectedMetrics.map((m) => [
                  m,
                  true,
                ]),
              ),
            ]),
        ),
      };

      const evaluationResult = await evaluateAgent({
        session_id: uploadResponse.session_id,
        field_mappings: confirmedMappings,
        config: evalConfig,
      }).unwrap();

      await storeResults({
        discover_id: Number(registrationId),
        results: evaluationResult as any,
        config: evalConfig,
        file_url: fileUrl || null,
        file_name:
          selectedFile?.name || 'evaluation_results.json',
      }).unwrap();

      showSnackbar(
        'Evaluation completed successfully',
        'success',
      );
      setTimeout(() => {
        router.push(
          `/dashboard/assess/configuration/${registrationId}/agentic-results`,
        );
      }, 1500);
    } catch (error: any) {
      showSnackbar(
        error?.data?.detail ||
          'Evaluation failed. Please try again.',
        'error',
      );
    }
  };

  if (isLoadingPrevious) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          py: 4,
          justifyContent: 'center',
        }}
      >
        <CircularProgress size={24} />
        <Typography>
          Loading previous evaluation data...
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header with Upload Button */}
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
        <Box sx={{ display: 'flex', gap: 2 }}>
          {hasExistingResults && (
            <>
              <AppButton
                title="Go to Readiness"
                onClick={() =>
                  router.push(
                    `${RAIA_READINESS}/agentic-ai-result/${registrationId}`,
                  )
                }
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
              <AppButton
                title="View Results"
                onClick={() =>
                  router.push(
                    `/dashboard/assess/configuration/${registrationId}/agentic-results`,
                  )
                }
                icon="mdi:chart-box-outline"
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
            </>
          )}
          <AppButton
            title="Upload Files"
            onClick={() => setUploadModalOpen(true)}
            icon="material-symbols-light:upload"
            customStyles={{
              color: '#fff',
            }}
          />
          {uploadResponse &&
            confirmedMappings.length > 0 &&
            configuredCount > 0 && (
              <AppButton
                title={`Run Evaluation (${configuredCount})`}
                onClick={handleEvaluate}
                icon="mdi:play-circle"
                loading={isEvaluating || isStoring}
                customStyles={{
                  color: '#fff',
                }}
              />
            )}
        </Box>
      </Box>

      {/* Uploaded Files Section */}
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
        }}
      >
        {selectedFile && uploadResponse ? (
          <AppCard
            sx={{
              mb: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Icon
              icon="proicons:document"
              width="30"
              height="30"
            />
            <Typography fontSize={14}>
              {selectedFile.name}
            </Typography>
          </AppCard>
        ) : existingS3File ? (
          <AppCard
            sx={{
              mb: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Icon
              icon="proicons:document"
              width="30"
              height="30"
            />
            <Typography fontSize={14}>
              {existingS3File.file_name}
            </Typography>
          </AppCard>
        ) : (
          <Typography fontSize={14} mb={2}>
            No files found
          </Typography>
        )}
      </Box>

      {/* Evaluators Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr',
            md: 'repeat(2, 1fr)',
          },
          gap: '18px',
        }}
      >
        {agenticAnalyzersData.map((analyzer) => {
          const section = analyzer.section as
            | 'performance'
            | 'quality'
            | 'safety';
          const isConfigured =
            evaluatorConfigs[section]?.configured || false;
          const isEnabled =
            evaluatorConfigs[section]?.enabled || false;
          const hasResults =
            evaluatorsWithResults[section] || false;
          const canConfigure = !!(
            uploadResponse && confirmedMappings.length > 0
          );

          return (
            <AgenticEvaluatorCard
              key={analyzer.id}
              analyzer={analyzer}
              isConfigured={isConfigured}
              isEnabled={isEnabled}
              hasResults={hasResults}
              canConfigure={canConfigure}
              onConfigure={() =>
                handleConfigureEvaluator(analyzer.section)
              }
              onUnconfigure={() =>
                handleUnconfigure(section)
              }
            />
          );
        })}
      </Box>

      {/* Upload Modal */}
      <AgenticUploadModal
        open={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        selectedFile={selectedFile}
        setSelectedFile={setSelectedFile}
        onUpload={handleUpload}
        isUploading={isProcessing}
        uploadStatus={uploadStatus}
        existingS3File={existingS3File}
        onUseExistingFile={handleUseExistingFile}
        isReusingFile={isReusingFile}
      />

      {/* Configuration Modals */}
      {configuringEvaluator === 'performance' && (
        <PerformanceConfigModal
          open={configModalOpen}
          onClose={() => {
            setConfigModalOpen(false);
            setConfiguringEvaluator(null);
          }}
          availableMetrics={getMetricsForSection(
            'performance',
          )}
          currentConfig={evaluatorConfigs.performance}
          onSave={handleSavePerformanceConfig}
        />
      )}

      {configuringEvaluator === 'quality' && (
        <QualityConfigModal
          open={configModalOpen}
          onClose={() => {
            setConfigModalOpen(false);
            setConfiguringEvaluator(null);
          }}
          availableMetrics={getMetricsForSection('quality')}
          totalEntries={uploadResponse?.total_entries || 0}
          currentConfig={evaluatorConfigs.quality}
          onSave={handleSaveQualityConfig}
        />
      )}

      {configuringEvaluator === 'safety' && (
        <SafetyConfigModal
          open={configModalOpen}
          onClose={() => {
            setConfigModalOpen(false);
            setConfiguringEvaluator(null);
          }}
          availableMetrics={getMetricsForSection('safety')}
          totalEntries={uploadResponse?.total_entries || 0}
          currentConfig={evaluatorConfigs.safety}
          onSave={handleSaveSafetyConfig}
        />
      )}
    </Box>
  );
};
