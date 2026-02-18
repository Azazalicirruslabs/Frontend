import DashboardView from '@/features/dashboard';
import { redirect } from 'next/navigation';

export default function DashboardPage() {
  return redirect('/dashboard/discover');
}
