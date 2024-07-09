import { ScrollArea } from '@/components/ui/scroll-area';
import BreadCrumb from '@/components/breadcrumb';

const breadcrumbItems = [
  { title: 'Create', link: '/dashboard/schema/new' },
  { title: 'New', link: '' }
];

export default function page() {
  return (
    <ScrollArea className="h-full">
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <BreadCrumb items={breadcrumbItems} />
        Create new schema
      </div>
    </ScrollArea>
  );
}
