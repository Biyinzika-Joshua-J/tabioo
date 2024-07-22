import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/lib/state/hooks';
import { addTable } from '@/lib/state/features/tablesSlice';
import { Input } from '@/components/ui/input';
import { v4 as uuidv4 } from 'uuid';
import { ProviderState, TableT } from '@/lib/state/types';
import { createNewTable as addNewTable } from '@/actions/schema/table';
import { useSearchParams } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const getRandomPosition = () => Math.floor(Math.random() * 500) + 1;

const AddTableDialog = ({ children }: { children: React.ReactNode }) => {
  const searchParams = useSearchParams();

  // @ts-ignore
  const { tables } = useAppSelector<ProviderState>((state) => state.tables);

  const schemaId = searchParams.get('id') ?? '';

  const [tableName, setTableName] = useState('');

  const [open, setOpen] = useState(false);

  const dispatch = useAppDispatch();

  const createNewTable = (name: string) => {
    const tableId = uuidv4();
    const newTable: TableT = {
      id: tableId,
      position: { x: getRandomPosition(), y: getRandomPosition() },
      data: {
        id: tableId,
        name: name,
        rows: [
          {
            field: 'id',
            type: 'INT',
            rowId: `${uuidv4()}-${tableId}`,
            sourceId: `source-${uuidv4()}`,
            targetId: `target-${uuidv4()}`,
            hasSourceHandle: false,
            hasTargetHandle: false,
            rowNumber: 1
          }
        ]
      },
      type: 'table'
    };

    dispatch(addTable({ newTable }));
    if (schemaId) {
      addNewTable(schemaId, newTable, tables.length);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="text-sm font-semibold flex flex-col items-center">
        {children}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create table</DialogTitle>
          <div className="">
            <div className="my-6">
              <Input
                placeholder="Table name"
                value={tableName}
                className="no-focus"
                onChange={(e) => {
                  setTableName(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    // submit
                    setOpen(false);
                    setTableName('');
                    createNewTable(tableName);
                  }
                }}
              />
            </div>
          </div>
        </DialogHeader>
        <DialogFooter>
          <Button
            className="w-full"
            onClick={() => {
              setOpen(false);
              setTableName('');
              createNewTable(tableName);
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddTableDialog;
