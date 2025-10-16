import { DataProvider } from '@/contexts/data-context';
import { MainLayout } from '@/components/main-layout';

export default function Home() {
  return (
    <DataProvider>
      <MainLayout />
    </DataProvider>
  );
}
