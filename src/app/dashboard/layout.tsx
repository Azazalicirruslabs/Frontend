import Sidebar from '@/components/ui/sidebar';
import {
  Main,
  Root,
} from '@/styles/dashboard/layout/layout-styles';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Root>
      <Sidebar />
      <Main>
        {/* <Header /> */}
        {children}
      </Main>
    </Root>
  );
}
