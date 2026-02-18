'use client';

import { Box, Typography, TextField } from '@mui/material';
import { Formik, Form } from 'formik';
import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import FormikInput from '@/components/forms/form-text-field';
import FormikSelect from '@/components/forms/form-dropdown';
import {
  formsAssetOptions,
  lifecycleOptions,
} from '@/mockdata/ai-cards-data';
import FormikTagsInput from '@/components/forms/form-multiselect';
import {
  AiIconForm,
  SelectCard,
} from '@/styles/forms/form-styles';
import { Icon } from '@iconify/react';

export const MLPlateform = () => {
  return (
    <AppCard>
      <Formik
        initialValues={{
          assetType: 'ML Model',
          assetName: 'Sentiment Analysis Model',
          version: 'v1.3.0',
          framework: 'TensorFlow 2.12',
          lifecycle: 'Development',
          artifactUri:
            'mlflow://experiments/sentiment/runs/abc123/artifacts/model',
          owner: '',
          description: '',
          tags: '',
        }}
        onSubmit={(values) => {
          console.log('FORM DATA 👉', values);
        }}
      >
        {({ values, handleChange, setFieldValue }) => (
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
                  values.assetType === type.title;

                return (
                  <SelectCard
                    key={type.id}
                    onClick={() =>
                      setFieldValue('assetType', type)
                    }
                    active={isSelected}
                  >
                    <AiIconForm active={isSelected}>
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
                name="assetName"
                label="Asset Name"
                placeholder="e.g. Customer Churn Predictor"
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
                label="Framework / Model Type"
                placeholder="e.g. TensorFlow, PyTorch, GPT-4"
              />

              <FormikSelect
                name="lifecycle"
                label="Lifecycle State"
                placeholder="Select lifecycle"
                options={lifecycleOptions}
              />
            </Box>

            {/* Artifact URI */}

            <Box sx={{ mb: 3 }}>
              <FormikInput
                name="artifactUri"
                label="Artifact URI / Endpoint"
                placeholder="e.g. s3://models/churn-predictor or https://api.example.com/v1/predict"
              />
            </Box>

            {/* Owner */}

            <Box sx={{ mb: 3 }}>
              <FormikInput
                name="owner"
                label="Owner / Responsible Team"
                placeholder="e.g. ML Platform Team"
              />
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
                title="Cancel"
                variant="outlined"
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
                title="Register Asset"
                type="submit"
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
