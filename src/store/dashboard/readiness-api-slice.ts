/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prettier/prettier */

import { api } from '@/store/services/api';
import {
  AgenticReadinessRequest,
  AgenticReadinessResponse,
  ReadinessEvaluateRequest,
  ReadinessEvaluateResponse,
} from '@/types/api-types';

export const readinessApi = api.injectEndpoints({
  endpoints: (builder) => ({
    evaluateReadiness: builder.mutation<
      ReadinessEvaluateResponse,
      ReadinessEvaluateRequest
    >({
      query: (body) => ({
        url: '/mainflow/readiness/evaluate',
        method: 'POST',
        body,
      }),
    }),
    getReadinessProjects: builder.mutation<
      any,
      { register_id: number[]; evaluation_type: string }
    >({
      query: (body) => ({
        url: '/mainflow/readiness/projects',
        method: 'POST',
        body,
      }),
    }),
    getAgenticReadinessProjects: builder.mutation<
      any,
      { register_id: number[]; evaluation_type: string }
    >({
      query: (body) => ({
        url: '/agentic/readiness/projects',
        method: 'POST',
        body,
      }),
    }),
    getAgenticReadiness: builder.query<
      AgenticReadinessResponse,
      AgenticReadinessRequest
    >({
      query: ({
        discover_id,
        evaluation_type = 'Agentic Readiness',
      }) => ({
        url: `/agentic/readiness/${discover_id}`,
        method: 'GET',
        params: { evaluation_type },
      }),
    }),
  }),

  overrideExisting: false,
});

export const {
  useEvaluateReadinessMutation,
  useGetReadinessProjectsMutation,
  useGetAgenticReadinessProjectsMutation,
  useGetAgenticReadinessQuery,
  useLazyGetAgenticReadinessQuery,
} = readinessApi;
