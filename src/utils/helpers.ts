/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prettier/prettier */
import { FairnessAnalyzeRequest } from '@/types/api-types';

type UploadedFile = {
  file_name: string;
  url: string;
};
const MODEL_EXTENSIONS = ['joblib', 'pkl', 'onnx'];
export const mapFilesToMetricsPayload = (
  files: UploadedFile[],

  setMetricsPayload: React.Dispatch<
    React.SetStateAction<FairnessAnalyzeRequest>
  >,
) => {
  setMetricsPayload((prev) => {
    let current_url = prev.current_url;
    let reference_url = prev.reference_url;
    let model_url = prev.model_url;
    let cur_dataset = prev.cur_dataset;
    let ref_dataset = prev.ref_dataset;
    let model = prev.model;
    let train_dataset_url = prev.train_dataset_url;
    let test_dataset_url = prev.test_dataset_url;
    files.forEach((file) => {
      const name = file.file_name.toLowerCase();
      const extension = name.split('.').pop();
      if (files[0]) {
        current_url = files[0].url;
        cur_dataset = files[0].url;
        test_dataset_url = files[0].url;
      }
      if (files[1]) {
        reference_url = files[1].url;
        ref_dataset = files[1].url;
        train_dataset_url = files[1].url;
      }

      if (
        extension &&
        MODEL_EXTENSIONS.includes(extension)
      ) {
        model_url = file.url;
        model = file.url;
      }
    });

    return {
      ...prev,
      current_url,
      reference_url,
      model_url,
      cur_dataset,
      ref_dataset,
      model,
      train_dataset_url,
      test_dataset_url,
    };
  });
};

export const formatDate = (date?: string) =>
  date
    ? new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'N/A';
export const formatMetricValue = (value?: any) => {
  if (typeof value !== 'number' || Number.isNaN(value))
    return 0;
  return Math.floor(value * 100) / 100;
};
export const formatToPercentage = (value?: number) =>
  Math.round(value ?? 0);

export const splitIntoSentences = (text?: string) => {
  if (!text) return [];

  return text
    .split(/(?<!\b[A-Z])\. (?=[A-Z])/)
    .map((s) => s.trim())
    .filter(Boolean);
};

export const getMetricColorByStatus = (
  status?: string,
): string => {
  if (status === 'GOOD' || status === 'ACCEPTABLE')
    return '#10b981';
  if (status === 'BREACH') return '#f59e0b';
  if (status === 'WARNING') return '#ef4444';
  return '#94a3b8';
};
export const formatStatusLabel = (status?: string) => {
  if (!status) return '';

  return status
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export const getStatusReadiness = (
  status?: string,
): string => {
  if (status === 'Ready') return '#10b981';
  if (status === 'Needs Attention') return '#f59e0b';
  if (status === 'Not Ready') return '#ef4444';
  return '#94a3b8';
};
