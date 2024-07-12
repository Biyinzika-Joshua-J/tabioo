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
import { ProviderState } from '@/lib/state/types';
import TableFieldSelector from './TableFieldSelector';

interface Props {
  tableId: string;
  rowIdx: number | null;
}

const AddForeignKeyDialog = ({ tableId, rowIdx }: Props) => {
  const [fieldType, setFieldType] = useState('');
  const [open, setOpen] = useState(false);

  /*
      - unique id of the edge // - will be, sourcetableid-targettableid
      - source - id of the current table
      - sourceHandle - id of the field source handle from which the edge is coming
      - target - id of the target table
      - targetHandle - id of the field the edge will terminate at
      - type - const (smoothstep)
  */

  const edge = {
    id: 'e1-2',
    source: tableId,
    sourceHandle: 'posts_id-0-1',
    target: '2',
    targetHandle: 'plan-varchar(50)-2-2',
    type: 'smoothstep'
  };

  const dispatch = useAppDispatch();

  const onFieldTypeChangeHandler = () => {
    if (rowIdx != null && rowIdx >= 0) {
      console.log('foreign key added');
    }
  };

  /*
    algo:
    - fetch all the tables we have in memory - done
    -- from each table, get fields (name & id) with the target ids of all fields in the table
    --- default target is the id field

    when user creates fk:
    - Create a new field in the current table.
    --- by default, the field name is in the form tablename_id
    --- link the newly created field to the primary field of the table the user selected
  */

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="px-2 py-2 relative flex cursor-pointer select-none items-center rounded-sm  text-sm outline-none hover:bg-accent focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
        Add Foreign Key
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add foreign key</DialogTitle>
          <div className="">
            <div className="my-4">
              <TableFieldSelector
                tableId={tableId}
                setFieldType={(type: string) => setFieldType(type)}
              />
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

export default AddForeignKeyDialog;
