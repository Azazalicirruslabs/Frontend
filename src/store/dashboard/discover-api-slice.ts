/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* =====================
   Types
===================== */

import { api } from '../services/api';
import {
  LogUploadResponse,
  FieldMappingRequest,
  FieldMappingResponse,
  FieldMappingConfirmation,
  EvaluationRequest,
  EvaluationResponse,
} from '@/types/api-types';

export type ManualRegistrationPayload = {
  asset_name: string;
  description?: string;
  asset_type: string;
  framework?: string;
  owner_team?: string;
  environment?: 'Development' | 'Staging' | 'Production';
};

export type AgenticAiRegistrationPayload = {
  asset_name: string;
  description?: string;
  asset_type: string;
  framework?: string;
  owner_team?: string;
  lifecycle_state?:
    | 'Development'
    | 'Staging'
    | 'Production';
  artifact_uri?: string;
  version?: string;
  agent_type?: string;
  orchestration_framework?: string;
  tools_integrated?: string[];
  tags?: string[];
};

export type DiscoverRequest = {
  asset_type?: string;
  registration_id?: string | number;
  project_name?: string;
  page?: number;
  limit?: number;
};

export type ManualRegistrationResponse = {
  success: boolean;
  message: string;
  data: any;
  registration_id: number | string;
};

export type DiscoverAsset = {
  registration_id: string;
  analysis_type: string | undefined;
  asset_name: string;
  version: string;
  framework: string;
  type: string;
  environment: string;
  team: string;
  date?: string;
  icon?: string;
  resource?: string;
  lifecycle_state: string | undefined;
  asset_type: string;
  owner_team: string;
  created_at: string;
  BiasLens: boolean;
  Explainability: boolean;
  Performance: boolean;
};

export type DiscoverResponse = {
  success: boolean;
  message?: string;
  detail?: string;
  data: DiscoverAsset[];
};

// Types for agentic DB storage endpoints
export interface AgenticStoreResultsRequest {
  discover_id: number;
  results: any;
  config: any;
  file_url: string | null;
  file_name: string;
}

export interface AgenticStoreResultsResponse {
  message: string;
  request_id: string;
  result_id: string;
  discover_id: number;
}

export interface AgenticResultsResponse {
  discover_id: number;
  request_id: string | null;
  status: string;
  sections_evaluated: string[];
  performance_metrics: any;
  quality_metrics: any;
  safety_metrics: any;
  trust_score: any;
  per_entry_scores: any[];
  metadata: any;
  file_url: string | null;
  created_at: string | null;
}

export interface AgenticRunSectionsRequest {
  discover_id: number;
  sections: string[];
  session_id?: string;
  config?: any;
}

