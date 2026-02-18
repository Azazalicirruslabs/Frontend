/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { AppButton } from '@/components/ui/button/app-button';
import { AppCard } from '@/components/ui/card/app-card';
import PageHeading from '@/components/ui/heading/heading';
import { clearAnalyzingData } from '@/store/dashboard/slice/dashboard.slice';
import { Box } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import GraphAnalyzer from './assets/graph-analyzer';

const ResultsView = () => {
  const router = useRouter();
  const { analyzingData, evaluation_type } = useSelector(
    (state: any) => state.dashboard,
  );
  const dispach = useDispatch();

  return (
    <Box>
      <PageHeading
        title="Evaluation Results"
        subtitle="Review findings and threshold alignment for each evaluator"
      />

      <AppCard
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          '& .heading-box': {
            mb: 0,
          },
          '& h5': {
            fontSize: '20px',
            fontWeight: 500,
          },
        }}
      >
        <PageHeading
          title="Evaluation Results Summary"
          subtitle="Comprehensive analysis with key metrics, thresholds, and risk interpretation"
        />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 2,
          }}
        >
          <AppButton
            title="Back to Configuration"
            variant="outlined"
            onClick={() => {
              dispach(clearAnalyzingData());
              router.back();
            }}
            customStyles={{
              background: 'transparent',
              color: '#212121',
              padding: '8px 18px',
              fontSize: '14px',
              '&:hover': {
                color: '#7A3FF2',
                border: '1px solid #7A3FF2',
              },
            }}
          />
        </Box>
      </AppCard>
      <GraphAnalyzer
        analyzersData={analyzingData}
        evaluation_type={evaluation_type}
      />
    </Box>
  );
};

export default ResultsView;
