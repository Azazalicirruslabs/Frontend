import { IconifyIcon } from '@iconify/react';
import { ReactNode } from 'react';

export type NavRoute = {
  id: number;
  label: string;
  url: string;
  icon?: string | IconifyIcon;
  workflow: boolean;
};
