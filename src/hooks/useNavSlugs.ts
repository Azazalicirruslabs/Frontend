import { NavRoute } from '@/types/navTypes';
import { ReactNode } from 'react';

const useNavSlugs = (): { navRoutes: NavRoute[] } => {
  const navRoutes: NavRoute[] = [
    {
      id: 1,
      label: 'Discover',
      url: '/dashboard/discover',
      icon: 'prime:search',
      workflow: false,
    },
    {
      id: 2,
      label: 'Assess',
      url: '/dashboard/assess',
      icon: 'solar:bill-check-line-duotone',
      workflow: false,
    },
    {
      id: 3,
      label: 'Readiness',
      url: '/dashboard/readiness',
      icon: 'lets-icons:chield-check-light',
      workflow: false,
    },
  ];

  return {
    navRoutes,
  };
};

export default useNavSlugs;
