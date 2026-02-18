import * as Yup from 'yup';

export const manualAssetSchema = Yup.object({
  asset_type: Yup.string().required(
    'Asset type is required',
  ),

  asset_name: Yup.string()
    .trim()
    .min(3, 'Asset name must be at least 3 characters')
    .required('Asset name is required'),

  version: Yup.string()
    .trim()
    .required('Version is required'),

  framework: Yup.string()
    .trim()
    .required('Framework is required'),

  lifecycle_state: Yup.string().required(
    'Lifecycle state is required',
  ),

  artifact_uri: Yup.string()
    .trim()
    .required('Artifact URI is required'),

  model_type: Yup.string()
    .trim()
    .required('Model Type is required'),

  owner_team: Yup.string()
    .trim()
    .required('Owner team is required'),

  description: Yup.string()
    .trim()
    .required('Description is required')
    .max(
      500,
      'Description should not exceed 500 characters',
    ),

  tags: Yup.array()
    .of(Yup.string())
    .max(10, 'Maximum 10 tags allowed'),
});

export const agenticAiAssetSchema = Yup.object({
  asset_type: Yup.string().required(
    'Asset type is required',
  ),

  asset_name: Yup.string()
    .trim()
    .min(3, 'Asset name must be at least 3 characters')
    .required('Asset name is required'),

  version: Yup.string()
    .trim()
    .required('Version is required'),

  framework: Yup.string().trim(),
  // Framework is optional for Agentic AI

  lifecycle_state: Yup.string().required(
    'Lifecycle state is required',
  ),

  artifact_uri: Yup.string().trim(),
  // Artifact URI is optional for Agentic AI

  owner_team: Yup.string()
    .trim()
    .required('Owner / Responsible Team is required'),

  description: Yup.string()
    .trim()
    .required('Description is required')
    .max(
      500,
      'Description should not exceed 500 characters',
    ),

  tags: Yup.array()
    .of(Yup.string())
    .max(10, 'Maximum 10 tags allowed'),

  // evaluation_type is not required for Agentic AI
});
