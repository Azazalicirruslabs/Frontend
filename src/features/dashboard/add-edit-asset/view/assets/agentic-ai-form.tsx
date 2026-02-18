/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Box, Typography } from '@mui/material';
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
import styled from '@emotion/styled';
import { useAgenticAiRegistrationMutation } from '@/store/dashboard/discover-api-slice';
import { useSnackBar } from '@/hooks/useSnackBar';
import { agenticAiAssetSchema } from '@/validations/add-assets-validations';
import { useRouter } from 'next/navigation';
import {
  RAIA_ASSESS,
  RAIA_CONFIGURATION,
} from '@/routes/path';

export const AgenticAiForm = () => {
  const [registerAsset, { isLoading }] =
    useAgenticAiRegistrationMutation();
  const router = useRouter();
  const { showSnackbar } = useSnackBar();
  
  const handleSubmit = async (values: any) => {
    try {
      const res = await registerAsset(values).unwrap();
      showSnackbar(
        res.message || 'Agentic AI asset registered successfully',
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
          asset_type: 'Agentic AI',
          asset_name: '',
          version: '',
          framework: '',
          lifecycle_state: 'Development',
          artifact_uri: '',
          agent_type: '',
          orchestration_framework: '',
          tools_integrated: [],
          owner_team: '',
          description: '',
          tags: [],
        }}
        validationSchema={agenticAiAssetSchema}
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
                      console.log('📦 Asset Type Selected (Agentic AI Form):', type.title);
                      setFieldValue('asset_type', type.title);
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
                label="Agent Name"
                placeholder="e.g. Customer Support Agent"
              />
              <FormikInput
                name="version"
                label="Version"
                placeholder="e.g. 1.0.0"
              />
            </Box>

            {/* Agent Type + Orchestration Framework */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 2,
                mb: 3,
              }}
            >
              <FormikInput
                name="agent_type"
                label="Agent Type"
                placeholder="e.g. ReAct, Plan-and-Execute, Chain-of-Thought"
              />
              <FormikInput
                name="orchestration_framework"
                label="Orchestration Framework"
                placeholder="e.g. LangChain, AutoGen, CrewAI"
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
                label="Base LLM / Framework"
                placeholder="e.g. GPT-4, Claude, Llama"
              />

              <FormikSelect
                name="lifecycle_state"
                label="Lifecycle State"
                placeholder="Select lifecycle"
                options={lifecycleOptions}
              />
            </Box>

            {/* Artifact URI */}
            <Box sx={{ mb: 3 }}>
              <FormikInput
                name="artifact_uri"
                label="Agent Endpoint / API"
                placeholder="e.g. https://api.example.com/agent/v1 or wss://agent.example.com"
              />
            </Box>

            {/* Tools Integrated */}
            <Box sx={{ mb: 3 }}>
              <FormikTagsInput
                name="tools_integrated"
                label="Integrated Tools & APIs"
                placeholder="Add tool or API..."
              />
              <Typography
                sx={{
                  fontSize: '11px',
                  color: '#64748b',
                  mt: 0.5,
                }}
              >
                Add external tools, APIs, or databases the agent can access (e.g., Search API, Calculator, Database)
              </Typography>
            </Box>

            {/* Owner Team */}
            <Box sx={{ mb: 3 }}>
              <FormikInput
                name="owner_team"
                label="Owner / Responsible Team"
                placeholder="e.g. AI Agents Team"
              />
            </Box>

            {/* Description */}
            <Box sx={{ mb: 3 }}>
              <FormikInput
                name="description"
                label="Description"
                placeholder="Brief description of the agentic AI system, its goals, and capabilities..."
                multiline
                rows={3}
                fullWidth
              />
            </Box>

            {/* Tags */}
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
                title="Register Agentic AI Asset"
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
