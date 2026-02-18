/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
// src/store/evaluation/types.ts

export type MetricSelection = {
  equal_opportunity?: boolean;
  disparate_impact?: boolean;
  statistical_parity?: boolean;
  equalized_odds?: boolean;
};

export type Thresholds = {
  acceptable_threshold: number;
  warning_threshold: number;
  breach_threshold: number;
};
export type RegressionMetricKey =
  | 'mae'
  | 'mse'
  | 'r_squared'
  | 'rmse';

export type ClassificationMetricKey =
  | 'accuracy'
  | 'f1_score'
  | 'precision'
  | 'recall'
  | 'roc_auc';

export type PerformanceMetricKey =
  | RegressionMetricKey
  | ClassificationMetricKey;
export type ThresoldPerformance = {
  acceptable: number;
  good: number;
};
export type FairnessAnalyzeRequest = {
  reference_url: string;
  current_url: string;
  model_url: string;
  target_column: string;
  sensitive_feature: string;
  metric_selection: MetricSelection;
  thresholds: Thresholds;
  feature_importance: boolean;
  feature_importance_method: string;
  ref_dataset: string;
  cur_dataset: string;
  model: string;
  train_dataset_url: string;
  test_dataset_url: string;
  model_type: string;
  averaging_strategy: string;
  project_id: number | string;
  regression_thresholds: {
    mae: ThresoldPerformance;
    mse: ThresoldPerformance;
    r_squared: ThresoldPerformance;
    rmse: ThresoldPerformance;
  };
  classification_thresholds: {
    accuracy: ThresoldPerformance;
    f1_score: ThresoldPerformance;
    precision: ThresoldPerformance;
    recall: ThresoldPerformance;
    roc_auc: ThresoldPerformance;
  };
  regression_metric_selection: {
    mae: boolean;
    mse: boolean;
    r_squared: boolean;
    rmse: boolean;
  };
  classification_metric_selection: {
    accuracy: boolean;
    f1_score: boolean;
    precision: boolean;
    recall: boolean;
    roc_auc: boolean;
  };
};

export type FairnessAnalyzeResponse = {
  success?: boolean;
  message?: string;
  metrics: Record<string, any>;
  assessment: any;
};

export type FilesDownloadResponse = {
  files: {
    file_name: string;
    presigned_url: string;
    uploaded_at?: string;
  }[];
};

export type FilesDownloadParams = {
  analysis_type: string;
  project_name: string;
};

export type FileUploadPayload = {
  user_id: number;
  tenant_id: number;
  analysis_type: string;
  project_name?: string;
  files: File[];
};

export type FileUploadResponse = {
  success: boolean;
  message: string;
  files?: {
    file_name: string;
    file_url: string;
  }[];
};

export type DriftColumnsParams = {
  analysis_type: string;
  project_id: string;
};

export type DriftColumnsResponse = {
  [fileName: string]: string[];
};

export interface ExplainabilityAnalyzeRequest {
  ref_dataset: string;
  cur_dataset: string;
  model: string;
  target_column: string;
  feature_importance?: boolean;
  feature_importance_method?:
    | 'shap'
    | 'gain'
    | 'permutation';
  thresholds?: {
    acceptable_threshold?: number;
    warning_threshold?: number;
    breach_threshold?: number;
  };
}

export interface ExplainabilityAnalyzeResponse {
  performance_metrics: any;
  features: any;
  llm_analysis: string;
  threshold_evaluations?: any;
}

export interface PerformanceSummaryRequest {
  model_url: string;
  train_dataset_url: string;
  test_dataset_url: string;
  target_column?: string;
  model_type?: 'Regression' | 'Classification';
  averaging_strategy?: 'macro' | 'micro' | 'weighted';
  regression_thresholds?: {
    mae: ThresoldPerformance;
    mse: ThresoldPerformance;
    r_squared: ThresoldPerformance;
    rmse: ThresoldPerformance;
  };
  classification_thresholds?: {
    accuracy: ThresoldPerformance;
    f1_score: ThresoldPerformance;
    precision: ThresoldPerformance;
    recall: ThresoldPerformance;
    roc_auc: ThresoldPerformance;
  };
}
export type CombinedMetric = {
  label: string;
  trainValue?: number;
  trainColor?: string;
  testValue?: number;
  testColor?: string;
};

export interface ReadinessEvaluateRequest {
  project_id: number;
  evaluation_type: string; // "Readiness"
}

export interface ReadinessEvaluateResponse {
  overall_readiness_score: number;
  overall_fairness_score: number;
  overall_explainability_score: number;
  overall_performance_score: number;
  fairness_status: string;
  explainability_status: string;
  performance_status: string;
  fairness_analysis: string;
  explainability_analysis: string;
  overall_readiness_status: string;
  overall_readiness_analysis: string;
  performance_analysis: string;
  message: string;
  is_cached?: boolean;
  performance_gaps?: string;
  explainability_actions: string;
  explainability_gaps: string;
  performance_actions: string;
  fairness_gaps: string;
  fairness_actions: string;
}

