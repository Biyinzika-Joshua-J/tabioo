'use client';
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { useAppSelector, useAppDispatch } from '@/lib/state/hooks';
import { addRow, updateFieldType } from '@/lib/state/features/tablesSlice';
import FieldTypeSelector from './FieldTypeSelector';
import { Button } from '@/components/ui/button';
import { updateRowFieldType } from '@/actions/schema/table';
import { useSearchParams } from 'next/navigation';

interface Props {
  tableId: string;
  rowIdx: number | null;
  rowId: string;
}

const FieldTypeChangeDialog = ({ tableId, rowIdx, rowId }: Props) => {
  const [fieldType, setFieldType] = useState('');
  const [open, setOpen] = useState(false);
  const searchParams = useSearchParams();
  const schemaId = searchParams.get('id') ?? '';

  const dispatch = useAppDispatch();

  const onFieldTypeChangeHandler = () => {
    if (rowIdx != null && rowIdx >= 0) {
      dispatch(updateFieldType({ tableId, newFieldType: fieldType, rowId }));
      if (schemaId) {
        updateRowFieldType(rowId, fieldType);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="px-2 py-2 relative flex cursor-pointer select-none items-center rounded-sm  text-sm outline-none hover:bg-accent focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
        Change Type
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change field type</DialogTitle>
          <div className="">
            <div className="my-4">
              <FieldTypeSelector setFieldType={(type: string) => setFieldType(type)} />
            </div>
          </div>
        </DialogHeader>
        <DialogFooter>
          <Button
            className="w-full"
            onClick={() => {
              setOpen(false);
              onFieldTypeChangeHandler();
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FieldTypeChangeDialog;
