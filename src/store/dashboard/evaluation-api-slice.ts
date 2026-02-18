/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prettier/prettier */
import { api } from '@/store/services/api';
import {
  DriftColumnsParams,
  DriftColumnsResponse,
  ExplainabilityAnalyzeRequest,
  ExplainabilityAnalyzeResponse,
  FairnessAnalyzeRequest,
  FairnessAnalyzeResponse,
  FilesDownloadParams,
  FilesDownloadResponse,
  FileUploadPayload,
  FileUploadResponse,
  PerformanceSummaryRequest,
} from '@/types/api-types';

export const evaluationApi = api.injectEndpoints({
  endpoints: (builder) => ({
    uploadEvaluationFiles: builder.mutation<
      FileUploadResponse,
      FileUploadPayload
    >({
      query: ({
        user_id,
        tenant_id,
        analysis_type,
        project_name,
        files,
      }) => {
        const formData = new FormData();

        formData.append('user_id', String(user_id));
        formData.append('tenant_id', String(tenant_id));
        formData.append('analysis_type', analysis_type);

        if (project_name) {
          formData.append('project_name', project_name);
        }

        files.forEach((file) => {
          formData.append('files', file);
        });

        return {
          url: '/api/files_upload',
          method: 'POST',
          body: formData,
        };
      },
    }),
    analyzeFairness: builder.mutation<
      FairnessAnalyzeResponse,
      FairnessAnalyzeRequest
    >({
      query: (body) => ({
        url: '/mainflow/fairness/analyze',
        method: 'POST',
        body,
      }),
    }),
    getEvaluationFiles: builder.query<
      FilesDownloadResponse,
      FilesDownloadParams
    >({
      query: ({ analysis_type, project_name }) => ({
        url: `/api/files_download/${analysis_type}/${project_name}`,
        method: 'GET',
      }),
    }),
    getDriftColumns: builder.query<
      DriftColumnsResponse,
      DriftColumnsParams
    >({
      query: ({ analysis_type, project_id }) => ({
        url: `/data_drift/columns/${analysis_type}/${project_id}`,
        method: 'GET',
      }),
    }),
    analyzeExplainability: builder.mutation<
      ExplainabilityAnalyzeResponse,
      ExplainabilityAnalyzeRequest
    >({
      query: (body) => ({
        url: '/mainflow/explainability/analyze',
        method: 'POST',
        body,
      }),
    }),
    analyzePerformanceSummary: builder.mutation<
      any,
      PerformanceSummaryRequest
    >({
      query: (body) => ({
        url: '/mainflow/performance/summary',
        method: 'POST',
        body,
      }),
    }),
    getLastEvolution: builder.mutation<
      any,
      { project_id: number; evaluation_type: string }
    >({
      query: (body) => ({
        url: '/mainflow/last_evaluation',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useAnalyzeFairnessMutation,
  useAnalyzeExplainabilityMutation,
  useGetDriftColumnsQuery,
  useLazyGetDriftColumnsQuery,
  useGetEvaluationFilesQuery,
  useUploadEvaluationFilesMutation,
  useLazyGetEvaluationFilesQuery,
  useAnalyzePerformanceSummaryMutation,
  useGetLastEvolutionMutation,
} = evaluationApi;
