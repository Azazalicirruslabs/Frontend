'use client';

import { AiCard } from '@/components/ai-card/ai-card';
import AppSearch from '@/components/search/app-search';
import AppBreadcrumb from '@/components/ui/breadcrumb/breadcrumb';
import { AppButton } from '@/components/ui/button/app-button';
import PageHeading from '@/components/ui/heading/heading';
import Pagination from '@/components/ui/pagination';
import AppTabs, {
  TabItem,
} from '@/components/ui/tabs/tabs';
import { useDebounce } from '@/hooks/useDebounce';
import { usePagination } from '@/hooks/usePagination';
import {
  RAIA_ADD_ASSET,
  RAIA_CONFIGURATION,
  RAIA_DISCOVER,
} from '@/routes/path';
import { useGetDiscoverAssetsMutation } from '@/store/dashboard/discover-api-slice';
import {
  Box,
  CircularProgress,
  styled,
  Typography,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

const breadcrumb = [
  { label: '', href: '/dashboard' },
  { label: 'Discover' },
];
const tabs: TabItem[] = [
  {
    label: 'All Types',
    value: 'all',
    icon: '',
  },
  {
    label: 'ML Models',
    value: 'ML Model',
    icon: 'iconoir:brain',
  },
  {
    label: 'Agentic AI',
    value: 'Agentic AI',
    icon: 'mdi:robot-outline',
  },
];
export default function DiscoverPageView() {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [
    getDiscoverAssets,
    { data: discoverDataList, isLoading: isSearching },
  ] = useGetDiscoverAssetsMutation();
  const {
    page,
    limit,
    onPageChange,
    onRowsPerPageChange,
    resetPagination,
  } = usePagination();
  const debouncedSearch = useDebounce(search, 500);
  const fetchDiscoverAssets = useCallback(() => {
    getDiscoverAssets({
      asset_type:
        activeTab === 'all' ? undefined : activeTab,
      project_name: debouncedSearch,
      page: page,
      limit: limit,
    });
  }, [
    activeTab,
    debouncedSearch,
    page,
    limit,
    getDiscoverAssets,
  ]);

  const router = useRouter();

  const discoverList = discoverDataList?.data ?? [];

  useEffect(() => {
    fetchDiscoverAssets();
  }, [fetchDiscoverAssets]);
  return (
    <>
      <AppBreadcrumb items={breadcrumb} />

      <HeadBox>
        <PageHeading
          title="AI Asset Registry"
          subtitle="Discover and track all registered AI assets across your organization"
        />

        <AppButton
          title="Add New Asset"
          icon="material-symbols-light:add-rounded"
          customStyles={customStyles}
          onClick={() =>
            router.push(`${RAIA_DISCOVER}${RAIA_ADD_ASSET}`)
          }
        />
      </HeadBox>
      <Box sx={{ mb: 3 }}>
        <AppSearch
          value={search}
          onChange={setSearch}
          minLength={3}
        />
      </Box>
      <Box sx={{ mb: '24px' }}>
        <AppTabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={setActiveTab}
        />
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: '1fr',
            md: 'repeat(2, 1fr)',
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
        {discoverList?.map((item) => (
          <AiCard
            key={item.registration_id}
            data={item}
            url={`${RAIA_DISCOVER}/${RAIA_CONFIGURATION}/${item.registration_id}`}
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
      {discoverList?.length > 9 && (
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

const HeadBox = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '34px',
  '& .heading-box': {
    marginBottom: '0px',
  },
});

const customStyles = {
  background: '#8D52FC',
  color: '#fff',
};
