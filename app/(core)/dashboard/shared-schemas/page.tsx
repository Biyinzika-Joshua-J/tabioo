import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import BreadCrumb from '@/components/breadcrumb';
import { fetchSharedLinks } from '@/actions/schema/share';
import { auth } from '@/auth';
import SharedSchemaCard from './SharedSchemaCard';
import NoSchemaScreen from '@/components/no-data-screens/NoSchemaScreen';
import SchemaCardSkeleton from '@/components/skeletons/SchemaCardSkeleton';

const breadcrumbItems = [{ title: 'Shared schemas', link: '/dashboard/shared-schemas' }];

export default async function SharedSchemas() {
  const session = await auth();
  if (!session?.user?.id) return <div>Please login</div>;
  const schemas = await fetchSharedLinks(session?.user?.id);

  if (!schemas)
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

  if (schemas.length === 0)
    return (
      <NoSchemaScreen
        redirectUrl={'/dashboard'}
        heading={'No share links'}
        subheading={'Share a schema and come back here'}
        buttonText="Share a schema"
      />
    );

  return (
    <ScrollArea className="h-full ">
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8 h-full">
        <BreadCrumb items={breadcrumbItems} />
        <div>
          {schemas.length > 0 && <div>form</div>}

          <div className="flex flex-col space-y-8 h-full">
            {schemas.length > 0 &&
              schemas.map((schema, idx) => (
                <SharedSchemaCard
                  key={schema.id}
                  id={schema.id}
                  views={schema.views}
                  url={schema.url}
                  name={schema.schema.name}
                  canEdit={schema.canEdit}
                />
              ))}
          </div>

          {schemas.length > 0 && <div>Pagination</div>}
        </div>
      </div>
    </ScrollArea>
  );
}
