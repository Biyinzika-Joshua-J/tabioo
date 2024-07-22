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
import { addRow } from '@/lib/state/features/tablesSlice';
import { Input } from '@/components/ui/input';
import FieldTypeSelector from './FieldTypeSelector';
import { Button } from '@/components/ui/button';
import { v4 as uuidv4 } from 'uuid';
import { addRowToTable as updateTableWithNewRow } from '@/actions/schema/table';
import { boolean } from 'zod';
import { useSearchParams } from 'next/navigation';

interface Props {
  tableId: string;
  currentTableRows: number;
}

const AddFieldDialog = ({ tableId, currentTableRows }: Props) => {
  const [fieldName, setFieldName] = useState('');
  const [fieldType, setFieldType] = useState('');
  const [open, setOpen] = useState(false);

  const searchParams = useSearchParams();
  const schemaId = searchParams.get('id') ?? '';

  const dispatch = useAppDispatch();

  const addRowToTable = (
    tableId: string,
    newRow: {
      field: string;
      type: string;
      rowId: string;
      sourceId: string;
      targetId: string;
      hasTargetHandle: boolean;
      hasSourceHandle: boolean;
      rowNumber: number;
    }
  ) => {
    dispatch(addRow({ tableId, newRow }));
    const { field, rowId, sourceId, targetId, type, rowNumber } = newRow;
    if (schemaId) {
      const res = updateTableWithNewRow(tableId, {
        field,
        type,
        sourceId,
        targetId,
        rowId,
        rowNumber
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="px-2 py-2 text-white bg-primary w-full">Add field</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add new field</DialogTitle>
          <div className="">
            <div className="my-6">
              <Input
                placeholder="Field name"
                value={fieldName}
                onChange={(e) => setFieldName(e.target.value)}
                className="no-focus"
              />
            </div>

            <div className="my-4">
              <FieldTypeSelector setFieldType={(type: string) => setFieldType(type)} />
            </div>
          </div>
        </DialogHeader>
        <DialogFooter>
          <Button
            disabled={fieldName.length === 0 || fieldType.length === 0}
            className="w-full"
            onClick={() => {
              setOpen(false);
              setFieldName('');
              addRowToTable(tableId, {
                field: fieldName,
                type: fieldType,
                rowId: `${uuidv4()}-${tableId}`,
                sourceId: `source-${uuidv4()}`,
                targetId: `target-${uuidv4()}`,
                hasSourceHandle: false,
                hasTargetHandle: false,
                rowNumber: currentTableRows + 1
              });
            }}
          >
            Add field
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddFieldDialog;