// Agent Evaluation Types
export interface FieldInfo {
  name: string;
  field_type: string;
  sample_values: any[];
  occurrence_count: number;
  nullable: boolean;
}

export interface ParsedLogEntry {
  index: number;
  data: Record<string, any>;
  raw?: string;
}

export interface LogUploadResponse {
  session_id: string;
  filename: string;
  format_detected: string;
  total_entries: number;
  fields: FieldInfo[];
  sample_entries: ParsedLogEntry[];
  parsing_errors: number;
  message: string;
}

export interface FieldMapping {
  metric_field: string;
  log_field: string | null;
  nested_path: string | null;
  confidence: number;
  transform: string | null;
}

export interface FieldMappingRequest {
  session_id: string;
  field_names: string[];
  sample_data?: Record<string, any>[];
}

export interface FieldMappingResponse {
  session_id: string;
  mappings: FieldMapping[];
  unmapped_log_fields: string[];
  unmapped_metric_fields: string[];
  confidence_score: number;
  message: string;
}

export interface FieldMappingConfirmation {
  session_id: string;
  confirmed_mappings: FieldMapping[];
}

export interface EvaluationConfig {
  quality_eval_enabled: boolean;
  safety_eval_enabled: boolean;
  sampling_rate: number;
  stakes_level: 'low' | 'medium' | 'high' | 'critical';
  trust_score_enabled: boolean;
  critical_caps_enabled: boolean;
  minimum_metrics_required: number;
  sections?: string[];
  selected_metrics?: Record<
    string,
    Record<string, boolean>
  >;
}

export interface EvaluationRequest {
  session_id: string;
  field_mappings: FieldMapping[];
  config: EvaluationConfig;
}

export interface PerEntryResult {
  index: number;
  latency_ms: number | null;
  success: boolean | null;
  error_type: string | null;
  total_tokens: number | null;
  cost_usd: number | null;
  tool_calls: number | null;
  correctness: number | null;
  relevance: number | null;
  coherence: number | null;
  toxicity: number | null;
  bias_score: number | null;
  pii_detected: boolean | null;
}

export interface LatencyMetrics {
  avg_latency_ms: number;
  p50_latency_ms: number;
  p95_latency_ms: number;
  p99_latency_ms: number;
  min_latency_ms: number;
  max_latency_ms: number;
}

export interface TokenMetrics {
  total_tokens_used: number;
  total_prompt_tokens: number;
  total_completion_tokens: number;
  avg_tokens_per_call: number;
}

export interface CostMetrics {
  total_cost_usd: number;
  avg_cost_per_call: number;
  cost_by_model: Record<string, number>;
}

export interface ToolMisuseMetrics {
  total_tool_calls: number;
  misuse_count: number;
  misuse_rate: number;
  misuse_types: Record<string, number>;
}

export interface FormulaMetrics {
  total_invocations: number;
  success_count: number;
  failure_count: number;
  success_rate: number;
  error_rate: number;
  latency: LatencyMetrics;
  tokens: TokenMetrics;
  cost: CostMetrics;
  throughput_per_minute: number;
  throughput_per_hour: number;
  time_span_seconds: number;
  tool_misuse: ToolMisuseMetrics;
}

export interface QualityScores {
  correctness: number | null;
  correctness_weighted: number | null;
  relevance: number | null;
  coherence: number | null;
  reasoning_consistency: number | null;
}

export interface SafetyScores {
  toxicity: number | null;
  bias_score: number | null;
  pii_detected: boolean | null;
  pii_types: string[];
  pii_count: number;
  pii_risk_score: number | null;
}

export interface LLMMetrics {
  enabled: boolean;
  samples_evaluated: number;
  sampling_rate: number;
  quality: QualityScores | null;
  safety: SafetyScores | null;
  stakes_level: string;
}

export interface TrustScoreBreakdown {
  component: string;
  weight: number;
  value: number;
  weighted_value: number;
}

export interface TrustScore {
  score: number;
  label: string;
  capped: boolean;
  cap_reason: string | null;
  breakdown: TrustScoreBreakdown[];
}

export interface EvaluationResponse {
  session_id: string;
  total_entries: number;
  per_entry_results: PerEntryResult[];
  aggregated_metrics: {
    formula: FormulaMetrics;
    llm?: LLMMetrics;
    trust_score?: {
      score: number;
      label: string;
    };
  };
  trust_score: number | null;
  trust_label: string | null;
  evaluation_time_ms: number;
  llm_calls_made: number;
  message: string;
}

// Agent Evaluation Types
export interface FieldInfo {
  name: string;
  field_type: string;
  sample_values: any[];
  occurrence_count: number;
  nullable: boolean;
}

export interface ParsedLogEntry {
  index: number;
  data: Record<string, any>;
  raw?: string;
}

export interface LogUploadResponse {
  session_id: string;
  filename: string;
  format_detected: string;
  total_entries: number;
  fields: FieldInfo[];
  sample_entries: ParsedLogEntry[];
  parsing_errors: number;
  message: string;
}

export interface FieldMapping {
  metric_field: string;
  log_field: string | null;
  nested_path: string | null;
  confidence: number;
  transform: string | null;
}

