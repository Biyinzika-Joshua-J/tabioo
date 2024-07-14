'use client';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger
} from '@/components/ui/context-menu';
import { deleteRow } from '@/lib/state/features/tablesSlice';
import { useAppDispatch } from '@/lib/state/hooks';
import FieldTypeChangeDialog from './FieldTypeChangeDialog';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';

import React from 'react';
import AddForeignKeyDialog from './AddForeignKeyDialog';
import { deleteRow as deleteTableRow } from '@/actions/schema/table';
import { useSearchParams } from 'next/navigation';
import { revalidatePath } from 'next/cache';

interface Props {
  children: React.ReactNode;
  tableId: string;
  rowIdx: number;
  classes?: string;
  rowId: string;
  name: string;
}

const FieldTypeContextMenu = ({ children, tableId, rowIdx, classes, rowId, name }: Props) => {
  const searchParams = useSearchParams();
  const schemaId = searchParams.get('id') ?? '';

  const dispatch = useAppDispatch();

  const deleteRowHandler = () => {
    dispatch(deleteRow({ tableId, rowIdx }));

    if (schemaId) {
      deleteTableRow(rowId);
      revalidatePath('/dashboard');
    }
  };

  return (
    <div className="w-full h-full">
      <ContextMenu>
        <ContextMenuTrigger className={`cursor-pointer block w-full  ${classes && classes}`}>
          {children}
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={deleteRowHandler}>Delete Field</ContextMenuItem>

          <div>
            <AddForeignKeyDialog tableId={tableId} rowIdx={rowIdx} />
          </div>

          <div>
            <FieldTypeChangeDialog tableId={tableId} rowIdx={rowIdx} rowId={rowId} />
          </div>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
};

export default FieldTypeContextMenu;
