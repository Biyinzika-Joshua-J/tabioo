import { ScrollArea } from '@/components/ui/scroll-area';
import BreadCrumb from '@/components/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { CreateSchemaForm } from '@/components/forms/CreateSchemaForm';

const breadcrumbItems = [
  { title: 'Create', link: '/dashboard/schema/new' },
  { title: 'New', link: '' }
];

export default function page() {
  return (
    <ScrollArea className="h-full">
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <BreadCrumb items={breadcrumbItems} />

        <div className="flex items-center justify-between ">
          <h1 className="heading-1 mt-6">Create new schema</h1>
        </div>
        <Separator />

        <div>
          <CreateSchemaForm />
        </div>
      </div>
    </ScrollArea>
  );
}
