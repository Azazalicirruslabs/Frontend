/* eslint-disable prettier/prettier */
'use client';

import AppBreadcrumb from '@/components/ui/breadcrumb/breadcrumb';
import { AppCard } from '@/components/ui/card/app-card';
import PageHeading from '@/components/ui/heading/heading';
import { registrationOptions } from '@/mockdata/ai-cards-data';
import { Icon } from '@iconify/react';
import { Box, styled, Typography } from '@mui/material';
import { useState } from 'react';
import { MannualForm } from './assets/mannual-form';

const breadcrumb = [
  { label: '', href: '/dashboard' },
  { label: 'Add New Asset' },
];

export default function AddEditAssetPageView() {
  const [formId, setFormId] = useState('manual');
  return (
    <>
      <AppBreadcrumb items={breadcrumb} />
      <PageHeading
        title="Add New Asset"
        subtitle="Choose how you want to add a new AI asset to the registry"
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: '1fr 1fr',
          },
          gap: '32px',
          alignItems: 'flex-start',
        }}
      >
        {/* Left */}
        <Box sx={{ display: 'grid', gap: '20px' }}>
          {registrationOptions.map((item) => (
            <AppCard
              key={item.id}
              onClick={() => {
                setFormId(item.id);
              }}
              sx={{
                ...customStyles,
                border:
                  formId === item.id
                    ? '1px solid #ff66c6'
                    : '1px solid rgb(226 232 240 / var(--tw-border-opacity, 1)) ',
              }}
            >
              {item.recommended && (
                <LabelIcon>Recommended</LabelIcon>
              )}
              <AiIcon>
                <Icon
                  icon={item.icon}
                  width="24"
                  height="24"
                />
              </AiIcon>
              <Box>
                <Typography component="h5">
                  {' '}
                  {item.title}{' '}
                </Typography>
                <Typography component="p">
                  {' '}
                  {item.description}{' '}
                </Typography>
              </Box>
            </AppCard>
          ))}
        </Box>

        {/* Right */}
        <Box sx={{ position: 'sticky', top: 24 }}>
          {formId === 'manual' && (
            <>
              <MannualForm />
            </>
          )}
          {formId === 'ml-platform' && (
            <>
              <MannualForm />
            </>
          )}
        </Box>
      </Box>
    </>
  );
}

const LabelIcon = styled(Typography)({
  background: '#0d9488',
  color: '#fff !important',
  padding: '3px 12px',
  position: 'absolute',
  top: '-11px',
  right: '20px',
  fontSize: '10px  !important',
  textTransform: 'uppercase',
  borderRadius: '20px',
});
const customStyles = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  gap: '15px',
  '& h5': {
    color: '#0f172a',
    fontSize: '16px',
    fontWeight: 600,
    marginBottom: '4px',
  },
  '& p': {
    color: '#64748b',
    fontSize: '12px',
    fontWeight: 400,
    marginBottom: '0px',
  },
};
const AiIcon = styled(Box)({
  background: '#f1f5f9',
  borderRadius: '.75rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#64748b',
  width: '3rem',
  height: '3rem',
});
