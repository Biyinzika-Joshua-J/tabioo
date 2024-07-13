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

interface Props {
  children: React.ReactNode;
  tableId: string;
  rowIdx: number;
  classes?: string;
  rowId: string;
}

const FieldTypeContextMenu = ({ children, tableId, rowIdx, classes, rowId }: Props) => {
  const dispatch = useAppDispatch();

  const deleteRowHandler = () => {
    dispatch(deleteRow({ tableId, rowIdx }));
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
