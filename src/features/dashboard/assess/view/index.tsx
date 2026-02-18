/* eslint-disable prettier/prettier */
'use client';

import { AiCard } from '@/components/ai-card/ai-card';
import AppBreadcrumb from '@/components/ui/breadcrumb/breadcrumb';
import PageHeading from '@/components/ui/heading/heading';
import Pagination from '@/components/ui/pagination';
import { usePagination } from '@/hooks/usePagination';
import {
  RAIA_ASSESS,
  RAIA_CONFIGURATION,
} from '@/routes/path';
import { useGetDiscoverAssetsMutation } from '@/store/dashboard/discover-api-slice';
//import { useGetDiscoverAssetsQuery } from "@/store/dashboard/discover-api-slice"
import {
  Box,
  CircularProgress,
  Typography,
} from '@mui/material';
import { useCallback, useEffect } from 'react';

const breadcrumb = [
  { label: '', href: '/dashboard' },
  { label: 'Assess' },
];

export default function AssessPageView() {
  const [
    getDiscoverAssets,
    { data: discoverDataList, isLoading: isSearching },
  ] = useGetDiscoverAssetsMutation();
  const { page, limit, onPageChange, onRowsPerPageChange } =
    usePagination();
  const fetchDiscoverAssets = useCallback(() => {
    getDiscoverAssets({
      page: page,
      limit: limit,
    });
  }, [page, limit, getDiscoverAssets]);

  useEffect(() => {
    fetchDiscoverAssets();
  }, [fetchDiscoverAssets]);
  const discoverList = discoverDataList?.data ?? [];
  return (
    <>
      <AppBreadcrumb items={breadcrumb} />
      <PageHeading
        title="Assessment Planning"
        subtitle="Select an AI asset to begin evidence-based evaluation"
      />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr',
            md: 'repeat(3, 1fr)',
          },
          gap: '18px',
        }}
      >
        {isSearching && (
          <Box
            sx={{
              gridColumn: '1 / -1', // span full grid
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              py: 4,
            }}
          >
            <CircularProgress size="30px" />
          </Box>
        )}
        {discoverDataList?.data.map((item) => (
          <AiCard
            key={item.registration_id}
            data={item}
            url={`${RAIA_ASSESS}/${RAIA_CONFIGURATION}/${item.registration_id}`}
            dontShow={true}
          />
        ))}
        {discoverList?.length === 0 && !isSearching && (
          <Box
            sx={{
              gridColumn: '1 / -1', // span full grid
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              py: 4,
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
            >
              No Assets Found
            </Typography>
          </Box>
        )}
      </Box>
      {discoverList?.length > limit && (
        <Box mt={3} sx={{ borderTop: '1px solid #ededed' }}>
          <Pagination
            page={page}
            limit={limit}
            total={discoverList.length}
            onPageChange={onPageChange}
            onRowsPerPageChange={onRowsPerPageChange}
          />
        </Box>
      )}
    </>
  );
}
