'use client';
import React, { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

import { EllipsisVertical, Share, Trash2 } from 'lucide-react';
import { deleteSchema } from '@/actions/schema/schema';
import ShareSchemaDialog from './ShareSchemaDialog';
import { useToast } from '@/components/ui/use-toast';

interface Props {
  children?: React.ReactNode;
  schemaId: string;
}

const SchemaCardConextMenu = ({ children, schemaId }: Props) => {
  const { toast } = useToast();

  return (
    <div className="w-full h-full">
      <DropdownMenu>
        <DropdownMenuTrigger className="outline-none">
          <EllipsisVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Choose action</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <div className="flex cursor-pointer">
            <ShareSchemaDialog schemaId={schemaId} />
          </div>
          <DropdownMenuItem
            className="flex space-x-2 items-center cursor-pointer"
            onClick={async () => {
              const schema = await deleteSchema(schemaId);
              if (schema) {
                toast({
                  title: 'Schema has been deleted successfully',
                  description: ''
                });
              } else {
                toast({
                  title: 'Error ocurred while deleting schema. Please try again.',
                  description: '',
                  variant: 'destructive'
                });
              }
            }}
          >
            <span>
              <Trash2 height={15} />
            </span>
            <span>Delete schema</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default SchemaCardConextMenu;