// API Endpoints
export const discoverApis = api.injectEndpoints({
  endpoints: (builder) => ({
    // Asset Discovery & Registration
    manualRegistration: builder.mutation<
      ManualRegistrationResponse,
      ManualRegistrationPayload
    >({
      query: (body) => ({
        url: '/mainflow/manual-registration',
        method: 'POST',
        body,
      }),
    }),
    agenticAiRegistration: builder.mutation<
      ManualRegistrationResponse,
      AgenticAiRegistrationPayload
    >({
      query: (body) => ({
        url: '/mainflow/assess',
        method: 'POST',
        body,
      }),
    }),
    getDiscoverAssets: builder.mutation<
      DiscoverResponse,
      DiscoverRequest
    >({
      query: (body) => ({
        url: '/mainflow/assess',
        method: 'POST',
        body,
      }),
    }),

    // Agent Evaluation Endpoints
    // Upload and parse log file
    uploadAgentLog: builder.mutation<LogUploadResponse, File>({
      query: (file) => {
        const formData = new FormData();
        formData.append('file', file);

        return {
          url: '/agentic/upload-log',
          method: 'POST',
          body: formData,
        };
      },
    }),

    // Get AI-suggested field mappings
    getFieldMappings: builder.mutation<FieldMappingResponse, FieldMappingRequest>({
      query: (body) => ({
        url: '/agentic/map-fields',
        method: 'POST',
        body,
      }),
    }),

    // Get heuristic field mappings (without LLM)
    getHeuristicMappings: builder.mutation<
      FieldMappingResponse,
      FieldMappingRequest
    >({
      query: (body) => ({
        url: '/agentic/map-fields/heuristic',
        method: 'POST',
        body,
      }),
    }),

    // Confirm field mappings
    confirmFieldMappings: builder.mutation<
      { message: string; session_id: string; mapping_count: number },
      FieldMappingConfirmation
    >({
      query: (body) => ({
        url: '/agentic/confirm-mappings',
        method: 'POST',
        body,
      }),
    }),

    // Run full evaluation
    evaluateAgent: builder.mutation<EvaluationResponse, EvaluationRequest>({
      query: (body) => ({
        url: '/agentic/evaluate',
        method: 'POST',
        body,
      }),
    }),

    // Get session info
    getSessionInfo: builder.query<LogUploadResponse, string>({
      query: (sessionId) => ({
        url: `/agentic/session/${sessionId}`,
        method: 'GET',
      }),
    }),

    // Get all session entries with pagination
    getSessionEntries: builder.query<
      {
        session_id: string;
        total_entries: number;
        page: number;
        page_size: number;
        total_pages: number;
        entries: Array<{
          index: number;
          data: Record<string, any>;
          raw?: string;
        }>;
      },
      { sessionId: string; page?: number; pageSize?: number }
    >({
      query: ({ sessionId, page = 1, pageSize = 100 }) => ({
        url: `/agentic/session/${sessionId}/entries?page=${page}&page_size=${pageSize}`,
        method: 'GET',
      }),
    }),

    // Get evaluation results (from in-memory session)
    getEvaluationResults: builder.query<EvaluationResponse, string>({
      query: (sessionId) => ({
        url: `/agentic/results/${sessionId}`,
        method: 'GET',
      }),
    }),

    // Delete session
    deleteSession: builder.mutation<void, string>({
      query: (sessionId) => ({
        url: `/agentic/session/${sessionId}`,
        method: 'DELETE',
      }),
    }),

    // ---- DB Storage Endpoints ----

    // Store agentic results to DB
    storeAgenticResults: builder.mutation<
      AgenticStoreResultsResponse,
      AgenticStoreResultsRequest
    >({
      query: (body) => ({
        url: '/agentic/store-results',
        method: 'POST',
        body,
      }),
    }),

    // Get stored agentic results from DB
    getAgenticResults: builder.query<AgenticResultsResponse, string>({
      query: (discoverId) => ({
        url: `/agentic/stored-results/${discoverId}`,
        method: 'GET',
      }),
    }),

    // Run additional sections for an existing evaluation
    runAdditionalSections: builder.mutation<
      AgenticStoreResultsResponse,
      AgenticRunSectionsRequest
    >({
      query: (body) => ({
        url: '/agentic/run-sections',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useManualRegistrationMutation,
  useAgenticAiRegistrationMutation,
  useGetDiscoverAssetsMutation,
  useUploadAgentLogMutation,
  useGetFieldMappingsMutation,
  useGetHeuristicMappingsMutation,
  useConfirmFieldMappingsMutation,
  useEvaluateAgentMutation,
  useGetSessionInfoQuery,
  useLazyGetSessionInfoQuery,
  useGetSessionEntriesQuery,
  useLazyGetSessionEntriesQuery,
  useGetEvaluationResultsQuery,
  useLazyGetEvaluationResultsQuery,
  useDeleteSessionMutation,
  useStoreAgenticResultsMutation,
  useGetAgenticResultsQuery,
  useLazyGetAgenticResultsQuery,
  useRunAdditionalSectionsMutation,
} = discoverApis;