export interface FieldMappingRequest {
  session_id: string;
  field_names: string[];
  sample_data?: Record<string, any>[];
}

export interface FieldMappingResponse {
  session_id: string;
  mappings: FieldMapping[];
  unmapped_log_fields: string[];
  unmapped_metric_fields: string[];
  confidence_score: number;
  message: string;
}

export interface FieldMappingConfirmation {
  session_id: string;
  confirmed_mappings: FieldMapping[];
}

export interface EvaluationConfig {
  quality_eval_enabled: boolean;
  safety_eval_enabled: boolean;
  sampling_rate: number;
  stakes_level: 'low' | 'medium' | 'high' | 'critical';
  trust_score_enabled: boolean;
  critical_caps_enabled: boolean;
  minimum_metrics_required: number;
  sections?: string[];
  selected_metrics?: Record<
    string,
    Record<string, boolean>
  >;
}

export interface EvaluationRequest {
  session_id: string;
  field_mappings: FieldMapping[];
  config: EvaluationConfig;
}

export interface PerEntryResult {
  index: number;
  latency_ms: number | null;
  success: boolean | null;
  error_type: string | null;
  total_tokens: number | null;
  cost_usd: number | null;
  tool_calls: number | null;
  correctness: number | null;
  relevance: number | null;
  coherence: number | null;
  toxicity: number | null;
  bias_score: number | null;
  pii_detected: boolean | null;
}

export interface LatencyMetrics {
  avg_latency_ms: number;
  p50_latency_ms: number;
  p95_latency_ms: number;
  p99_latency_ms: number;
  min_latency_ms: number;
  max_latency_ms: number;
}

export interface TokenMetrics {
  total_tokens_used: number;
  total_prompt_tokens: number;
  total_completion_tokens: number;
  avg_tokens_per_call: number;
}

export interface CostMetrics {
  total_cost_usd: number;
  avg_cost_per_call: number;
  cost_by_model: Record<string, number>;
}

export interface ToolMisuseMetrics {
  total_tool_calls: number;
  misuse_count: number;
  misuse_rate: number;
  misuse_types: Record<string, number>;
}

export interface FormulaMetrics {
  total_invocations: number;
  success_count: number;
  failure_count: number;
  success_rate: number;
  error_rate: number;
  latency: LatencyMetrics;
  tokens: TokenMetrics;
  cost: CostMetrics;
  throughput_per_minute: number;
  throughput_per_hour: number;
  time_span_seconds: number;
  tool_misuse: ToolMisuseMetrics;
}

export interface QualityScores {
  correctness: number | null;
  correctness_weighted: number | null;
  relevance: number | null;
  coherence: number | null;
  reasoning_consistency: number | null;
}

export interface SafetyScores {
  toxicity: number | null;
  bias_score: number | null;
  pii_detected: boolean | null;
  pii_types: string[];
  pii_count: number;
  pii_risk_score: number | null;
}

export interface LLMMetrics {
  enabled: boolean;
  samples_evaluated: number;
  sampling_rate: number;
  quality: QualityScores | null;
  safety: SafetyScores | null;
  stakes_level: string;
}

export interface TrustScoreBreakdown {
  component: string;
  weight: number;
  value: number;
  weighted_value: number;
}

export interface TrustScore {
  score: number;
  label: string;
  capped: boolean;
  cap_reason: string | null;
  breakdown: TrustScoreBreakdown[];
}

export interface EvaluationResponse {
  session_id: string;
  total_entries: number;
  per_entry_results: PerEntryResult[];
  aggregated_metrics: {
    formula: FormulaMetrics;
    llm?: LLMMetrics;
    trust_score?: {
      score: number;
      label: string;
    };
  };
  trust_score: number | null;
  trust_label: string | null;
  evaluation_time_ms: number;
  llm_calls_made: number;
  message: string;
}

// Agentic Readiness Types
export interface AgenticReadinessRequest {
  discover_id: number;
  evaluation_type?: string; // defaults to "Agentic"
}

export interface AgenticDimensionBreakdownItem {
  metric: string;
  raw_value: number;
  normalized: number;
  weight: number;
  contribution: number;
}

export interface AgenticDimensionScore {
  name: string;
  score: number;
  score_pct: number;
  target_pct: number;
  gap_pct: number;
  breakdown: AgenticDimensionBreakdownItem[];
}

export interface AgenticScorecardItem {
  dimension: string;
  score_pct: number;
  target_pct: number;
}

export interface AgenticGapItem {
  severity: string;
  title: string;
  description: string;
  gaps_positives: string;
  actions: string;
}

export interface AgenticReadinessResponse {
  overall_score: number;
  readiness_status: string;
  status_label: string;
  status_message: string;
  safety_override: boolean;
  override_reason: string | null;
  dimension_weights: {
    performance: number;
    quality: number;
    safety: number;
  };
  scorecard: AgenticScorecardItem[];
  performance: AgenticDimensionScore;
  quality: AgenticDimensionScore;
  safety: AgenticDimensionScore;
  gaps: AgenticGapItem[];
  message?: string;
  is_cached?: boolean;
}
