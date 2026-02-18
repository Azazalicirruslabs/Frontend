/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box, Typography, TextField } from '@mui/material';
import { Formik, Form } from 'formik';
import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import FormikInput from '@/components/forms/form-text-field';
import FormikSelect from '@/components/forms/form-dropdown';
import {
  explainAndPerformance,
  formsAssetOptions,
  lifecycleOptions,
} from '@/mockdata/ai-cards-data';
import FormikTagsInput from '@/components/forms/form-multiselect';
import {
  AiIconForm,
  SelectCard,
} from '@/styles/forms/form-styles';
import { Icon } from '@iconify/react';
import styled from '@emotion/styled';
import { useManualRegistrationMutation } from '@/store/dashboard/discover-api-slice';
import { useSnackBar } from '@/hooks/useSnackBar';
import {
  manualAssetSchema,
  agenticAiAssetSchema,
} from '@/validations/add-assets-validations';
import { useRouter } from 'next/navigation';
import {
  RAIA_ASSESS,
  RAIA_CONFIGURATION,
} from '@/routes/path';

export const MannualForm = () => {
  const [registerAsset, { isLoading }] =
    useManualRegistrationMutation();
  const router = useRouter();
  const { showSnackbar } = useSnackBar();

  const handleSubmit = async (values: any) => {
    const isAgenticAi = values.asset_type === 'Agentic AI';

    try {
      let payload;
      if (isAgenticAi) {
        // Transform payload for Agentic AI to match API expectations
        payload = {
          asset_type: values.asset_type,
          asset_name: values.asset_name,
          version: values.version,
          framework: values.framework,
          lifecycle_state: values.lifecycle_state,
          artifact_uri: values.artifact_uri,
          owner_team: values.owner_team,
          description: values.description,
          tags: values.tags || [],
          model_type: 'Agentic',
        };
      } else {
        payload = values;
      }

      const res = await registerAsset(payload).unwrap();
      showSnackbar(
        res.message || 'Asset registered successfully',
      );
      router.push(
        `${RAIA_ASSESS}${RAIA_CONFIGURATION}/${res.registration_id}`,
      );
    } catch (err: any) {
      showSnackbar(
        err?.data?.detail || 'Registration failed',
        'error',
      );
    }
  };

  return (
    <AppCard>
      <Formik
        initialValues={{
          asset_type: 'ML Model',
          asset_name: '',
          version: '',
          framework: '',
          lifecycle_state: 'Development',
          artifact_uri: '',
          model_type: '',
          owner_team: '',
          description: '',
          tags: [],
        }}
        validate={(values) => {
          const isAgenticAi =
            values.asset_type === 'Agentic AI';
          const schema = isAgenticAi
            ? agenticAiAssetSchema
            : manualAssetSchema;
          try {
            schema.validateSync(values, {
              abortEarly: false,
            });
            return {};
          } catch (err: any) {
            const errors: any = {};
            err.inner?.forEach((error: any) => {
              if (error.path) {
                errors[error.path] = error.message;
              }
            });
            return errors;
          }
        }}
        onSubmit={(values) => {
          handleSubmit(values);
        }}
      >
        {({ values, setFieldValue }) => (
          <Form>
            {/* Asset Type */}
            <Typography
              fontWeight={600}
              mb={1}
              fontSize="12px"
            >
              Asset Type
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 2,
                mb: 3,
              }}
            >
              {formsAssetOptions.map((type) => {
                const isSelected =
                  values.asset_type === type.title;
                const isDisabled =
                  type.status === 'unavailable';

                return (
                  <SelectCard
                    key={type.id}
                    onClick={() => {
                      if (isDisabled) return;

                      setFieldValue(
                        'asset_type',
                        type.title,
                      );
                    }}
                    active={isSelected}
                    sx={{
                      pointerEvents: isDisabled
                        ? 'none'
                        : 'auto',
                      opacity: isDisabled ? 0.9 : 1,
                      cursor: isDisabled
                        ? 'not-allowed'
                        : 'pointer',
                      filter: isDisabled
                        ? 'grayscale(1)'
                        : 'none',
                    }}
                  >
                    {isDisabled && (
                      <LabelIcon
                        sx={{
                          zIndex: 2,
                          pointerEvents: 'auto',
                          opacity: 1,
                        }}
                      >
                        {' '}
                        Coming Soon{' '}
                      </LabelIcon>
                    )}

                    <AiIconForm
                      active={isSelected && !isDisabled}
                    >
                      <Icon icon={type.icon} />
                    </AiIconForm>

                    {type.title}
                  </SelectCard>
                );
              })}
            </Box>

            {/* Asset Name + Version */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 2,
                mb: 3,
              }}
            >
              <FormikInput
                name="asset_name"
                label="Asset Name"
                placeholder={
                  values.asset_type === 'Agentic AI'
                    ? 'e.g. Customer Churn Agent'
                    : 'e.g. Customer Churn Predictor'
                }
              />
              <FormikInput
                name="version"
                label="Version"
                placeholder="e.g. 2.2.2"
              />
            </Box>

            {/* Framework + Lifecycle */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 2,
                mb: 3,
              }}
            >
              <FormikInput
                name="framework"
                label="Framework"
                placeholder={
                  values.asset_type === 'Agentic AI'
                    ? 'e.g. Langchain, Langgraph'
                    : 'e.g. TensorFlow, PyTorch, GPT-4'
                }
              />

              <FormikSelect
                name="lifecycle_state"
                label="Lifecycle State"
                placeholder="Select lifecycle"
                options={lifecycleOptions}
              />
            </Box>

            {/* Artifact URI / Endpoint */}
            <Box sx={{ mb: 3 }}>
              <FormikInput
                name="artifact_uri"
                label="Artifact URI / Endpoint"
                placeholder={
                  values.asset_type === 'Agentic AI'
                    ? 'e.g. s3://agent/churn-predictor or Not Applicable'
                    : 'e.g. s3://models/churn-predictor or https://api.example.com/v1/predict'
                }
              />
            </Box>

            {/* Owner + Evaluation Type (Conditional) */}
            <Box
              sx={{
                mb: 3,
                display: 'grid',
                gridTemplateColumns:
                  values.asset_type === 'Agentic AI'
                    ? '1fr'
                    : '1fr 1fr',
                gap: 2,
              }}
            >
              <FormikInput
                name="owner_team"
                label="Owner / Responsible Team"
                placeholder={
                  values.asset_type === 'Agentic AI'
                    ? 'e.g. Agentic AI Platform Team'
                    : 'e.g. ML Platform Team'
                }
              />
              {values.asset_type !== 'Agentic AI' && (
                <FormikSelect
                  name="model_type"
                  label="Model Type"
                  placeholder="Select Evaluation Type"
                  options={explainAndPerformance}
                />
              )}
            </Box>
            {/* Description */}
            <Box sx={{ mb: 3 }}>
              <FormikInput
                name="description"
                label="Description"
                placeholder="Brief description of the AI asset and its intended use..."
                multiline
                rows={3}
                fullWidth
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <FormikTagsInput
                name="tags"
                label="Tags"
                placeholder="Add a tag..."
              />
            </Box>
            {/* Footer */}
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
                title="Register Asset"
                type="submit"
                loading={isLoading}
                customStyles={{
                  color: '#fff',
                }}
              />
            </Box>
          </Form>
        )}
      </Formik>
    </AppCard>
  );
};

const LabelIcon = styled(Typography)({
  background: '#8D52FC',
  color: '#fff !important',
  padding: '3px 12px',
  position: 'absolute',
  top: '-11px',
  left: '50%',
  transform: ' translateX(-50%)',
  width: '106px',

  fontSize: '10px  !important',
  textTransform: 'uppercase',
  borderRadius: '20px',
});
