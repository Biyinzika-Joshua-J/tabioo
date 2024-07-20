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

export default async function page() {
  const schemas = await fetchSchemas();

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

        <div className="py-6">
          <SearchSchemaInput />
        </div>

        <div className="flex flex-col space-y-8">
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
          <ServerPagination currentPage={1} totalPages={20} url_prefix="dashboard" />
        </div>
      </div>
    </ScrollArea>
  );
}
