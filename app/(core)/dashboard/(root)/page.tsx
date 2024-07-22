import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SchemaCard from './SchemaCard';
import Link from 'next/link';

import { Plus } from 'lucide-react';
import ServerPagination from '@/components/pagination/Pagination';
import SearchSchemaInput from '@/components/forms/SearchSchemaInput';

import { fetchSchemas } from '@/actions/schema/schema';
import NoSchemaScreen from '@/components/no-data-screens/NoSchemaScreen';
import AddSchemaButton from './AddSchemaButton';
import SchemaCardSkeleton from '@/components/skeletons/SchemaCardSkeleton';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';

export default async function DashboardPage({
  searchParams
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const session = await auth();

  const page = searchParams?.page ?? '1';

  if (!session?.user?.id) return redirect('sign-in');

  const { schemas, currentPage, totalCount, totalPages } = await fetchSchemas(Number(page));

  if (!schemas) {
    return (
      <ScrollArea className="h-full">
        <div className="flex flex-col flex-1 space-y-8 p-4 pt-6 md:p-8">
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
          <SchemaCardSkeleton />
        </div>
      </ScrollArea>
    );
  }

  if (schemas.length === 0)
    return (
      <NoSchemaScreen
        redirectUrl={'/dashboard/schema/new'}
        heading={'No schemas'}
        subheading={'Create a schema now'}
        buttonText={'Create schema'}
      />
    );

  return (
    <ScrollArea className="h-full">
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <div className="flex justify-end items-center">
          <AddSchemaButton />
        </div>

        {/*  
       <div className="py-6">
          <SearchSchemaInput />
        </div>
        */}

        <div className="flex flex-col space-y-8 pt-10">
          {schemas.map((schema, idx) => (
            <SchemaCard
              key={schema.id}
              id={schema.id}
              name={schema.name}
              tables={schema.numberOfTables}
              description={schema.description}
            />
          ))}
        </div>

        <div className="pt-6">
          {totalPages > 1 && (
            <ServerPagination
              currentPage={currentPage}
              totalPages={totalPages}
              url_prefix="dashboard"
            />
          )}
        </div>
      </div>
    </ScrollArea>
  );
}
