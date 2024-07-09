'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SchemaCard from './SchemaCard';
import Link from 'next/link';

import { Plus } from 'lucide-react';

export default function page() {
  return (
    <ScrollArea className="h-full">
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <div className="flex justify-end items-center">
          <Button asChild>
            <Link href={'/dashboard/schema/new'} className="flex items-center space-x-1">
              <Plus height={18} />
              <span> Add schema</span>
            </Link>
          </Button>
        </div>

        <div>Search form</div>

        <div className="flex flex-col space-y-8">
          <SchemaCard />
          <SchemaCard />
          <SchemaCard />
        </div>

        <div>Pagination</div>
      </div>
    </ScrollArea>
  );
}
