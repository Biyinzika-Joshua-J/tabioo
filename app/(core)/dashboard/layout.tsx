import Header from '@/components/dashboard-layout/header';
import Sidebar from '@/components/dashboard-layout/sidebar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tabioo | Dashboard',
  description: 'Tabioo - Create your database schemas with ease'
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden pt-16 max-w-6xl mx-auto">{children}</main>
      </div>
    </>
  );
}
