'use client';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const AddSchemaButton = () => {
  return (
    <Button asChild>
      <Link href={'/dashboard/schema/new'} className="flex items-center space-x-1">
        <Plus height={18} />
        <span> Add schema</span>
      </Link>
    </Button>
  );
};

export default AddSchemaButton;
